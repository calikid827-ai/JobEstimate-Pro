import { createHash } from "node:crypto"
import type OpenAI from "openai"
import { z } from "zod"
import { ProviderOutcomeError } from "../plan-study/runner"
import type { AnalysisPacket } from "./types"

const STAGING_URL = "https://aazacbrnkitvsjnlbrcy.supabase.co"
const FEATURE_BRANCH = "codex/owner-identity-preview"
const VERCEL_PROJECT = "prj_nUwsPWKpvWrFExHjOXwR45D3xRO8"
const sha = (value: string | Uint8Array) => createHash("sha256").update(value).digest("hex")
const hash = z.string().regex(/^[a-f0-9]{64}$/)
const source = z.object({
  name: z.string().min(1).max(500), sourceSha256: hash, sourceVersion: z.literal(1), pageNumber: z.literal(1),
  role: z.enum(["target", "context"]), mimeType: z.enum(["application/pdf", "image/jpeg"]),
}).strict()
const configuration = z.object({
  ownerId: z.string().uuid(), projectId: z.string().min(1).max(500).refine(value => value.trim() === value),
  openaiProjectId: z.string().regex(/^proj_[A-Za-z0-9_-]+$/), sources: z.array(source).length(4),
}).strict()
type Body = OpenAI.Responses.ResponseCreateParamsNonStreaming
export type TrialLog = Readonly<Record<string, unknown>>
export type StagingTrial = { configuration: z.infer<typeof configuration>; log: (record: TrialLog) => void }
export type TrialReceipt = { inputIdentity: string; bodyIdentity: string; instructionIdentity: string; schemaIdentity: string; inputTokens: number; maximumUsd: number; countRequestId: string | null; imageHashes: string[] }
const zeroGeneration = (code: string): never => { throw new ProviderOutcomeError(code, { inputTokens: 0, outputTokens: 0 }) }
const emit = (trial: StagingTrial, record: TrialLog) => { try { trial.log(record) } catch { /* Logging must never repeat or alter provider execution. */ } }
const requestId = (value: unknown) => typeof value === "string" && /^req_[A-Za-z0-9_-]{1,180}$/.test(value) ? value : null
const record = (value: unknown): Record<string, unknown> => value !== null && typeof value === "object" ? value as Record<string, unknown> : {}

/** Only server configuration can designate the one bounded trial; no request switch. */
export function stagingTrialFor(packet: AnalysisPacket, env: NodeJS.ProcessEnv, log: (entry: TrialLog) => void = entry => console.info(JSON.stringify(entry))): StagingTrial | null {
  const applies = env.NEXT_PUBLIC_SUPABASE_URL === STAGING_URL || env.VERCEL_ENV === "preview" || env.PROJECT_ANALYSIS_STAGING_TRIAL !== undefined
  if (!applies) return null
  let parsed: ReturnType<typeof configuration.safeParse>
  try { parsed = configuration.safeParse(JSON.parse(env.PROJECT_ANALYSIS_STAGING_TRIAL ?? "")) }
  catch { return zeroGeneration("STAGING_TRIAL_CONFIGURATION_INVALID") }
  if (!parsed.success || env.VERCEL !== "1" || env.VERCEL_ENV !== "preview" || env.VERCEL_PROJECT_ID !== VERCEL_PROJECT || env.VERCEL_GIT_COMMIT_REF !== FEATURE_BRANCH || env.NEXT_PUBLIC_SUPABASE_URL !== STAGING_URL || env.OPENAI_PROJECT_ID !== parsed.data.openaiProjectId) return zeroGeneration("STAGING_TRIAL_CONFIGURATION_INVALID")
  const config = parsed.data
  if (packet.ownerId !== config.ownerId || packet.projectId !== config.projectId || packet.sources.length !== 4 || new Set(config.sources.map(item => item.sourceSha256)).size !== 4 || new Set(packet.sources.map(item => item.sourceSha256)).size !== 4 || new Set(packet.sources.map(item => item.fileId)).size !== 4) return zeroGeneration("STAGING_TRIAL_SOURCE_DENIED")
  if (config.sources.filter(item => item.mimeType === "application/pdf").length !== 3 || config.sources.filter(item => item.role === "target").length !== 2 || config.sources.some(item => item.mimeType === "image/jpeg" && item.role !== "target")) return zeroGeneration("STAGING_TRIAL_CONFIGURATION_INVALID")
  for (const supplied of packet.sources) {
    const expected = config.sources.find(item => item.sourceSha256 === supplied.sourceSha256)
    if (!expected || expected.name !== supplied.name || expected.mimeType !== supplied.mimeType || expected.role !== supplied.role || expected.sourceVersion !== supplied.sourceVersion || expected.pageNumber !== supplied.pageNumber || supplied.issues.length || supplied.textSha256 !== sha(supplied.text) || supplied.textCharacters !== supplied.text.length) return zeroGeneration("STAGING_TRIAL_SOURCE_DENIED")
    if (supplied.mimeType === "application/pdf" ? supplied.textStatus !== "complete" || !supplied.text.trim() : supplied.textStatus !== "empty" || supplied.text !== "") return zeroGeneration("STAGING_TRIAL_EVIDENCE_INCOMPLETE")
    const image = supplied.image
    if (supplied.imageStatus !== "provided" || !image || image.mime !== "image/jpeg" || !image.bytes.byteLength || supplied.imageSha256 !== sha(image.bytes) || !Number.isSafeInteger(image.width) || !Number.isSafeInteger(image.height) || image.width < 1 || image.height < 1 || image.width > 1600 || image.height > 1600) return zeroGeneration("STAGING_TRIAL_EVIDENCE_INCOMPLETE")
  }
  return { configuration: config, log }
}

/** Freeze the actual hosted request, including its delivered image data URLs. */
export function freezeTrialBody<T>(body: T): T {
  if (body !== null && typeof body === "object") { Object.values(body).forEach(freezeTrialBody); Object.freeze(body) }
  return body
}
const projection = (body: Body) => ({ model: body.model, instructions: body.instructions, input: body.input, text: body.text })

/** Called only by review(), after the existing durable single-owner claim. */
export async function countStagingTrial(trial: StagingTrial, client: OpenAI, packet: AnalysisPacket, body: Body): Promise<TrialReceipt> {
  if (client.project !== trial.configuration.openaiProjectId || client.baseURL.replace(/\/$/, "") !== "https://api.openai.com/v1" || body.model !== "gpt-6.1-sol" || body.max_output_tokens !== 6000 || body.store !== false || body.stream !== false || Object.keys(body).some(key => !["model", "instructions", "input", "text", "max_output_tokens", "store", "stream"].includes(key))) return zeroGeneration("STAGING_TRIAL_REQUEST_INVALID")
  freezeTrialBody(body)
  const input = projection(body), inputIdentity = sha(JSON.stringify(input)), bodyIdentity = sha(JSON.stringify(body)), instructionIdentity = sha(body.instructions ?? ""), schemaIdentity = sha(JSON.stringify(body.text?.format ?? null)), imageHashes = packet.sources.map(item => item.imageSha256!)
  let countRequestId: string | null = null
  try {
    const counted = await client.responses.inputTokens.count(input, { maxRetries: 0, timeout: 60000 }).withResponse()
    countRequestId = requestId(counted.request_id)
    const inputTokens = counted.data.input_tokens
    if (counted.data.object !== "response.input_tokens" || !Number.isSafeInteger(inputTokens) || inputTokens <= 0) return zeroGeneration("STAGING_TRIAL_COUNT_INVALID")
    // Count is free: https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens
    // https://developers.openai.com/api/docs/pricing lists 30m writes $2.50/M,
    // output $10/M, Ultrafast 6x, regional 1.1x and Private Inference 1.4x.
    // Conservatively combine all premiums without asserting they are active.
    // The 190000 whole-input ceiling stays below long-context pricing and the
    // existing 200000 reservation. All 6000 output/reasoning tokens are charged.
    const maximumUsd = 9.24 * (2.5 * inputTokens / 1_000_000 + 6000 * 10 / 1_000_000)
    if (inputTokens > 190000 || maximumUsd > 5) return zeroGeneration("STAGING_TRIAL_SPEND_LIMIT")
    if (sha(JSON.stringify(projection(body))) !== inputIdentity || sha(JSON.stringify(body)) !== bodyIdentity) return zeroGeneration("STAGING_TRIAL_REQUEST_CHANGED")
    const receipt = { inputIdentity, bodyIdentity, instructionIdentity, schemaIdentity, inputTokens, maximumUsd, countRequestId, imageHashes }
    emit(trial, { event: "staging_trial_count", generationCalled: false, model: body.model, outputCap: 6000, ...receipt })
    return receipt
  } catch (error) {
    const code = error instanceof ProviderOutcomeError ? error.code : "STAGING_TRIAL_COUNT_FAILED"
    emit(trial, { event: "staging_trial_count_failed", generationCalled: false, code, inputIdentity, bodyIdentity, instructionIdentity, schemaIdentity, imageHashes, countRequestId: countRequestId ?? requestId(record(error).request_id) })
    return zeroGeneration(code)
  }
}

export function logStagingGeneration(trial: StagingTrial, receipt: TrialReceipt, response: unknown, outcome: "response" | "unknown" = "response") {
  const raw = record(response), usage = record(raw.usage), details = record(usage.input_tokens_details), writes = record(details.cache_write_tokens_details), output = record(usage.output_tokens_details)
  const safeNumbers = (values: Record<string, unknown>) => Object.fromEntries(Object.entries(values).filter(([, value]) => typeof value === "number" && Number.isSafeInteger(value) && value >= 0))
  emit(trial, { event: `staging_trial_generation_${outcome}`, generationCalled: true, ...receipt, model: "gpt-6.1-sol", outputCap: 6000, providerRequestId: requestId(raw._request_id ?? raw.request_id), responseId: typeof raw.id === "string" && /^resp_[A-Za-z0-9_-]{1,180}$/.test(raw.id) ? raw.id : null,
    serviceTier: ["auto", "default", "flex", "scale", "priority", "fast", "ultrafast"].includes(String(raw.service_tier)) ? raw.service_tier : null,
    usage: safeNumbers({ inputTokens: usage.input_tokens, outputTokens: usage.output_tokens, totalTokens: usage.total_tokens, cachedTokens: details.cached_tokens, cacheWriteTokens: details.cache_write_tokens, cacheWrite30mTokens: writes.ttl_30m_tokens, cacheWrite12hTokens: writes.ttl_12h_tokens, reasoningTokens: output.reasoning_tokens }) })
}

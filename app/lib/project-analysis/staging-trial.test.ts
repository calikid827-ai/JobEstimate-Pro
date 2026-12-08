import assert from "node:assert/strict"
import test from "node:test"
import { createHash } from "node:crypto"
import OpenAI from "openai"
import { TINY_JPEG_BASE64 } from "../../../tests/fixtures/images/tiny-images"
import { ProviderOutcomeError } from "../plan-study/runner"
import { createProjectAnalysisProvider } from "./provider"
import { stagingTrialFor, type TrialLog } from "./staging-trial"
import type { AnalysisPacket, AnalysisPacketSource } from "./types"

// Authored synthetic transport/configuration cases, never captured model evidence.
const sha = (value: string | Uint8Array) => createHash("sha256").update(value).digest("hex")
function fixture() {
  const names = ["Cedar plan.pdf", "Unlocated paint condition.jpg", "Painting specification.pdf", "Addendum 03.pdf"]
  const sources: AnalysisPacketSource[] = names.map((name, index) => {
    const photo = index === 1, text = photo ? "" : `SYNTHETIC PRIVATE SOURCE TEXT ${name}`, bytes = new Uint8Array(Buffer.from(TINY_JPEG_BASE64, "base64"))
    return { fileId: `synthetic-file-${index}`, sourceSha256: sha(name), sourceVersion: 1, pageNumber: 1, name, relativePath: `Synthetic/${name}`, role: index < 2 ? "target" : "context", mimeType: photo ? "image/jpeg" : "application/pdf", text, textSha256: sha(text), textCharacters: text.length, textStatus: photo ? "empty" : "complete", imageStatus: "provided", imageSha256: sha(bytes), image: { bytes, width: 1, height: 1, mime: "image/jpeg" }, issues: [] }
  })
  const packet: AnalysisPacket = { ownerId: "11111111-1111-4111-8111-111111111111", projectId: "synthetic_staging_cedar", fingerprint: sha("synthetic packet"), sources }
  const config = { ownerId: packet.ownerId, projectId: packet.projectId, openaiProjectId: "proj_synthetic_qa", sources: sources.map(({ name, sourceSha256, sourceVersion, pageNumber, role, mimeType }) => ({ name, sourceSha256, sourceVersion, pageNumber, role, mimeType })) }
  const env: NodeJS.ProcessEnv = { NODE_ENV: "production", VERCEL: "1", VERCEL_ENV: "preview", VERCEL_PROJECT_ID: "prj_nUwsPWKpvWrFExHjOXwR45D3xRO8", VERCEL_GIT_COMMIT_REF: "codex/owner-identity-preview", NEXT_PUBLIC_SUPABASE_URL: "https://aazacbrnkitvsjnlbrcy.supabase.co", OPENAI_PROJECT_ID: config.openaiProjectId, PROJECT_ANALYSIS_STAGING_TRIAL: JSON.stringify(config) }
  return { packet, config, env }
}
type Options = { count?: Record<string, unknown>; countStatus?: number; countThrows?: boolean; generationThrows?: boolean; project?: string; baseURL?: string }
function harness(input: ReturnType<typeof fixture>, options: Options = {}) {
  const calls: Array<{ url: string; body: Record<string, unknown>; project: string | null }> = [], logs: TrialLog[] = []
  const reader = createProjectAnalysisProvider({ trialEnvironment: input.env, trialLogger: entry => logs.push(entry), clientFactory: () => new OpenAI({ apiKey: "synthetic-not-a-real-key", project: options.project ?? input.config.openaiProjectId, baseURL: options.baseURL ?? "https://api.openai.com/v1", maxRetries: 4, fetch: async (url, init) => {
    calls.push({ url: String(url), body: JSON.parse(String(init?.body)), project: new Headers(init?.headers).get("OpenAI-Project") })
    if (String(url).endsWith("/responses/input_tokens")) {
      if (options.countThrows) throw Error("Synthetic count transport uncertainty")
      return Response.json(options.count ?? { object: "response.input_tokens", input_tokens: 14000 }, { status: options.countStatus ?? 200, headers: { "x-request-id": "req_synthetic_count" } })
    }
    if (options.generationThrows) throw Error("Synthetic generation transport uncertainty")
    return Response.json({ id: "resp_synthetic_generation", object: "response", model: "gpt-6.1-sol", service_tier: "default", status: "completed", output: [{ type: "message", role: "assistant", content: [{ type: "output_text", text: JSON.stringify({ citations: [], findings: [], takeoffInputs: [], reviewStatus: "limited", limitations: ["Authored synthetic response, not model evidence."] }), annotations: [] }] }], usage: { input_tokens: 14000, output_tokens: 200, total_tokens: 14200, input_tokens_details: { cached_tokens: 0, cache_write_tokens: 12000, cache_write_tokens_details: { ttl_30m_tokens: 12000, ttl_12h_tokens: 0 } }, output_tokens_details: { reasoning_tokens: 80 } } }, { headers: { "x-request-id": "req_synthetic_generation" } })
  } }) })
  return { reader, calls, logs }
}
const rejectsWithZeroGeneration = async (read: () => Promise<unknown>, code: string) => assert.rejects(read, error => error instanceof ProviderOutcomeError && error.code === code && error.usage?.inputTokens === 0 && error.usage.outputTokens === 0)

test("actual SDK counts complete hosted body once then sends identical images, instructions and strict schema once", async () => {
  const input = fixture(), { reader, calls, logs } = harness(input)
  await reader.ready(); assert.equal(calls.length, 0)
  await reader.review(input.packet)
  assert.equal(calls.length, 2)
  assert.ok(calls[0].url.endsWith("/responses/input_tokens")); assert.ok(calls[1].url.endsWith("/responses"))
  const { model, instructions, input: messages, text } = calls[1].body
  assert.deepEqual(calls[0].body, { model, instructions, input: messages, text })
  assert.equal(calls[1].body.max_output_tokens, 6000); assert.equal(calls[1].body.store, false); assert.equal(calls[1].body.stream, false)
  assert.equal(calls[1].body.tools, undefined); assert.equal(calls[1].body.temperature, undefined)
  assert.ok(calls.every(call => call.project === input.config.openaiProjectId))
  const content = (calls[0].body.input as Array<{ content: Array<{ type: string; image_url?: string; detail?: string }> }>)[0].content
  assert.equal(content.filter(item => item.type === "input_image").length, 4)
  assert.ok(content.filter(item => item.type === "input_image").every(item => item.detail === "high" && item.image_url === `data:image/jpeg;base64,${TINY_JPEG_BASE64}`))
  assert.equal(logs[0].inputIdentity, sha(JSON.stringify(calls[0].body))); assert.equal(logs[0].bodyIdentity, sha(JSON.stringify(calls[1].body)))
  assert.equal(logs[0].instructionIdentity, sha(String(instructions))); assert.equal(logs[0].schemaIdentity, sha(JSON.stringify((text as { format: unknown }).format)))
  assert.equal(logs[0].countRequestId, "req_synthetic_count"); assert.equal(logs[0].generationCalled, false)
  assert.equal(logs[1].providerRequestId, "req_synthetic_generation"); assert.equal(logs[1].serviceTier, "default"); assert.equal(logs[1].generationCalled, true)
  assert.deepEqual(logs[1].usage, { inputTokens: 14000, outputTokens: 200, totalTokens: 14200, cachedTokens: 0, cacheWriteTokens: 12000, cacheWrite30mTokens: 12000, cacheWrite12hTokens: 0, reasoningTokens: 80 })
  const serializedLogs = JSON.stringify(logs)
  for (const prohibited of [TINY_JPEG_BASE64, "SYNTHETIC PRIVATE SOURCE TEXT", "synthetic-not-a-real-key", "project_package_analysis", input.packet.ownerId]) assert.equal(serializedLogs.includes(prohibited), false)
})

test("190000-token whole-input boundary covers combined documented premiums; one token beyond stops without truncation", async () => {
  const accepted = harness(fixture(), { count: { object: "response.input_tokens", input_tokens: 190000 } })
  await accepted.reader.review(fixture().packet); assert.equal(accepted.calls.length, 2); assert.ok(Math.abs(Number(accepted.logs[0].maximumUsd) - 4.9434) < 1e-10)
  const rejected = harness(fixture(), { count: { object: "response.input_tokens", input_tokens: 190001 } })
  await rejectsWithZeroGeneration(() => rejected.reader.review(fixture().packet), "STAGING_TRIAL_SPEND_LIMIT")
  assert.equal(rejected.calls.length, 1); assert.equal(rejected.logs[0].generationCalled, false)
})

test("missing, malformed, zero, negative, fractional and unsafe count responses never generate", async t => {
  for (const value of [undefined, null, "14000", 0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) await t.test(String(value), async () => {
    const { reader, calls } = harness(fixture(), { count: { object: "response.input_tokens", ...(value === undefined ? {} : { input_tokens: value }) } })
    await rejectsWithZeroGeneration(() => reader.review(fixture().packet), "STAGING_TRIAL_COUNT_INVALID"); assert.equal(calls.length, 1)
  })
  const { reader, calls } = harness(fixture(), { count: { object: "unexpected", input_tokens: 14000 } })
  await rejectsWithZeroGeneration(() => reader.review(fixture().packet), "STAGING_TRIAL_COUNT_INVALID"); assert.equal(calls.length, 1)
})

test("count network uncertainty and retryable HTTP errors are not retried despite SDK default retries", async t => {
  for (const options of [{ countThrows: true }, { countStatus: 429 }, { countStatus: 500 }]) await t.test(JSON.stringify(options), async () => {
    const { reader, calls, logs } = harness(fixture(), options)
    await rejectsWithZeroGeneration(() => reader.review(fixture().packet), "STAGING_TRIAL_COUNT_FAILED")
    assert.equal(calls.length, 1); assert.equal(logs[0].generationCalled, false)
  })
})

test("generation uncertainty occurs only after successful count and retains unknown usage; never retried", async () => {
  const { reader, calls, logs } = harness(fixture(), { generationThrows: true })
  await assert.rejects(reader.review(fixture().packet), error => error instanceof ProviderOutcomeError && error.code === "PROVIDER_OUTCOME_UNKNOWN" && error.usage === undefined)
  assert.equal(calls.length, 2); assert.equal(logs[1].event, "staging_trial_generation_unknown"); assert.equal(logs[1].generationCalled, true)
})

test("actual Preview, project, branch, staging URL and dedicated project routing are all mandatory", async t => {
  for (const key of ["VERCEL", "VERCEL_ENV", "VERCEL_PROJECT_ID", "VERCEL_GIT_COMMIT_REF", "NEXT_PUBLIC_SUPABASE_URL", "OPENAI_PROJECT_ID"]) await t.test(key, async () => {
    const input = fixture(); input.env[key] = key === "VERCEL_ENV" ? "production" : "wrong"
    const { reader, calls } = harness(input)
    await rejectsWithZeroGeneration(() => reader.review(input.packet), "STAGING_TRIAL_CONFIGURATION_INVALID"); assert.equal(calls.length, 0)
  })
  for (const options of [{ project: "proj_wrong" }, { baseURL: "https://other.example/v1" }]) {
    const { reader, calls } = harness(fixture(), options)
    await rejectsWithZeroGeneration(() => reader.review(fixture().packet), "STAGING_TRIAL_REQUEST_INVALID"); assert.equal(calls.length, 0)
  }
})

test("Preview cannot fall through to ordinary generation when trial configuration or other markers are absent", async () => {
  for (const malformed of [undefined, "", "null", "{}", "{bad json", JSON.stringify({ ...fixture().config, extra: true })]) {
    const input = fixture(); input.env = { NODE_ENV: "production", VERCEL_ENV: "preview", PROJECT_ANALYSIS_STAGING_TRIAL: malformed }
    const { reader, calls } = harness(input)
    await rejectsWithZeroGeneration(() => reader.review(input.packet), "STAGING_TRIAL_CONFIGURATION_INVALID"); assert.equal(calls.length, 0)
  }
  assert.equal(stagingTrialFor(fixture().packet, { NODE_ENV: "production", VERCEL_ENV: "production", NEXT_PUBLIC_SUPABASE_URL: "https://production.example" }), null)
  const production = fixture(); production.env = { NODE_ENV: "production", VERCEL_ENV: "production", NEXT_PUBLIC_SUPABASE_URL: "https://production.example" }
  const { reader, calls } = harness(production)
  await reader.review(production.packet); assert.equal(calls.length, 1); assert.ok(calls[0].url.endsWith("/responses"))
})

test("foreign owner/project, extra or replaced sources, mismatched roles, versions, pages and names are denied", async t => {
  const mutations: Array<(packet: AnalysisPacket) => void> = [
    packet => { packet.ownerId = "22222222-2222-4222-8222-222222222222" }, packet => { packet.projectId = "other" },
    packet => { packet.sources.pop() }, packet => { packet.sources[0].sourceSha256 = sha("replacement") },
    packet => { packet.sources[0].role = "context" }, packet => { packet.sources[0].sourceVersion = 2 },
    packet => { packet.sources[0].pageNumber = 2 }, packet => { packet.sources[0].name = "other.pdf" },
    packet => { packet.sources[1].fileId = packet.sources[0].fileId }, packet => { packet.sources[0].text = "changed prepared content" },
    packet => { packet.sources[3] = { ...packet.sources[2], fileId: "different-file-same-original" } },
  ]
  for (const [index, mutate] of mutations.entries()) await t.test(String(index), async () => {
    const input = fixture(); mutate(input.packet); const { reader, calls } = harness(input)
    await rejectsWithZeroGeneration(() => reader.review(input.packet), "STAGING_TRIAL_SOURCE_DENIED"); assert.equal(calls.length, 0)
  })
})

test("limited/unreadable PDFs or any missing, changed or unsupported delivered image stop before count", async t => {
  const mutations: Array<(packet: AnalysisPacket) => void> = [
    packet => { packet.sources[0].textStatus = "failed" }, packet => { packet.sources[0].text = ""; packet.sources[0].textCharacters = 0; packet.sources[0].textSha256 = sha("") },
    packet => { delete packet.sources[2].image }, packet => { packet.sources[2].imageStatus = "not_provided" },
    packet => { packet.sources[3].image!.bytes[0] ^= 1 }, packet => { packet.sources[1].image!.width = 1601 },
  ]
  for (const [index, mutate] of mutations.entries()) await t.test(String(index), async () => {
    const input = fixture(); mutate(input.packet); const { reader, calls } = harness(input)
    await rejectsWithZeroGeneration(() => reader.review(input.packet), "STAGING_TRIAL_EVIDENCE_INCOMPLETE"); assert.equal(calls.length, 0)
  })
  const input = fixture(); input.packet.sources[0].issues.push("Synthetic visual limitation"); const { reader, calls } = harness(input)
  await rejectsWithZeroGeneration(() => reader.review(input.packet), "STAGING_TRIAL_SOURCE_DENIED"); assert.equal(calls.length, 0)
})

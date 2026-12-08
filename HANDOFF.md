# JobEstimate Pro — Handoff

Shared work file for any agent picking up work in this repo. Read it fully before starting. Dylan is the only merge point.

## Active checkpoint — Exact-request staging trial gate — 2026-12-07

The preserved route/Storage corrections were saved and published as `3ba35f8bd8cef75810334c3e4e78aaaf5c57bd61`, parent `e31ec40294e4b734d7d3539bd2b43ed66aec9308`. Current authenticated Vercel settings confirmed Preview branch tracking disabled, production tracking `main`, no custom environments and no deploy hooks. The ordinary feature push left live main at `1db694c87d252a3599be390ce07d1bbdfdfe09b3`; local main and Git configuration/upstream remained unchanged. This additional reviewed setup checkpoint contains the private provider gate, its focused tests and this handoff; its actual SHA belongs in the closing report. A manual Preview deployment has not run at this checkpoint.

- **Applied staging setup:** exactly the reviewed `database/project-library-v1.sql`, then its postconditions, then `database/project-analysis-v1.sql`, were applied to `aazacbrnkitvsjnlbrcy`. Readiness now returns library `2`, analysis `1`, existing Plan Study `1`. The new originals bucket is private with a 104,857,600-byte limit. Every new table has RLS and no effective anonymous/authenticated table or column privileges; those roles cannot execute project-library/analysis functions. The exact shared reservation trigger is enabled; service-role allowance rights remain confined to SELECT and used/reserved counter updates. No allowance was granted. The legacy table was absent before setup and remains empty, so a nonempty legacy import was not executed or established by this staging run.
- **Preserved hosted history:** independent before/after checks found all four original Study function definitions/grants, both existing restrictive Storage policies, original bucket metadata and old allowance grants unchanged. The historical evaluation's two studies, four attempts and six artifacts retain every captured row and aggregate SHA-256. Its allowance remains closed at `4/4` attempts, `19954/19954` input, `21318/21318` output, reservations zero. There are zero new analysis attempts and zero QA allowance rows. Evidence and recovery instructions are outside Git in `/private/tmp/jobestimate-activation-resume-c7d0gs2d`; no customer contents were returned.
- **Configuration/access actually checked:** the branch-specific Preview public URL is the exact staging project and its public key matches an active key returned for that project. Anonymous REST reads of the normalized library and analysis ledger returned permission-denied `401 / 42501`; the known private bucket's metadata was hidden with `400 / NoSuchBucket`. These do not establish authenticated/foreign-owner application behavior. Primary QA is still unconfirmed; both designated QA identities and their metadata remain unchanged. Authenticated sign-ins, signed upload/resume/download, server-side protected-key verification and hosted native PDF/image processing remain pending.
- **Exact-body preflight:** `provider.ts` builds the existing generation body once. The private server-only gate requires the exact Vercel project/Preview/branch, staging URL, designated owner/project, isolated OpenAI project, four frozen original identities/roles and complete supplied text/images. Preview fails closed without valid configuration. The gate freezes the actual hosted body, counts its complete supported projection once, and checks its identities before sending that same body once. Model `gpt-6.1-sol`, strict schema, image data URLs/detail, 6,000-output-token ceiling, 60-second request timeout and zero retries remain unchanged. No public diagnostic/body-export route or synthetic runtime provider switch is added; ordinary production serialization remains unchanged.
- **Spending gate:** current [count billing documentation](https://help.openai.com/en/articles/4936856-understanding-and-counting-tokens) says the count request is free. Current [pricing](https://developers.openai.com/api/docs/pricing) supports charging every input token at the default 30-minute cache-write total of $2.50/M, output/reasoning at $10/M, and conservatively multiplying by `6 × 1.1 × 1.4 = 9.24` for documented speed, regional and possible Private Inference premiums. The entire counted input must be at most 190,000 tokens, below the existing reservation/long-context boundary; the maximum there is **$4.9434** including all 6,000 output tokens. This includes premiums without asserting they are active, assumes no cache discount, and rejects rather than truncates an over-limit request. It is a gate calculation, not actual usage or a final charge. The existing durable claim plus exactly one remaining owner attempt must enforce the cross-instance one-count/one-generation limit. A failed count consumes that claimed analysis attempt with zero generation usage; unknown generation retains its reservation. Neither outcome authorizes a retry.
- **Independent trial evidence:** only three newly constructed one-page Cedar PDFs and one authored condition JPEG were prepared at `/private/tmp/jobestimate-cedar-trial-1p150n0u/package` (four originals, 1,044,417 bytes). The separately frozen rubric precedes all originals and is not uploaded/model input: 290 wall / 120 ceiling sq ft; test direct cost $555, subtotal $666, tax $53.28, rounded total $719, included deposit $180, remaining $539. Unlocated-photo work stays unresolved. These are authored synthetic sources and independent test expectations, not recovered historical bytes or model results. Manifest SHA-256 is `38f93f5a0266b6162fc19ee8f89184518c4d699453f1efd025e6f8c16eafe795`; rubric SHA-256 is `3ebbd075a5d35ae8590050b028ae396f386c1b2e0be53cdbeefed03b6cbdd361`.
- **Provider isolation still awaiting secure credential entry:** a dedicated OpenAI project was created in the user's authenticated account: `proj_NJpR5Jw72siNnJIOkrb04n6k`, organization `org-E8RgVdZqPNzxQNGTlIabKi2T`, Global residency, default Standard tier, configured model allowed in its dashboard. Its new-key form is prepared for one-day expiration, $5 hard limit and Responses write only; creation/entry has not been performed by the agent. Only this Preview branch now has `OPENAI_PROJECT_ID`, `OPENAI_ORG_ID`, the exact source allowlist in `PROJECT_ANALYSIS_STAGING_TRIAL`, and a disabled Secret placeholder for `OPENAI_API_KEY`. Shared/production entries were not edited. The trial configuration was read back exactly. No token-count request, generation, allowance increase or live estimating result exists at this checkpoint.
- **Fresh validation:** the new gate and existing project-analysis suite passed **68/68**, zero failures/skips, with zero external transport attempts. Targeted ESLint on the three code/test paths passed with zero findings. The first normal TypeScript run found four missing `NODE_ENV` properties in new synthetic test fixtures; those fixtures were corrected without suppression. Final normal installed `tsc --noEmit --incremental false` passed before and after `npm run build`; the build passed. Synthetic child-only credentials and the existing network guard protected the checks; the five final build/typecheck processes recorded zero external attempts. Protected source/configuration/environment/dependency hashes remain unchanged; generated Next environment/build-info bytes were restored. Existing application lint findings remain historical limitations. Logs/final source identities are outside Git under `/private/tmp/jobestimate-staging-trial-gate-yabi7a` and `/private/tmp/jobestimate-activation-resume-d8se0fv5`. Offline transport/instruction tests establish neither future real-model compliance nor successful hosted estimating.

## Historical checkpoint — Protected staging activation corrections — 2026-12-07

Resumed at `e31ec40294e4b734d7d3539bd2b43ed66aec9308` on `codex/owner-identity-preview`, preserving all 21 existing changed/new paths. The user authorizes the reviewed route-export/Storage corrections, this accurate handoff update and ordinary checkpoint commit, followed by separately gated feature publication and one manual Vercel Preview deployment. The actual new commit SHA belongs in the closing report; it is not predicted here. The approved targets remain Supabase `aazacbrnkitvsjnlbrcy` / organization `eyojlkkvyshshpmfvmro` and Vercel project `prj_nUwsPWKpvWrFExHjOXwR45D3xRO8` / team `team_2VTZiMShoS0RUoiihLefsEll`, Preview branch `codex/owner-identity-preview`. Production, main, unrelated resources, existing records, credentials and the closed evaluation allowance remain protected.

- **Reviewed correction:** seven route implementations move into adjacent `handler.ts` modules, leaving HTTP handlers and supported Next.js configuration exports in `route.ts`. Independent AST comparison found all seven implementations and HTTP/configuration behavior unchanged. Generate only loses an unused helper's invalid route export. Test seams import the adjacent handlers; actual route-adapter tests retain their route imports. No entitlement behavior or TypeScript configuration is changed to suppress an error.
- **Corrected Storage conclusion:** the existing Plan Study policies are restrictive, not permissive. Do not apply the earlier proposed permissive-policy fix. The reviewed library transaction instead installs and validates dedicated restrictive `project_library_private_objects` / `project_library_private_bucket` guards before the new private bucket becomes available. It requires Storage RLS and rejects incompatible policy/bucket definitions without replacing existing Plan Study policies or unrelated grants. Readiness requires the exact guards and private 100 MiB bucket. Definition tests do not establish hosted policy enforcement.
- **Fresh executed validation on these exact sources:** the seven focused files recorded in `/private/tmp/jobestimate-activation-resume-c7d0gs2d/test-command-result.json` passed **72/72, zero failures/skips**; eight guarded processes recorded zero external attempts. Independent affected-lint comparison retained the same **108 errors / 20 warnings**, zero new or removed findings. All 19 route files have no invalid value exports. `git diff --check` passed.
- **Normal TypeScript and build now pass:** installed `node node_modules/typescript/bin/tsc --noEmit --incremental false` exited 0 before the build and again afterward; unchanged `npm run build` exited 0. This is a legitimate resolution of the historical TS2344 route-export failure, not a supplemental source check. Build child processes used staging URL plus synthetic credentials, telemetry disabled and a network guard permitting only loopback and Google font hosts; two npm-registry connection attempts were blocked. No provider/service operation was performed by these checks. Generated `next-env.d.ts` and build-info were restored byte-for-byte after validation. `.env.local`, homepage, dependency files, TypeScript configuration and Git configuration hashes remained unchanged. Logs are outside Git at `/private/tmp/jobestimate-activation-resume-d8se0fv5`.
- **Hosted evidence at this checkpoint:** read-only inspection confirmed the exact staging/Vercel target identifiers. The existing Safari dashboard reports staging Healthy. Primary QA `test12345@gmail.com` resolves to `bfda6584-99c0-4ddf-b5af-7e93a63e5b66`, is unconfirmed and has never signed in; its access has not been changed. The separately designated QA UUID is `d62cd3a9-0640-49a4-b0d7-a710ba7926d9`. New schema, hosted Storage/Auth/upload/processing enforcement, server-side credential verification, publication and manual Preview deployment are still pending at this commit checkpoint. Local build success does not establish deployed Linux packaging or successful estimating.
- **Trial gates remain closed:** use only the three one-page Cedar PDFs and one authored condition image, with independent expectations frozen before analysis. A dedicated staging OpenAI project/key, verified allowed usage and the exact immutable full request are prerequisites. Current official documentation says the Responses input-token-count request is free; no count or generation has run. At most one count and one generation are authorized, with no automatic/manual/fallback retries and a combined US$5 ceiling including all billable input/image/output/reasoning components. Preserve the historical closed evaluation allowance: attempts used/max 4, input used/max 19,954, output used/max 21,318, reservations zero. Only the designated staging owner's separately bounded new capacity may be granted after its gates pass; preserve all used counters and unknown reservations. Offline instruction tests and synthetic results do not establish future real-model compliance.

## Historical checkpoint — Retained AI package review → existing bid — 2026-11-16

Implemented locally from `062bda8f1bdb009a51708ef00431bd039f4969de` on `codex/owner-identity-preview`, with a clean starting tree/index. This task authorizes one ordinary local commit after acceptance; its actual SHA belongs in the closing report and is not predicted here. No push/deployment, hosted access/sign-in, customer data, live/paid provider work, allowance changes, dependency installation, SQL execution or build is authorized. Homepage, existing change-order authority/limits, local main `22a30b91c4152b953f6ada2a86ed56bf3ee37895` and Git configuration/upstream are preserved. Historical QA and restrictions below remain separate evidence.

### Delivered behavior

- The 3 MiB joint serialized inventory/text ceiling is replaced by normalized metadata/page-content storage, revision-pinned discovery (50 files/response), separate page metadata (100/response), and exact one-page content access. Responses/mutations are bounded to 512 KiB, rather than silently truncating or raising a whole-package ceiling. All records, historical versions, failures and processing states remain discoverable. Existing 10,000-record/25 GiB original, 16 MiB extracted-character and 10,000-prepared-page limits stay explicit.
- The existing bid workspace now connects the real owner-authenticated `/api/projects/[projectId]/analysis` route to the retained library, durable Supabase adapter and configured OpenAI SDK/`STUDY_MODEL` (`gpt-6.1-sol`). Requests send source identities only. The server retrieves relevant retained text, PDF page images and JPEG/PNG photos, cross-referencing up to four targets/eight context pages with up to four images/8 MiB image bytes/120 KB context JSON. PDF visual preparation reuses the strict renderer, including its 3 MiB original PDF bound/codecs; larger prepared text remains usable with explicit visual limitations. No OCR or arbitrary URL fetching is substituted. Decoder preparation shares the existing queue/owner lease and releases before provider work.
- The provider sends strict typed JSON-schema instructions, a 6,000-output-token cap, 60-second SDK timeout, zero automatic retries, `store:false`, no tools/temperature addition. All source content is untrusted project data. Conflicts require incompatible requirements for the same work/location/conditions; complementary specificity and unknown extent remain clarification questions. Missing references are not invented. Photos support observations/clues, never measured dimensions, room identities or repair areas. Printed visual plan annotations remain proposed model transcriptions, not calibrated measurements.
- Findings retain exact target/context identities, delivered text/image hashes and status, typed text/visual citations, explicit requirement/assumption/question/conflict/boundary/observation distinctions and finding/work relationships. Supported facts propose scope/locations/takeoff without retyping, then feed existing deterministic painting arithmetic and exact approved pricing-profile rules. No model prices/totals or second estimating engine were introduced. Separate batch quantity and cost approvals remain required; unsupported/unresolved work is excluded from those batch selections. Existing corrections, revisions, browser-only persistence and customer-safe snapshots/PDFs remain the workflow.
- Source-version-bound immutable attempts/results support cached reruns before decoding/calling, bounded explicit retry of a known failure (two attempts maximum), atomic reservation/known-usage settlement and retained unknown outcomes. The review-only SQL reuses the independently administered Plan Study allowance and adds a shared reservation guard across both ledgers; it grants no capacity/maxima/Estimate entitlement. Closed/missing capacity stops new calls. Historical GETs remain readable. The new read-only `verifyCurrent=1` gate checks every target/context prepared-content state/hash, including uncited or failed/empty dependencies, before saves/exports. Replacement or changed evidence clears affected working approvals; saved histories remain immutable.
- Uploaded/prepared/deterministic extraction/AI target analysis/limited/unresolved coverage remain separate. Context-only sources and processing copies are not counted as independently reviewed. A selected priced scope never establishes whole-package completeness. The existing change-order workflow retains its explicit agreed-baseline choice, unverified comparison disclosure, additive-only customer output and blocked unaccepted-bid/credit/mixed export limits. It does not gain automatic AI contract comparison in this task.

### Executed evidence and limitations

- Final focused command: `OFFLINE_GUARD_LOG=/private/tmp/jobestimate-full-workflow-ai-j3hJTM/final-focused-guard.jsonl node --import ./tests/helpers/offline-project-network-guard.mjs --experimental-strip-types --loader ./scripts/ts-extensionless-loader.mjs --test app/lib/project-library/project-library.test.ts app/lib/project-library/supabase-store.test.ts app/lib/project-analysis/project-analysis.test.ts app/lib/project-analysis/supabase-store.test.ts app/app/lib/automatic-bid.test.ts app/app/lib/automatic-bid-analysis.test.ts app/app/lib/automatic-bid-store.test.ts app/app/lib/source-linked-draft.test.ts app/app/lib/source-linked-draft-store.test.ts app/app/lib/customer-proposal.test.ts app/app/lib/project-change-order.test.ts`. **144 passed / 0 failed / 0 skipped**. A first regression run caught the old change-order test returning full prepared text under the new metadata-only response; the fixture now uses the paginated summary contract. Production change-order logic is unchanged. No broad suite/live tests were run.
- **17 focused actual-component browser checks passed** against the isolated loopback service with explicit synthetic owner/FS/ledger/estimate-storage dependencies, blocked external transport, actual HTTP/TUS/client/handlers, the real installed SDK serialization/strict response validation, existing equations/profile approvals and actual customer PDF renderer/Blob export. Synthetic SDK fetch responses contain authored source facts; they are not real-model results or finished estimate rows. No browser Auth/customer localStorage was accessed. Captured records are used only for reopening, not initial document-to-estimate proof.
- Freestyle Cedar plan + specification + addendum automatically proposed **290 walls / 120 ceiling sq ft**. Separate approvals produced **$866 total / $217 included deposit / $649 remaining**. A real immutable addendum replacement blocked stale export/cleared working approvals, then proposed **284/120**, yielding a new approved revision and snapshot at **$853/$213/$640**. Earlier revision/snapshot values remained unchanged. Image-only Elm printed annotations proposed **180/90**; an unlocated photo remained an unselected unresolved decision. Invalid output exposed the explicit one-time retry; attempt 2 stayed limited with a lower-wall question. Repeated reads reused the same result. A closed synthetic allowance blocked new work while history remained available. Owner switching cleared prior evidence; the existing change-order path/profile remained available.
- The initial authored text PDFs used a codec the retained strict visual renderer rejects. Their limited records and original versions remain retained. Compatible PDF exports were uploaded as distinct versions through real APIs. A QA tool's deep-object serialization also truncated a synthetic record capture; the real parser rejected it. The failed capture remains separately identified. A fresh source-to-estimate run captured full DOM text, passed the actual record parsers, reopened and preserved every saved record. This is not a customer-data-loss observation. A freshness-refresh/concurrent-edit race found during reopening was corrected; the final component reopening/export was repeated successfully with no record mutation.
- **Substantial actual workload:** 498 input files / 609,963,853 bytes, including 401 full-resolution authored JPEG construction/condition images and 112 readable PDF pages. Resume/duplicate/text-version exercises yielded **501 uploaded retained records / 636,013,356 bytes**, 498 prepared, one malformed PDF failed, one DWG unsupported and one old text version historical/pending. **6,522,492 prepared text characters** exceeded the old joint ceiling. Metadata-only inventory pages maxed at **45,898 bytes**; separate exact-content responses maxed at **77,274 bytes**. All image records were still pending visual analysis at that bulk checkpoint. Four compatible PDF replacements and a fifth addendum replacement are additional source-version exercises, outside those totals.
- Measured loopback workload: 501 TUS POSTs / 507 PATCHes / 1 HEAD / 598 preparation requests; three upload workers / max two observed overlapping server PATCHes; one expected interrupted-transfer 503 followed by HEAD/reselection of a 25,010,113-byte PNG and only remaining bytes transmitted. Upload 28.665 s, preparation/verification 35.265 s, total 64.336 s. Sampled client RSS 397,410,304 bytes / server 651,608,064 bytes. These are local observations, not hosted throughput/capacity promises.
- Final actual current-source proposal: **1 page / 3,871 bytes / SHA-256 `77253ed4d5f74e7423b05dae755f15497768c21f7552d385e9ba1e05076f64ca`**. Text, objects and rendered page were inspected: expected 284/120 scope and $853/$213/$640, no observed clipping/overlap, internal pricing/provenance fields, attachments or open action. Native save-dialog and historical T1 popup/print checks remain unverified. Existing renderer code is unchanged.
- Affected lint: installed ESLint on the 39 changed TS/TSX/MJS paths, **0 errors/warnings**. Normal installed `tsc --noEmit --incremental false` **fails (exit 2)** with the reproduced baseline `.next/dev/types/app/api/entitlement/route.ts(14,13)` TS2344 (`handleEntitlementPost` is not a permitted route export). It is not a passing normal typecheck. No entitlement/generated-type/tsconfig suppression was made. Homepage, dependencies, build-info and Git configuration hashes were checked against the starting checkpoint. No builds were run.
- Review-only SQL was source-reviewed/tested as definitions; **no PostgreSQL execution, hosted RLS/Auth/storage/allowance operation or Linux/deployed packaging is established**. The first minimum prerequisites are coordinated normalized-library/legacy-import setup and the attempt-ledger/shared-trigger definitions, then the intended private bucket/service-role/provider configuration and an independently authorized existing allowance. The previously closed hosted allowance was neither read nor changed. No automatic allowance increase or live call is authorized by this checkpoint. Real-model semantic accuracy and future instruction compliance remain unverified.

Evidence is outside Git at `/private/tmp/jobestimate-full-workflow-ai-j3hJTM`: `workload/bulk-result.json`, `browser-final-checks.json`, full browser/audit/parser captures, `final-analysis-audit.json`, focused/lint/normal-TypeScript logs, rendered/actual PDF and final source-identity/commit verification records. Final SDK service audit contains five controlled calls and seven durable synthetic attempts across two service processes; do not mislabel that as live usage or five lifetime attempts. The browser tab and task-owned server are closed after QA. Task-only source/statistics and committed identities are recorded in the closing report/external manifest, without self-referential predicted commit hashes.

## Historical checkpoint — Project intake, automatic bids and change drafts — 2026-11-15

Implemented the connected local workflow starting at `69e5f0ced0a249597ca4aaeaacc98f967629bf3e` on `codex/owner-identity-preview`. Local acceptance covers the bounded behavior described here; the hosted workflow remains inactive until separately authorized storage/schema setup and validation. One ordinary local checkpoint commit is authorized. Its actual SHA belongs in the closing report and is not predicted here. No push, merge or deployment is authorized.

**Current authorization supersedes the historical restrictions below for this task only.** Local code/tests, isolated synthetic HTTP/file transfers and preparation, review-only SQL/setup definitions, this handoff and the single local commit are permitted. Hosted access/sign-in, customer data, provider calls, allowance changes, dependency installation, schema execution, live resources and deployment remain outside scope. The approved homepage is unchanged. Local main remains `22a30b91c4152b953f6ada2a86ed56bf3ee37895`; Git configuration/upstream are preserved. Historical T1 and earlier acceptance limitations remain independent.

### Delivered contractor workflow

- `/app` starts with the selected project, **Prepare a Bid** and **Create a Change Order**, sharing **Project Files → Prepared Estimate → Decisions → Proposal**. Bulk/folder/ZIP intake is in that shared library. Switching actions preserves unsaved forms; switching projects closes that unsaved workspace. Project creation uses an owner-scoped checked append under a Web Lock. Existing records, manual corrections and the earlier generator remain accessible under secondary tools.
- Originals use the real private-storage adapter, not browser-only or cross-request temporary storage. Owner-authenticated metadata registers immutable file/version/hash identities, names, folders, duplicate flags and transfer sessions. Direct signed TUS upload sends bounded chunks without forwarding the owner bearer/service-role key to Storage. Reselection resumes the same original from Storage's confirmed offset. Uploaded, prepared, pending review, failed and unsupported states remain separate. Every prepared PDF page has its own result/limitation; preparation never marks the package substantively reviewed.
- Safe ZIP selection retains the archive and separately extracts supported members with their archive/folder paths, bounded expansion and no execution/path traversal. Unknown/executable selections stay visibly not uploaded. Originals and successful pages survive unrelated preparation failures and source replacement. New source versions retain historical records and never inherit old text/approvals.
- The first automatic slice reads **explicit printed painting schedules** from prepared source text. It supports applicable dimensions, explicit net wall/ceiling areas and paint-door counts, then matches exact approved surface/substrate/condition/coats/unit rules from a small versioned pricing profile. No default prices, photo-derived rooms, scale-based measurement, OCR, handwriting or model results are invented. Unknown extent, incompatible values, missing deductions/conditions/rates and unsupported content remain decisions; unaffected items can be saved only as a clearly partial draft.
- Quantities/evidence and direct costs require separate batch review. Each item retains its actual source/version/hash/page/quotation, equation and exact profile version/rule. Existing deterministic pricing and tax/deposit/rounding policies are reused. Identical preparation reopens its recorded draft instead of duplicating charges. Saved revisions/snapshots are append-only, owner/project scoped, checked browser-local writes with Web Locks; they are not cloud backup or tamper-proof agreement records.
- Fresh validated owner/project inventory is checked before preparation, estimate/proposal saving and before/after asynchronous PDF rendering. Cached props cannot reauthorize replaced sources. Source changes clear affected working approvals and require replacement/reconfirmation/new revision while preserving historical calculations. The secondary manual editor now uses the same project-source save/export gate. The last manual-save gate was source-reviewed and type/lint checked, not separately exercised in the browser.
- The customer allowlist/actual PDF renderer is reused. Internal costs/rates, markup, hashes, source diagnostics and approval metadata are not copied into customer output. All three legacy customer-PDF controls are disabled with an explanation and their shared handler blocks before template/popup work. The historical template is retained for its separate audit; existing records remain accessible. The earlier provider-backed generator still opens with Change Order intent and an explicit comparison-unverified warning; opening does not call a provider. Its generation/comparison behavior was source-traced, not executed.
- Change drafts accept a description/pasted GC request and references to the same project files/profile. The contractor explicitly chooses no agreed baseline, an unaccepted bid or the exact revision designated as agreed scope. Latest does not imply accepted. Additions, deductions/credits, already-included work and unclear responsibility remain distinct; edits clear approvals. Proposed changes never alter original estimates, agreements, invoices, approvals or issued totals. Reviewed additions can export a **PROPOSED CHANGE ORDER DRAFT** with explicit unverified-baseline wording when applicable. Unaccepted-bid and credit/mixed customer exports are specifically blocked. Negative/mixed internal comparisons remain usable; historical contract unit selling prices are not reconstructed automatically.

### Executed local acceptance evidence

- **116 focused tests passed, 0 failed/skipped.** Exact final command: `OFFLINE_GUARD_LOG=/private/tmp/jobestimate-full-workflow-UQlKnU/acceptance-tests-guard.jsonl node --import ./tests/helpers/offline-project-network-guard.mjs --experimental-strip-types --loader ./scripts/ts-extensionless-loader.mjs --test app/lib/project-library/project-library.test.ts app/app/lib/automatic-bid.test.ts app/app/lib/automatic-bid-store.test.ts app/app/lib/project-change-order.test.ts app/app/lib/source-linked-draft.test.ts app/app/lib/source-linked-draft-store.test.ts app/app/lib/customer-proposal.test.ts app/app/lib/customer-proposal-store.test.ts app/app/lib/customer-proposal-render.test.ts app/app/lib/local-persistence.test.ts`. This includes owner/path/type/ZIP/TUS/CAS/budget/queue, actual source-to-quantity/pricing, exceptions, approval/revision, store and existing proposal/renderer regressions. No live tests or broad provider suite was run.
- **24/24 actual-component browser checks passed** with synthetic owner dependencies, injected memory estimate storage, real Web Locks, real HTTP transfers/filesystem originals and the real client/handlers/components. No actual Auth/customer localStorage was accessed. Checks covered native bulk/folder/ZIP intake, owner/project isolation, source-derived takeoff, partial readiness, batch quantity/cost review, immutable revisions, source replacement without manual refresh, recovery, identical reruns, safe preview/Blob PDFs, both change-order baseline boundaries, credit comparison and action-state preservation. Final browser transport/CSP/error/console records were clear. This browser record predates the final narrow legacy-control/manual-save additions and joint-limit label; those received source review and affected checks rather than a claimed browser rerun.
- **Independently expected connected figures:** actual synthetic PDF text produced Room 101 walls/ceiling `290/120 sq ft` and Room 102 `440/180 sq ft`. Explicit synthetic approved costs and existing policies produced `$2,175 total / $544 included deposit / $1,631 remaining`. Room 103 missing extent/ceiling scope remained two decisions and blocked a complete proposal. The request `Room 101 | Add paint walls 100 sqft; substrate: drywall; condition: repaint; coats: 2` produced a `$207` additive change draft with no agreed baseline and no deposit. An explicitly designated synthetic baseline/credit case showed `−$104` proposed difference and `$2,071` comparison without rewriting the `$2,175` baseline; credit PDF stayed blocked. These are authored synthetic expectations/execution, not captured model results or real agreements.
- **Actual PDFs inspected:** browser source-v2 bid is 1 page / 4,245 bytes / SHA-256 `1e5a340a516754c85603680995db53da486166cf632363c0a96d8e8b936353de`; browser request change draft is 1 page / 4,077 bytes / SHA-256 `9ceaad6ffb944a992c12dbf2c1a9fe53111ed3cb27df99484809086d365207ca`. Extracted text/metadata/objects and every rendered page were inspected; expected scope/totals/baseline disclosure were present with no observed clipping, overlap, private fields, attachment, form or script. The earlier browser bid-v1 Blob was 4,246 bytes and remains separately identified; it is not the final source-v2 artifact. A separate domain-only change PDF was also inspected, but is not evidence for the browser request's `$207` output. Native save-dialog completion and historical T1 popup/print-window cases are not established.
- **Final real bulk workload:** 412 input files / 602,696,000 bytes, including 400 distinct authored construction-scene JPEGs at 2048×1536 or 1536×2048 and 107 readable PDF pages across nine valid PDFs plus one deliberately malformed PDF. Dense documents include 32 vector drawing sheets with image references, 40 specification pages, 20 roster/table pages, four raster sheets and 11 focused pages. These are substantial generated images/documents, not tiny/repeated placeholder files, real photographs or image-interpretation evidence.
- **Final retained result:** resume PNG, duplicate source record and text revision checks yielded 415 uploaded records / 629,241,279 original bytes; 412 prepared, one malformed PDF failed, one DWG unsupported, one old text revision historical/pending. All 107 readable PDF pages were prepared; all 402 image records remain pending visual review. Inventory compact UTF-8 JSON measured 833,554 bytes. Failed/unsupported originals remain retained. Separate browser ZIP/folder cases are not silently added to these bulk counts.
- **Measured recovery/resources:** deliberately interrupted a real 25,010,113-byte PNG after a confirmed 6 MiB chunk (expected 503), constructed a new client/reselected bytes, issued HEAD and transmitted only the remaining bytes. Duplicates/revisions and foreign-owner/path rejections passed. Final frozen-source workload made 415 TUS POSTs, 421 PATCHes, one HEAD and 512 preparation calls; 629,241,279 bytes actually received. Upload workers peaked at three; sampled overlapping server PATCH handlers peaked at one in this run. Decoder queue is serialized. Upload phase 2.931 s, preparation 14.120 s, total 17.200 s on loopback. Sampled RSS client/server 548,601,856 / 660,668,416 bytes (523.19/630.06 MiB); OS-reported process high-water RSS 526.20/641.70 MiB. Client CPU user/system 3.788/0.437 s; service 21.205/1.829 s. These observations do not prove hosted throughput/capacity, mobile behavior, decoder hard timeouts or power-loss/crash-atomic resume.
- **Final affected lint:** 35 other changed/new JS/TS paths passed with zero errors/warnings. The two older UI files were compared against their exact HEAD contents using installed ESLint: `app/app/page.tsx` remains 16 errors/39 warnings; `PricingSummarySection.tsx` remains seven errors/zero warnings, with identical normalized findings. This is not clean whole-application lint. Four additional executed actual-handler/actual-component server-render checks passed for legacy-export containment/default component behavior; these were not browser checks. Synthetic generator AST parsing passed.
- **Normal TypeScript:** guarded invocation of installed `typescript/bin/tsc --noEmit --incremental false` (the same compiler/options as `npx tsc --noEmit --incremental false`) exited **2**, with only the reproduced TS2344 at `.next/dev/types/app/api/entitlement/route.ts:14` involving extra `handleEntitlementPost`. This is a failed normal check, not a pass; no new implementation diagnostic was reported. Entitlement/generated types/TypeScript configuration/build info are unchanged. No build was run.
- **Evidence hygiene:** final frozen-source bulk run repeated after the inventory-budget/runtime-resource correction. Initial harness bootstrap attempts failed on guard-template escaping/charset and were corrected; they are not counted as passed browser checks. Initial scratch PDF import/test expectation problems were corrected and preserved in earlier logs. Final recorded 42 Node guard logs / 103 process records contained zero external attempts; actual browser audit records were separately clear. Owned isolated services/tabs were stopped; the user's running preview was not restarted or changed.

### Limits, minimum setup and retained evidence

- `database/project-library-v1.sql` is **review-only and unexecuted**. Hosted activation requires separately approved private bucket/metadata/CAS/lease setup, correct server-only configuration, Storage CORS/TUS/token/expiry checks, actual owner/RLS/Auth verification and capacity validation. Production never selects the local test store and fails visibly when unconfigured. No provider, hosted account, allowance, entitlement or live record was used/changed.
- Joint limits: 10,000 historical/current records, 25 GiB reserved originals/project, 100 MiB/file, **3 MiB compact whole-inventory metadata**, three upload workers, one decoder/process plus production owner-wide lease. ZIP: 2,000 entries/256 MiB expanded/100× ratio. PDF: 1,000 pages/file, 10,000 prepared page records/project, 80,000 text characters/page and 16 MiB aggregate extracted characters, subject to the smaller metadata ceiling. Larger/denser inventory needs pagination; 10,000 full-text-file capacity is not claimed. Images: 60 MP decode bound, retained original and processing copy up to 1,600 px long side. Unsupported/oversized content fails visibly without inventing review. Font/worker tracing for the new API was added to `next.config.ts`; production build/Linux packaging remain unverified.
- Manual corrections, scope decisions, quantity/cost review, pricing-profile approval/versioning, customer wording and explicit agreement designation remain contractor responsibilities. OCR/vision/scale measurement, arbitrary layouts/unsupported formats, comprehensive automated package interpretation, credit/mixed safe PDFs, cloud backup of estimate/profile/snapshot records, actual Auth/model/real-project/mobile and hosted performance are not established. Offline deterministic checks do not establish future real-model compliance.
- Source/setup/reproduction detail: `docs/project-estimating-workflow-v1.md`, `docs/project-library-v1.md` and the four `tests/helpers/*project*`/network-guard helpers. Bulky originals and validation/PDF artifacts are outside Git at `/private/tmp/jobestimate-full-workflow-UQlKnU` (temporary; may disappear on reboot). Reports include `bulk-result.json`, `final-inventory.json`, `browser-workflow-results.json`, `pdf-inspection.json`, `acceptance-tests.txt`, `acceptance-tsc-final.txt`, lint comparisons and guard summaries. Final source SHA-256/Git identities are recorded outside Git before staging; the closing report records the actual committed identities and status. Do not amend after the checkpoint merely to insert its SHA.

## Historical checkpoint — Customer Proposal V1 acceptance — 2026-11-09

Customer-Safe Proposal Preview and PDF V1 passed the bounded local acceptance review, including the narrow allowance/payment-wording clarification below. This checkpoint starts at `619efb714ce1c8059559bccd7b4b2b1dbf02e15e` on `codex/owner-identity-preview` and includes the 14 reviewed implementation paths plus this handoff. The authorized ordinary commit message is `Add customer-safe proposal previews and PDF export`. Its final SHA and publication result belong in the closing report; neither is predicted here.

**Current authorization supersedes historical phase restrictions below.** This checkpoint permits the reviewed local proposal preview/PDF workflow, this handoff update, one ordinary local commit and one exact feature-branch push after live ancestry and deployment-safeguard checks. It does not authorize another feature, a main merge, deployment, setting change, hosted customer-data access, sign-in, provider call, upload, preparation, allowance change, SQL or dependency installation. Preserve the approved homepage at `app/page.tsx` and all legacy workflows/data. Do not amend this file after committing merely to record publication.

### Connected workflow and customer-data boundary

- In `/app`, open **Internal estimate drafts**, select a job and saved browser revision, use the existing source checks/replacement/reconfirmation controls as needed, then open **Customer proposal preview and PDF**. Review proposal-specific company/customer/project details, date/reference, explicit included scope/exclusions and entered clarifications/allowances/schedule/terms; acknowledge review; create and save a checked snapshot; preview; export a local PDF.
- Snapshots bind the exact owner, job, draft and saved estimate revision. Scope, confirmed quantities, exclusions and aggregate selling-price calculations come from that revision. No new Rate Card read, AI generation, repricing or invented per-item selling-price allocation occurs. Unsaved estimate changes cannot be used under an older revision. Source freshness can be rechecked without rewriting a historical calculation; changed inputs/evidence require reconfirmation and a new estimate revision.
- Readiness blocks unpriced/unresolved quoted work, missing quantity or direct-cost approval, relevant stale/unverified evidence and mismatched scope/pricing/bindings. Existing evidence replacement and reconfirmation remain usable. Limited Study coverage and document limitations remain visible to the contractor; readiness does not establish complete plan-package review.
- The strict customer allowlist contains reviewed company/customer/project details, scope/exclusions, entered text and aggregate selling-price/tax/rounding/total/deposit/remaining amounts. Internal costs, rates, markup/margin, approval metadata, raw Study answers, hashes and diagnostics are not copied. Binding metadata is outside `snapshot.customer`; both escaped HTML and PDF receive that same safe model. No hidden internal estimate, attachment or metadata copy is embedded.
- Proposal wording edits clear the active preview, saved/read-back association and review acknowledgment. A new snapshot is required to export the edits. Reopening an older snapshot restores its recorded wording and requires review/readiness again; it does not mark it current, signed, sent or issued.
- **Allowance/payment wording:** free text has no arithmetic effect. Describe allowances already reflected in the saved estimate; a change to quoted scope, price or requested deposit requires revising and saving the estimate first. The contractor must reconcile entered terms with the recorded summary. The app does not detect every contradiction or redact confidential wording manually entered into customer-facing fields. A requested deposit is included in the total and is not evidence of payment.
- Proposal snapshots are append-only in a dedicated owner-scoped browser-local collection, using the existing checked write/read-back boundary and Web Locks. Save/read-back/locking failures are visible and do not create a false saved/exportable state. Later profile edits do not rewrite snapshots. Storage is not cloud backup or tamper-proof archival storage. No legacy sending, public approval, signature, invoice or issuance path is used.

### Acceptance evidence and remaining limits

- **Reused after exact identity verification:** all 14 starting implementation files matched the completion report's SHA-256 values. The unchanged domain/store/renderer/fixtures retain 67/67 focused tests, 24/24 final actual-component browser assertions, clean non-page affected lint and zero recorded external transport/browser policy/error events. The original test correction and browser precondition retest remain described in the retained validation record; initial unsuccessful attempts are not relabeled as passes.
- **Executed for this acceptance:** read the complete 14-file implementation and mappings, independently reviewed domain/store and renderer/artifacts, clarified the component's allowance/payment and manual-wording guidance only, reran affected component ESLint (exit 0), and ran eight focused actual-component browser assertions (8/8). The new checks covered commercial text with fixed recorded totals, edit invalidation, immutable old/new snapshots, historical reopen/review reset, the rendered guidance, customer privacy and preservation/transport. They used synthetic dependencies/memory storage, real browser Web Locks and blocked external transport; no real localStorage/Auth/customer state was accessed. No CSP violations, browser errors, console warnings/errors, outgoing Node connections or unexpected dependency requests occurred. The isolated harness/tab were stopped; the user's preview was untouched.
- **Actual retained PDFs re-inspected:** the 1-page, 3,974-byte short PDF matches the captured real browser Blob (SHA-256 `88d006e658d5877074cd2727fa3b84ef087bc05daaf99e38002e0f812c1f5571`). The distinct synthetic 5-page, 14,345-byte stress PDF has SHA-256 `82931c507a231e726e10c1dc6c815869e0ce3f748961b7b0ca7c0f559e8cf9e6`. Extracted text and every rendered page preserve all long scope/exclusion/end markers, continuation headings and the grouped summary, with no observed body clipping/overlap or internal disclosure. Literal expected total/deposit/remaining are $2,268/$567/$1,701. Renderer and artifact inputs are unchanged, so regeneration was not repeated for contractor-only guidance. Artifacts remain outside Git in `/private/tmp/jobestimate-customer-proposal-wQJ6Sa`; acceptance records are in `/private/tmp/jobestimate-proposal-acceptance-Omi4MT`.
- **Normal TypeScript rerun:** `tsc --noEmit --incremental false` exited 2 with only the existing TS2344 at `.next/dev/types/app/api/entitlement/route.ts:14` for the extra `handleEntitlementPost` export. This is a failed normal check, not a pass. No new implementation diagnostic, entitlement/generated-type/config change or suppression was introduced. **Workspace lint reused:** `/app` still has the same 16 errors and 39 warnings as its checkpoint, with identical normalized findings; whole-app lint is not clean.
- **Storage/font limits:** saving requires browser Web Locks and available checked local storage. PDF uses installed Helvetica/WinAnsi; unsupported glyphs fail visibly with the field identified, no partial download and no snapshot mutation. Logos are not copied. PDF export has a 500-page visible failure limit. A prepared download does not prove that the user completed a native save dialog.
- **Outstanding:** real-project, actual Auth, mobile-browser and production validation; real-model behavior is not established by synthetic checks. Historical T1 popup/print-window cases remain separate and open. The next proving step is a separately authorized, bounded real-project trial: one explicitly selected saved estimate revision, contractor review of its scope/pricing/terms, then comparison of its saved customer preview and local PDF. Do not initiate that trial from this checkpoint or imply that provider/allowance/customer-data access is authorized.
- **Publication safeguard observed read-only for this checkpoint:** the existing authenticated Vercel dashboard identifies `jobestimatepro` connected to `calikid827-ai/JobEstimate-Pro`, Preview branch tracking `Disabled`, Production tracking `main`, zero custom environments and no deploy hooks. No setting was changed or sign-in/deployment initiated. Inspected repository/worktree contains no deployment workflow definitions or active local Git hooks. This supports publication under the observed configuration; it does not prevent later settings changes or manual deployments.
- **Git boundary:** local main is `22a30b91c4152b953f6ada2a86ed56bf3ee37895`; live remote main at acceptance preflight is `1db694c87d252a3599be390ce07d1bbdfdfe09b3`. The live feature tip is the starting `619efb714ce1c8059559bccd7b4b2b1dbf02e15e`. Preserve local/remote main, Git configuration and the intentionally absent upstream. Stage exactly the 14 implementation files plus `HANDOFF.md`; commit without bypassing hooks; publish only the verified final full SHA to `refs/heads/codex/owner-identity-preview` with `--no-follow-tags` after all gates pass. No publication success is asserted here.

## Historical homepage checkpoint — 2026-11-09

The accepted Source-Linked Estimate Draft V1 implementation is committed as `49fb91bc49ea2267f4e22dfed57f586155ef2adc` (`Connect Plan Study to source-linked estimate drafts`), with direct parent `5768eccc54c8e6b4b78ad0e3c1cc2cfa6bf6df27`. This handoff accompanies the approved homepage/documentation checkpoint above that estimator commit; it does not predict its own future commit SHA.

| Item | Current checkpoint |
|---|---|
| Repository / branch | `calikid827-ai/JobEstimate-Pro` / `codex/owner-identity-preview` |
| Accepted estimator | Source-linked internal drafts reachable in `/app`; 13 implementation/test files, 2,223 insertions / 6 deletions in `49fb91b` |
| Homepage | User-approved navy/blue-and-white redesign; existing `/app` navigation retained; advanced connected plan-to-proposal capabilities explicitly labeled as in development |
| Additional commit authorized | `Refresh homepage and update estimating workflow handoff`; only `app/page.tsx` and `HANDOFF.md` |
| Publication | Not asserted here. A feature-branch push is authorized only after live ancestry checks and current authoritative configuration establish that it will not trigger an automatic deployment. Report the actual outcome in the closing session; do not amend this file after committing merely to record a push. |
| Main branches | Local main was `22a30b91c4152b953f6ada2a86ed56bf3ee37895`; live remote main was `1db694c87d252a3599be390ce07d1bbdfdfe09b3` at this checkpoint's preflight. Preserve both independently. |

**Current authorization takes precedence over historical instructions below.** Dylan explicitly authorized committing the previously protected homepage and handoff edits in this checkpoint. Earlier directions to leave those files unstaged/uncommitted are historical restrictions for earlier tasks, not a prohibition on this authorized two-file commit. No redesign, additional feature, customer-proposal phase, main-branch merge, deployment or deployment-setting change is authorized.

### Accepted internal draft workflow and boundaries

- Choose an existing job, create or reopen an internal draft, explicitly select Study findings and saved answers or enter contractor-written scope, confirm scope/quantity, separately approve direct costs, review deterministic pricing, and save a new browser revision. Existing Study viewing remains available without choosing a job or creating a draft; this milestone adds no job-management system.
- Retain exact finding, answer, citation, attempt and source-version/hash identities with the selected evidence. Imported findings begin unresolved; Study answers do not approve quantities or company costs. Contractor-written scope remains labeled as contractor input.
- Reopening retains historical calculations while the working copy checks source freshness. A changed selected answer can be explicitly replaced on the exact existing working item, preserving its identity and entered inputs while clearing both approvals and requiring confirmation again. Ordinary duplicate imports remain rejected. Earlier saved revisions remain unchanged.
- Saving is owner/job scoped, append-only through checked writes and readback, and requires browser Web Locks. Storage or locking failure is visible and leaves the working draft unsaved. Browser-local records are not cloud backup or a tamper-proof issued-document archive.
- These drafts do not enter legacy generated-result/history, customer PDF, approval-link, invoice or sending paths. This milestone does not fix the separate disclosure, stale-approval or other historical audit findings below. No automatic measured takeoff or AI repricing authority was added.

### Validation provenance and open limits

- **Accepted estimator results [PREVIOUSLY-RUN; not rerun for the homepage checkpoint]:** the original focused suite passed 76/76. The final acceptance correction's affected domain suite passed 23/23 in normal mode and the same 23/23 in installed Zod interpreter mode. Final actual-component browser acceptance passed 15/15 with synthetic dependencies and blocked transport, including evidence replacement, immutable historical revisions and both queued-save regressions. Its final guard record had zero CSP events, browser transport attempts, Node outgoing connections or browser errors.
- **Historical browser limitation:** the earlier broad no-guard-events assertion failed on a CSP event without source context. It remains unattributed retrospectively. A later instrumented diagnostic traced its own fresh event to the installed Zod `Function` capability probe; configuring the isolated harness's supported interpreter mode resolved that fresh harness violation without weakening CSP or transport protection. Do not relabel the earlier run as a complete pass.
- **Normal TypeScript [PREVIOUSLY-RUN]:** `tsc --noEmit --incremental false` failed with the known TS2344 diagnostic at `.next/dev/types/app/api/entitlement/route.ts:14`, involving the extra `handleEntitlementPost` export. The acceptance run reported no new implementation diagnostics. No entitlement route, generated types or TypeScript configuration was changed to suppress it. This is not a passing normal typecheck.
- **Workspace lint [PREVIOUSLY-RUN]:** `/app` retained the same 16 errors and 39 warnings as its baseline. Targeted non-page estimator lint passed. Do not describe whole-application lint as clean.
- **Homepage checks [EXECUTED for this checkpoint]:** installed ESLint initially found five unescaped JSX apostrophes. Escaping those text nodes preserved their visible wording; the final targeted homepage lint passed with zero errors/warnings, and the installed TypeScript TSX parser reported zero syntax diagnostics. Parsing is not a typecheck or build. The accepted estimator suite was not repeated for this homepage commit.
- Synthetic acceptance does not establish real-project, real-model, actual Auth, PDF, mobile-browser or production behavior. The historical T1 browser/PDF cases below remain open; internal-draft browser checks do not close them. No new hosted customer-data access, sign-in, provider calls, uploads, document preparation, allowance changes, SQL, dependency installation or builds are part of this checkpoint.

## Historical repository state when this handoff was written — 2026-10-26

| Item | Value |
|---|---|
| Repo | `/Users/dylansmith/scopeguard` (remote `origin` = `github.com/calikid827-ai/JobEstimate-Pro`) |
| Branch | `codex/owner-identity-preview` |
| HEAD | `4dbbc9a811467bc330179b9171b6788ad7f97b1e` ("Render Plan Study text with bundled PDF fonts", 2026-10-25) |
| Working tree | No tracked changes. Untracked: `AUDIT_REPORT.md`, `HANDOFF.md` |
| Written / updated | 2026-10-26 |
| Inputs | `AUDIT_REPORT.md` (read-only audit at the same HEAD) and direct reads of current source |

**Before starting any task:** verify the actual branch and HEAD against the applicable current task checkpoint, and record differences rather than restoring an older state. The table above is historical. Do not edit `AUDIT_REPORT.md`.

## Evidence labels

Keep these apart in every report back.

- **[SOURCE-CONFIRMED]** — re-read in the source at the HEAD above while writing or updating this handoff.
- **[PREVIOUSLY-RUN]** — a command result reported in `AUDIT_REPORT.md`: typecheck pass, 1,148/1,148 non-live tests, lint 223 errors / 1,633 warnings and the per-file counts, `npm audit` 19 vulnerabilities, the invoice-builder run, and local Node v25.9.0. Not re-run for this handoff.
- **[AUDIT-ONLY]** — a finding stated in `AUDIT_REPORT.md` that was not re-read for this handoff.
- **[UNVERIFIED-PRODUCTION]** — depends on the production database, Stripe, Vercel, real plan sets, or live model calls. Nobody has checked it.
- **[INFERRED]** — reasoning that has not been confirmed. Use it sparingly and say why.

## Global rules for every task

- Work only in the files the task allows. No refactors, renames, or "while I'm here" fixes.
- **HANDOFF.md:** any task may update its own row in the Status table and append one entry to the Log. Any other edit to this file needs Dylan to ask for it.
- No commits, pushes, branch changes, resets, stashes, amends, or `git add` unless Dylan asks in that moment.
- No deployments, migrations, SQL, or changes in Supabase, Stripe, or Vercel.
- No paid model calls. Tests use synthetic or locally generated fixtures and mocked clients. No production customer data.
- Do not invent prices, quantities, model outputs, or test results. If you didn't run it, it's unverified.
- The TypeScript check is always `npx tsc --noEmit --incremental false`. `tsconfig.json` sets `"incremental": true`, so a bare `tsc --noEmit` rewrites `tsconfig.tsbuildinfo`.
- Pass test files to the runner as explicit arguments. The audit's first test run executed 0 tests because zsh did not split a file list held in a variable.
- Leave the diff uncommitted and report:
  - files changed;
  - `git status --short`;
  - `git diff --stat`;
  - commands run, with exact results;
  - anything left unverified.
- Keep independent policies independent: markup, tax, deposit, rounding, minimums, profit targets, evidence authority.

---

## Status

These audit-task rows retain their historical task status and evidence; old publication statements describe those recorded checkpoints. Use the active checkpoint above and the closing session report for current authorization and publication state.

| Task | Title | Status |
|---|---|---|
| T1 | D-01: approval-signature validation and safe PDF image rendering | **Committed locally:** `3bd36cc36bb77dc3c72f93e2a7ac2389d568260a` (docs in `538b91c`). Decisions 1-3 accepted; independent source review found no blocking issues. **Browser/PDF cases still unverified.** First attempt: browser policy blocked localhost controls. Second attempt (2026-10-26): the Claude built-in browser pane blocked the app's PDF popup, including on Dylan's own click. A manual Chrome checklist is prepared; awaiting Dylan's observations. No push or deployment |
| T2a | D-02: debug-header containment | Ready to scope; one decision (4) |
| T2b | D-02: quota and replay guarantee | Blocked on verified RPC semantics (R1) and decision 5 |
| T3 | D-14: server-owned approval timestamps | Not started; decision 6 |
| T4 | D-03 + D-15: approval revisions and link lifecycle | Not started; needs schema (R1) and decision 7 |
| T5 | D-05: invoice line-item reconciliation | Not started; decision 8 (with T7) |
| T6a | D-06: contain unconfirmed plan-quantity influence on pricing | Not started; decisions 9-10 |
| T6b | Confirmed-quantity pricing authority (new capability) | Not started; needs a product decision (11). Starts only after T6a |
| T7 | D-04 (+ D-21): customer-document disclosure policy | Not started; needs Dylan's policy (8) |
| R1 | Production RLS / permissions / API exposure (catalog reads only) | Needs separate production authorization (12) |

---

## T1 — D-01: Approval-signature validation and safe PDF image rendering

T1 fixes the signature injection and the unescaped logo attribute in the PDF. Nothing else.

### Problem [SOURCE-CONFIRMED]

1. **Approve endpoint.** `app/api/approvals/[token]/approve/route.ts` ~132-141 accepts any non-empty string as `signatureDataUrl` and stores it **trimmed** (~133) in `proposal_approvals.signature_data_url` (~183-188).
2. **Status endpoint.** `app/api/approvals/status/route.ts` ~109 returns the stored value to the verified owner unchanged.
3. **Approval sync.** `app/app/page.tsx` ~6452-6455 copies the server string verbatim into the local saved estimate. If the server value is not a string, it keeps the local value.
4. **History load.** `page.tsx` ~7295 normalizes loaded history with `signatureDataUrl: value ? String(value) : undefined`.
5. **Signature in the PDF.** `downloadPDF()` (starts ~7536) reads `const approvedSignature = approval?.signatureDataUrl?.trim() || ""` (~7561). It writes that value **unescaped** at ~8398 (`<img src="${approvedSignature}" ...>`), inside the approved branch of the Customer Approval block, via `win.document.write` (~7974) on `window.open("", ...)` (~7573).
   - That popup shares the app's origin.
   - The Supabase session is stored in localStorage (`app/app/lib/owner-session.ts` ~288, ~294).
6. **Logo in the PDF.** The same function writes `companyLogo` (`companyProfile.logo || ""`, ~7549) unescaped at ~8228.
   - The logo comes from `<input type="file" accept="image/*">` (~14283), read with `readAsDataURL` (~14295).
   - There is no type or size check.
7. **Existing escaper.** An `esc()` helper already exists inside `downloadPDF()` (~7580), but neither attribute uses it.
8. **Legitimate signatures.** They come from `react-signature-canvas` on a 640×180 canvas (`app/approve/[id]/page.tsx` ~355-366) via `getTrimmedCanvas().toDataURL("image/png")` (~165-167). A legitimate signature is always a PNG data URL with no surrounding whitespace.

**Not affected:**
- `downloadInvoicePDF()` (~8459) has no `<img>`.
- React JSX `<img src={...}>` on the public approve page (~316) and in the logo preview (~14301) is attribute-escaped by React.
- The status, sync, and history-load code above is the only path a stored signature takes on the owner side. `downloadPDF()` is the only HTML sink.

### Signature state model (one definition for every stage)

A stored signature value is in exactly one state. One pure classifier decides it.

| State | Stored value | PDF for an **approved** estimate |
|---|---|---|
| `valid` | A string that passes `isSafePngSignatureDataUrl` **exactly as stored**, with no trimming or normalizing. | The existing "Customer Signature" label and an `<img>` whose attributes are escaped. |
| `unreadable` | Any other present value: <br>• a string that isn't blank but fails validation (malicious markup, a non-PNG image, surrounding whitespace, bad base64, over a cap); <br>• any non-string value other than `null` / `undefined`. | The "Customer Signature" label plus static text `SIGNATURE_UNREADABLE_TEXT` (proposed: "Signature on file could not be displayed"). No `<img>`. The stored value never appears in the output. |
| `absent` | `undefined`, `null`, or a string that is empty after trimming. | The existing blank signature/date lines (`approvalGrid`), exactly as today. |

For a **pending** (not approved) estimate, nothing changes: the PDF shows blank lines and the signature value is ignored. "Approved by" / "Approved on" output is unchanged in every state.

### End-to-end handling

| Stage | Location | T1 change | Reason |
|---|---|---|---|
| Write | `approve/route.ts` | Validate the raw body value. Reject anything not `valid` with 400 before any DB call. | Stops new bad values at the source. |
| Server read | `status/route.ts` ~109 | **None.** It still returns the stored value as-is. | Filtering here would turn `unreadable` into `absent` before the client sees it. Carrying a separate state would need new response, type, and persistence fields, which is outside T1. The response goes only to the verified owner and is handled as inert data. |
| Sync | `page.tsx` ~6452-6455 | Replace the inline expression with `pickSyncedSignatureDataUrl(serverValue, localValue)`. **Behavior identical** to today: a server string wins verbatim, otherwise the local value is kept. | Lets the post-sync behavior be tested against the real rule without changing it. |
| Persistence | localStorage; load normalization ~7295 | **None.** | No migration, trimming, or deletion. The raw value survives as a string. |
| Render | `page.tsx` ~7561 and ~8390-8416 | `approvedSignature` keeps the raw stored value: drop `.trim()` and `\|\| ""`, and type it as `unknown` or `string \| undefined`. The inner signature ternary is replaced by `renderCustomerSignatureBlockHtml(classifyStoredSignature(approvedSignature))`. | Validation must see exactly what was stored. The three-way choice lives in one tested function. |

**Consistency rules:**
- T1 never rewrites, trims, or deletes a stored signature.
- Because the raw value survives write → status → sync → persistence, the renderer can always tell `unreadable` apart from `absent`.
- A signature becomes HTML only inside the extracted renderer, and only in the `valid` state.

**Known, documented consequences:**
- Today's sync rule is "server string wins". So an `unreadable` server value replaces a `valid` local copy. T1 keeps that rule, and a test pins it.
- A stored value with leading or trailing whitespace used to be trimmed and displayed. It now classifies as `unreadable`. Values the current server stored were already trimmed (~133), and canvas output has no whitespace, so legitimate data is unaffected. [INFERRED: no legitimate whitespace-wrapped signatures exist in the field.]
- An already-approved link that receives a non-`valid` signature now gets 400 instead of the idempotent 200. The real approve page always sends a canvas PNG.

### Parameters — accepted 2026-10-26 (decisions 1-3)

The structural rules are settled: exact prefix, strict base64, size checked before decoding, magic bytes, the `IHDR` check. **The values below were proposed and Dylan accepted them for T1 on 2026-10-26.** They are named exported constants in one place, so a later change touches only the constants and their matching fixtures.

| Constant (proposed) | Proposed value |
|---|---|
| `SIGNATURE_MAX_ENCODED_CHARS` | 400,000 |
| `SIGNATURE_MIN_DECODED_BYTES` / `SIGNATURE_MAX_DECODED_BYTES` | 67 / 300,000 |
| `SIGNATURE_MAX_DIMENSION_PX` | 4,000 (each side) |
| `LOGO_ALLOWED_MIME_TYPES` | `image/png`, `image/jpeg`, `image/gif`, `image/webp` |
| `LOGO_MAX_ENCODED_CHARS` / `LOGO_MAX_DECODED_BYTES` | 4,000,000 / 3,000,000 |
| `SIGNATURE_UNREADABLE_TEXT` | "Signature on file could not be displayed" |

### Allowed files

**Existing files:**
- `app/api/approvals/[token]/approve/route.ts`: validation only, around ~132-141.
- `app/app/page.tsx`: only these five spots. Status-route and history-normalization (~7295) code stays untouched.
  1. import lines;
  2. the sync expression (~6452-6455);
  3. the `approvedSignature` assignment (~7561), which may now keep the raw string;
  4. the logo `<img>` (~8226-8230);
  5. the inner signature ternary in the approved branch (~8390-8416).
- `app/api/approvals/approvalWorkflow.test.ts`:
  - Add tests.
  - Replace the request-body placeholders `"data:image/png;base64,new"` (~276) and `"data:image/png;base64,abc"` (~352) with the real PNG fixture. Strict validation rejects the placeholders.
  - The mocked stored rows at ~263 and ~327 may stay.
  - Don't change what existing tests assert.
- `HANDOFF.md`: the T1 Status row and one Log entry.

**New files (proposed names):**
- `app/lib/safe-image-data-url.ts`: shared and isomorphic, with no Node-only APIs. Uses `atob`, which is global in browsers and Node ≥ 16. Exports the constants above plus `escapeHtmlAttribute`, `isSafePngSignatureDataUrl`, `isSafeLogoDataUrl`, and `safePdfImgTag`.
- `app/lib/safe-image-data-url.test.ts`
- `app/app/lib/approval-signature.ts`: pure client helpers with no DOM or `window`. Exports `classifyStoredSignature`, `renderCustomerSignatureBlockHtml`, `pickSyncedSignatureDataUrl`, and `SIGNATURE_UNREADABLE_TEXT`.
- `app/app/lib/approval-signature.test.ts`
- `tests/fixtures/images/tiny-images.ts`: real tiny image fixtures, described under Tests.

### Helper spec

**`escapeHtmlAttribute(value: string): string`** escapes `&`, `<`, `>`, `"`, and `'`, the same as the existing `esc()`.

**Shared strict data-URL rules.** Every check is linear in the input; no backtracking-heavy regex.
1. The value is a string, compared exactly. Leading or trailing whitespace means reject, never normalize.
2. The prefix is an exact lowercase `data:<mime>;base64,`, with no extra parameters.
3. Check the encoded length cap before any regex or decoding.
4. The payload:
   - is non-empty;
   - uses only `A-Z a-z 0-9 + /`;
   - has a length divisible by 4;
   - has at most two `=`, only at the end.
5. Decoded size = `payload.length / 4 * 3 - paddingCount`. Check it against the cap without decoding the whole payload.
6. For the header checks, decode only the first 32 base64 characters (24 bytes) with `atob`.

**`isSafePngSignatureDataUrl(value: unknown): boolean`**
- `mime` is `image/png`.
- Encoded length and decoded size are within the signature constants.
- Bytes 0-7 = `89 50 4E 47 0D 0A 1A 0A`, and bytes 12-15 = `49 48 44 52` (`IHDR`).
- The IHDR width (bytes 16-19) and height (bytes 20-23), read big-endian, are each between 1 and `SIGNATURE_MAX_DIMENSION_PX`.

**`isSafeLogoDataUrl(value: unknown): boolean`**
- `mime` is in `LOGO_ALLOWED_MIME_TYPES`, and the sizes are within the logo constants.
- The magic bytes match the declared type:
  - PNG: as above;
  - JPEG: `FF D8 FF`;
  - GIF: `47 49 46 38`;
  - WebP: `52 49 46 46 ?? ?? ?? ?? 57 45 42 50`.
- Anything else returns false.

**`safePdfImgTag(src: unknown, kind: "signature" | "logo", attrs: { alt?: string; style?: string }): string`**
- Returns `""` unless `src` passes the check for `kind`.
- Otherwise returns `<img>` with every attribute value passed through `escapeHtmlAttribute`.

**`classifyStoredSignature(value: unknown)`** returns one of:
- `{ kind: "valid"; src: string }`
- `{ kind: "unreadable" }`
- `{ kind: "absent" }`

It follows the state table exactly and uses `isSafePngSignatureDataUrl` on the untrimmed value.

**`renderCustomerSignatureBlockHtml(state)`** returns only the fragment that today sits inside the approved branch's signature ternary:
- `valid`: today's label `<div>` plus `<img>`, with `src`, `alt` ("Customer signature") and `style` (today's value) escaped.
- `unreadable`: today's label `<div>` plus a static `<div>` containing `SIGNATURE_UNREADABLE_TEXT`.
- `absent`: today's `approvalGrid` markup, copied verbatim.

It never includes the input value outside the `valid` state.

**`pickSyncedSignatureDataUrl(serverValue: unknown, localValue: string | undefined): string | undefined`** returns `typeof serverValue === "string" ? serverValue : localValue`. That is today's inline rule, unchanged.

**Logo in `downloadPDF()`:** replace the ~8228 interpolation with `safePdfImgTag(companyLogo, "logo", { style: "max-height:42px; margin-bottom:6px;" })`.
- An invalid or unsupported logo renders nothing.
- No notice; the company name still renders.
- The stored logo and the in-app preview are untouched.

### Tests (no network, mocked dependencies)

**Fixtures.** `tests/fixtures/images/tiny-images.ts` exports base64 payloads and full data URLs for **real, complete, decodable 1×1 files**: PNG, JPEG, GIF, and WebP.
- Not header stubs. Produce them once with a standard encoder and paste them as constants; nothing is fetched at test time.
- A fixture-integrity test (in `safe-image-data-url.test.ts`):
  - decodes each one with `loadImage` from `@napi-rs/canvas` (already a dependency, used by `app/lib/plan-study/pdf.ts`) and asserts 1×1 dimensions;
  - checks that the bytes match the declared MIME.
- If a format will not decode in this environment, stop and report it. Don't substitute a stub.
- Synthetic strings are allowed only for negative cases and size-bound cases, and test names must say "synthetic".

**`app/lib/safe-image-data-url.test.ts`:**
- **Positive compatibility (real fixtures only):**
  - PNG passes the signature check;
  - PNG, JPEG, GIF, and WebP each pass the logo check.
- **Signature bounds (synthetic):**
  - a valid-header payload just under the decoded cap passes;
  - just over the encoded cap fails without decoding;
  - just over the decoded cap fails.
- **Signature rejections:**
  - `""` and non-strings;
  - `javascript:alert(1)`;
  - an empty payload;
  - `x" onerror="alert(1)`;
  - the real PNG + `" onerror="alert(1)`;
  - the real JPEG (wrong type for signatures);
  - `data:image/svg+xml;base64,...`;
  - an uppercase prefix;
  - a `;charset=utf-8` parameter;
  - the real PNG with leading or trailing whitespace;
  - an embedded newline;
  - URL-safe `-` / `_`;
  - illegal characters;
  - bad lengths (`base64,abc`, `base64,new`);
  - `=` in the middle of the payload;
  - non-PNG bytes behind a PNG prefix;
  - a PNG signature with no `IHDR`;
  - an IHDR width or height of 0 or above the cap.
- **Logo rejections:**
  - SVG;
  - a PNG prefix with JPEG bytes;
  - over the caps;
  - quote injection;
  - `https://...`.
- **`safePdfImgTag` and `escapeHtmlAttribute`:**
  - invalid input gives `""`;
  - `alt` / `style` values containing `"`, `<`, `&` come out escaped;
  - a valid `src` appears exactly once, unchanged.

**`app/app/lib/approval-signature.test.ts`:**
- **Valid:** the real PNG gives `valid`. The HTML has exactly one `<img`, `src` equals the fixture exactly, the label is present, and there is no notice.
- **Invalid but present.** Each of these gives `unreadable`:
  - `x" onerror="alert(1)`;
  - `javascript:alert(1)`;
  - the real PNG + `" onerror="alert(1)`;
  - the real JPEG data URL;
  - the real PNG with a leading space;
  - the real PNG with a trailing newline;
  - an SVG data URL;
  - `{}`, `123`, and `"[object Object]"`.

  For each, the HTML contains the notice and contains no `<img`, no `onerror`, no `javascript:`, and no substring of the input.
- **Absent:** `undefined`, `null`, `""`, and `"   "` each give `absent`. The HTML equals today's `approvalGrid` fragment, compared against a constant copied from current `page.tsx` after whitespace normalization.
- **`pickSyncedSignatureDataUrl`:**
  - a server string (valid, invalid, or `""`) wins verbatim;
  - a server `null`, `undefined`, or number keeps the local value.
- **Post-sync (pure).** For each server × local pair, `classifyStoredSignature(JSON.parse(JSON.stringify({ v: pickSyncedSignatureDataUrl(server, local) })).v)` must give the expected state. The JSON round-trip stands in for localStorage.

  | Server value | Local value | Expected state |
  |---|---|---|
  | invalid | valid | `unreadable` |
  | valid | (any) | `valid` |
  | `null` | valid | `valid` |
  | `null` | none | `absent` |
  | `""` | (any) | `absent` |

**`app/api/approvals/approvalWorkflow.test.ts`**, using the existing `makeSupabaseMock` plus the synthetic owner auth adapter pattern (~172):
- **Approve rejects with 400 and `calls.length === 0`:**
  - the malicious string;
  - an oversized synthetic value;
  - the real JPEG;
  - the whitespace-wrapped real PNG.
- **Real PNG:** existing success behavior is unchanged, and existing tests pass after the fixture swap.
- **Status passthrough (pins that T1 does not filter):**
  - an approved proposal whose stored `signature_data_url` is invalid returns that exact string;
  - a `null` stored value returns `null`.
- **Post-sync end to end:**
  1. Take `approvals[0].signature_data_url` from the status response.
  2. Pass it through `pickSyncedSignatureDataUrl`, then a JSON round-trip, then `classifyStoredSignature`.
  3. Expect `unreadable`, and renderer output with no `<img`.
  4. Repeat with the real PNG stored, and expect `valid`.

**Not unit-tested:** the five `page.tsx` call sites. Each becomes a one-line call into a tested helper. Check them in the diff and say so in the report.

### Commands to run and report

Run `shasum` before and after; the two outputs must match.

```bash
shasum tsconfig.tsbuildinfo
```

```bash
npm run test:estimator -- app/lib/safe-image-data-url.test.ts app/app/lib/approval-signature.test.ts app/api/approvals/approvalWorkflow.test.ts
```

```bash
npx tsc --noEmit --incremental false
```

```bash
npx eslint app/lib/safe-image-data-url.ts app/lib/safe-image-data-url.test.ts app/app/lib/approval-signature.ts app/app/lib/approval-signature.test.ts tests/fixtures/images/tiny-images.ts "app/api/approvals/[token]/approve/route.ts" app/api/approvals/approvalWorkflow.test.ts app/app/page.tsx
```

```bash
shasum tsconfig.tsbuildinfo
```

```bash
git status --short
```

```bash
git diff --stat
```

```bash
grep -n 'src="\${' app/app/page.tsx
```

**Lint baseline for existing touched files [PREVIOUSLY-RUN]:**
- `approve/route.ts`: 3 errors (`no-explicit-any` at lines 24, 56, 57).
- `approvalWorkflow.test.ts`: 6 errors (`no-explicit-any`).
- `page.tsx`: 16 errors, 39 warnings.

Report any finding beyond that baseline. If time allows, also run the full non-live suite and report its counts separately.

### Acceptance criteria

1. **Approve endpoint:** anything not `valid` gets 400 before any DB call. A valid PNG behaves exactly as before.
2. **Unchanged paths:** the status response, the sync result for every input, and persisted data are unchanged. No stored signature is rewritten, trimmed, or deleted.
3. **Approved PDFs:**
   - `valid` → image;
   - `unreadable` → label plus notice, with no image and no trace of the stored value;
   - `absent` → today's blank lines.

   Pending PDFs are unchanged.
4. **No unsafe interpolation:** `downloadPDF()` never puts an unvalidated or unescaped value into an `<img>` attribute, and the `grep` above returns nothing.
5. **Logos and signatures:** logos of the allowed types still appear, other logos are omitted with no notice, and legitimate canvas signatures still appear.
6. **Everything else for valid data is unchanged:** approval status, approver name and time, pricing, tax, deposit, and totals.
7. **Checks:**
   - Only the allowed files changed.
   - Focused tests pass, including the fixture-integrity test.
   - TypeScript passes, and `tsconfig.tsbuildinfo` is unchanged.
   - New files are lint-clean, and existing touched files show nothing beyond the baseline.
8. **Report and review:** the report lists the proposed parameters as pending. The diff is **left uncommitted**, with new files untracked (`??`) and not `git add`ed.

### Out of scope for T1

- Status-route filtering or a new `signature_state` response field. That would be possible later hardening, but it needs response, type, and persistence changes.
- Any stored-data migration.
- Pricing, tax, deposit.
- Approval timestamps (T3).
- Link expiration/revocation and proposal reuse (T4).
- Quotas and `x-debug` (T2a/T2b).
- Dependency upgrades and CSP/security headers.
- Document disclosure policy (T7).
- The invoice PDF.
- Any broader PDF refactor or extraction beyond the signature-block helper.

---

## T2a — D-02: Debug-header containment (not blocked)

**Problem [SOURCE-CONFIRMED].** `wantsDebug(req)` checks only for the header (`app/api/generate/route.ts` ~3917-3919). When it's true:
- the cached-result read is skipped (~6950);
- the cached-result write is skipped (~8566);
- debug-only fields are added to the payload (~8507-8508, ~8555).

Any signed-in owner can set the header.

**Scope.** `wantsDebug` in `route.ts`, plus one new test file, `app/api/generate/route-debug-containment.test.ts`. Follow the existing route-test harness in `route-document-purpose.test.ts`: synthetic env values, stubbed `fetch`, no model calls.
- Honor the header only when `NODE_ENV !== "production"`, unless decision 4 adds an explicit allowlist.
- When the header isn't honored, cache read, cache write, and payload behave exactly as if it were absent.

**Tests:**
- `NODE_ENV=production` + `x-debug: 1` + a cached result for the key → the cached result is returned, no model call happens, and there are no debug fields.
- Outside production, current behavior is unchanged.

**Claim limit.** T2a removes the known trigger. It does **not** prove the quota and replay guarantee; that's T2b.

## T2b — D-02: Quota and replay guarantee (blocked)

**Goal.** One idempotency key leads to at most one quota consumption and at most one fresh generation. Replays return the stored result, and concurrent duplicates cannot both generate.

**Facts [SOURCE-CONFIRMED]:**
- The cache read (~6950) happens **before** the RPC (~7053).
- The cache write (~8566) happens only after success.
- There is no in-progress marker, so two concurrent requests with the same key can both pass the cache check.
- The real client sends a fresh `crypto.randomUUID()` on each generate (`page.tsx` ~5003).

[UNVERIFIED-PRODUCTION] Whether the second request also passes `consume_free_generation` depends on the RPC.

**Prerequisites:**
- The real RPC definition, obtained read-only via R1. The repo has only the intended contract (`SUPABASE_PRODUCTION_CHECKLIST.md` ~116-119).
- Verified atomicity, Pro handling, and refund behavior.

A durable claim (for example, an "in progress" `generation_results` row written before generation) would be a schema change and needs Dylan's approval (decision 5).

**Out of scope:** T2a, rate limiting (D-19), model timeouts (D-12), editing the RPC without approval.

## T3 — D-14: Server-owned approval timestamps

**Problem [SOURCE-CONFIRMED].** `approve/route.ts` ~134-137 stores the request body's `approvedAt` whenever it parses as a date. The public page sends one (`app/approve/[id]/page.tsx` ~179).

**Scope.** `approve/route.ts` and `approvalWorkflow.test.ts`.
- Always store server time.
- Keeping the client's value would need a new column, which is a migration (decision 6; default: drop it).

**Tests:**
- Backdated and future client values are ignored.
- The idempotent re-approval path still returns the stored time.

Don't touch signature validation (T1) or link rules (T4).

## T4 — D-03 + D-15: Approval revisions and link lifecycle

**Problem:**
- [SOURCE-CONFIRMED] `findReusableProposal` (`app/api/approvals/route.ts` ~126-142) reuses a `pending` **or `approved`** proposal for the same local estimate.
- `estimate_snapshot` is written only on insert (~177).
- The client edits pricing and tax in place on the same history id (`page.tsx` ~4797, ~4843).
- [AUDIT-ONLY] Links get no `expires_at`, and older links are never revoked.

**Rules**, after decision 7:
- An **approved** snapshot, its signature, and its approval invoice are never modified. Re-sharing an approved estimate whose customer-visible content changed creates a new linked revision. The original stays viewable.
- Re-sharing a **pending** proposal with changed content either updates its snapshot or creates a revision (decision 7). Either way, it revokes earlier active links for that proposal.
- New links expire. Expired and revoked links return a clear "no longer active" response.

**Prerequisite:** the production schema and constraints for `estimate_proposals` and `approval_links` (R1). A revision-link column would be a migration.

## T5 — D-05: Invoice line-item reconciliation

**Problem:**
- [SOURCE-CONFIRMED] In `app/app/lib/invoices.ts` ~124-130, full invoices list raw labor / materials / other plus tax. But `subtotal` is the marked-up base (~138-141), and `total` is marked-up base plus tax.
- Deposit and balance invoices use a single line equal to the total, so they already reconcile (~116-123).
- [PREVIOUSLY-RUN] For 1000 / 500 / 250 at 20% markup and 8% tax: items $1,918, subtotal $2,100, total $2,268.
- The same builder creates the approval invoice (`approve/route.ts` ~82-86).

**Scope.** `invoices.ts` and `invoices.test.ts` only.
- Full-invoice items plus tax must equal `total`.
- Preserve the markup, tax, deposit, balance, and whole-dollar rounding behavior.
- Don't change how `estimateTotal`, `subtotal`, `depositDue`, or `remainingBalance` are computed.

**Tests:**
- markup > 0, with and without tax;
- a rounding-remainder case;
- deposit and balance invoices unchanged.

## T6a — D-06: Contain unconfirmed plan-quantity influence on pricing

**Goal.** No plan-derived number changes engine inputs or deterministic pricing unless it is confirmed. There is no confirmation mechanism yet (that's T6b), so containment means plan-derived quantities stay review-only. This task grants no new pricing authority.

This follows the documented rule that plan and photo signals "remain non-pricing-authoritative unless a later task explicitly scopes authority and verification" (`ROADMAP.md:49`).

**Paths to contain:**
- **[AUDIT-ONLY] Vision tagging.** Vision findings merge into analyses without a source marker. A `wall_area` sqft finding becomes `exactQuantity: true` (`tradeQuantitySupport.ts` ~804-863) and is accepted by category alone (`liveTradePricingInfluence.ts` ~209-225).
- **[SOURCE-CONFIRMED] Single-trade path.** `buildLiveTradePricingInfluence` at `route.ts` ~7401, consumed through `canAffectNumericPricing` / `engineInputs` (~7431-7460).
- **[SOURCE-CONFIRMED] Multi-trade path.** `computeMultiTradeDeterministic` calls the same influence builder (~6547-6557). It passes `measurements: null` whenever a plan is attached (~6543-6546), so plan signals displace contractor-entered measurements on that path.
- **[SOURCE-CONFIRMED] Not a path.** `quantityInputs` (~7202-7206) does not read plan data.
- **[AUDIT-ONLY] AI prompt.** The prompt includes plan summary, rooms, and trades (~7304-7365). How to handle it is decision 10.

**Scope:**
- Tag plan findings with their source (`vision`, `text`, `table`, or `takeoff`).
- Prevent unconfirmed plan-derived numbers from setting `exactQuantity` / `canAffectNumericPricing` / engine inputs on **both** paths.
- Restore contractor-entered measurements where a plan currently displaces them.
- Keep plan quantities visible as review readbacks.

**Tests (synthetic findings):**
- An unconfirmed vision sqft gives the same engine inputs and pricing as the same request without plans.
- With contractor measurements plus a plan attached, the contractor measurements are used.
- Readbacks still list the plan quantities.

**Expected effect.**
- Some plan-attached estimates will price differently.
- Existing tests that encode plan-aware numeric pricing (for example, `liveTradePricingInfluence.test.ts`, `livePricingSeam.test.ts`, `tradePlanAwarePipeline.test.ts`) will need updates.
- List every changed assertion in the report.

## T6b — Confirmed-quantity pricing authority (new capability)

Starts only after T6a lands, and only with an explicit product decision (11), per `ROADMAP.md:49`. Topics to scope:
- A generate-request field for contractor-confirmed quantities, carrying provenance (document, page, evidence reference) and confirmation time.
- The confirmation UI.
- Which engines accept confirmed quantities, and how.
- How confirmed quantities appear in saved estimates and customer documents.
- Tests.

Nothing in T6a may pre-build this authority.

## T7 — D-04 (+ D-21): Customer-document disclosure policy

**Problem [AUDIT-ONLY]:**
- The "Customer document" PDF always prints labor, materials, other/mobilization, markup %, and section/burden rows.
- When plan data exists, it also prints the internal "Estimator Plan Review".
- The public approval JSON returns the cost breakdown.

**Step 1: policy (decision 8).** Decide what a customer sees by default. A starting point for discussion: scope, assumptions/exclusions, schedule, total, tax, deposit; no breakdown, no markup, no internal review language. Also decide whether a contractor can opt in to a breakdown per document.

**Step 2: implementation.**
- Apply the policy to the customer PDF, the public approval JSON, and invoices (with T5).
- Tests on the generated HTML and JSON.
- Keep it separate from pricing math.

---

## R1 — Production RLS, permissions, and API exposure (catalog reads only)

**Not done. No SQL was run or applied while writing this handoff.**

**Authorization.** R1 needs its own explicit production authorization from Dylan, given in the session that runs it. Production access granted for R1 does not carry over to any other task. Without that authorization, R1 does not start.

**Allowed — catalog and function-definition reads only:**
- RLS flags: `pg_class.relrowsecurity` and `relforcerowsecurity`.
- Policies: `pg_policies`.
- Grants: `information_schema.role_table_grants`, `role_routine_grants`, and the `has_table_privilege` / `has_function_privilege` functions, for `anon`, `authenticated`, and `service_role`.
- Function definitions: `pg_proc` with `pg_get_functiondef`, for `consume_free_generation` and the other RPCs.
- Constraints and indexes: `pg_constraint`, `pg_indexes`.
- Table and column shapes: `information_schema.columns`.
- Storage bucket configuration: `storage.buckets` (public flag only).
- Read-only viewing of the PostgREST exposed-schema setting.

**Not allowed:**
- Any `SELECT` or `COUNT` against application tables, `auth.*` user rows, or `storage.objects`.
- Any REST/PostgREST/RPC request using anon, publishable, or service keys against data.
- `SET ROLE` / impersonation queries.
- Executing any RPC, including `consume_free_generation`.
- Any `INSERT`, `UPDATE`, `DELETE`, DDL, `GRANT`, or `REVOKE`.

**Report:**
1. RLS enabled/forced status, policies, and grants for these tables: `entitlements`, `usage_events`, `estimate_proposals`, `approval_links`, `proposal_approvals`, `approval_invoices`, `generation_results`, `stripe_webhook_events`, `approval_owner_sync_tokens`, and the Plan Study tables.
2. Which of those tables the grants and policies make reachable through the public anon/publishable key. Determine this from the catalog, not by probing.
3. The RPC definitions and `EXECUTE` grants (this unblocks T2b).
4. The unique constraints the code relies on, and the `estimate_proposals` / `approval_links` schema (this unblocks T4).
5. Whether `database/owner-access-permissions.sql` (header: "Not applied") matches what is live.

If the catalog shows anything readable or writable with the public key, stop and tell Dylan before doing anything else. Fixes are a separate, approved task.

---

## Unresolved decisions (for Dylan)

1. **T1 logo formats — RESOLVED 2026-10-26 (accepted):** PNG/JPEG/GIF/WebP only. Logos in other formats (SVG, AVIF, BMP, ICO, HEIC) are left off the PDF until re-uploaded in an allowed format.
2. **T1 size caps — RESOLVED 2026-10-26 (accepted):**
   - signature ≤ 400,000 encoded chars, 67–300,000 decoded bytes, ≤ 4,000 px per side;
   - logo ≤ 4,000,000 chars and 3,000,000 bytes.

   Larger existing logos are left off the PDF.
3. **T1 notice wording — RESOLVED 2026-10-26 (accepted):** "Signature on file could not be displayed."
4. **T2a:** honor `x-debug` only outside production (default), or also for an explicit production allowlist (whose)?
5. **T2b:** after R1 shows the RPC, is a durable claim/in-progress schema change acceptable?
6. **T3:** drop the client approval time (default), or keep it in a new column (migration)?
7. **T4:** for pending proposals, update in place or create a revision? Link expiry length? Does "changed" mean the whole snapshot or only customer-visible fields?
8. **T5 / T7:** marked-up per-category invoice lines or one contract line, and the overall customer disclosure policy.
9. **T6a:** contain all plan-derived numbers (default, per `ROADMAP.md:49`) or vision only? Accept that plan-attached estimates will reprice?
10. **T6a:** leave plan quantities in the AI prompt as-is, label them "unconfirmed", or strip the numbers?
11. **T6b:** build confirmed-quantity pricing authority at all, and with what provenance and UI requirements?
12. **R1:** who grants production authorization, and when.

## Log

- 2026-10-26: `HANDOFF.md` created from `AUDIT_REPORT.md` and source reads at `4dbbc9a811467bc330179b9171b6788ad7f97b1e`.
- 2026-10-26: Revised at the same HEAD. Evidence labels split; status-route guard added to T1; signature render cases clarified; lint baseline recorded; `ROADMAP.md:49` cited for T6; an unsupported T7 reference removed.
- 2026-10-26: Revised at the same HEAD, at Dylan's request.
  - **T1:**
    - One signature state model (`valid` / `unreadable` / `absent`) now applies to every stage.
    - The status route and persistence stay unchanged, so an unreadable signature is never collapsed into an absent one.
    - The sync rule is extracted with identical behavior.
    - `approvedSignature` keeps the raw string.
    - A pure signature-block classifier and renderer is specified, with valid / invalid-present / absent / post-sync tests.
    - Positive logo tests use real tiny image fixtures with a decode check.
    - Logo formats, caps, and notice wording are marked as proposed.
  - **T2** split into T2a (debug containment) and T2b (quota/replay guarantee).
  - **T6** split into T6a (containment) and T6b (new authority). T6a now names both live pricing paths and the measurement displacement.
  - **HANDOFF.md** status/log updates are explicitly allowed.
  - **R1** limited to catalog and function-definition reads under separate authorization.

  No application code, tests, `AUDIT_REPORT.md`, Git state, SQL, or external services changed.
- 2026-10-26: **T1 implemented and left uncommitted for review.** Same branch and HEAD (`4dbbc9a811467bc330179b9171b6788ad7f97b1e`).
  - **Changed:** `app/api/approvals/[token]/approve/route.ts` (signature validation only); `app/app/page.tsx` (imports, sync helper call, raw `approvedSignature`, logo tag, signature block); `app/api/approvals/approvalWorkflow.test.ts` (fixture swap and new tests); this file (T1 status row and this entry).
  - **New:** `app/lib/safe-image-data-url.ts` and its test; `app/app/lib/approval-signature.ts` and its test; `tests/fixtures/images/tiny-images.ts` (real 1×1 PNG, JPEG, GIF, WebP generated with `@napi-rs/canvas` 1.0.13 and decode-verified).
  - **Not changed:** the status route and history normalization, as planned.
  - **Results:**
    - Focused tests: 26/26 pass.
    - Full non-live suite: 1,169/1,169 pass across 86 files, with 0 outbound connections. The two `*.live.test.ts` files were skipped.
    - `npx tsc --noEmit --incremental false`: exit 0.
    - `tsconfig.tsbuildinfo`: checksum unchanged.
    - Lint on touched files: the same 64 pre-existing findings as before (25 errors, 39 warnings, matched by file, rule, and message), and 0 in new files.
    - No `src="${` remains in `page.tsx`.
  - **Proposed parameters in use:** decisions 1-3 are still pending.
  - **T6a correction (not implemented):** T6a's "restore contractor-entered measurements where a plan currently displaces them" must not be applied as blanket restoration. In the multi-trade path, generic job-wide measurements can't safely be fed to every trade's engine. Before reusing them, preserve per-trade isolation and define which trade owns which measurement. Revise T6a's scope and tests to say so before anyone starts it.
- 2026-10-26: **T1 decisions and review recorded** (HANDOFF.md-only update; implementation left unstaged and uncommitted).
  - **Decisions 1-3 accepted by Dylan:**
    - signature ≤ 400,000 encoded chars, 67–300,000 decoded bytes, ≤ 4,000 px per side;
    - logo formats PNG/JPEG/GIF/WebP, ≤ 4,000,000 chars / 3,000,000 bytes;
    - notice wording "Signature on file could not be displayed".

    These match the constants already in the uncommitted implementation; no code changed.
  - **Independent source review:** reported by Dylan as finding no blocking issues. Claude did not perform this review and cannot see its notes.
  - **Checks Claude executed** (earlier, at the same HEAD; not re-run for this update except the checksum):
    - focused tests 26/26;
    - full non-live suite 1,169/1,169 across 86 files, 0 outbound connections;
    - `npx tsc --noEmit --incremental false` exit 0;
    - lint on touched files showed the same 64 pre-existing findings, 0 new;
    - no `src="${` in `page.tsx`.
  - **Build info:** `tsconfig.tsbuildinfo` SHA-1 `b9266d04782844b2b46de80cccbb59c7772ae2b0` before T1, after T1, and re-checked at this update.
  - **Limitations still open:**
    - Not checked in a real browser or the PDF print window.
    - The five `page.tsx` call sites are covered by source review, not unit tests.
  - **Cosmetic follow-up:** two code comments still say "Proposed": `app/lib/safe-image-data-url.ts:5` and `app/app/lib/approval-signature.ts:3`. Left unchanged because this update was limited to HANDOFF.md.
- 2026-10-26: **Codex takeover: staging preflight completed; browser/PDF cases blocked; two local commits authorized.**
  - **Authorization:** Dylan explicitly authorized one staging QA account if needed, the five synthetic browser/PDF cases, and two local commits (eight implementation/test files, then these two documents). He separately approved temporary use of the existing staging secret key and localhost CDP controls. No push was authorized or performed.
  - **Staging identity [EXECUTED NOW]:** Supabase project `JobEstimate Pro Staging`, ref `aazacbrnkitvsjnlbrcy`, was confirmed separate from `JobEstimate Pro`, ref `aqkqrsstouhioishcios`. `.env.local` points at the latter; it was not edited or used as the QA credential source.
  - **Account [EXECUTED NOW]:** exactly one disposable staging QA user was created through the official Auth admin API: `d62cd3a9-0640-49a4-b0d7-a710ba7926d9`, `qa-t1-75b0f732-3c4e-43d9-bbc9-573a482be102@example.test`. Ordinary password sign-in and `auth.getUser` verified that account and its confirmed email. No application authentication code was modified, and no fake owner response was used. This verifies the staging Auth session, not OTP delivery or an authenticated workspace browser run.
  - **Local launch [EXECUTED NOW]:** `node /private/tmp/jobestimate-t1-browser-qQe5HW/launch.cjs` started Next.js 16.1.6 with `dev --webpack --hostname 127.0.0.1 --port 3217`, staging-only Supabase URL/keys, local site URL, other configured secret values blanked, and a Node outbound guard inherited by child processes. The server reported ready; the real browser opened `/app` with HTTP 200 and displayed the sign-in screen. Native macOS/arm64 Node v25.9.0 was used.
  - **Network evidence [EXECUTED NOW]:** the server guard logged only static Google font hosts as allowed external connections during this launch. It blocked an npm registry request. There were no production Supabase, AI-provider, or Stripe requests in that log. Account setup/sign-out used only the staging Auth host. Browser-level network restrictions could not be installed because CDP authority was denied before the first command executed.
  - **Browser blocker [OBSERVED NOW]:** the first localhost CDP request was denied by the browser permission gate. After explicit chat authorization it reported a saved permission or managed policy denial. Dylan reported changing the browser setting; the subsequent retry returned the same denial. No workaround, alternate browser, fake auth response, or source-level bypass was used. The verified QA session and synthetic history were never inserted into browser storage.

    | Requested case | Browser/PDF result |
    |---|---|
    | Valid signature | Not run; blocked before QA session/data loading |
    | Unreadable stored signature | Not run; same blocker |
    | Absent signature | Not run; same blocker |
    | Allowed logo | Not run; same blocker |
    | Unsupported logo | Not run; same blocker |

    No PDF popup or print dialog was opened. The browser/PDF limitation remains open; the existing renderer/unit results are not substituted for these cases.
  - **Validation provenance:** Claude's earlier 26/26 focused tests, 1,169/1,169 non-live tests, TypeScript exit 0, and unchanged 64 lint findings remain previously executed results. Codex did not rerun those suites. Codex re-read the source and staged diff, ran `git diff --check` / `git diff --cached --check`, and verified all eight staged blobs against the hashes captured before QA setup.
  - **Preservation [EXECUTED NOW]:** all eight implementation/test files, `AUDIT_REPORT.md`, `.env.local`, `tsconfig.json`, `next-env.d.ts`, and build info matched their pre-QA hashes before staging. Build-info SHA-1 remained `b9266d04782844b2b46de80cccbb59c7772ae2b0`.
  - **Cleanup [EXECUTED NOW]:** staging QA logout returned HTTP 204; the local QA server stopped and no listener remained on port 3217. Temporary privileged key, password, access/refresh session data, and public-key files were removed or cleared. The QA account remains in staging for a later authorized retry; no account deletion or other database cleanup was performed. Agent-created browser tabs were closed.
  - **Implementation commit [EXECUTED NOW]:** `3bd36cc36bb77dc3c72f93e2a7ac2389d568260a`, `Validate approval signatures and escape PDF images`, parent `4dbbc9a811467bc330179b9171b6788ad7f97b1e`; exactly eight files, 757 insertions / 40 deletions. The original audit is preserved unchanged for the separate documentation commit with this handoff.
  - **Remaining work:** resolve the browser's saved/managed CDP permission for the intended localhost site, then rerun the five actual app/PDF cases with a verified staging session and synthetic owner-scoped data. No later implementation task was started.
- 2026-10-26: **T1 browser/PDF verification, second attempt (Claude): PDF popup blocked; five cases not run.** Start state: branch `codex/owner-identity-preview`, HEAD `538b91c11aa2fa23dcd7ec7e19d1aa6bf9c9676d` (on top of `3bd36cc`), clean tree, nothing staged. No commit, staging, push, or deployment. No other task started.
  - **Environment [EXECUTED NOW]:**
    - Next.js 16.1.6 `dev --webpack` on `127.0.0.1:3217`, launched with `env -i` so no inherited tokens reached it.
    - Every `.env.local` key overridden at launch; `.env.local` unchanged. Next's env loader never applies a `.env.local` value for a key already in the environment (checked in `@next/env`).
    - Staging only: Supabase URL `https://aazacbrnkitvsjnlbrcy.supabase.co` (project "JobEstimate Pro Staging", confirmed read-only through the Supabase connector) and the staging **publishable** key, which is public.
    - `NEXT_PUBLIC_SITE_URL` and `ALLOWED_ORIGIN_HOSTS` set to the loopback origin.
    - Service-role, OpenAI, and Stripe secret slots set to non-credential placeholders; Stripe price and webhook values blank; telemetry off. The real staging service key was not needed and not used; `/api/entitlement` failed closed and showed "Free".
    - The compiled dev client bundles referenced staging in 3 files and production in 0. An old production build in `.next/server` (Oct 24) still contains production references; the dev server doesn't use it.
  - **Network [EXECUTED NOW]:**
    - Server: an outbound allowlist guard (loopback, staging Supabase, Google Fonts), inherited by Next's child processes.
    - Self-test before launch: OpenAI, production Supabase (`aqkqrsstouhioishcios`), and Stripe were blocked; staging was reachable.
    - During QA: 4 connections, all to staging Supabase; 1 blocked npm-registry check; no production, AI, or Stripe connection.
    - Browser: the built-in pane offers no browser-level network restriction. Its captured request log showed only `127.0.0.1` traffic, and it omitted the staging auth calls that sign-in must have made. So it is **not** proof of browser-side isolation.
  - **Authentication [OBSERVED NOW]:**
    - The recorded QA account (`d62cd3a9-…`) could not complete normal sign-in: the app signs in only by emailed code, `example.test` cannot receive mail, and the earlier cleanup deleted its password. It was not used.
    - No account was created, and Claude sent no sign-in codes.
    - Dylan signed in manually with an existing staging account he controls (owner `e8a3c9e9-cf66-487f-ac21-9278672bdd84`). The server verified the session, and the workspace rendered.
  - **Browser:** the Claude desktop app's built-in browser pane, not Chrome. It loaded `127.0.0.1:3217` without a permission refusal.
  - **Synthetic data [EXECUTED NOW]:**
    - Three approved synthetic estimates:
      - a valid 8,947-byte synthetic PNG signature;
      - an unreadable attribute-breakout string, carrying a harmless marker that would reveal any execution;
      - no signature.
    - A synthetic company profile with a PNG logo; an SVG logo was prepared for the unsupported case.
    - All stored only in that owner's local namespace on the QA origin. SHA-256 hashes were verified after storing.
    - The repo's validators classified them valid / unreadable / absent, PNG logo allowed, SVG logo rejected.
    - The estimates loaded in Saved Estimates with APPROVED badges. That is not one of the PDF cases.
  - **Blocker [OBSERVED NOW]:**
    - "Download Estimate PDF" produced the app's own message, "Pop-up blocked. Please allow pop-ups to download the PDF."; `window.open` returned nothing and no tab opened.
    - Repeated with Dylan's own click: still blocked.
    - No `window.open` override, redirect into the main page, alternate browser, auth bypass, or fake owner response was used.

    | Requested case | Browser/PDF result |
    |---|---|
    | Valid signature | Not run: built-in pane blocked the PDF popup |
    | Unreadable stored signature | Not run: same blocker |
    | Absent signature | Not run: same blocker |
    | Allowed logo | Not run: same blocker |
    | Unsupported logo | Not run: same blocker; SVG logo never loaded |

    No PDF popup or print preview was opened, so the browser/PDF limitation stays open. Renderer and unit results are not substituted for these cases.
  - **No data changes:** no estimate generated, no AI invoked, no approval submitted, no invoice created. No server-side data writes; staging traffic was auth verification plus the failed entitlement lookups.
  - **Cleanup [EXECUTED NOW]:**
    - Signed out through the app (`scope: "local"`, so other staging sessions were untouched); the auth key is gone.
    - Removed all 9 keys of that owner's namespace on the QA origin, both the synthetic records and the empty defaults the app created at sign-in. The origin's local storage is empty.
    - Closed the agent tab; stopped the dev server and a temporary loopback payload server (port 3218, which served the synthetic payload); no listener remains on 3217 or 3218.
    - Deleted the protected temp directory (launcher, guard, payload, logs).
    - Preserved files matched their pre-QA hashes: `.env.local`, `tsconfig.json`, `next-env.d.ts`, `package.json`, `package-lock.json`, `next.config.ts`, and `tsconfig.tsbuildinfo` (`b9266d04782844b2b46de80cccbb59c7772ae2b0`). The dev server updated the gitignored `.next/dev` cache.
  - **Automated results:** previously executed and not rerun: 26/26 focused tests, 1,169/1,169 non-live tests, TypeScript exit 0, lint 64 pre-existing / 0 new.
  - **Remaining work:**
    - Run the five cases in a browser that allows this app's `window.open` popup and print preview, with a verified staging session.
    - The recorded QA account needs a usable normal sign-in path, or Dylan signs in again.
- 2026-10-26: **T1 manual Chrome checklist prepared (DIY path); browser/PDF limitation still open.** HEAD `538b91c`; `HANDOFF.md` is the only modified file. No browser was automated. No other browser or session, `window.open` override, authentication change, application-code change, account creation, staging, commit, push, or deployment.
  - **Materials (temporary, outside the repo):** session scratchpad folder `t1-manual-qa/`, containing `CHECKLIST.md`, `launch-staging-qa.sh`, `net-guard.mjs`, `seed-estimates.js`, `logo-allowed.png`, `logo-unsupported.svg`, and `cleanup-local-data.js`. The checklist ends with deleting the folder.
  - **Launch procedure (new, not the earlier command):**
    - Port 3219; `env -i`; every `.env.local` key overridden, and `.env.local` untouched.
    - Staging Supabase `aazacbrnkitvsjnlbrcy` with its public publishable key; `NEXT_PUBLIC_SITE_URL` and `ALLOWED_ORIGIN_HOSTS` set to `127.0.0.1:3219`.
    - Service-role, OpenAI, and Stripe secrets are non-credential placeholders; telemetry off.
    - Server outbound guard allowlist: loopback, staging Supabase, Google Fonts.
    - On exit, prints the `Entitlement lookup error` count, the outbound hosts, and a preserved-file hash check.
    - Recorded expectation: the placeholder service-role key makes `/api/entitlement` fail closed, so the app shows "Free". That is not a real entitlement result.
  - **Fixture setup:**
    - Dylan signs in normally with an existing staging account he controls.
    - A console snippet stores three synthetic approved estimates (valid PNG signature, unreadable marker string, no signature) only under that owner's namespace on `127.0.0.1:3219`. It finds the namespace from key names only, never reads or changes the auth session, and refuses another origin, a missing namespace, or existing non-QA estimates.
    - The PNG and SVG logos are uploaded through the real Business Settings file input.
    - The cleanup snippet runs only after sign-out, checks the auth key's name only, and removes `jobestimatepro_owner:*` keys.
  - **What Claude executed now [EXECUTED NOW]:**
    - Built the fixtures and checked them with the repo's own helpers: signature 8,947-byte 360×90 PNG → `valid` (SHA-256 `0792562e…`); marker → `unreadable`; missing → `absent`; PNG logo 180×48 → allowed; SVG logo → rejected.
    - Ran both snippets in Node against a mock `localStorage` that counts auth-key value reads: seed and cleanup succeeded; each refusal path triggered; 0 auth-value reads.
    - Smoke-tested the launcher with no browser: Next ready on `127.0.0.1:3219`; `/app` returned 200; `/api/entitlement` without a session returned 401; the guard loaded in both processes and blocked only the npm-registry check; the dev bundle referenced staging, not production.
    - Stopped the launcher: the exit summary printed 0 entitlement errors (no sign-in) and all 7 preserved files OK, including build info `b9266d04782844b2b46de80cccbb59c7772ae2b0`; no listener remained.
  - **Expected results:** derived from source review of `downloadPDF()` and the T1 helpers. These are not observations:
    - valid → signature image;
    - unreadable → "Signature on file could not be displayed", no image;
    - absent → blank "Customer Signature" / "Date" lines;
    - PNG logo → image above the company name;
    - SVG logo → omitted, company name kept.

    Each has a matching print-preview check.
  - **Evidence status:**
    - Dylan's manual Chrome observations: **pending**.
    - Earlier automated results: unchanged and not rerun (26/26 focused tests, 1,169/1,169 non-live tests, TypeScript exit 0, lint 64 pre-existing / 0 new).
    - The browser/PDF limitation stays open until Dylan reports.

- 2026-11-09: **Accepted internal drafts and approved homepage/documentation checkpoint.** The accepted estimator commit is `49fb91bc49ea2267f4e22dfed57f586155ef2adc`, parent `5768eccc54c8e6b4b78ad0e3c1cc2cfa6bf6df27`. Dylan authorized including the existing homepage and handoff edits in one additional ordinary local commit, superseding their earlier protected/uncommitted status. The approved navy/blue-and-white design, `/app` navigation and in-development capability labels are preserved; five JSX apostrophes were escaped solely to resolve targeted lint findings.
  - **Executed for this checkpoint:** verified the actual branch/HEAD, initially empty index and exactly two remaining modified paths; read both pending diffs; targeted homepage ESLint passed after the minimal corrections; the installed TypeScript TSX parser reported zero syntax diagnostics. No estimator tests, normal typecheck, build or preview restart was performed for this homepage checkpoint.
  - **Accepted prior evidence:** the estimator's 76-test initial suite, 23-test final affected suite in each of two Zod modes, 15 final synthetic browser assertions, known normal TypeScript failure and unchanged `/app` lint findings remain separately recorded above. No real-project, real-model, Auth, PDF, mobile or production validation is claimed.
  - **Read-only deployment safeguard observed for this checkpoint:** the existing authenticated Vercel dashboard shows `jobestimatepro` connected to `calikid827-ai/JobEstimate-Pro`, Preview branch tracking disabled with no unsaved setting change, Production tracking only `main`, no custom environments and no deploy hooks. Inspected repository trees contain no deployment workflow definitions. This supports an ordinary feature-branch publication without an automatic deployment under the observed configuration; it does not prevent someone from changing settings or manually deploying later. No sign-in, setting change or deployment test was initiated.
  - **Publication boundary:** commit only these two files above the accepted estimator history. A later push of the exact final feature tip requires live ancestor verification and a proven no-automatic-deployment safeguard. No publication success is claimed in this entry; the actual commit identity, push result and final Git state belong in the closing session report. Do not edit the committed handoff just to add that result.

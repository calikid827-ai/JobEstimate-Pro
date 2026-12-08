import { handleApprovalSubmitPost } from "./handler"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function POST(
  req: Request,
  context: { params: Promise<{ token?: string }> }
) {
  return handleApprovalSubmitPost(req, context)
}

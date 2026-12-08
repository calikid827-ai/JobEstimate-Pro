import { handlePublicApprovalGet } from "./handler"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET(
  req: Request,
  context: { params: Promise<{ token?: string }> }
) {
  return handlePublicApprovalGet(req, context)
}

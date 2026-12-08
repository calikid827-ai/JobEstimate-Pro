import { handleApprovalStatusGet } from "./handler"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET(req: Request) {
  return handleApprovalStatusGet(req)
}

import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

export async function POST(request) {
  const secret =
    request.headers.get("x-revalidate-secret") ||
    request.headers.get("x-cms-revalidate-secret");

  const expected = process.env.REVALIDATE_SECRET || process.env.CMS_REVALIDATE_SECRET;

  if (!expected || secret !== expected) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const paths = body.paths || ["/"];

    for (const p of paths) {
      revalidatePath(p);
    }

    return NextResponse.json({ success: true, revalidated: paths, now: Date.now() });
  } catch (err) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

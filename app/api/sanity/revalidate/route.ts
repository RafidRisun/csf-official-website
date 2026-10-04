import { revalidateTag } from "next/cache";
import { parseBody } from "next-sanity/webhook";
import type { NextRequest } from "next/server";
import { contentTag } from "@/sanity/lib/config";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret)
    return Response.json(
      { error: "Webhook is not configured." },
      { status: 503 },
    );
  try {
    const { isValidSignature } = await parseBody(request, secret);
    if (!isValidSignature)
      return Response.json({ error: "Invalid signature." }, { status: 401 });
    revalidateTag(contentTag, { expire: 0 });
    return Response.json({ revalidated: true });
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
}

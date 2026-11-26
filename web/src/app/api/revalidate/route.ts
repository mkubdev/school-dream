import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";

/** Types Sanity dont la modification invalide le cache (une étiquette par type). */
const TAGS = new Set(["actualite", "action", "partenaire"]);

/**
 * Webhook Sanity : `POST /api/revalidate?secret=…` avec la projection
 * `{_type}`. Marque comme périmées les pages qui lisent ce type ; elles se
 * régénèrent à la visite suivante.
 */
export async function POST(req: NextRequest) {
  const secret = req.nextUrl.searchParams.get("secret");
  if (
    !process.env.SANITY_REVALIDATE_SECRET ||
    secret !== process.env.SANITY_REVALIDATE_SECRET
  ) {
    return NextResponse.json({ message: "Invalid secret" }, { status: 401 });
  }

  const body = await req.json().catch(() => null);
  const type = body?._type as string | undefined;
  if (!type || !TAGS.has(type)) {
    return NextResponse.json({ revalidated: false, type }, { status: 400 });
  }

  revalidateTag(type, "max");
  return NextResponse.json({ revalidated: true, type });
}

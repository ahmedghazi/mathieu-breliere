import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { SANITY_CACHE_TAG } from "@/app/sanity-api/sanity.live";

type WebhookPayload = {
  _type?: string;
  slug?: string;
};

/**
 * Sanity GROQ webhook -> on-demand revalidation on Vercel.
 *
 * Sanity webhook settings (sanity.io/manage > API > Webhooks):
 *  - URL:        https://<your-domain>/api/revalidate
 *  - Dataset:    the production dataset
 *  - Trigger on: Create, Update, Delete
 *  - Projection: {_type, "slug": slug.current}
 *  - HTTP method: POST
 *  - Secret:     same value as SANITY_REVALIDATE_SECRET on Vercel
 */
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return new NextResponse("Missing SANITY_REVALIDATE_SECRET", {
      status: 500,
    });
  }

  try {
    // Validates the signature and waits for Content Lake eventual consistency
    const { isValidSignature, body } = await parseBody<WebhookPayload>(
      req,
      secret,
      true,
    );

    if (!isValidSignature) {
      return new NextResponse("Invalid signature", { status: 401 });
    }
    if (!body?._type) {
      return new NextResponse("Bad request", { status: 400 });
    }

    // Pages reference each other (settings in the layout, article cards in
    // modules, related articles), so any publish invalidates all Sanity data.
    revalidateTag(SANITY_CACHE_TAG, { expire: 0 });

    return NextResponse.json({
      revalidated: true,
      type: body._type,
      slug: body.slug ?? null,
      now: Date.now(),
    });
  } catch (err) {
    console.error(err);
    return new NextResponse("Error while revalidating", { status: 500 });
  }
}

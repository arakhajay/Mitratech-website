import { NextRequest, NextResponse } from "next/server";
import { revalidatePath } from "next/cache";

function extractSlugs(body: unknown): string[] {
  const slugs = new Set<string>();

  const consider = (value: unknown) => {
    if (!value || typeof value !== "object") return;

    const record = value as Record<string, unknown>;
    const slugField = record.slug;

    if (typeof slugField === "string" && slugField.trim()) {
      slugs.add(slugField.trim());
      return;
    }

    if (slugField && typeof slugField === "object") {
      const current = (slugField as { current?: unknown }).current;
      if (typeof current === "string" && current.trim()) {
        slugs.add(current.trim());
      }
    }
  };

  if (Array.isArray(body)) {
    for (const item of body) consider(item);
  } else {
    consider(body);

    if (body && typeof body === "object") {
      const record = body as Record<string, unknown>;
      // Sanity webhook payloads sometimes nest the document
      consider(record.document);
      consider(record.result);
      if (Array.isArray(record.ids)) {
        // ids alone are not slugs; ignore
      }
    }
  }

  return [...slugs];
}

export async function POST(request: NextRequest) {
  const secret = request.nextUrl.searchParams.get("secret");

  if (!secret || secret !== process.env.SANITY_REVALIDATE_SECRET) {
    return NextResponse.json({ error: "Invalid secret" }, { status: 401 });
  }

  try {
    let slugs: string[] = [];

    const contentType = request.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      try {
        const body = await request.json();
        slugs = extractSlugs(body);
      } catch {
        // Empty or non-JSON body: still revalidate list + sitemap
        slugs = [];
      }
    }

    for (const slug of slugs) {
      revalidatePath(`/blog/${slug}`);
    }

    revalidatePath("/blog");
    revalidatePath("/sitemap.xml");

    return NextResponse.json({
      revalidated: true,
      paths: [...slugs.map((slug) => `/blog/${slug}`), "/blog", "/sitemap.xml"],
      now: Date.now(),
    });
  } catch (error) {
    console.error("Error revalidating:", error);
    return NextResponse.json(
      { error: "Error revalidating" },
      { status: 500 }
    );
  }
}

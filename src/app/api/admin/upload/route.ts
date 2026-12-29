import { NextResponse } from "next/server";
import { del, put } from "@vercel/blob";
import { getAdminStatus } from "@/lib/admin-auth";

/**
 * Admin-only image upload to Vercel Blob.
 *
 * POST multipart form field "file" returns { url }.
 * DELETE JSON { url } removes a blob previously uploaded here.
 *
 * Raster formats only. SVG is excluded on purpose: an uploaded SVG is
 * script-capable markup, and serving it from the blob host would hand
 * anyone with the link an XSS payload. Paste a local /public path for
 * vector artwork instead.
 */

const MAX_BYTES = 8 * 1024 * 1024;

const ALLOWED: Record<string, string> = {
  "image/png": "png",
  "image/jpeg": "jpg",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/avif": "avif",
};

/** Sniff magic bytes so a renamed file cannot spoof its MIME type. */
function sniff(bytes: Uint8Array): string | null {
  const ascii = (start: number, length: number) =>
    String.fromCharCode(...bytes.slice(start, start + length));
  if (bytes[0] === 0x89 && ascii(1, 3) === "PNG") return "image/png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (ascii(0, 4) === "GIF8") return "image/gif";
  if (ascii(0, 4) === "RIFF" && ascii(8, 4) === "WEBP") return "image/webp";
  if (ascii(4, 4) === "ftyp" && /^(avif|avis|mif1|mif2|msf1)$/.test(ascii(8, 4))) {
    return "image/avif";
  }
  return null;
}

async function requireAdminResponse(): Promise<NextResponse | null> {
  const status = await getAdminStatus();
  if (status.state === "authorised") return null;
  if (status.state === "setup-needed") {
    return NextResponse.json(
      {
        error:
          "Admin auth is not configured yet. Missing: " +
          status.missing.join(", ") +
          ". Image upload stays disabled until setup is complete.",
      },
      { status: 503 },
    );
  }
  return NextResponse.json(
    { error: "Unauthorised: admin access required." },
    { status: 401 },
  );
}

function blobTokenMissing(): NextResponse {
  return NextResponse.json(
    {
      error:
        "Image hosting is not configured yet: BLOB_READ_WRITE_TOKEN is " +
        "missing. Create a Vercel Blob store for this project and add " +
        "the token, then redeploy. Pasting an image URL or a local " +
        "/public path still works.",
    },
    { status: 503 },
  );
}

export async function POST(request: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const form = await request.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return NextResponse.json(
      { error: "No image file received. Send multipart form field \"file\"." },
      { status: 400 },
    );
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { error: "Image is too large. Maximum size is 8 MB." },
      { status: 413 },
    );
  }
  if (!ALLOWED[file.type]) {
    return NextResponse.json(
      {
        error:
          "Unsupported image type \"" + (file.type || "unknown") +
          "\". Allowed: PNG, JPEG, WebP, GIF, AVIF.",
      },
      { status: 400 },
    );
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  const sniffed = sniff(bytes.slice(0, 16));
  if (sniffed !== file.type) {
    return NextResponse.json(
      { error: "File content does not match its declared image type." },
      { status: 400 },
    );
  }

  if (!process.env.BLOB_READ_WRITE_TOKEN) return blobTokenMissing();

  const base = file.name
    .replace(/\.[^.]*$/, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "image";
  const pathname = "portfolio/" + base + "." + ALLOWED[file.type];

  try {
    const blob = await put(pathname, file, {
      access: "public",
      addRandomSuffix: true,
      contentType: file.type,
    });
    return NextResponse.json({ url: blob.url, pathname: blob.pathname });
  } catch {
    return NextResponse.json(
      { error: "Upload to Vercel Blob failed. Try again." },
      { status: 502 },
    );
  }
}

export async function DELETE(request: Request) {
  const denied = await requireAdminResponse();
  if (denied) return denied;

  const body = (await request.json().catch(() => null)) as
    | { url?: unknown }
    | null;
  const url = typeof body?.url === "string" ? body.url : "";
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return NextResponse.json({ error: "A valid blob URL is required." }, { status: 400 });
  }
  if (
    parsed.protocol !== "https:" ||
    !parsed.hostname.endsWith(".public.blob.vercel-storage.com")
  ) {
    return NextResponse.json(
      { error: "Only Vercel Blob URLs can be deleted here." },
      { status: 400 },
    );
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) return blobTokenMissing();

  try {
    await del(url);
  } catch {
    // Best effort: the field is cleared either way, an orphaned blob is
    // harmless and can be removed from the Vercel dashboard.
    return NextResponse.json({ ok: false, error: "Blob delete failed." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

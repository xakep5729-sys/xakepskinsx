import crypto from "node:crypto";

export default async function handler(req) {
  const url = new URL(req.url);
  const skinId = url.searchParams.get("id") || "";
  const rawName = url.searchParams.get("name") || skinId;
  const sig = url.searchParams.get("sig") || "";
  const exp = parseInt(url.searchParams.get("exp") || "0", 10);

  const secret = process.env["SESSION_SECRET"] || "xakep31skins2024netlifySecret";
  const expected = crypto.createHmac("sha256", secret).update(`${skinId}:${exp}`).digest("hex");

  if (!skinId || sig !== expected || Date.now() > exp) {
    return new Response(
      JSON.stringify({ error: "[HATA-1] İmza geçersiz veya süresi dolmuş. Sayfayı yenileyip tekrar deneyin." }),
      { status: 403, headers: { "Content-Type": "application/json" } }
    );
  }

  const championId = Math.floor(parseInt(skinId, 10) / 1000);
  const githubUrl = `https://raw.githubusercontent.com/Alban1911/LeagueSkins/main/skins/${championId}/${skinId}/${skinId}.fantome`;
  let displayFilename;
  try {
    displayFilename = decodeURIComponent(rawName).replace(/["\\\r\n]/g, "").trim() || skinId;
  } catch (_) {
    displayFilename = skinId;
  }

  try {
    const ghRes = await fetch(githubUrl, {
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; LeagueSkins/1.0)",
        "Accept": "*/*",
      }
    });

    if (!ghRes.ok) {
      return new Response(
        JSON.stringify({ error: `[HATA-2] Bu skin henüz eklenmemiş (GitHub ${ghRes.status}). ID: ${skinId}` }),
        { status: 403, headers: { "Content-Type": "application/json" } }
      );
    }

    const data = await ghRes.arrayBuffer();
    // RFC 5987: filename= must be ASCII-only, filename*= carries the UTF-8 encoded display name
    const asciiFilename = skinId + ".fantome";
    const utf8Filename = encodeURIComponent(displayFilename + ".fantome");
    return new Response(data, {
      status: 200,
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Disposition": `attachment; filename="${asciiFilename}"; filename*=UTF-8''${utf8Filename}`,
        "Content-Length": String(data.byteLength),
      },
    });
  } catch (err) {
    return new Response(
      JSON.stringify({ error: `[HATA-3] GitHub bağlantı hatası: ${err?.message || "bilinmiyor"}` }),
      { status: 403, headers: { "Content-Type": "application/json" } }
    );
  }
}

import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  const url = new URL(req.url);
  const article = url.searchParams.get("art");
  
  if (!article) {
    return new Response(JSON.stringify({ name: "" }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
    });
  }
  
  try {
    const res = await fetch(`https://www.dns-shop.ru/product/${article}/`, {
      headers: {
        "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X)",
        "Accept": "text/html"
      }
    });
    
    const html = await res.text();
    
    let match = html.match(/property=["']og:title["'][^>]*content=["']([^"']+)["']/i);
    if (!match) match = html.match(/<title>([^<]+)<\/title>/i);
    
    let name = "";
    if (match) {
      name = match[1].trim()
        .replace(/^Купить\s+/i, "")
        .replace(/\s*[-–—|].*$/, "")
        .trim();
    }
    
    return new Response(JSON.stringify({ name: name }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
    });
  } catch (e) {
    return new Response(JSON.stringify({ name: "", error: e.message }), {
      headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" }
    });
  }
});

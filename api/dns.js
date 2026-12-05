export default async function handler(req, res) {
  const article = req.query.art;
  
  if (!article) {
    return res.status(200).json({ name: '' });
  }
  
  const url = `https://www.dns-shop.ru/product/${article}/`;
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15',
        'Accept': 'text/html,application/xhtml+xml'
      },
      redirect: 'follow'
    });
    
    const html = await response.text();
    
    let match = html.match(/property=["']og:title["'][^>]*content=["']([^"']+)["']/i);
    if (!match) match = html.match(/content=["']([^"']+)["'][^>]*property=["']og:title["']/i);
    if (!match) match = html.match(/<title>([^<]+)<\/title>/i);
    
    let name = '';
    if (match) {
      name = match[1].trim()
        .replace(/^Купить\s+/i, '')
        .replace(/\s*[-–—|].*$/, '')
        .trim();
    }
    
    res.status(200).json({ name: name });
  } catch (e) {
    res.status(200).json({ name: '', error: e.message });
  }
}

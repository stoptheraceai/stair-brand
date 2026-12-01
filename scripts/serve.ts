// Serves the repo root so the guide can load ../dist and ../logos: bun run guide, then open /guide/.
const root = new URL('..', import.meta.url).pathname;
const server = Bun.serve({
  port: Number(process.env.PORT ?? 4400),
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.endsWith('/')) path += 'index.html';
    const file = Bun.file(root + path.replace(/^\/+/, ''));
    return (await file.exists()) ? new Response(file) : new Response('Not found', { status: 404 });
  },
});
console.log(`guide: http://localhost:${server.port}/guide/`);

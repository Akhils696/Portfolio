import assert from "node:assert/strict";
import { test } from "node:test";
import { createServer } from "vite";

test("legacy app serves its JSX entry and proxies resume requests", async (t) => {
  const server = await createServer({ server: { port: 0, host: "127.0.0.1" } });
  t.after(() => server.close());
  await server.listen();
  const base = server.resolvedUrls.local[0];
  const html = await (await fetch(base)).text();
  assert.match(html, /src="\/src\/index.jsx"/);
  const entry = await fetch(new URL("/src/index.jsx", base));
  assert.equal(entry.status, 200);
  assert.match(entry.headers.get("content-type"), /javascript/);
  assert.equal(server.config.server.proxy["/api"], "http://localhost:5000");
});

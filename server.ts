import { mockPosts } from "./src/lib/data";

const server = Bun.serve({
  port: 3001,
  fetch(req) {
    const url = new URL(req.url);

    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json",
    };

    if (req.method === "OPTIONS") {
      return new Response(null, { headers });
    }

    if (url.pathname === "/posts" && req.method === "GET") {
      return new Response(JSON.stringify(mockPosts), { headers });
    }

    return new Response("Not Found", { status: 404, headers });
  },
});

console.log(`Server running at ${server.url}`);

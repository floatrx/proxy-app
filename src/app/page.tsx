export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "monospace" }}>
      <h1>Proxy App</h1>
      <p>
        Usage: <code>GET /proxy/html?url=&lt;encoded_url&gt;</code>
      </p>
    </main>
  );
}

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-live="polite"
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 40,
      }}
    >
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: 10 }}>
        <span
          aria-hidden="true"
          style={{
            width: 10,
            height: 10,
            margin: "0 auto",
            border: "1.5px solid var(--secondary)",
            transform: "rotate(45deg)",
          }}
        />
        <p style={{ fontSize: "0.85rem", color: "var(--muted)", letterSpacing: "0.06em" }}>
          Loading…
        </p>
      </div>
    </main>
  );
}

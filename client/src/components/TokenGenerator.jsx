function TokenGenerator({ onGenerate, generatedToken, isLoading }) {
  return (
    <section className="card">
      <h2>Token Generator</h2>
      <p className="muted">Click the button to get your queue token.</p>
      <button className="primary" onClick={onGenerate} disabled={isLoading}>
        {isLoading ? "Generating..." : "Get Token"}
      </button>
      {generatedToken && (
        <p className="token-chip">Your token: #{generatedToken}</p>
      )}
    </section>
  );
}

export default TokenGenerator;

function CurrentToken({ token, isLoading }) {
  return (
    <section className="card">
      <h2>Now Serving</h2>
      {isLoading ? (
        <p className="muted">Refreshing current token...</p>
      ) : token ? (
        <p className="current-token">Token #{token.token_number}</p>
      ) : (
        <p className="muted">No active token</p>
      )}
    </section>
  );
}

export default CurrentToken;

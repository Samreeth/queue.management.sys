function Controls({ onNext, disabled, isLoading }) {
  return (
    <section className="card">
      <h2>Admin Controls</h2>
      <p className="muted">Call the next waiting token.</p>
      <button className="secondary" onClick={onNext} disabled={disabled || isLoading}>
        {isLoading ? "Updating..." : "Next Token"}
      </button>
      {disabled && !isLoading && <p className="muted">No tokens in the queue.</p>}
    </section>
  );
}

export default Controls;

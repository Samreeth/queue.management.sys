function QueueList({ queue, isLoading }) {
  return (
    <section className="card">
      <h2>Waiting Queue</h2>
      {isLoading ? (
        <p className="muted">Loading queue...</p>
      ) : queue.length === 0 ? (
        <p className="muted">Queue is empty</p>
      ) : (
        <ul className="queue-list">
          {queue.map((item) => (
            <li key={item.id}>Token #{item.token_number}</li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default QueueList;

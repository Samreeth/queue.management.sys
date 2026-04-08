import { useCallback, useEffect, useMemo, useState } from "react";
import TokenGenerator from "./components/TokenGenerator";
import CurrentToken from "./components/CurrentToken";
import Controls from "./components/Controls";
import QueueList from "./components/QueueList";
import { api } from "./api";
import "./App.css";

function App() {
  const [generatedToken, setGeneratedToken] = useState(null);
  const [currentToken, setCurrentToken] = useState(null);
  const [queue, setQueue] = useState([]);

  const [isGenerating, setIsGenerating] = useState(false);
  const [isFetchingCurrent, setIsFetchingCurrent] = useState(true);
  const [isFetchingQueue, setIsFetchingQueue] = useState(true);
  const [isMovingNext, setIsMovingNext] = useState(false);
  
  const [error, setError] = useState("");

  const refreshCurrent = useCallback(async () => {
    setIsFetchingCurrent(true);
    try {
      const data = await api.getCurrentToken();
      setCurrentToken(data.current);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to fetch current token");
    } finally {
      setIsFetchingCurrent(false);
    }
  }, []);

  const refreshQueue = useCallback(async () => {
    setIsFetchingQueue(true);
    try {
      const data = await api.getQueue();
      setQueue(data.queue || []);
      setError("");
    } catch (err) {
      setError(err.message || "Unable to fetch queue");
    } finally {
      setIsFetchingQueue(false);
    }
  }, []);

  const refreshAll = useCallback(async () => {
    await Promise.all([refreshCurrent(), refreshQueue()]);
  }, [refreshCurrent, refreshQueue]);

  useEffect(() => {
    refreshAll();

    // Keep displays in sync without manual refresh.

    const intervalId = setInterval(() => {
      refreshAll();
    }, 10000); 

    return () => clearInterval(intervalId);
  }, [refreshAll]);

  const handleGenerateToken = async () => {
    setIsGenerating(true);
    try {
      const data = await api.createToken();
      setGeneratedToken(data.token.token_number);
      setError("");
      await refreshAll();
    } catch (err) {
      setError(err.message || "Unable to generate token");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNextToken = async () => {
    setIsMovingNext(true);
    try {
      await api.moveToNextToken();
      setError("");
      await refreshAll();
    } catch (err) {
      setError(err.message || "Unable to move to next token");
    } finally {
      setIsMovingNext(false);
    }
  };

  const isNextDisabled = useMemo(() => {
    return !currentToken && queue.length === 0;
  }, [currentToken, queue.length]);

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Hospital Queue Management</h1>
        <p>Single token queue with live updates</p>
      </header>

      {error && <p className="error-banner">{error}</p>}

      <section className="grid-layout">
        <TokenGenerator
          onGenerate={handleGenerateToken}
          generatedToken={generatedToken}
          isLoading={isGenerating}
        />
        <CurrentToken token={currentToken} isLoading={isFetchingCurrent} />
        <Controls
          onNext={handleNextToken}
          disabled={isNextDisabled}
          isLoading={isMovingNext}
        />
        <QueueList queue={queue} isLoading={isFetchingQueue} />
      </section>
    </main>
  );
}

export default App;

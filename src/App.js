import { useState } from "react";

const STATES = {
  idle: { title: "Ready", message: "Select an action to see how the interface responds." },
  loading: { title: "Loading data", message: "We’re securely fetching the latest information for you." },
  success: { title: "Data loaded", message: "Everything is ready. You can continue with your next step." },
  error: { title: "Unable to load data", message: "Something didn’t go as planned. Please try again." },
  empty: { title: "No results found", message: "There’s nothing to show here yet. Check back later." }
};

export default function App() {
  const [state, setState] = useState("idle");
  const [dark, setDark] = useState(false);
  const [history, setHistory] = useState(["idle"]);

  const updateState = (next) => {
    setState(next);
    setHistory((h) => [...h.slice(-4), next]);
  };

  const simulateLoading = async () => {
    updateState("loading");
    await new Promise((r) => setTimeout(r, 1600));
    Math.random() > 0.3 ? updateState("success") : updateState("error");
  };

  return (
    <div className={dark ? "app dark" : "app"}>
      <header className="top">
        <h1>UI Feedback States</h1>
        <button className="mode-toggle" onClick={() => setDark(!dark)}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <div className="layout">
        <aside className="actions">
          <button onClick={simulateLoading}>Load</button>
          <button onClick={() => updateState("success")}>Success</button>
          <button onClick={() => updateState("error")}>Error</button>
          <button onClick={() => updateState("empty")}>Empty</button>
          <button className="secondary" onClick={() => updateState("idle")}>Reset</button>
        </aside>

        <section className="card">
          <span key={state} className={`badge badge--pill badge--${state}`}>
            {state}
          </span>
          <h2>{STATES[state].title}</h2>
          <p>{STATES[state].message}</p>

          {state === "error" && (
            <button className="retry" onClick={simulateLoading}>Retry</button>
          )}

          <div className="history">
            <span>Recent states</span>
            <p>{history.join(" → ")}</p>
          </div>
        </section>
      </div>
    </div>
  );
}
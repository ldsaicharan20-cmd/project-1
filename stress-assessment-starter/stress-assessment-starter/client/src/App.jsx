import { useEffect, useMemo, useState } from "react";

const API = "http://localhost:4000/api";

export default function App() {
  const [assessment, setAssessment] = useState(null);
  const [responses, setResponses] = useState({});
  const [step, setStep] = useState(-1);
  const [results, setResults] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch(`${API}/assessment`)
      .then(r => { if (!r.ok) throw new Error("Could not load assessment."); return r.json(); })
      .then(setAssessment)
      .catch(e => setError(e.message));
  }, []);

  const exercises = assessment?.exercises ?? [];
  const current = exercises[step];
  const completed = useMemo(() => exercises.filter(ex => {
    const answers = responses[ex.id] ?? {};
    return ex.type === "life-events"
      ? ex.events.every(event => typeof answers[event.id] === "boolean")
      : ex.questions.every(q => Boolean(answers[q.id]));
  }).length, [exercises, responses]);

  function setAnswer(exerciseId, questionId, value) {
    setResponses(old => ({ ...old, [exerciseId]: { ...(old[exerciseId] ?? {}), [questionId]: value } }));
  }

  async function submit() {
    setError("");
    setBusy(true);
    try {
      const response = await fetch(`${API}/score`, {
        method:"POST", headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({ responses })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Could not calculate results.");
      setResults(data);
      setStep(exercises.length);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (!assessment) return <main className="shell"><p>{error || "Loading assessment…"}</p></main>;

  if (step === -1) return (
    <main className="shell">
      <header className="brand"><span className="mark">S</span><span>Wellbeing / Self-assessment</span></header>
      <section className="hero card">
        <p className="eyebrow">A guided check-in</p>
        <h1>{assessment.title}</h1>
        <p className="lead">{assessment.intro}</p>
        <div className="notice">{assessment.disclaimer}</div>
        <div className="hero-meta"><span>7 exercises</span><span>•</span><span>About 10–15 minutes</span></div>
        <button className="primary" onClick={() => setStep(0)}>Begin assessment <span>→</span></button>
      </section>
    </main>
  );

  if (step === exercises.length) return (
    <main className="shell">
      <header className="brand"><span className="mark">S</span><span>Assessment results</span></header>
      <section className="card results-head">
        <p className="eyebrow">Your summary</p><h1>Assessment complete</h1>
        <p className="lead">These results reflect the responses you entered and the sample scoring rules configured for this demo.</p>
      </section>
      <section className="results-grid">
        {results?.results.map(result => (
          <article className="card result" key={result.exerciseId}>
            <div className="result-top"><span className="result-id">EX {result.exerciseId}</span><span className="category">{result.category}</span></div>
            <h2>{result.exerciseName}</h2>
            <div className="score">{result.score}<small> points</small></div>
            <p>{result.interpretation}</p>
          </article>
        ))}
      </section>
      <section className="card next-steps">
        <h2>General wellness next steps</h2>
        <ul><li>Notice which situations tend to increase your stress.</li><li>Try a short breathing or grounding break when you feel overwhelmed.</li><li>Consider talking with someone you trust or a qualified professional if stress is affecting daily life.</li></ul>
        <p className="muted">These are general suggestions, not a personalized clinical recommendation.</p>
        <button className="secondary" onClick={() => { setResponses({}); setResults(null); setStep(-1); }}>Start again</button>
      </section>
    </main>
  );

  const answerMap = responses[current.id] ?? {};
  const isLife = current.type === "life-events";
  const items = isLife ? current.events : current.questions;
  const answeredCount = isLife
    ? items.filter(item => typeof answerMap[item.id] === "boolean").length
    : items.filter(item => Boolean(answerMap[item.id])).length;
  const isLast = step === exercises.length - 1;
  const allAnswered = answeredCount === items.length;

  return (
    <main className="shell">
      <header className="brand"><span className="mark">S</span><span>Wellbeing / Self-assessment</span><span className="header-spacer"/><button className="text-button" onClick={() => setStep(-1)}>Exit</button></header>
      <div className="progress-row"><span>Exercise {step + 1} of {exercises.length}</span><span>{completed} of {exercises.length} complete</span></div>
      <div className="progress"><span style={{ width:`${((step + 1) / exercises.length) * 100}%` }}/></div>
      <section className="assessment-heading">
        <p className="eyebrow">Assessment</p><h1>{current.name}</h1><p className="lead">{current.instructions}</p>
      </section>
      <section className="question-list">
        {items.map((item, index) => (
          <article className="card question" key={item.id}>
            <div className="question-title"><span className="number">{index + 1}</span><h2>{item.label ?? item.text}</h2>{isLife && <span className="points">{item.points} pts</span>}</div>
            {isLife ? (
              <div className="yes-no">
                <button className={answerMap[item.id] === true ? "choice selected" : "choice"} onClick={() => setAnswer(current.id, item.id, true)}>Yes</button>
                <button className={answerMap[item.id] === false ? "choice selected" : "choice"} onClick={() => setAnswer(current.id, item.id, false)}>No</button>
              </div>
            ) : (
              <div className="options">
                {current.options.map(option => (
                  <label className={answerMap[item.id] === option.value ? "option selected" : "option"} key={option.value}>
                    <input type="radio" name={`q-${current.id}-${item.id}`} value={option.value} checked={answerMap[item.id] === option.value} onChange={() => setAnswer(current.id, item.id, option.value)} />
                    <span className="option-letter">{option.value}</span><span>{option.label}</span>
                  </label>
                ))}
              </div>
            )}
          </article>
        ))}
      </section>
      {error && <div className="error">{error}</div>}
      <footer className="footer-nav">
        <button className="secondary" onClick={() => setStep(step - 1)}>← Back</button>
        <span>{answeredCount} / {items.length} answered</span>
        {isLast
          ? <button className="primary" disabled={busy || !allAnswered} onClick={submit}>{busy ? "Calculating…" : "View results →"}</button>
          : <button className="primary" disabled={!allAnswered} onClick={() => setStep(step + 1)}>Next exercise →</button>}
      </footer>
      {!allAnswered && <p className="muted footer-hint">Answer every item to continue. You can go back and change your answers.</p>}
    </main>
  );
}

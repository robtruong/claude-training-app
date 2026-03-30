"use client";
import { use, useState } from "react";
import Link from "next/link";
import { quizzes } from "@/data/quizzes";
import { notFound } from "next/navigation";

const colorMap: Record<string, { gradient: string; border: string; badge: string; badgeText: string; accent: string; accentRgb: string }> = {
  gee:    { gradient: "linear-gradient(135deg, #7c3aed, #5b21b6)", border: "#7c3aed40", badge: "#7c3aed30", badgeText: "#c4b5fd", accent: "#7c3aed", accentRgb: "124,58,237" },
  rasty:  { gradient: "linear-gradient(135deg, #2563eb, #1d4ed8)", border: "#3b82f640", badge: "#2563eb30", badgeText: "#93c5fd", accent: "#2563eb", accentRgb: "37,99,235" },
  ira:    { gradient: "linear-gradient(135deg, #16a34a, #15803d)", border: "#22c55e40", badge: "#16a34a30", badgeText: "#86efac", accent: "#16a34a", accentRgb: "22,163,74" },
  edmarc: { gradient: "linear-gradient(135deg, #ea580c, #c2410c)", border: "#f9731640", badge: "#ea580c30", badgeText: "#fdba74", accent: "#ea580c", accentRgb: "234,88,12" },
};

export default function QuizPage({ params }: { params: Promise<{ role: string }> }) {
  const { role } = use(params);
  const quiz = quizzes[role];
  if (!quiz) notFound();

  const colors = colorMap[role];
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quiz.questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const question = quiz.questions[current];
  const isLast = current === quiz.questions.length - 1;
  const score = answers.filter((a, i) => a === quiz.questions[i].correct).length;
  const pct = Math.round((score / quiz.questions.length) * 100);

  function handleSelect(idx: number) {
    if (revealed) return;
    setSelected(idx);
  }

  function handleNext() {
    const updated = [...answers];
    updated[current] = selected;
    setAnswers(updated);
    if (isLast) {
      setShowResult(true);
    } else {
      setCurrent(current + 1);
      setSelected(answers[current + 1]);
      setRevealed(false);
    }
  }

  function handleCheck() {
    const updated = [...answers];
    updated[current] = selected;
    setAnswers(updated);
    setRevealed(true);
  }

  function getScoreLabel() {
    if (pct >= 90) return { label: "Expert", emoji: "🏆", color: "#4ade80" };
    if (pct >= 70) return { label: "Proficient", emoji: "⭐", color: "#facc15" };
    if (pct >= 50) return { label: "Developing", emoji: "📈", color: "#fb923c" };
    return { label: "Needs Practice", emoji: "🔄", color: "#f87171" };
  }

  if (showResult) {
    const scoreInfo = getScoreLabel();
    return (
      <main style={{ minHeight: "100vh", background: "#0f0f13", color: "white", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
        <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px" }}>
          <div style={{ maxWidth: 720, margin: "0 auto" }}>
            <Link href="/" style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: 13 }}>← Back to home</Link>
          </div>
        </div>

        <div style={{ maxWidth: 720, margin: "0 auto", padding: "48px 24px" }}>
          {/* Score card */}
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 20, padding: 40, textAlign: "center", marginBottom: 40 }}>
            <div style={{ fontSize: 56, marginBottom: 8 }}>{scoreInfo.emoji}</div>
            <h1 style={{ fontSize: 36, fontWeight: 800, margin: "0 0 8px", color: "white" }}>{quiz.name.split(" — ")[0]}&apos;s Scorecard</h1>
            <div style={{ fontSize: 72, fontWeight: 900, color: scoreInfo.color, lineHeight: 1, margin: "20px 0 8px" }}>{pct}%</div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 16, margin: "0 0 8px" }}>{score} out of {quiz.questions.length} correct</p>
            <span style={{ fontSize: 14, fontWeight: 700, color: scoreInfo.color, background: `${scoreInfo.color}20`, padding: "6px 16px", borderRadius: 99, display: "inline-block" }}>{scoreInfo.label}</span>

            {pct < 80 && (
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginTop: 20, maxWidth: 400, margin: "20px auto 0" }}>
                Review the explanations below for any missed questions, then revisit the roadmap to strengthen those areas before retaking.
              </p>
            )}
            {pct >= 80 && (
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginTop: 20, maxWidth: 400, margin: "20px auto 0" }}>
                Great work! Share this screenshot with Rob as your quiz deliverable. Keep building your skills throughout the month.
              </p>
            )}
          </div>

          {/* Review all questions */}
          <h2 style={{ fontSize: 18, fontWeight: 700, color: "rgba(255,255,255,0.8)", marginBottom: 20 }}>Full Review</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {quiz.questions.map((q, idx) => {
              const userAnswer = answers[idx];
              const isCorrect = userAnswer === q.correct;
              return (
                <div key={q.id} style={{ background: "rgba(255,255,255,0.02)", border: `1px solid ${isCorrect ? "#22c55e30" : "#f8717130"}`, borderRadius: 14, padding: 20 }}>
                  <div style={{ display: "flex", gap: 10, marginBottom: 12 }}>
                    <span style={{ width: 24, height: 24, borderRadius: "50%", background: isCorrect ? "#22c55e30" : "#f8717130", color: isCorrect ? "#4ade80" : "#f87171", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, flexShrink: 0 }}>
                      {isCorrect ? "✓" : "✗"}
                    </span>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "rgba(255,255,255,0.85)", lineHeight: 1.5 }}>Q{idx + 1}: {q.question}</p>
                  </div>
                  {!isCorrect && (
                    <div style={{ marginBottom: 8, padding: "8px 12px", background: "#f8717115", borderRadius: 8, fontSize: 13, color: "#fca5a5" }}>
                      Your answer: {userAnswer !== null ? q.options[userAnswer] : "Not answered"}
                    </div>
                  )}
                  <div style={{ marginBottom: 10, padding: "8px 12px", background: "#22c55e15", borderRadius: 8, fontSize: 13, color: "#86efac" }}>
                    ✓ {q.options[q.correct]}
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.45)", lineHeight: 1.6, borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 10 }}>
                    💡 {q.explanation}
                  </p>
                </div>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: 12, marginTop: 32, justifyContent: "center" }}>
            <button
              onClick={() => { setCurrent(0); setSelected(null); setAnswers(new Array(quiz.questions.length).fill(null)); setShowResult(false); setRevealed(false); }}
              style={{ padding: "12px 28px", borderRadius: 12, fontWeight: 700, fontSize: 14, background: colors.gradient, color: "white", border: "none", cursor: "pointer" }}
            >
              Retake Quiz
            </button>
            <Link href={`/roadmap/${role}`} style={{ padding: "12px 28px", borderRadius: 12, fontWeight: 600, fontSize: 14, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>
              Back to Roadmap
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main style={{ minHeight: "100vh", background: "#0f0f13", color: "white", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px" }}>
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href={`/roadmap/${role}`} style={{ color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: 13 }}>← Back to roadmap</Link>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)", padding: "4px 12px", borderRadius: 99 }}>
            Question {current + 1} of {quiz.questions.length}
          </span>
        </div>
      </div>

      <div style={{ maxWidth: 720, margin: "0 auto", padding: "40px 24px" }}>
        {/* Progress bar */}
        <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 99, height: 4, marginBottom: 40, overflow: "hidden" }}>
          <div style={{ height: "100%", background: colors.gradient, width: `${((current + 1) / quiz.questions.length) * 100}%`, transition: "width 0.3s ease", borderRadius: 99 }} />
        </div>

        {/* Section label */}
        <div style={{ marginBottom: 8 }}>
          <span style={{ fontSize: 11, color: colors.badgeText, background: colors.badge, padding: "3px 10px", borderRadius: 99, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>
            {current < 5 ? "Claude Fundamentals" : "Role-Specific"}
          </span>
        </div>

        {/* Question */}
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "white", lineHeight: 1.4, marginBottom: 32 }}>
          {question.question}
        </h2>

        {/* Options */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 32 }}>
          {question.options.map((option, idx) => {
            let bg = "rgba(255,255,255,0.03)";
            let border = "rgba(255,255,255,0.1)";
            let textColor = "rgba(255,255,255,0.75)";

            if (revealed) {
              if (idx === question.correct) {
                bg = "#22c55e15"; border = "#22c55e50"; textColor = "#86efac";
              } else if (idx === selected && idx !== question.correct) {
                bg = "#f8717115"; border = "#f8717150"; textColor = "#fca5a5";
              }
            } else if (selected === idx) {
              bg = `rgba(${colors.accentRgb}, 0.12)`;
              border = `rgba(${colors.accentRgb}, 0.5)`;
              textColor = "white";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelect(idx)}
                style={{
                  background: bg,
                  border: `1.5px solid ${border}`,
                  borderRadius: 12,
                  padding: "14px 18px",
                  textAlign: "left",
                  color: textColor,
                  fontSize: 14,
                  lineHeight: 1.5,
                  cursor: revealed ? "default" : "pointer",
                  transition: "all 0.15s ease",
                  display: "flex",
                  gap: 12,
                  alignItems: "flex-start",
                }}
              >
                <span style={{ width: 22, height: 22, borderRadius: "50%", border: `1.5px solid ${border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0, marginTop: 1 }}>
                  {revealed && idx === question.correct ? "✓" : revealed && idx === selected && idx !== question.correct ? "✗" : String.fromCharCode(65 + idx)}
                </span>
                {option}
              </button>
            );
          })}
        </div>

        {/* Explanation (shown after reveal) */}
        {revealed && (
          <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: 18, marginBottom: 24 }}>
            <p style={{ margin: 0, fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.7 }}>
              <strong style={{ color: "rgba(255,255,255,0.85)" }}>💡 Why this matters: </strong>{question.explanation}
            </p>
          </div>
        )}

        {/* Action buttons */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 12 }}>
          {!revealed && selected !== null && (
            <button
              onClick={handleCheck}
              style={{ padding: "12px 24px", borderRadius: 12, fontWeight: 600, fontSize: 14, background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.8)", cursor: "pointer" }}
            >
              Check Answer
            </button>
          )}
          {revealed && (
            <button
              onClick={handleNext}
              style={{ padding: "12px 28px", borderRadius: 12, fontWeight: 700, fontSize: 14, background: colors.gradient, color: "white", border: "none", cursor: "pointer" }}
            >
              {isLast ? "See My Score →" : "Next Question →"}
            </button>
          )}
          {!revealed && selected === null && (
            <p style={{ color: "rgba(255,255,255,0.3)", fontSize: 13, margin: 0, alignSelf: "center" }}>Select an answer to continue</p>
          )}
        </div>
      </div>
    </main>
  );
}

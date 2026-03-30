"use client";
import { use } from "react";
import Link from "next/link";
import { roadmaps } from "@/data/roadmaps";
import { notFound } from "next/navigation";

const colorMap: Record<string, { gradient: string; border: string; badge: string; badgeText: string; accent: string }> = {
  gee:    { gradient: "linear-gradient(135deg, #7c3aed, #5b21b6)", border: "#7c3aed40", badge: "#7c3aed30", badgeText: "#c4b5fd", accent: "#7c3aed" },
  rasty:  { gradient: "linear-gradient(135deg, #2563eb, #1d4ed8)", border: "#3b82f640", badge: "#2563eb30", badgeText: "#93c5fd", accent: "#2563eb" },
  ira:    { gradient: "linear-gradient(135deg, #16a34a, #15803d)", border: "#22c55e40", badge: "#16a34a30", badgeText: "#86efac", accent: "#16a34a" },
  edmarc: { gradient: "linear-gradient(135deg, #ea580c, #c2410c)", border: "#f9731640", badge: "#ea580c30", badgeText: "#fdba74", accent: "#ea580c" },
};

export default function RoadmapPage({ params }: { params: Promise<{ role: string }> }) {
  const { role } = use(params);
  const roadmap = roadmaps[role];
  if (!roadmap) notFound();

  const colors = colorMap[role];

  return (
    <main style={{ minHeight: "100vh", background: "#0f0f13", color: "white", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.5)", textDecoration: "none", fontSize: 13 }}>
            ← Back to home
          </Link>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)", padding: "4px 12px", borderRadius: 99 }}>30-Day Roadmap</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{ maxWidth: 800, margin: "0 auto", padding: "48px 24px 40px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: colors.gradient, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28 }}>
            {roadmap.emoji}
          </div>
          <div>
            <h1 style={{ fontSize: 32, fontWeight: 800, margin: 0, color: "white" }}>{roadmap.name}&apos;s 30-Day Claude Roadmap</h1>
            <span style={{ fontSize: 12, fontWeight: 600, background: colors.badge, color: colors.badgeText, padding: "3px 10px", borderRadius: 99, display: "inline-block", marginTop: 6 }}>{roadmap.description.split(" — ")[0]}</span>
          </div>
        </div>

        {/* Overview */}
        <div style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 12, padding: 20, marginBottom: 40 }}>
          <p style={{ margin: 0, color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.7 }}>
            🎯 <strong style={{ color: "rgba(255,255,255,0.85)" }}>Goal:</strong> By end of April, {roadmap.name} will be proficient in Claude Cowork — with a working MD file, at least 2 saved skills, and a demonstrated habit of using Claude for real daily tasks. Each phase ends with a concrete deliverable to submit to Rob.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {roadmap.milestones.map((milestone, idx) => (
            <div key={idx} style={{ display: "flex", gap: 20, marginBottom: 32, position: "relative" }}>
              {/* Line */}
              {idx < roadmap.milestones.length - 1 && (
                <div style={{ position: "absolute", left: 19, top: 44, width: 2, height: "calc(100% + 8px)", background: "rgba(255,255,255,0.07)" }} />
              )}
              {/* Circle */}
              <div style={{ flexShrink: 0, width: 40, height: 40, borderRadius: "50%", background: idx === 0 ? colors.gradient : "rgba(255,255,255,0.06)", border: `2px solid ${idx === 0 ? colors.accent : "rgba(255,255,255,0.1)"}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14, color: "white", zIndex: 1 }}>
                {idx + 1}
              </div>
              {/* Content */}
              <div style={{ flex: 1, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 14, padding: 20, paddingBottom: 22 }}>
                <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 14, flexWrap: "wrap", gap: 8 }}>
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700, color: "white" }}>{milestone.title}</h3>
                  <span style={{ fontSize: 11, color: colors.badgeText, background: colors.badge, padding: "3px 10px", borderRadius: 99, fontWeight: 600 }}>{milestone.day}</span>
                </div>

                {/* Tasks */}
                <ul style={{ margin: "0 0 16px", padding: 0, listStyle: "none" }}>
                  {milestone.tasks.map((task, tIdx) => (
                    <li key={tIdx} style={{ display: "flex", gap: 10, marginBottom: 10, alignItems: "flex-start" }}>
                      <span style={{ width: 20, height: 20, borderRadius: 6, border: "1.5px solid rgba(255,255,255,0.15)", flexShrink: 0, marginTop: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <span style={{ width: 8, height: 8, borderRadius: 2, background: "rgba(255,255,255,0.1)", display: "block" }}></span>
                      </span>
                      <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, lineHeight: 1.5 }}>{task}</span>
                    </li>
                  ))}
                </ul>

                {/* Deliverable */}
                <div style={{ background: `${colors.badge}`, border: `1px solid ${colors.border}`, borderRadius: 10, padding: "10px 14px" }}>
                  <p style={{ margin: 0, fontSize: 12, color: colors.badgeText, lineHeight: 1.5 }}>
                    <strong>📎 Deliverable:</strong> {milestone.deliverable}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 40, textAlign: "center", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 16, padding: 32 }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, marginBottom: 20 }}>
            Ready to test your knowledge? Take the quiz after completing your milestones.
          </p>
          <Link href={`/quiz/${role}`} style={{ display: "inline-block", padding: "12px 32px", borderRadius: 12, fontWeight: 700, fontSize: 14, background: colors.gradient, color: "white", textDecoration: "none" }}>
            Take the Quiz →
          </Link>
        </div>
      </div>
    </main>
  );
}

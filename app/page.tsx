import Link from "next/link";

const members = [
  {
    role: "gee",
    name: "Gee",
    title: "Brand Manager",
    emoji: "🎯",
    gradientFrom: "#7c3aed",
    gradientTo: "#5b21b6",
    borderColor: "#7c3aed40",
    badgeBg: "#7c3aed30",
    badgeText: "#c4b5fd",
    description: "Brand voice · Content · Keyword research · Amazon optimization",
  },
  {
    role: "rasty",
    name: "Rasty",
    title: "PPC & Listings Manager",
    emoji: "📊",
    gradientFrom: "#2563eb",
    gradientTo: "#1d4ed8",
    borderColor: "#3b82f640",
    badgeBg: "#2563eb30",
    badgeText: "#93c5fd",
    description: "Amazon PPC · Flat files · Listing updates · Campaign analysis",
  },
  {
    role: "ira",
    name: "Ira",
    title: "Accounts Receivable & Logistics",
    emoji: "📦",
    gradientFrom: "#16a34a",
    gradientTo: "#15803d",
    borderColor: "#22c55e40",
    badgeBg: "#16a34a30",
    badgeText: "#86efac",
    description: "Invoices · Supplier payments · Amazon shipments · AR",
  },
  {
    role: "edmarc",
    name: "Edmarc",
    title: "Graphic Designer",
    emoji: "🎨",
    gradientFrom: "#ea580c",
    gradientTo: "#c2410c",
    borderColor: "#f9731640",
    badgeBg: "#ea580c30",
    badgeText: "#fdba74",
    description: "Packaging · Product designs · A+ content briefs · Design direction",
  },
];

export default function Home() {
  return (
    <main style={{ minHeight: "100vh", background: "#0f0f13", color: "white", fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" }}>
      {/* Header */}
      <div style={{ borderBottom: "1px solid rgba(255,255,255,0.08)", padding: "16px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg, #f97316, #ec4899)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 }}>S</div>
            <span style={{ fontWeight: 600, color: "rgba(255,255,255,0.9)" }}>SureSafe Supplies</span>
          </div>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", background: "rgba(255,255,255,0.05)", padding: "4px 12px", borderRadius: 99 }}>Claude Training Program · April 2026</span>
        </div>
      </div>

      {/* Hero */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "64px 24px 48px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 99, padding: "6px 16px", fontSize: 13, color: "rgba(255,255,255,0.6)", marginBottom: 32 }}>
          <span style={{ width: 8, height: 8, background: "#4ade80", borderRadius: "50%", display: "inline-block" }}></span>
          30-Day Program · April 2026
        </div>
        <h1 style={{ fontSize: 48, fontWeight: 800, marginBottom: 16, background: "linear-gradient(180deg, #fff 0%, rgba(255,255,255,0.55) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", lineHeight: 1.1 }}>
          Claude Proficiency Training
        </h1>
        <p style={{ fontSize: 18, color: "rgba(255,255,255,0.5)", maxWidth: 560, margin: "0 auto 12px", lineHeight: 1.6 }}>
          Your 30-day roadmap to mastering Claude — personalized for your role at SureSafe Supplies.
        </p>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,0.3)", maxWidth: 480, margin: "0 auto" }}>
          Complete your milestone tasks, then take the quiz to earn your scorecard. Each program is built around the real work you do every day.
        </p>
      </div>

      {/* Team Cards */}
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 24px 80px" }}>
        <p style={{ textAlign: "center", color: "rgba(255,255,255,0.3)", fontSize: 11, marginBottom: 24, textTransform: "uppercase", letterSpacing: "0.15em" }}>Select your name to get started</p>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))", gap: 16 }}>
          {members.map((m) => (
            <div key={m.role} style={{ borderRadius: 16, border: `1px solid ${m.borderColor}`, background: "rgba(255,255,255,0.02)", overflow: "hidden", transition: "border-color 0.2s" }}>
              <div style={{ height: 3, background: `linear-gradient(90deg, ${m.gradientFrom}, ${m.gradientTo})` }} />
              <div style={{ padding: 24 }}>
                <div style={{ marginBottom: 16 }}>
                  <div style={{ fontSize: 36, marginBottom: 10 }}>{m.emoji}</div>
                  <h2 style={{ fontSize: 22, fontWeight: 700, color: "white", margin: 0 }}>{m.name}</h2>
                  <span style={{ fontSize: 12, fontWeight: 600, background: m.badgeBg, color: m.badgeText, padding: "3px 10px", borderRadius: 99, display: "inline-block", marginTop: 6 }}>{m.title}</span>
                </div>
                <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, marginBottom: 20, lineHeight: 1.5 }}>{m.description}</p>
                <div style={{ display: "flex", gap: 10 }}>
                  <Link href={`/roadmap/${m.role}`} style={{ flex: 1, textAlign: "center", padding: "10px", borderRadius: 10, fontSize: 13, fontWeight: 600, background: `linear-gradient(135deg, ${m.gradientFrom}, ${m.gradientTo})`, color: "white", textDecoration: "none" }}>
                    View Roadmap →
                  </Link>
                  <Link href={`/quiz/${m.role}`} style={{ flex: 1, textAlign: "center", padding: "10px", borderRadius: 10, fontSize: 13, fontWeight: 500, background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.7)", textDecoration: "none" }}>
                    Take Quiz
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12, marginTop: 40 }}>
          {[
            { icon: "🗓️", title: "30-Day Program", desc: "5 milestone phases with specific tasks and deliverables for your role" },
            { icon: "🧠", title: "10-Question Quiz", desc: "5 core Claude fundamentals + 5 role-specific questions" },
            { icon: "🏆", title: "Scorecard", desc: "See your score with explanations and guidance on any weak areas" },
          ].map((item) => (
            <div key={item.title} style={{ borderRadius: 12, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.07)", padding: 20, textAlign: "center" }}>
              <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
              <p style={{ fontWeight: 600, color: "rgba(255,255,255,0.8)", fontSize: 13, margin: "0 0 4px" }}>{item.title}</p>
              <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 12, margin: 0, lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

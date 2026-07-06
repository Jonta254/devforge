"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface DevForgeUser {
  id: string; name: string; email: string; password: string;
  joinedAt: string; plan: "free" | "pro";
  coursesEnrolled: string[];
  progress: Record<string, number>;
  streak: number; hoursLearned: number;
}

const COURSE_INFO: Record<string, { title: string; icon: string; lessons: number; color: string }> = {
  web:  { title: "HTML & CSS Mastery",        icon: "🌐", lessons: 48, color: "#3B82F6" },
  js:   { title: "JavaScript: Zero to Pro",   icon: "⚡", lessons: 62, color: "#F59E0B" },
  react:{ title: "React & Next.js 16",        icon: "⚛️", lessons: 54, color: "#22D3EE" },
  ts:   { title: "TypeScript Deep Dive",      icon: "🔷", lessons: 38, color: "#6366F1" },
  py:   { title: "Python Fundamentals",       icon: "🐍", lessons: 52, color: "#10B981" },
  node: { title: "Node.js & REST APIs",       icon: "🟢", lessons: 44, color: "#4ADE80" },
  git:  { title: "Git & DevOps Essentials",   icon: "🔧", lessons: 28, color: "#A78BFA" },
  dsa:  { title: "Data Structures & Algorithms",icon:"🧠",lessons:72, color: "#F43F5E" },
};

const DAILY_CHALLENGES = [
  { title: "Reverse a linked list", difficulty: "Medium", xp: 50, tag: "DSA" },
  { title: "Build a CSS grid layout", difficulty: "Easy", xp: 20, tag: "CSS" },
  { title: "Implement debounce in JS", difficulty: "Medium", xp: 45, tag: "JavaScript" },
];

const ANNOUNCEMENTS = [
  { icon: "🎉", text: "New course: Next.js 16 App Router — 54 lessons just dropped!" },
  { icon: "🔥", text: "July challenge: Complete 5 projects to earn the Forged badge." },
  { icon: "📅", text: "Live Q&A session: JavaScript deep dive — this Saturday 3PM UTC." },
];

function NavItem({ icon, label, active, onClick }: { icon: string; label: string; active?: boolean; onClick?: () => void }) {
  return (
    <button className={`dash-nav-item ${active ? "active" : ""}`} onClick={onClick}>
      <span style={{ fontSize: "1rem", width: 20, textAlign: "center" }}>{icon}</span>
      {label}
    </button>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<DevForgeUser | null>(null);
  const [view, setView] = useState<"home" | "courses" | "paths" | "challenges" | "community">("home");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const stored = localStorage.getItem("devforge_user");
    if (!stored) { router.replace("/auth"); return; }
    setUser(JSON.parse(stored));
  }, [router]);

  const logout = () => { localStorage.removeItem("devforge_user"); router.push("/"); };

  const enrollCourse = (id: string) => {
    if (!user) return;
    if (user.coursesEnrolled.includes(id)) return;
    const updated = { ...user, coursesEnrolled: [...user.coursesEnrolled, id], progress: { ...user.progress, [id]: 0 } };
    localStorage.setItem("devforge_user", JSON.stringify(updated));
    setUser(updated);
  };

  const simulateProgress = (id: string) => {
    if (!user) return;
    const current = user.progress[id] ?? 0;
    const next = Math.min(current + Math.floor(Math.random() * 15) + 5, 100);
    const updated = { ...user, progress: { ...user.progress, [id]: next }, hoursLearned: user.hoursLearned + 1 };
    localStorage.setItem("devforge_user", JSON.stringify(updated));
    setUser(updated);
  };

  const greet = () => {
    const h = new Date().getHours();
    if (h < 12) return "Good morning";
    if (h < 18) return "Good afternoon";
    return "Good evening";
  };

  if (!mounted || !user) {
    return (
      <div style={{ minHeight:"100svh", display:"flex", alignItems:"center", justifyContent:"center", flexDirection:"column", gap:16 }}>
        <div style={{ width:36,height:36,borderRadius:"50%",border:"3px solid var(--border)",borderTopColor:"var(--indigo)",animation:"spin 0.8s linear infinite" }} />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        <span style={{ color:"var(--text-mute)", fontSize:"0.875rem" }}>Loading your dashboard...</span>
      </div>
    );
  }

  const enrolled = user.coursesEnrolled;
  const inProgress = enrolled.filter((id) => (user.progress[id] ?? 0) > 0 && user.progress[id] < 100);
  const completed = enrolled.filter((id) => user.progress[id] === 100);

  return (
    <div style={{ display:"flex", minHeight:"100svh" }}>
      {/* ── SIDEBAR ───────────────────────────────────── */}
      <aside className="dash-sidebar">
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"0.5rem 1rem 1.5rem", borderBottom:"1px solid var(--border)", marginBottom:"0.75rem" }}>
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="9" fill="url(#df-sb)"/>
            <path d="M8 11h8l-3 5h5l-8 10 2-7H9L8 11z" fill="url(#df-sb2)"/>
            <defs>
              <linearGradient id="df-sb" x1="0" y1="0" x2="32" y2="32"><stop offset="0%" stopColor="#1E1B4B"/><stop offset="100%" stopColor="#0F0F12"/></linearGradient>
              <linearGradient id="df-sb2" x1="8" y1="9" x2="16" y2="27"><stop offset="0%" stopColor="#818CF8"/><stop offset="100%" stopColor="#6366F1"/></linearGradient>
            </defs>
          </svg>
          <span style={{ fontWeight:800, fontSize:"0.95rem" }}>DevForge</span>
        </div>
        <NavItem icon="🏠" label="Dashboard" active={view==="home"} onClick={() => setView("home")} />
        <NavItem icon="📚" label="My Courses" active={view==="courses"} onClick={() => setView("courses")} />
        <NavItem icon="🚀" label="Learning Paths" active={view==="paths"} onClick={() => setView("paths")} />
        <NavItem icon="⚔️" label="Challenges" active={view==="challenges"} onClick={() => setView("challenges")} />
        <NavItem icon="👥" label="Community" active={view==="community"} onClick={() => setView("community")} />
        <div style={{ flex:1 }} />
        <div style={{ padding:"1rem", background:"var(--surface)", borderRadius:10, marginBottom:"0.75rem" }}>
          <div style={{ fontSize:"0.7rem", color:"var(--text-mute)", textTransform:"uppercase", letterSpacing:"0.08em", marginBottom:"0.5rem" }}>Current Plan</div>
          <div style={{ fontWeight:800, fontSize:"0.9rem", marginBottom:"0.375rem", textTransform:"capitalize" }}>{user.plan}</div>
          {user.plan === "free" && (
            <Link href="/auth" style={{ fontSize:"0.75rem", color:"#A5B4FC", fontWeight:600, textDecoration:"none" }}>Upgrade to Pro →</Link>
          )}
        </div>
        <button className="dash-nav-item" onClick={logout} style={{ color:"var(--rose)", borderRadius:9 }}>
          <span style={{ fontSize:"1rem", width:20, textAlign:"center" }}>🚪</span> Sign out
        </button>
      </aside>

      {/* ── MAIN ──────────────────────────────────────── */}
      <main style={{ flex:1, overflow:"auto", padding:"2rem", background:"var(--bg)" }}>
        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:"2rem", flexWrap:"wrap", gap:12 }}>
          <div>
            <h1 style={{ fontSize:"1.6rem", fontWeight:900, letterSpacing:"-0.03em" }}>
              {greet()}, {user.name.split(" ")[0]}. 👋
            </h1>
            <p style={{ color:"var(--text-mute)", fontSize:"0.875rem", marginTop:4 }}>
              {inProgress.length > 0
                ? `You have ${inProgress.length} course${inProgress.length>1?"s":""} in progress. Keep going!`
                : "Start a course to begin your developer journey."}
            </p>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:38,height:38,borderRadius:"50%",background:"linear-gradient(135deg,var(--indigo),var(--violet))",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:"0.9rem",color:"#fff" }}>
              {user.name.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>

        {view === "home" && (
          <>
            {/* Stats row */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))", gap:"1rem", marginBottom:"2rem" }}>
              {[
                { label:"Courses enrolled", num:enrolled.length, icon:"📚", color:"var(--indigo)" },
                { label:"Completed", num:completed.length, icon:"✅", color:"var(--green)" },
                { label:"Hours learned", num:user.hoursLearned, icon:"⏱", color:"var(--violet)" },
                { label:"Day streak", num:user.streak, icon:"🔥", color:"var(--amber)" },
              ].map((s) => (
                <div key={s.label} className="dash-stat-card">
                  <span style={{ fontSize:"1.4rem" }}>{s.icon}</span>
                  <div className="dash-stat-num" style={{ color:s.color }}>{s.num}</div>
                  <div className="dash-stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Announcements */}
            <div className="dash-card" style={{ marginBottom:"2rem" }}>
              <div style={{ fontWeight:800, marginBottom:"1rem", fontSize:"0.95rem" }}>What&apos;s new</div>
              {ANNOUNCEMENTS.map((a, i) => (
                <div key={i} style={{ display:"flex", gap:12, alignItems:"flex-start", padding:"0.625rem 0", borderBottom: i<ANNOUNCEMENTS.length-1?"1px solid var(--border)":"none" }}>
                  <span style={{ fontSize:"1.1rem", flexShrink:0 }}>{a.icon}</span>
                  <span style={{ fontSize:"0.875rem", color:"var(--text-dim)", lineHeight:1.55 }}>{a.text}</span>
                </div>
              ))}
            </div>

            {/* In progress */}
            <div style={{ marginBottom:"2rem" }}>
              <div style={{ fontWeight:800, marginBottom:"1rem", fontSize:"0.95rem" }}>Continue learning</div>
              {inProgress.length === 0 ? (
                <div className="dash-card" style={{ textAlign:"center", padding:"2.5rem", color:"var(--text-mute)", fontSize:"0.875rem" }}>
                  No courses in progress yet.{" "}
                  <button onClick={() => setView("courses")} style={{ background:"none",border:"none",color:"#A5B4FC",cursor:"pointer",fontWeight:600,fontSize:"inherit" }}>Browse courses →</button>
                </div>
              ) : (
                <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,360px),1fr))", gap:"1rem" }}>
                  {inProgress.map((id) => {
                    const info = COURSE_INFO[id];
                    const pct = user.progress[id] ?? 0;
                    return (
                      <div key={id} className="dash-card" style={{ display:"flex", flexDirection:"column", gap:12 }}>
                        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                          <span style={{ fontSize:"1.75rem" }}>{info.icon}</span>
                          <div style={{ flex:1 }}>
                            <div style={{ fontWeight:700, fontSize:"0.9rem", marginBottom:4 }}>{info.title}</div>
                            <div style={{ fontSize:"0.75rem", color:"var(--text-mute)" }}>
                              {Math.round(pct / 100 * info.lessons)} / {info.lessons} lessons
                            </div>
                          </div>
                          <span style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.875rem", fontWeight:700, color:info.color }}>{pct}%</span>
                        </div>
                        <div className="progress-bar-wrap">
                          <div className="progress-bar" style={{ width:`${pct}%`, background:`linear-gradient(90deg,${info.color},${info.color}88)` }} />
                        </div>
                        <button onClick={() => simulateProgress(id)} className="btn-primary" style={{ padding:"0.55rem 1.25rem", fontSize:"0.825rem", marginTop:4 }}>
                          Continue lesson →
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Quick challenges */}
            <div>
              <div style={{ fontWeight:800, marginBottom:"1rem", fontSize:"0.95rem" }}>Today&apos;s challenges</div>
              <div style={{ display:"flex", flexDirection:"column", gap:"0.625rem" }}>
                {DAILY_CHALLENGES.map((c, i) => (
                  <div key={i} className="dash-card" style={{ display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:700, fontSize:"0.9rem" }}>{c.title}</div>
                      <div style={{ fontSize:"0.75rem", color:"var(--text-mute)", marginTop:3 }}>{c.tag} · {c.difficulty}</div>
                    </div>
                    <span style={{ fontSize:"0.75rem", color:"var(--amber)", fontWeight:700 }}>+{c.xp} XP</span>
                    <button className="btn-ghost" style={{ padding:"0.4rem 1rem", fontSize:"0.8rem" }}>Attempt</button>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {view === "courses" && (
          <div>
            <h2 style={{ fontSize:"1.3rem", fontWeight:800, marginBottom:"1.5rem" }}>My Courses</h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,300px),1fr))", gap:"1rem" }}>
              {Object.entries(COURSE_INFO).map(([id, info]) => {
                const isEnrolled = enrolled.includes(id);
                const pct = user.progress[id] ?? 0;
                return (
                  <div key={id} className="dash-card" style={{ display:"flex", flexDirection:"column", gap:12 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <span style={{ fontSize:"2rem" }}>{info.icon}</span>
                      <div>
                        <div style={{ fontWeight:700, fontSize:"0.9rem", lineHeight:1.3 }}>{info.title}</div>
                        <div style={{ fontSize:"0.75rem", color:"var(--text-mute)", marginTop:3 }}>{info.lessons} lessons</div>
                      </div>
                    </div>
                    {isEnrolled ? (
                      <>
                        <div className="progress-bar-wrap">
                          <div className="progress-bar" style={{ width:`${pct}%`, background:`linear-gradient(90deg,${info.color},${info.color}88)` }} />
                        </div>
                        <div style={{ display:"flex", justifyContent:"space-between", fontSize:"0.75rem", color:"var(--text-mute)" }}>
                          <span>{pct}% complete</span>
                          <span>{pct === 100 ? "✅ Done" : `${Math.round(pct/100*info.lessons)}/${info.lessons}`}</span>
                        </div>
                        <button onClick={() => simulateProgress(id)} className="btn-primary" style={{ padding:"0.55rem", fontSize:"0.8rem" }}>
                          {pct === 0 ? "Start course →" : pct === 100 ? "Review course" : "Continue →"}
                        </button>
                      </>
                    ) : (
                      <button onClick={() => enrollCourse(id)} className="btn-ghost" style={{ padding:"0.55rem", fontSize:"0.8rem" }}>
                        Enroll free →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {view === "paths" && (
          <div>
            <h2 style={{ fontSize:"1.3rem", fontWeight:800, marginBottom:"1.5rem" }}>Learning Paths</h2>
            <p style={{ color:"var(--text-mute)", marginBottom:"2rem", fontSize:"0.875rem" }}>Structured sequences that take you from beginner to job-ready in a specific discipline.</p>
            {[
              { title:"Frontend Developer", courses:["web","js","react","ts"], duration:"8 months", color:"var(--indigo)", icon:"🎨" },
              { title:"Backend Developer", courses:["js","node","git","dsa"], duration:"9 months", color:"var(--green)", icon:"⚙️" },
              { title:"Fullstack Engineer", courses:["web","react","node","git"], duration:"12 months", color:"var(--violet)", icon:"🚀" },
              { title:"Python & Data", courses:["py","dsa","git","node"], duration:"7 months", color:"var(--cyan)", icon:"📊" },
            ].map((path, i) => {
              const pathProgress = path.courses.map((id) => user.progress[id] ?? 0);
              const avgPct = Math.round(pathProgress.reduce((a,b)=>a+b,0)/path.courses.length);
              return (
                <div key={i} className="dash-card" style={{ marginBottom:"1rem" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:16, flexWrap:"wrap" }}>
                    <span style={{ fontSize:"2rem" }}>{path.icon}</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontWeight:800, fontSize:"1rem", marginBottom:6 }}>{path.title}</div>
                      <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:10 }}>
                        {path.courses.map((id) => (
                          <span key={id} style={{ fontSize:"0.7rem", padding:"2px 8px", borderRadius:6, background:"var(--bg3)", color:"var(--text-mute)", border:"1px solid var(--border)" }}>
                            {COURSE_INFO[id]?.icon} {COURSE_INFO[id]?.title.split(":")[0]}
                          </span>
                        ))}
                      </div>
                      <div className="progress-bar-wrap" style={{ maxWidth:400 }}>
                        <div className="progress-bar" style={{ width:`${avgPct}%`, background:`linear-gradient(90deg,${path.color},${path.color}88)` }} />
                      </div>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontSize:"1.25rem", fontWeight:900, color:path.color }}>{avgPct}%</div>
                      <div style={{ fontSize:"0.75rem", color:"var(--text-mute)" }}>{path.duration}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {(view === "challenges" || view === "community") && (
          <div style={{ display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", minHeight:400, textAlign:"center", gap:16 }}>
            <span style={{ fontSize:"3rem" }}>{view === "challenges" ? "⚔️" : "👥"}</span>
            <h2 style={{ fontWeight:800, fontSize:"1.25rem" }}>{view === "challenges" ? "Code Challenges" : "Community"}</h2>
            <p style={{ color:"var(--text-mute)", maxWidth:400, lineHeight:1.7, fontSize:"0.875rem" }}>
              {view === "challenges"
                ? "Daily code challenges, LeetCode-style problems, and project builds. Launching soon."
                : "Forums, study groups, mentors, and peer code reviews. Launching soon — join the waitlist."}
            </p>
            <div style={{ padding:"0.625rem 1.25rem", borderRadius:9, background:"rgba(var(--indigo-rgb),0.1)", border:"1px solid rgba(var(--indigo-rgb),0.2)", color:"#A5B4FC", fontSize:"0.8rem", fontWeight:600 }}>
              Coming soon — you&apos;ll be notified when it launches
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

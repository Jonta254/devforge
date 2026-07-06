"use client";
import { useState } from "react";
import Link from "next/link";

const COURSES = [
  // Frontend
  { id:"html-css", title:"HTML & CSS Mastery", author:"Elena Torres", icon:"🌐", thumb:"linear-gradient(135deg,#1E3A5F,#0D47A1)", lessons:48, hours:24, rating:4.9, reviews:3240, level:"Beginner", tags:["HTML","CSS","Flexbox","Grid"], badge:"most enrolled", topic:"frontend", new:false, hot:false, free:true },
  { id:"js-pro", title:"JavaScript: Zero to Pro", author:"Marcus Owens", icon:"⚡", thumb:"linear-gradient(135deg,#3B2200,#F59E0B)", lessons:62, hours:36, rating:4.8, reviews:5120, level:"Beginner", tags:["JS","ES2024","DOM","Async"], badge:"", topic:"frontend", new:false, hot:true, free:false },
  { id:"react-nextjs", title:"React & Next.js 16", author:"Priya Nair", icon:"⚛️", thumb:"linear-gradient(135deg,#001433,#22D3EE)", lessons:54, hours:32, rating:4.9, reviews:4870, level:"Intermediate", tags:["React","Next.js","App Router","SSR"], badge:"bestseller", topic:"frontend", new:false, hot:false, free:false },
  { id:"ts-deep", title:"TypeScript Deep Dive", author:"Leon Bauer", icon:"🔷", thumb:"linear-gradient(135deg,#1A0D5C,#6366F1)", lessons:38, hours:20, rating:4.7, reviews:2130, level:"Intermediate", tags:["TypeScript","Generics","Utility Types"], badge:"", topic:"frontend", new:false, hot:false, free:false },
  { id:"css-animations", title:"CSS Animations & Motion", author:"Sofia Reyes", icon:"🎨", thumb:"linear-gradient(135deg,#2D1B69,#EC4899)", lessons:28, hours:14, rating:4.6, reviews:1670, level:"Intermediate", tags:["CSS","Animation","Framer Motion"], badge:"new", topic:"frontend", new:true, hot:false, free:false },
  { id:"tailwind", title:"Tailwind CSS v4 Complete", author:"Derek Walsh", icon:"🌊", thumb:"linear-gradient(135deg,#0C3B4A,#06B6D4)", lessons:32, hours:16, rating:4.8, reviews:2890, level:"Beginner", tags:["Tailwind","Utility CSS","Components"], badge:"", topic:"frontend", new:false, hot:false, free:true },
  { id:"vue-nuxt", title:"Vue 3 & Nuxt — The Complete Guide", author:"Camille Dupont", icon:"💚", thumb:"linear-gradient(135deg,#0D2B15,#22C55E)", lessons:46, hours:28, rating:4.7, reviews:1930, level:"Intermediate", tags:["Vue","Nuxt","Composition API"], badge:"new", topic:"frontend", new:true, hot:false, free:false },
  { id:"svelte", title:"SvelteKit from Scratch", author:"Åsa Lindgren", icon:"🔥", thumb:"linear-gradient(135deg,#2B0A00,#F97316)", lessons:34, hours:18, rating:4.6, reviews:870, level:"Intermediate", tags:["Svelte","SvelteKit","Stores"], badge:"new", topic:"frontend", new:true, hot:false, free:false },

  // Backend
  { id:"node-api", title:"Node.js & REST APIs", author:"James Okafor", icon:"🟢", thumb:"linear-gradient(135deg,#0A2B12,#4ADE80)", lessons:44, hours:26, rating:4.8, reviews:3560, level:"Intermediate", tags:["Node","Express","REST","JWT"], badge:"", topic:"backend", new:false, hot:false, free:false },
  { id:"python-fund", title:"Python Fundamentals", author:"Aisha Bashir", icon:"🐍", thumb:"linear-gradient(135deg,#0F1F0A,#A3E635)", lessons:52, hours:30, rating:4.9, reviews:6200, level:"Beginner", tags:["Python","OOP","File I/O"], badge:"most enrolled", topic:"backend", new:false, hot:false, free:true },
  { id:"django", title:"Django & DRF — Build Real APIs", author:"Rafael Méndez", icon:"🦄", thumb:"linear-gradient(135deg,#0A2800,#16A34A)", lessons:56, hours:34, rating:4.7, reviews:2410, level:"Intermediate", tags:["Django","DRF","PostgreSQL","Auth"], badge:"", topic:"backend", new:false, hot:false, free:false },
  { id:"fastapi", title:"FastAPI — Modern Python APIs", author:"Hannah Schmidt", icon:"🚀", thumb:"linear-gradient(135deg,#001A33,#0EA5E9)", lessons:40, hours:22, rating:4.9, reviews:3100, level:"Intermediate", tags:["FastAPI","Pydantic","Async","SQLAlchemy"], badge:"hot", topic:"backend", new:false, hot:true, free:false },
  { id:"go", title:"Go — Systems & Web Services", author:"Kevin Park", icon:"🐹", thumb:"linear-gradient(135deg,#001A2E,#00B4D8)", lessons:48, hours:28, rating:4.8, reviews:1780, level:"Intermediate", tags:["Go","Goroutines","HTTP","gRPC"], badge:"new", topic:"backend", new:true, hot:false, free:false },
  { id:"graphql", title:"GraphQL — Queries to Production", author:"Tanya Williams", icon:"💜", thumb:"linear-gradient(135deg,#1A0033,#C084FC)", lessons:36, hours:20, rating:4.6, reviews:1240, level:"Intermediate", tags:["GraphQL","Apollo","Schema Design"], badge:"", topic:"backend", new:false, hot:false, free:false },
  { id:"databases", title:"Databases: SQL, NoSQL & ORMs", author:"Omar Farouk", icon:"🗄️", thumb:"linear-gradient(135deg,#1A0A00,#F97316)", lessons:44, hours:24, rating:4.7, reviews:2090, level:"Beginner", tags:["PostgreSQL","MongoDB","Prisma","Redis"], badge:"", topic:"backend", new:false, hot:false, free:false },
  { id:"microservices", title:"Microservices Architecture", author:"Lin Wei", icon:"⚙️", thumb:"linear-gradient(135deg,#0A1A2B,#6366F1)", lessons:38, hours:22, rating:4.5, reviews:890, level:"Advanced", tags:["Docker","Kubernetes","Event-Driven","gRPC"], badge:"", topic:"backend", new:false, hot:false, free:false },

  // Fullstack
  { id:"fullstack-t3", title:"Fullstack: T3 Stack Deep Dive", author:"Noah Klein", icon:"⬛", thumb:"linear-gradient(135deg,#0D0A1E,#7C3AED)", lessons:58, hours:38, rating:4.8, reviews:2200, level:"Advanced", tags:["Next.js","tRPC","Prisma","NextAuth"], badge:"hot", topic:"fullstack", new:false, hot:true, free:false },
  { id:"mern", title:"MERN Stack — Build Full Apps", author:"Sophie Adams", icon:"🍃", thumb:"linear-gradient(135deg,#001A0D,#10B981)", lessons:60, hours:40, rating:4.7, reviews:3900, level:"Intermediate", tags:["MongoDB","Express","React","Node"], badge:"", topic:"fullstack", new:false, hot:false, free:false },
  { id:"supabase", title:"Supabase — Build without a Backend Team", author:"Nico Laurent", icon:"⚡", thumb:"linear-gradient(135deg,#001A0D,#22C55E)", lessons:34, hours:18, rating:4.9, reviews:1650, level:"Beginner", tags:["Supabase","Auth","Realtime","Edge Functions"], badge:"new", topic:"fullstack", new:true, hot:false, free:false },
  { id:"deploy", title:"Deployment & CI/CD Mastery", author:"James Okafor", icon:"🚀", thumb:"linear-gradient(135deg,#111827,#6B7280)", lessons:30, hours:16, rating:4.7, reviews:1340, level:"Intermediate", tags:["Vercel","Docker","GitHub Actions","Nginx"], badge:"", topic:"fullstack", new:false, hot:false, free:false },

  // DevOps / Tools
  { id:"git-devops", title:"Git & DevOps Essentials", author:"Marcus Owens", icon:"🔧", thumb:"linear-gradient(135deg,#1A0B00,#EA580C)", lessons:28, hours:14, rating:4.8, reviews:4110, level:"Beginner", tags:["Git","GitHub","CI/CD","Linux"], badge:"free", topic:"devops", new:false, hot:false, free:true },
  { id:"docker", title:"Docker & Kubernetes — Full Course", author:"Lin Wei", icon:"🐳", thumb:"linear-gradient(135deg,#001733,#2563EB)", lessons:46, hours:26, rating:4.8, reviews:2780, level:"Intermediate", tags:["Docker","K8s","Helm","Networking"], badge:"", topic:"devops", new:false, hot:false, free:false },
  { id:"linux", title:"Linux for Developers", author:"Erik Svensson", icon:"🐧", thumb:"linear-gradient(135deg,#1A1A00,#CA8A04)", lessons:36, hours:18, rating:4.6, reviews:2100, level:"Beginner", tags:["Linux","Bash","SSH","Cron"], badge:"", topic:"devops", new:false, hot:false, free:false },

  // DSA / CS
  { id:"dsa", title:"Data Structures & Algorithms", author:"Priya Nair", icon:"🧠", thumb:"linear-gradient(135deg,#1A0020,#F43F5E)", lessons:72, hours:48, rating:4.9, reviews:7800, level:"Intermediate", tags:["Arrays","Trees","Graphs","Dynamic Programming"], badge:"bestseller", topic:"cs", new:false, hot:false, free:false },
  { id:"system-design", title:"System Design Interviews", author:"Kevin Park", icon:"🏗️", thumb:"linear-gradient(135deg,#0A0A1A,#818CF8)", lessons:40, hours:24, rating:4.9, reviews:3400, level:"Advanced", tags:["Scalability","CAP","Caching","Load Balancing"], badge:"hot", topic:"cs", new:false, hot:true, free:false },
  { id:"cs-fundamentals", title:"Computer Science Fundamentals", author:"Elena Torres", icon:"💻", thumb:"linear-gradient(135deg,#111827,#6366F1)", lessons:50, hours:30, rating:4.7, reviews:2200, level:"Beginner", tags:["OS","Networking","Memory","Compilers"], badge:"free", topic:"cs", new:false, hot:false, free:true },
];

const TOPICS = [
  { id:"all",      label:"All Courses" },
  { id:"frontend", label:"Frontend" },
  { id:"backend",  label:"Backend" },
  { id:"fullstack",label:"Fullstack" },
  { id:"devops",   label:"DevOps" },
  { id:"cs",       label:"CS / DSA" },
];

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [topic, setTopic] = useState("all");
  const [level, setLevel] = useState("All");
  const [search, setSearch] = useState("");
  const [freeOnly, setFreeOnly] = useState(false);

  const filtered = COURSES.filter((c) => {
    if (topic !== "all" && c.topic !== topic) return false;
    if (level !== "All" && c.level !== level) return false;
    if (freeOnly && !c.free) return false;
    if (search) {
      const q = search.toLowerCase();
      return c.title.toLowerCase().includes(q) || c.tags.some((t) => t.toLowerCase().includes(q)) || c.author.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div style={{ minHeight:"100svh", background:"var(--bg)" }}>
      {/* Nav */}
      <nav className="nav">
        <Link href="/dashboard" className="nav-logo">
          <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="9" fill="url(#df-cn)"/>
            <path d="M8 11h8l-3 5h5l-8 10 2-7H9L8 11z" fill="url(#df-cn2)"/>
            <defs>
              <linearGradient id="df-cn" x1="0" y1="0" x2="32" y2="32"><stop offset="0%" stopColor="#1E1B4B"/><stop offset="100%" stopColor="#0F0F12"/></linearGradient>
              <linearGradient id="df-cn2" x1="8" y1="9" x2="16" y2="27"><stop offset="0%" stopColor="#818CF8"/><stop offset="100%" stopColor="#6366F1"/></linearGradient>
            </defs>
          </svg>
          <span style={{ fontWeight:800, fontSize:"0.95rem" }}>DevForge</span>
        </Link>
        <div className="nav-links">
          <Link href="/" className="nav-link">Home</Link>
          <Link href="/courses" className="nav-link active">Courses</Link>
          <Link href="/dashboard" className="nav-link">Dashboard</Link>
        </div>
        <Link href="/dashboard" className="nav-btn nav-btn-primary">Go to Dashboard →</Link>
      </nav>

      {/* Hero */}
      <div style={{ paddingTop:"5rem", background:"linear-gradient(180deg,rgba(99,102,241,0.08) 0%,transparent 100%)", borderBottom:"1px solid var(--border)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"3rem 1.5rem" }}>
          <div className="section-tag" style={{ marginBottom:"1rem" }}>600+ Lessons · 40+ Projects</div>
          <h1 style={{ fontSize:"clamp(2rem,5vw,3.5rem)", fontWeight:900, letterSpacing:"-0.04em", marginBottom:"1rem" }}>
            Every course you need to<br/>
            <span className="grad-text">build real products</span>
          </h1>
          <p style={{ color:"var(--text-dim)", fontSize:"1.05rem", marginBottom:"2rem", maxWidth:560, lineHeight:1.75 }}>
            From your very first line of HTML to designing distributed systems — structured paths and project-based courses built for developers who want to ship.
          </p>
          {/* Search */}
          <div style={{ display:"flex", gap:12, flexWrap:"wrap", maxWidth:560 }}>
            <div style={{ flex:1, position:"relative", minWidth:220 }}>
              <span style={{ position:"absolute", left:14, top:"50%", transform:"translateY(-50%)", color:"var(--text-mute)", fontSize:"1rem", pointerEvents:"none" }}>🔍</span>
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses, topics, or instructors..."
                style={{ width:"100%", padding:"0.75rem 1rem 0.75rem 2.5rem", borderRadius:9, background:"var(--surface)", border:"1px solid var(--border2)", color:"var(--text)", fontSize:"0.9rem", outline:"none", fontFamily:"inherit" }}
              />
            </div>
            <label style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", fontSize:"0.875rem", color:"var(--text-dim)", padding:"0.75rem 1rem", background:"var(--surface)", border:"1px solid var(--border2)", borderRadius:9 }}>
              <input type="checkbox" checked={freeOnly} onChange={(e) => setFreeOnly(e.target.checked)} style={{ accentColor:"var(--indigo)" }} />
              Free only
            </label>
          </div>
        </div>
      </div>

      {/* Filters + grid */}
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"2rem 1.5rem" }}>
        {/* Topic tabs */}
        <div style={{ display:"flex", gap:8, flexWrap:"wrap", marginBottom:"1.5rem" }}>
          {TOPICS.map((t) => (
            <button key={t.id} onClick={() => setTopic(t.id)}
              style={{ padding:"0.45rem 1.1rem", borderRadius:100, fontSize:"0.825rem", fontWeight:600, cursor:"pointer", border:"1px solid", transition:"all 0.15s",
                background: topic===t.id ? "linear-gradient(135deg,var(--indigo),var(--violet))" : "transparent",
                borderColor: topic===t.id ? "transparent" : "var(--border2)",
                color: topic===t.id ? "#fff" : "var(--text-dim)",
              }}>
              {t.label}
            </button>
          ))}
          <div style={{ display:"flex", gap:8, marginLeft:"auto", flexWrap:"wrap" }}>
            {LEVELS.map((l) => (
              <button key={l} onClick={() => setLevel(l)}
                style={{ padding:"0.45rem 1rem", borderRadius:100, fontSize:"0.8rem", fontWeight:600, cursor:"pointer", border:"1px solid", transition:"all 0.15s",
                  background: level===l ? "rgba(var(--indigo-rgb),0.15)" : "transparent",
                  borderColor: level===l ? "rgba(var(--indigo-rgb),0.4)" : "var(--border)",
                  color: level===l ? "#A5B4FC" : "var(--text-mute)",
                }}>
                {l}
              </button>
            ))}
          </div>
        </div>

        <div style={{ color:"var(--text-mute)", fontSize:"0.825rem", marginBottom:"1.5rem" }}>
          Showing <strong style={{ color:"var(--text)" }}>{filtered.length}</strong> courses
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign:"center", padding:"4rem", color:"var(--text-mute)" }}>
            No courses match your filters. <button onClick={() => { setTopic("all"); setLevel("All"); setSearch(""); setFreeOnly(false); }} style={{ background:"none", border:"none", color:"#A5B4FC", cursor:"pointer", fontWeight:600 }}>Clear filters →</button>
          </div>
        )}

        <div className="course-grid">
          {filtered.map((c) => (
            <div key={c.id} className="course-card">
              <div className="course-thumb" style={{ background:c.thumb }}>
                <span style={{ fontSize:"3.5rem", filter:"drop-shadow(0 4px 12px rgba(0,0,0,0.4))" }}>{c.icon}</span>
                {c.badge && (
                  <span style={{ position:"absolute", top:12, right:12, padding:"3px 10px", borderRadius:6, fontSize:"0.65rem", fontWeight:800, letterSpacing:"0.08em", textTransform:"uppercase",
                    background: c.badge==="bestseller" ? "rgba(245,158,11,0.9)" : c.badge==="most enrolled" ? "rgba(16,185,129,0.9)" : c.badge==="hot" ? "rgba(239,68,68,0.9)" : c.badge==="new" ? "rgba(99,102,241,0.9)" : "rgba(99,102,241,0.9)",
                    color:"#fff" }}>
                    {c.badge}
                  </span>
                )}
                {c.free && (
                  <span style={{ position:"absolute", top:12, left:12, padding:"3px 10px", borderRadius:6, fontSize:"0.65rem", fontWeight:800, background:"rgba(16,185,129,0.9)", color:"#fff", textTransform:"uppercase" }}>FREE</span>
                )}
              </div>
              <div className="course-body">
                <div className="course-tags">
                  <span className={`course-tag ${c.level==="Beginner"?"tag-beginner":c.level==="Intermediate"?"tag-intermediate":"tag-advanced"}`}>{c.level}</span>
                  {c.tags.slice(0,2).map((tag) => (
                    <span key={tag} className="pill" style={{ padding:"2px 8px" }}>{tag}</span>
                  ))}
                </div>
                <div className="course-title">{c.title}</div>
                <div className="course-author">by {c.author}</div>
                <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:"0.875rem" }}>
                  <span className="course-stars">{'★'.repeat(Math.round(c.rating))}</span>
                  <span style={{ fontSize:"0.8rem", fontWeight:700, color:"var(--amber)" }}>{c.rating}</span>
                  <span style={{ fontSize:"0.75rem", color:"var(--text-mute)" }}>({c.reviews.toLocaleString()})</span>
                </div>
                <div className="course-meta">
                  <span className="course-meta-item">📚 {c.lessons} lessons</span>
                  <span className="course-meta-item">⏱ {c.hours}h</span>
                  <span className="course-meta-item" style={{ marginLeft:"auto", color:c.free?"var(--green)":"var(--text-dim)", fontWeight:c.free?700:400 }}>
                    {c.free ? "Free" : "Pro"}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Banner */}
      <div style={{ margin:"3rem auto 0", maxWidth:1100, padding:"0 1.5rem 4rem" }}>
        <div style={{ background:"linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.15))", border:"1px solid rgba(99,102,241,0.3)", borderRadius:"var(--radius-lg)", padding:"2.5rem", textAlign:"center" }}>
          <h2 style={{ fontSize:"clamp(1.5rem,3vw,2.25rem)", fontWeight:900, letterSpacing:"-0.03em", marginBottom:"0.75rem" }}>
            Unlock all {COURSES.length} courses with Pro
          </h2>
          <p style={{ color:"var(--text-dim)", fontSize:"1rem", marginBottom:"2rem", maxWidth:480, margin:"0 auto 2rem" }}>
            $18/month for unlimited access to every course, project, and learning path — cancel any time.
          </p>
          <Link href="/auth?mode=signup" className="btn-primary" style={{ margin:"0 auto" }}>
            Start free trial →
          </Link>
        </div>
      </div>
    </div>
  );
}

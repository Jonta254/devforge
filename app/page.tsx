"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

function DevForgeLogo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="url(#df-bg)"/>
      <path d="M8 11h8l-3 5h5l-8 10 2-7H9L8 11z" fill="url(#df-bolt)"/>
      <path d="M19 9l5 2-2 3 2 1-5 8V17l2-1-1-3 3-1-4-3z" fill="url(#df-code)" opacity="0.7"/>
      <defs>
        <linearGradient id="df-bg" x1="0" y1="0" x2="32" y2="32">
          <stop offset="0%" stopColor="#1E1B4B"/>
          <stop offset="100%" stopColor="#0F0F12"/>
        </linearGradient>
        <linearGradient id="df-bolt" x1="8" y1="9" x2="16" y2="27">
          <stop offset="0%" stopColor="#818CF8"/>
          <stop offset="100%" stopColor="#6366F1"/>
        </linearGradient>
        <linearGradient id="df-code" x1="19" y1="9" x2="24" y2="23">
          <stop offset="0%" stopColor="#67E8F9"/>
          <stop offset="100%" stopColor="#A78BFA"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

const COURSES = [
  { id:"web", title:"HTML & CSS Mastery", author:"Brian Josiah", level:"beginner", lessons:48, students:12400, rating:4.9, duration:"14h", bg:"linear-gradient(135deg,#1E3A5F,#0F172A)", icon:"🌐", tags:["Web","Design"], badge:"hot" },
  { id:"js", title:"JavaScript: Zero to Pro", author:"Brian Josiah", level:"beginner", lessons:62, students:18700, rating:4.9, duration:"22h", bg:"linear-gradient(135deg,#78350F,#1C1917)", icon:"⚡", tags:["JavaScript","ES2024"], badge:"hot" },
  { id:"react", title:"React & Next.js 16", author:"Brian Josiah", level:"intermediate", lessons:54, students:9800, rating:4.8, duration:"18h", bg:"linear-gradient(135deg,#164E63,#0C4A6E)", icon:"⚛️", tags:["React","Next.js"], badge:"new" },
  { id:"ts", title:"TypeScript Deep Dive", author:"Brian Josiah", level:"intermediate", lessons:38, students:7200, rating:4.8, duration:"12h", bg:"linear-gradient(135deg,#1E40AF,#1E1B4B)", icon:"🔷", tags:["TypeScript","Types"], badge:null },
  { id:"py", title:"Python Fundamentals", author:"Brian Josiah", level:"beginner", lessons:52, students:21000, rating:4.9, duration:"16h", bg:"linear-gradient(135deg,#14532D,#052E16)", icon:"🐍", tags:["Python","Data"], badge:"hot" },
  { id:"node", title:"Node.js & REST APIs", author:"Brian Josiah", level:"intermediate", lessons:44, students:8100, rating:4.7, duration:"15h", bg:"linear-gradient(135deg,#1A2E1A,#0A120A)", icon:"🟢", tags:["Node.js","APIs"], badge:null },
  { id:"git", title:"Git & DevOps Essentials", author:"Brian Josiah", level:"beginner", lessons:28, students:14200, rating:4.8, duration:"8h", bg:"linear-gradient(135deg,#3B0764,#1E0A34)", icon:"🔧", tags:["Git","CI/CD"], badge:"free" },
  { id:"dsa", title:"Data Structures & Algorithms", author:"Brian Josiah", level:"advanced", lessons:72, students:5600, rating:4.9, duration:"26h", bg:"linear-gradient(135deg,#7F1D1D,#450A0A)", icon:"🧠", tags:["DSA","Interviews"], badge:null },
];

const PATHS = [
  { title:"Frontend Developer", icon:"🎨", color:"rgba(99,102,241,0.15)", border:"rgba(99,102,241,0.3)", courses:["HTML & CSS","JavaScript","React & Next.js","TypeScript"], duration:"8 months", jobs:"82k avg salary", desc:"Build beautiful, fast, accessible web interfaces from scratch." },
  { title:"Backend Developer", icon:"⚙️", color:"rgba(16,185,129,0.12)", border:"rgba(16,185,129,0.3)", courses:["JavaScript","Node.js","Databases","DevOps"], duration:"9 months", jobs:"88k avg salary", desc:"Design APIs, manage databases, and deploy scalable server applications." },
  { title:"Fullstack Engineer", icon:"🚀", color:"rgba(139,92,246,0.12)", border:"rgba(139,92,246,0.3)", courses:["HTML & CSS","React","Node.js","DevOps"], duration:"12 months", jobs:"95k avg salary", desc:"Own the entire product — from pixel to production." },
  { title:"Python & Data", icon:"📊", color:"rgba(34,211,238,0.1)", border:"rgba(34,211,238,0.3)", courses:["Python","Data Structures","APIs","Data Analysis"], duration:"7 months", jobs:"91k avg salary", desc:"Automate workflows, build data pipelines, and explore machine learning." },
];

const TESTIMONIALS = [
  { quote:"I went from knowing nothing about code to landing a frontend job in 8 months. The projects you build in DevForge are the exact kind of thing employers ask for in interviews.", name:"Amara Osei", role:"Frontend Dev at Andela", initials:"AO", color:"#6366F1" },
  { quote:"The TypeScript course alone saved my job. I finally understood generics and could refactor our whole codebase. Worth 100x the subscription.", name:"Tomasz Wiśniewski", role:"Software Engineer, Warsaw", initials:"TW", color:"#8B5CF6" },
  { quote:"DevForge is the only platform where I actually finished a course. The projects are real, the explanations are honest, and the community helps when you're stuck.", name:"Priya Rangan", role:"Junior Developer at Zoho", initials:"PR", color:"#22D3EE" },
  { quote:"I was a mechanical engineer who wanted to switch. 10 months on DevForge and I have a job offer. The DSA course is brutal but worth every late night.", name:"Marcus Okonkwo", role:"Backend Dev at Paystack", initials:"MO", color:"#10B981" },
  { quote:"The best thing about DevForge is the projects. Not 'build a to-do app' but real full-stack products I could actually put on my portfolio.", name:"Sofia Lindqvist", role:"React Developer, Stockholm", initials:"SL", color:"#F59E0B" },
  { quote:"I've tried Udemy, Coursera, Scrimba. DevForge is the one that actually explains the why, not just the how. Game-changing for how I understand JavaScript.", name:"Daniel Acheampong", role:"Web Developer, Accra", initials:"DA", color:"#F43F5E" },
];

export default function LandingPage() {
  const revealRefs = useRef<Element[]>([]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("visible"); }),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => { obs.observe(el); revealRefs.current.push(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* ── NAV ──────────────────────────────────────────── */}
      <nav className="nav">
        <Link href="/" className="nav-logo">
          <DevForgeLogo size={32} />
          <span style={{ fontSize:"1.05rem", fontWeight:800, letterSpacing:"-0.02em", color:"var(--text)" }}>DevForge</span>
        </Link>
        <div className="nav-links">
          <Link href="/courses" className="nav-link">Courses</Link>
          <a href="#paths" className="nav-link">Paths</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#community" className="nav-link">Community</a>
        </div>
        <div style={{ display:"flex", gap:"0.625rem", alignItems:"center" }}>
          <Link href="/auth?mode=login" className="nav-btn nav-btn-ghost">Sign in</Link>
          <Link href="/auth?mode=signup" className="nav-btn nav-btn-primary">Get started free</Link>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="hero mesh-bg">
        <div className="grid-bg" style={{ position:"absolute",inset:0,opacity:0.5 }} />
        <div style={{ position:"absolute",inset:0,background:"radial-gradient(circle 600px at 50% 40%,rgba(99,102,241,0.08),transparent)" }} />

        <div className="hero-eyebrow">
          <span style={{ width:6,height:6,borderRadius:"50%",background:"#10B981",display:"inline-block" }} />
          600+ lessons · 40+ real projects · live community
        </div>

        <h1 className="hero-title">
          Where developers<br />
          <span className="grad-text">are forged.</span>
        </h1>

        <p className="hero-sub">
          Not just videos. Structured learning paths, real-world projects, code challenges, and a community that actually helps. Go from beginner to job-ready.
        </p>

        <div className="hero-actions">
          <Link href="/auth?mode=signup" className="btn-primary" style={{ fontSize:"1rem", padding:"0.95rem 2.25rem" }}>
            Start learning free →
          </Link>
          <Link href="/courses" className="btn-ghost">Browse all courses</Link>
        </div>

        {/* Terminal window */}
        <div className="terminal reveal" style={{ width:"100%", maxWidth:680, textAlign:"left" }}>
          <div className="terminal-bar">
            <span className="dot-red"/><span className="dot-amber"/><span className="dot-green"/>
            <span className="terminal-title">devforge ~ learning-path</span>
          </div>
          <div className="terminal-body">
            <div><span className="t-prompt">$ </span><span className="t-cmd">devforge enroll --path frontend</span></div>
            <div style={{marginTop:4}}><span className="t-out">✓ Enrolled in Frontend Developer path</span></div>
            <div><span className="t-out2">  → Starting with: HTML & CSS Mastery (48 lessons)</span></div>
            <div><span className="t-out2">  → Progress saved automatically to your dashboard</span></div>
            <div style={{marginTop:8}}><span className="t-prompt">$ </span><span className="t-cmd">devforge lesson start --course html-css --lesson 1</span></div>
            <div style={{marginTop:4}}>
              <span className="t-keyword">const</span>{" "}<span className="t-fn">greeting</span>{" = "}<span className="t-string">&quot;Hello, developer.&quot;</span><span className="t-comment">  // Welcome to lesson 1</span>
            </div>
            <div>
              <span className="t-keyword">function</span>{" "}<span className="t-fn">buildSomething</span>{"() \{"}
            </div>
            <div style={{paddingLeft:"1.5rem"}}>
              <span className="t-keyword">return</span>{" "}<span className="t-string">&quot;your future&quot;</span>{";"}
            </div>
            <div>{"}"}</div>
            <div style={{marginTop:8}}><span className="t-prompt">$ </span><span className="t-cursor"/></div>
          </div>
        </div>
      </section>

      {/* ── STAT BAR ──────────────────────────────────────── */}
      <div style={{ padding:"0 1.5rem 3rem", maxWidth:900, margin:"0 auto" }}>
        <div className="stat-bar reveal">
          {[
            { num:"48,000+", label:"Active learners" },
            { num:"600+",    label:"Lessons & exercises" },
            { num:"40+",     label:"Real-world projects" },
            { num:"94%",     label:"Completion rate" },
            { num:"8",       label:"Learning paths" },
          ].map((s) => (
            <div key={s.label} className="stat-item">
              <div className="stat-num grad-text">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── COURSES ───────────────────────────────────────── */}
      <section className="section-full" style={{ background:"var(--bg2)", borderTop:"1px solid var(--border)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div className="reveal">
            <span className="section-tag">Course Catalog</span>
            <h2 className="section-title">Everything you need to get hired.</h2>
            <p className="section-sub">Every course ships with source code, project files, and a certificate. No paywalled extras.</p>
          </div>
          <div className="course-grid">
            {COURSES.map((c, i) => (
              <Link key={c.id} href={`/courses#${c.id}`}
                className="course-card reveal" style={{ transitionDelay:`${i*0.05}s` }}>
                <div className="course-thumb" style={{ background: c.bg }}>
                  <span style={{ fontSize:"2.75rem", filter:"drop-shadow(0 4px 12px rgba(0,0,0,0.5))" }}>{c.icon}</span>
                  {c.badge && (
                    <span className={`badge badge-${c.badge}`} style={{ position:"absolute", top:12, right:12 }}>
                      {c.badge === "hot" ? "🔥 Hot" : c.badge === "new" ? "✨ New" : "Free"}
                    </span>
                  )}
                </div>
                <div className="course-body">
                  <div className="course-tags">
                    <span className={`course-tag tag-${c.level}`}>{c.level}</span>
                    {c.tags.map((t) => <span key={t} className="pill">{t}</span>)}
                  </div>
                  <div className="course-title">{c.title}</div>
                  <div className="course-author">by {c.author}</div>
                  <div className="course-meta">
                    <span className="course-meta-item">
                      <span className="course-stars">{"★".repeat(5)}</span> {c.rating}
                    </span>
                    <span className="course-meta-item">📖 {c.lessons} lessons</span>
                    <span className="course-meta-item">⏱ {c.duration}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign:"center", marginTop:"2.5rem" }}>
            <Link href="/courses" className="btn-ghost">View all 40+ courses →</Link>
          </div>
        </div>
      </section>

      {/* ── LEARNING PATHS ────────────────────────────────── */}
      <section id="paths" className="section">
        <div className="reveal">
          <span className="section-tag">Learning Paths</span>
          <h2 className="section-title">Don&apos;t wander. Pick a path.</h2>
          <p className="section-sub">Curated course sequences that take you from nothing to job-ready in a specific discipline. Each path includes projects, code reviews, and a portfolio.</p>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(min(100%,480px),1fr))", gap:"1.25rem" }}>
          {PATHS.map((p, i) => (
            <div key={p.title} className="path-card reveal" style={{ border:`1px solid ${p.border}`, background:`linear-gradient(135deg,${p.color},transparent)`, transitionDelay:`${i*0.07}s` }}>
              <div style={{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", marginBottom:"1.25rem" }}>
                <div className="path-icon" style={{ background:p.color, border:`1px solid ${p.border}`, fontSize:"1.4rem" }}>{p.icon}</div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontSize:"0.75rem", color:"var(--text-mute)" }}>{p.duration}</div>
                  <div style={{ fontSize:"0.8rem", fontWeight:700, color:"var(--green)", marginTop:2 }}>{p.jobs}</div>
                </div>
              </div>
              <div className="path-title">{p.title}</div>
              <p className="path-desc">{p.desc}</p>
              <div className="path-pills">
                {p.courses.map((c) => <span key={c} className="pill">{c}</span>)}
              </div>
              <Link href="/auth?mode=signup" style={{ display:"inline-flex", alignItems:"center", gap:6, marginTop:"1.25rem", fontSize:"0.875rem", fontWeight:700, color:"#A5B4FC", textDecoration:"none" }}>
                Start this path →
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────── */}
      <div style={{ background:"var(--bg2)", borderTop:"1px solid var(--border)", padding:"5rem 1.5rem" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div className="reveal">
            <span className="section-tag">How it works</span>
            <h2 className="section-title">Built for actually finishing.</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))", gap:"2rem", marginTop:"2rem" }}>
            {[
              { n:"01", icon:"🎯", title:"Pick a path", body:"Choose from 8 structured learning paths or browse individual courses. Your dashboard tracks every step." },
              { n:"02", icon:"📺", title:"Watch and code", body:"Every lesson has a video, a code exercise, and an explanation of why — not just what. Follow along in the embedded editor." },
              { n:"03", icon:"🏗️", title:"Build real projects", body:"Each path ends with a production-quality project you can ship and show employers. Not toy apps — real things." },
              { n:"04", icon:"🤝", title:"Get unstuck fast", body:"Post in the community, tag a mentor, or browse 50,000+ solved questions. You will not be stuck alone." },
            ].map((s, i) => (
              <div key={s.n} className="reveal" style={{ transitionDelay:`${i*0.08}s` }}>
                <div style={{ fontSize:"2.5rem", marginBottom:"0.75rem" }}>{s.icon}</div>
                <div style={{ fontFamily:"'JetBrains Mono',monospace", fontSize:"0.7rem", color:"rgba(var(--indigo-rgb),0.8)", marginBottom:"0.5rem" }}>{s.n}</div>
                <div style={{ fontSize:"1.05rem", fontWeight:800, marginBottom:"0.5rem" }}>{s.title}</div>
                <p style={{ fontSize:"0.875rem", color:"var(--text-dim)", lineHeight:1.72 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section id="community" className="section">
        <div className="reveal">
          <span className="section-tag">Community</span>
          <h2 className="section-title">Developers who made it.</h2>
          <p className="section-sub">48,000 learners. Some were complete beginners. Some switched careers. All of them shipped something real.</p>
        </div>
        <div className="testimonial-grid">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.name} className="testimonial-card reveal" style={{ transitionDelay:`${i*0.06}s` }}>
              <div className="testimonial-stars">★★★★★</div>
              <p className="testimonial-quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar" style={{ background:t.color }}>{t.initials}</div>
                <div>
                  <div className="testimonial-name">{t.name}</div>
                  <div className="testimonial-role">{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRICING ───────────────────────────────────────── */}
      <section id="pricing" className="section-full" style={{ background:"var(--bg2)", borderTop:"1px solid var(--border)" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div className="reveal" style={{ textAlign:"center" }}>
            <span className="section-tag">Pricing</span>
            <h2 className="section-title" style={{ textAlign:"center" }}>Invest in yourself once.</h2>
            <p className="section-sub" style={{ margin:"0 auto 3rem", textAlign:"center" }}>Start free. Go Pro when you&apos;re serious. Cancel anytime.</p>
          </div>
          <div className="price-grid">
            {[
              { tier:"Free", amount:"$0", period:"", desc:"Start learning today with no credit card.", features:["3 free courses (Web, Git, Python basics)","Community access","Project starter files","Certificate of completion"], cta:"Start free", href:"/auth?mode=signup", featured:false },
              { tier:"Pro", amount:"$18", period:"/mo", desc:"Full access to everything. One flat rate.", features:["All 40+ courses, all paths","Embedded code editor","Project feedback from mentors","Private study groups","Priority community support","Downloadable course content","Monthly live Q&A sessions"], cta:"Start 7-day trial", href:"/auth?mode=signup", featured:true },
              { tier:"Team", amount:"$14", period:"/seat/mo", desc:"For dev teams and coding bootcamps.", features:["Everything in Pro","Team dashboard & progress tracking","Custom learning paths","Bulk certificate management","Slack integration","Invoice billing","Dedicated success manager"], cta:"Talk to us", href:"mailto:hello@devforge.dev", featured:false },
            ].map((p, i) => (
              <div key={p.tier} className={`price-card reveal ${p.featured?"featured":""}`} style={{ transitionDelay:`${i*0.08}s` }}>
                <div className="price-tier">{p.tier}</div>
                <div className="price-amount">{p.amount}<span>{p.period}</span></div>
                <p className="price-desc">{p.desc}</p>
                <ul className="price-features">
                  {p.features.map((f, j) => <li key={j}>{f}</li>)}
                </ul>
                <a href={p.href} className={p.featured?"btn-primary":"btn-ghost"} style={{ width:"100%", justifyContent:"center", display:"flex" }}>
                  {p.cta}
                </a>
              </div>
            ))}
          </div>
          <p style={{ textAlign:"center", marginTop:"2rem", fontSize:"0.8rem", color:"var(--text-mute)" }}>
            All plans include a 30-day money-back guarantee. No questions asked.
          </p>
        </div>
      </section>

      {/* ── CTA BANNER ────────────────────────────────────── */}
      <section style={{ padding:"5rem 1.5rem", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:"radial-gradient(ellipse 60% 80% at 50% 50%,rgba(99,102,241,0.15),transparent)" }} />
        <div style={{ position:"relative", zIndex:1, maxWidth:600, margin:"0 auto" }}>
          <h2 className="reveal" style={{ fontSize:"clamp(2rem,5vw,3.5rem)", fontWeight:900, letterSpacing:"-0.04em", marginBottom:"1.25rem", lineHeight:1.1 }}>
            The best time to start<br />was yesterday.
          </h2>
          <p className="reveal" style={{ color:"var(--text-dim)", marginBottom:"2rem", lineHeight:1.75 }}>
            The second best time is now. Your first 3 courses are free. No credit card needed.
          </p>
          <div className="reveal" style={{ display:"flex", gap:"1rem", justifyContent:"center", flexWrap:"wrap" }}>
            <Link href="/auth?mode=signup" className="btn-primary" style={{ fontSize:"1rem", padding:"0.95rem 2.25rem" }}>
              Create free account →
            </Link>
            <Link href="/courses" className="btn-ghost">Browse courses</Link>
          </div>
        </div>
      </section>

      {/* ── FOOTER ────────────────────────────────────────── */}
      <footer style={{ borderTop:"1px solid var(--border)", background:"var(--bg2)" }}>
        <div className="footer">
          <div className="footer-top">
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <DevForgeLogo size={28} />
                <span style={{ fontWeight:800, fontSize:"1rem" }}>DevForge</span>
              </div>
              <p className="footer-brand-desc">The developer learning platform built by developers, for developers. Real projects. Real skills. Real jobs.</p>
              <div style={{ display:"flex", gap:12, marginTop:"1.25rem" }}>
                {["Twitter","GitHub","Discord","YouTube"].map((s) => (
                  <span key={s} style={{ fontSize:"0.75rem", color:"var(--text-mute)", cursor:"pointer", transition:"color 0.15s" }}>{s}</span>
                ))}
              </div>
            </div>
            <div>
              <div className="footer-col-title">Learn</div>
              {["All Courses","Learning Paths","Code Challenges","Projects","Certificates"].map((l) => (
                <a key={l} href="/courses" className="footer-link">{l}</a>
              ))}
            </div>
            <div>
              <div className="footer-col-title">Company</div>
              {["About","Blog","Careers","Press","Partners"].map((l) => (
                <span key={l} className="footer-link" style={{ cursor:"pointer" }}>{l}</span>
              ))}
            </div>
            <div>
              <div className="footer-col-title">Support</div>
              {["Help Center","Community","Contact","Privacy","Terms"].map((l) => (
                <span key={l} className="footer-link" style={{ cursor:"pointer" }}>{l}</span>
              ))}
            </div>
          </div>
          <div className="footer-bottom">
            <span className="footer-copy">© 2026 DevForge · Built by Brian Josiah</span>
            <a href="https://josiah-rawsignal.vercel.app" target="_blank" rel="noopener" className="portfolio-link">← Back to Portfolio</a>
          </div>
        </div>
      </footer>
    </>
  );
}

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const IMGS = {
  hero:      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1200&q=80",
  studio:    "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80",
  art:       "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80",
  training:  "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800&q=80",
  community: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
  tech:      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80",
  startup:   "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=800&q=80",
  mentor:    "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=800&q=80",
};

const LOGO = "https://raw.githubusercontent.com/Seank3/house-app/main/logo.png";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400;1,700&family=DM+Sans:wght@300;400;500;600;700&family=DM+Mono:wght@400;500&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html,body{background:#FDFAF5;color:#1A0F00;font-family:'DM Sans',sans-serif;overflow-x:hidden;}
  .serif{font-family:'Fraunces',serif;}
  .mono{font-family:'DM Mono',monospace;}
  .card{background:#fff;border-radius:24px;box-shadow:0 4px 32px rgba(180,80,10,0.07);}
  .card-warm{background:#FFF8F0;border-radius:24px;border:1px solid #F5E8D5;}
  .pill{background:#FFF0E0;border:1px solid #F0D8B8;border-radius:999px;color:#C85010;font-size:11px;font-family:'DM Mono',monospace;letter-spacing:0.12em;padding:5px 14px;display:inline-flex;align-items:center;gap:6px;}
  .btn-primary{background:linear-gradient(135deg,#E05010,#B83A08);color:#fff;border:none;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:600;border-radius:14px;transition:all 0.25s;letter-spacing:0.01em;}
  .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 24px rgba(220,80,16,0.35);}
  .btn-secondary{background:#fff;color:#C85010;border:2px solid #E8C8A8;cursor:pointer;font-family:'DM Sans',sans-serif;font-weight:600;border-radius:14px;transition:all 0.25s;}
  .btn-secondary:hover{border-color:#E05010;background:#FFF8F0;}
  .accent{color:#E05010;}
  .muted{color:#9A7A5A;}
  .grad-text{background:linear-gradient(135deg,#E05010,#FF8C42);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
  .hero-grad{background:linear-gradient(160deg,#0A0603 0%,#2A1005 40%,#C85010 100%);}
  .section-grad{background:linear-gradient(180deg,#FDFAF5 0%,#FFF0E0 60%,#FFE0C0 100%);}
  .orange-fade{background:linear-gradient(180deg,#FDFAF5,#FFF4E8);}
  .dark-section{background:linear-gradient(135deg,#1A0800,#2E1205);}
  .noscroll::-webkit-scrollbar{display:none;} .noscroll{-ms-overflow-style:none;scrollbar-width:none;}
  ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:#FDFAF5;} ::-webkit-scrollbar-thumb{background:#E8C8A0;border-radius:2px;}
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-10px);}}
  @keyframes shimmer{0%{opacity:0.5;}50%{opacity:1;}100%{opacity:0.5;}}
  .float{animation:float 6s ease-in-out infinite;}
  .shimmer{animation:shimmer 2.5s ease-in-out infinite;}
  input,textarea,select{font-family:'DM Sans',sans-serif;}
  @media(min-width:768px){.md-show{display:flex!important;}.md-hide{display:none!important;}}
`;

const FadeUp = ({ children, delay = 0, className = "" }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const Counter = ({ to, suf = "", pre = "" }) => {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useState(() => {
    if (!inView) return;
    let v = 0; const step = to / 60;
    const t = setInterval(() => { v += step; if (v >= to) { setN(to); clearInterval(t); } else setN(Math.floor(v)); }, 24);
    return () => clearInterval(t);
  }, [inView]);
  return <span ref={ref}>{pre}{n.toLocaleString()}{suf}</span>;
};

const NAV = [
  { id:"home", l:"Home" }, { id:"about", l:"About" }, { id:"programs", l:"Programs" },
  { id:"activities", l:"Activities" }, { id:"community", l:"Community" }, { id:"join", l:"Join Us" },
];

const TopNav = ({ active, nav }) => {
  const [open, setOpen] = useState(false);
  return (
    <header style={{ position:"sticky", top:0, zIndex:50, background:"rgba(253,250,245,0.95)", backdropFilter:"blur(20px)", borderBottom:"1px solid #F0E4D0", padding:"14px 24px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
      <img src={LOGO} alt="G. House" style={{ height:38, filter:"brightness(0) saturate(100%) invert(35%) sepia(80%) saturate(600%) hue-rotate(10deg) brightness(90%)" }} />
      <nav className="md-show" style={{ display:"none", gap:4, alignItems:"center" }}>
        {NAV.map(p => (
          <button key={p.id} onClick={() => nav(p.id)}
            style={{ background: active===p.id ? "#FFF0E0" : "transparent", color: active===p.id ? "#E05010" : "#7A5A3A", border:"none", cursor:"pointer", padding:"8px 18px", borderRadius:10, fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:14, transition:"all 0.2s" }}>
            {p.l}
          </button>
        ))}
      </nav>
      <div style={{ display:"flex", gap:10 }}>
        <motion.button className="btn-primary md-show" style={{ display:"none", fontSize:13, padding:"10px 22px" }} whileTap={{ scale:0.96 }} onClick={() => nav("join")}>
          Join HOUSE
        </motion.button>
        <button className="md-hide" onClick={() => setOpen(!open)}
          style={{ background:"#FFF0E0", border:"none", color:"#E05010", cursor:"pointer", padding:"8px 12px", borderRadius:10, fontSize:18 }}>☰</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0, y:-10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }}
            style={{ position:"absolute", top:"100%", left:0, right:0, background:"#FDFAF5", borderBottom:"1px solid #F0E4D0", padding:"12px 20px", display:"flex", flexDirection:"column", gap:2 }}>
            {NAV.map(p => (
              <button key={p.id} onClick={() => { nav(p.id); setOpen(false); }}
                style={{ background: active===p.id ? "#FFF0E0" : "transparent", color: active===p.id ? "#E05010" : "#7A5A3A", border:"none", cursor:"pointer", padding:"13px 16px", borderRadius:10, fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:15, textAlign:"left", transition:"all 0.2s" }}>
                {p.l}
              </button>
            ))}
            <button className="btn-primary" onClick={() => { nav("join"); setOpen(false); }} style={{ fontSize:15, padding:"13px 0", marginTop:6 }}>Join HOUSE</button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const BottomNav = ({ active, nav }) => {
  const items = [
    { id:"home", icon:"⌂", l:"Home" }, { id:"about", icon:"◎", l:"About" },
    { id:"programs", icon:"◈", l:"Tracks" }, { id:"activities", icon:"◆", l:"Activities" }, { id:"join", icon:"✦", l:"Join" },
  ];
  return (
    <div className="md-hide" style={{ position:"fixed", bottom:0, left:0, right:0, zIndex:40, background:"rgba(253,250,245,0.97)", backdropFilter:"blur(20px)", borderTop:"1px solid #F0E4D0", display:"flex", justifyContent:"space-around", padding:"10px 0 16px" }}>
      {items.map(it => (
        <button key={it.id} onClick={() => nav(it.id)}
          style={{ background:"none", border:"none", cursor:"pointer", display:"flex", flexDirection:"column", alignItems:"center", gap:3, padding:"2px 10px" }}>
          <span style={{ fontSize:17, color: active===it.id ? "#E05010" : "#C8A882", transition:"color 0.2s" }}>{it.icon}</span>
          <span style={{ fontFamily:"'DM Sans',sans-serif", fontSize:10, fontWeight: active===it.id ? 600 : 400, color: active===it.id ? "#E05010" : "#B09070", transition:"color 0.2s" }}>{it.l}</span>
        </button>
      ))}
    </div>
  );
};

const HomePage = ({ nav }) => (
  <div style={{ paddingBottom:80 }}>
    {/* HERO */}
    <section className="hero-grad" style={{ minHeight:"95svh", display:"flex", flexDirection:"column", justifyContent:"flex-end", padding:"0 0 0 0", position:"relative", overflow:"hidden" }}>
      <img src={IMGS.hero} alt="Music" style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", opacity:0.28, mixBlendMode:"luminosity" }} />
      <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top, rgba(10,6,3,0.97) 0%, rgba(10,6,3,0.6) 50%, rgba(10,6,3,0.3) 100%)" }} />
      <div style={{ position:"relative", zIndex:1, padding:"0 24px 64px", maxWidth:700 }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.2 }} style={{ marginBottom:20 }}>
          <div className="pill"><span style={{ width:6, height:6, borderRadius:"50%", background:"#FF8C42", display:"inline-block" }} />Kiwatule, Uganda</div>
        </motion.div>
        <motion.h1 className="serif" initial={{ opacity:0, y:30 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.35, duration:0.7 }}
          style={{ fontSize:"clamp(44px,11vw,88px)", fontWeight:900, lineHeight:1.0, color:"#FFF8F0", marginBottom:24, letterSpacing:"-1px" }}>
          Know your<br /><span style={{ color:"#FF8C42", fontStyle:"italic" }}>value.</span><br />Own your<br />future.
        </motion.h1>
        <motion.p initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.55 }}
          style={{ fontSize:"clamp(15px,3vw,18px)", color:"rgba(255,240,220,0.75)", lineHeight:1.75, maxWidth:500, marginBottom:36 }}>
          HOUSE is Uganda's youth empowerment community. We guide young people from uncertainty to purpose — through career paths, artistry, technology, and belonging.
        </motion.p>
        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.7 }}
          style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
          <motion.button className="btn-primary" whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }} onClick={() => nav("join")}
            style={{ fontSize:16, padding:"15px 36px" }}>Find Your Path</motion.button>
          <motion.button className="btn-secondary" whileHover={{ scale:1.04 }} whileTap={{ scale:0.96 }} onClick={() => nav("about")}
            style={{ fontSize:16, padding:"15px 28px", background:"rgba(255,255,255,0.08)", color:"#FFF0D8", border:"1.5px solid rgba(255,220,180,0.3)" }}>
            Our Story
          </motion.button>
        </motion.div>
      </div>
    </section>

    {/* IMPACT STATS */}
    <section className="orange-fade" style={{ padding:"60px 20px" }}>
      <div style={{ maxWidth:700, margin:"0 auto" }}>
        <FadeUp>
          <p className="mono" style={{ fontSize:11, color:"#C88050", letterSpacing:"0.18em", marginBottom:32, textAlign:"center" }}>THE IMPACT SO FAR</p>
        </FadeUp>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:14 }}>
          {[
            { v:500, s:"+", l:"Youth Empowered", icon:"🌟" },
            { v:7,   s:"+", l:"Active Programs",  icon:"📚" },
            { v:12,  s:"+", l:"Partner Orgs",     icon:"🤝" },
            { v:3,   s:"",  l:"Cities Reached",   icon:"📍" },
          ].map((st,i) => (
            <FadeUp key={i} delay={i*0.1}>
              <div className="card" style={{ padding:"24px 20px", textAlign:"center", position:"relative", overflow:"hidden" }}>
                <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:`linear-gradient(90deg,transparent,#E05010,transparent)`, opacity:0.4 }} />
                <div style={{ fontSize:28, marginBottom:8 }}>{st.icon}</div>
                <div className="serif" style={{ fontSize:"clamp(34px,8vw,50px)", fontWeight:700, color:"#E05010", lineHeight:1 }}><Counter to={st.v} suf={st.s} /></div>
                <div className="mono" style={{ fontSize:11, color:"#B09070", marginTop:6, letterSpacing:"0.08em" }}>{st.l}</div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>

    {/* WHAT IS HOUSE */}
    <section style={{ padding:"60px 24px", maxWidth:700, margin:"0 auto" }}>
      <FadeUp>
        <div className="pill" style={{ marginBottom:20 }}>What is HOUSE</div>
        <h2 className="serif" style={{ fontSize:"clamp(30px,7vw,52px)", fontWeight:700, color:"#1A0F00", lineHeight:1.1, marginBottom:20 }}>
          A home for youth who are<br /><span style={{ fontStyle:"italic", color:"#E05010" }}>ready to rise.</span>
        </h2>
        <p style={{ color:"#7A5A3A", fontSize:16, lineHeight:1.85, marginBottom:16 }}>
          Too many young Ugandans are capable, talented, and full of potential — but have no one to show them the door. HOUSE opens that door. We exist to pull youth away from the streets, away from aimlessness, away from drugs, and into a life of purpose, skill, and community.
        </p>
        <p style={{ color:"#7A5A3A", fontSize:16, lineHeight:1.85, marginBottom:36 }}>
          Whether you want to record music, learn to code, start a business, or just figure out what you are good at — HOUSE is your starting point. Free to join. Open to all.
        </p>
      </FadeUp>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:12 }}>
        {[
          { img:IMGS.studio,   t:"Music & Recording",   d:"Professional studio access and music career guidance" },
          { img:IMGS.art,      t:"Visual Arts",          d:"Design, painting, photography, and creative expression" },
          { img:IMGS.training, t:"Skills Training",      d:"Weekly workshops led by industry professionals" },
          { img:IMGS.tech,     t:"Tech & Innovation",    d:"Coding, AI tools, and digital entrepreneurship" },
        ].map((c,i) => (
          <FadeUp key={i} delay={i*0.09}>
            <motion.div className="card" whileHover={{ y:-5, boxShadow:"0 12px 40px rgba(180,80,10,0.14)" }}
              style={{ overflow:"hidden", cursor:"pointer" }}>
              <img src={c.img} alt={c.t} style={{ width:"100%", height:130, objectFit:"cover" }} />
              <div style={{ padding:"14px 16px" }}>
                <div style={{ fontWeight:700, fontSize:14, color:"#1A0F00", marginBottom:4 }}>{c.t}</div>
                <div style={{ fontSize:12, color:"#9A7A5A", lineHeight:1.5 }}>{c.d}</div>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </section>

    {/* INVESTOR CTA */}
    <section style={{ padding:"20px 24px 60px", maxWidth:700, margin:"0 auto" }}>
      <FadeUp>
        <div className="dark-section" style={{ borderRadius:28, padding:"44px 32px", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", top:-60, right:-60, width:240, height:240, borderRadius:"50%", background:"rgba(224,80,16,0.15)" }} />
          <div style={{ position:"absolute", bottom:-40, left:-40, width:160, height:160, borderRadius:"50%", background:"rgba(255,140,66,0.08)" }} />
          <div style={{ position:"relative", zIndex:1 }}>
            <div className="pill" style={{ marginBottom:20, background:"rgba(255,140,66,0.15)", border:"1px solid rgba(255,140,66,0.3)", color:"#FF8C42" }}>For Investors & Partners</div>
            <h3 className="serif" style={{ fontSize:"clamp(24px,6vw,40px)", fontWeight:700, color:"#FFF8F0", marginBottom:12, lineHeight:1.2 }}>
              Invest in Uganda's<br /><span style={{ color:"#FF8C42", fontStyle:"italic" }}>next generation.</span>
            </h3>
            <p style={{ color:"rgba(255,240,210,0.65)", fontSize:15, lineHeight:1.75, marginBottom:28, maxWidth:440 }}>
              Every shilling invested in HOUSE keeps a young person off the streets and on a path to productivity. We are building Uganda's largest youth empowerment network — and we need partners who believe in Africa's future.
            </p>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              <motion.button className="btn-primary" whileTap={{ scale:0.96 }} onClick={() => nav("join")}
                style={{ fontSize:15, padding:"13px 30px" }}>Partner With Us</motion.button>
              <motion.button whileTap={{ scale:0.96 }} onClick={() => nav("about")}
                style={{ fontSize:15, padding:"13px 24px", background:"rgba(255,255,255,0.08)", color:"#FFF0D8", border:"1.5px solid rgba(255,220,180,0.2)", borderRadius:14, cursor:"pointer", fontFamily:"'DM Sans',sans-serif", fontWeight:600, transition:"all 0.2s" }}>
                Learn More
              </motion.button>
            </div>
          </div>
        </div>
      </FadeUp>
    </section>
  </div>
);

const AboutPage = ({ nav }) => (
  <div style={{ paddingBottom:100 }}>
    <div style={{ background:"linear-gradient(160deg,#1A0800,#3A1808)", padding:"60px 24px 80px", position:"relative", overflow:"hidden" }}>
      <div style={{ position:"absolute", top:-80, right:-80, width:320, height:320, borderRadius:"50%", background:"rgba(224,80,16,0.12)" }} />
      <div style={{ maxWidth:680, margin:"0 auto", position:"relative", zIndex:1 }}>
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
          <div className="pill" style={{ marginBottom:20, background:"rgba(255,140,66,0.15)", border:"1px solid rgba(255,140,66,0.3)", color:"#FF8C42" }}>Our Mission</div>
          <h1 className="serif" style={{ fontSize:"clamp(36px,9vw,64px)", fontWeight:900, color:"#FFF8F0", lineHeight:1.05, marginBottom:16 }}>
            Built for the<br /><span style={{ color:"#FF8C42", fontStyle:"italic" }}>next generation.</span>
          </h1>
          <p style={{ color:"rgba(255,240,210,0.7)", fontSize:16, lineHeight:1.8, maxWidth:520 }}>
            HOUSE was born from one simple truth — that Uganda's youth are not the problem. Lack of opportunity, direction, and community is the problem. We are the solution.
          </p>
        </motion.div>
      </div>
    </div>
    <div style={{ padding:"60px 24px 40px", maxWidth:680, margin:"0 auto" }}>
      {[
        { title:"Why HOUSE Exists", icon:"🏠", img:IMGS.community,
          body:"Too many young people in Uganda reach adulthood without knowing their worth or their options. HOUSE creates a structured, inspiring community where youth discover their direction — away from the streets, away from drugs, and into a life of purpose." },
        { title:"Career & Life Paths", icon:"🎯", img:IMGS.training,
          body:"We guide youth through career exploration, skills assessment, and goal-setting. Whether in tech, business, media, or the arts — HOUSE connects you to a roadmap and the mentors who can walk it with you." },
        { title:"Music & Visual Art", icon:"🎵", img:IMGS.studio,
          body:"Artistry is a legitimate career in Uganda. HOUSE nurtures emerging musicians and visual artists — helping them produce, promote, and monetise their creative gifts through collaboration with G. House Records and creative partners." },
        { title:"Technology Era", icon:"💡", img:IMGS.tech,
          body:"We are in the most opportunity-rich era in history. HOUSE equips youth with AI literacy, digital skills, and entrepreneurial thinking — so Ugandan youth can compete globally from right here at home." },
      ].map((s,i) => (
        <FadeUp key={i} delay={0.1}>
          <div className="card" style={{ marginBottom:16, overflow:"hidden" }}>
            <img src={s.img} alt={s.title} style={{ width:"100%", height:180, objectFit:"cover" }} />
            <div style={{ padding:"22px 22px" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                <span style={{ fontSize:22 }}>{s.icon}</span>
                <div style={{ fontWeight:700, fontSize:18, color:"#1A0F00" }}>{s.title}</div>
              </div>
              <p style={{ fontSize:14, color:"#7A5A3A", lineHeight:1.75 }}>{s.body}</p>
            </div>
          </div>
        </FadeUp>
      ))}
      <FadeUp>
        <motion.button className="btn-primary" whileTap={{ scale:0.96 }} onClick={() => nav("join")}
          style={{ width:"100%", fontSize:16, padding:"16px 0", marginTop:8 }}>Join HOUSE Today</motion.button>
      </FadeUp>
    </div>
  </div>
);

const ProgramsPage = ({ nav }) => {
  const tracks = [
    { name:"Career Launch", icon:"🚀", color:"#E05010", img:IMGS.training,
      tag:"CAREER", desc:"For youth who want to understand the job market, build real skills, and chart a professional career path with confidence.",
      skills:["CV & interview coaching","Professional branding","Job market navigation","Goal-setting","Industry mentors"] },
    { name:"Creator Track", icon:"🎨", color:"#C8920A", img:IMGS.studio,
      tag:"MUSIC & ART", desc:"For young artists and musicians ready to turn their passion into a profession — with studio access, promotion, and portfolio support.",
      skills:["Music production","Visual art & design","Portfolio development","Content monetisation","Artist management"] },
    { name:"Tech & Innovation", icon:"⚡", color:"#2A7AB8", img:IMGS.tech,
      tag:"TECHNOLOGY", desc:"For curious youth who want to build in the digital economy — from coding and AI to startup thinking and problem solving.",
      skills:["Digital literacy & AI","Intro to coding","Startup ideation","Product thinking","Pitch skills"] },
    { name:"Leadership", icon:"🌍", color:"#3A8A4A", img:IMGS.community,
      tag:"IMPACT", desc:"For youth who want to lead, organise, and drive real change in their communities through projects and outreach.",
      skills:["Community project design","Public speaking","Team leadership","Outreach & advocacy","Impact measurement"] },
  ];
  return (
    <div style={{ paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(160deg,#1A0800,#3A1808)", padding:"60px 24px 64px" }}>
        <div style={{ maxWidth:680, margin:"0 auto" }}>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <div className="pill" style={{ marginBottom:20, background:"rgba(255,140,66,0.15)", border:"1px solid rgba(255,140,66,0.3)", color:"#FF8C42" }}>What We Offer</div>
            <h1 className="serif" style={{ fontSize:"clamp(34px,8vw,60px)", fontWeight:900, color:"#FFF8F0", lineHeight:1.05, marginBottom:14 }}>
              Four tracks.<br /><span style={{ color:"#FF8C42", fontStyle:"italic" }}>One mission.</span>
            </h1>
            <p style={{ color:"rgba(255,240,210,0.65)", fontSize:15, lineHeight:1.75 }}>
              Every HOUSE member starts with a free discovery session to find their best fit. No experience required.
            </p>
          </motion.div>
        </div>
      </div>
      <div style={{ padding:"40px 24px", maxWidth:700, margin:"0 auto" }}>
        {tracks.map((tr,i) => (
          <FadeUp key={i} delay={i*0.08}>
            <motion.div className="card" style={{ marginBottom:16, overflow:"hidden", cursor:"pointer" }} whileHover={{ y:-4, boxShadow:"0 12px 40px rgba(180,80,10,0.14)" }}>
              <div style={{ position:"relative" }}>
                <img src={tr.img} alt={tr.name} style={{ width:"100%", height:180, objectFit:"cover" }} />
                <div style={{ position:"absolute", top:14, left:14 }}>
                  <span style={{ fontSize:10, padding:"4px 10px", borderRadius:6, background:tr.color, color:"#fff", fontFamily:"'DM Mono',monospace", letterSpacing:"0.1em", fontWeight:500 }}>{tr.tag}</span>
                </div>
              </div>
              <div style={{ padding:"22px 22px" }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:10 }}>
                  <span style={{ fontSize:24 }}>{tr.icon}</span>
                  <div style={{ fontWeight:700, fontSize:20, color:"#1A0F00" }}>{tr.name}</div>
                </div>
                <p style={{ fontSize:14, color:"#7A5A3A", lineHeight:1.7, marginBottom:16 }}>{tr.desc}</p>
                <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
                  {tr.skills.map((sk,j) => (
                    <span key={j} style={{ fontSize:12, padding:"4px 12px", borderRadius:20, background:"#FFF0E0", color:"#C85010", fontWeight:500 }}>{sk}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          </FadeUp>
        ))}
        <FadeUp>
          <motion.button className="btn-primary" whileTap={{ scale:0.96 }} onClick={() => nav("join")}
            style={{ width:"100%", fontSize:16, padding:"16px 0" }}>Apply for a Track</motion.button>
        </FadeUp>
      </div>
    </div>
  );
};

const ActivitiesPage = () => {
  const acts = [
    { title:"Weekly Training Sessions", icon:"📚", freq:"Every Week", img:IMGS.training, color:"#E05010",
      desc:"Hands-on skill-building workshops led by industry professionals and mentors across all four tracks. Show up and learn." },
    { title:"Monthly Innovation Challenges", icon:"⚡", freq:"Every Month", img:IMGS.tech, color:"#C8920A",
      desc:"Themed challenge sprints where teams compete to build, pitch, and present creative solutions to real Ugandan problems." },
    { title:"Talent Showcases", icon:"🎤", freq:"Quarterly", img:IMGS.studio, color:"#9A5AC8",
      desc:"Live events spotlighting HOUSE members creative and professional work — music performances, art exhibitions, and pitches." },
    { title:"Networking Meetups", icon:"🤝", freq:"Monthly", img:IMGS.mentor, color:"#2A7AB8",
      desc:"Curated evenings connecting youth with mentors, professionals, and peers across music, tech, business, and the arts." },
    { title:"Community Outreach Projects", icon:"🌍", freq:"Ongoing", img:IMGS.community, color:"#3A8A4A",
      desc:"Real community-impact projects that HOUSE members design and execute — building leadership and empathy in action." },
    { title:"Internship & Mentorship", icon:"🎯", freq:"Per Cohort", img:IMGS.training, color:"#C84A4A",
      desc:"Structured placements and one-on-one mentoring with professionals across music, tech, business, and visual arts." },
    { title:"Collaborative Startup Projects", icon:"🚀", freq:"Per Cohort", img:IMGS.startup, color:"#2A8A88",
      desc:"Cross-discipline teams develop and launch micro-ventures — pitching to real investors and community partners." },
  ];
  return (
    <div style={{ paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(160deg,#1A0800,#3A1808)", padding:"60px 24px 64px" }}>
        <div style={{ maxWidth:680, margin:"0 auto" }}>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <div className="pill" style={{ marginBottom:20, background:"rgba(255,140,66,0.15)", border:"1px solid rgba(255,140,66,0.3)", color:"#FF8C42" }}>Possible Activities</div>
            <h1 className="serif" style={{ fontSize:"clamp(34px,8vw,58px)", fontWeight:900, color:"#FFF8F0", lineHeight:1.05, marginBottom:14 }}>
              How we make<br /><span style={{ color:"#FF8C42", fontStyle:"italic" }}>it real.</span>
            </h1>
            <p style={{ color:"rgba(255,240,210,0.65)", fontSize:15, lineHeight:1.75 }}>These are the programmes that turn HOUSE from an idea into a life-changing movement.</p>
          </motion.div>
        </div>
      </div>
      <div style={{ padding:"40px 24px", maxWidth:700, margin:"0 auto" }}>
        {acts.map((a,i) => (
          <FadeUp key={i} delay={i*0.06}>
            <motion.div className="card" style={{ marginBottom:14, overflow:"hidden" }} whileHover={{ y:-3 }}>
              <div style={{ display:"flex", gap:0 }}>
                <div style={{ width:90, flexShrink:0, position:"relative" }}>
                  <img src={a.img} alt={a.title} style={{ width:"100%", height:"100%", objectFit:"cover", minHeight:110 }} />
                  <div style={{ position:"absolute", inset:0, background:`linear-gradient(to right, transparent, rgba(255,255,255,0.1))` }} />
                </div>
                <div style={{ padding:"16px 18px", flex:1 }}>
                  <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:6, flexWrap:"wrap" }}>
                    <span style={{ fontSize:18 }}>{a.icon}</span>
                    <div style={{ fontWeight:700, fontSize:14, color:"#1A0F00" }}>{a.title}</div>
                    <span style={{ fontSize:10, padding:"2px 8px", borderRadius:20, background:`${a.color}18`, color:a.color, fontFamily:"'DM Mono',monospace" }}>{a.freq}</span>
                  </div>
                  <p style={{ fontSize:12, color:"#9A7A5A", lineHeight:1.6 }}>{a.desc}</p>
                </div>
              </div>
            </motion.div>
          </FadeUp>
        ))}
      </div>
    </div>
  );
};

const CommunityPage = ({ nav }) => {
  const voices = [
    { name:"Aisha M.", track:"Creator Track", quote:"I had been making music for 2 years but had no idea how to turn it into a career. HOUSE showed me the full picture.", av:"AM", c:"#C8920A" },
    { name:"Brian K.", track:"Tech & Innovation", quote:"The startup challenge was the first time I actually shipped something. Now I am building a mobile app with my team.", av:"BK", c:"#2A7AB8" },
    { name:"Priscilla N.", track:"Career Launch", quote:"I came in completely lost. Within three months I had a clear career plan, a CV, and my first internship offer.", av:"PN", c:"#E05010" },
    { name:"David O.", track:"Leadership", quote:"Running a community project through HOUSE taught me more about leadership than anything I studied at school.", av:"DO", c:"#3A8A4A" },
  ];
  return (
    <div style={{ paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(160deg,#1A0800,#3A1808)", padding:"60px 24px 64px" }}>
        <div style={{ maxWidth:680, margin:"0 auto" }}>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <div className="pill" style={{ marginBottom:20, background:"rgba(255,140,66,0.15)", border:"1px solid rgba(255,140,66,0.3)", color:"#FF8C42" }}>The Movement</div>
            <h1 className="serif" style={{ fontSize:"clamp(34px,8vw,58px)", fontWeight:900, color:"#FFF8F0", lineHeight:1.05, marginBottom:14 }}>
              Young people<br /><span style={{ color:"#FF8C42", fontStyle:"italic" }}>changing everything.</span>
            </h1>
            <p style={{ color:"rgba(255,240,210,0.65)", fontSize:15, lineHeight:1.75 }}>HOUSE members are already creating, building, and leading. Here are some of their stories.</p>
          </motion.div>
        </div>
      </div>
      <div style={{ padding:"40px 24px", maxWidth:700, margin:"0 auto" }}>
        <img src={IMGS.community} alt="Community" style={{ width:"100%", height:220, objectFit:"cover", borderRadius:24, marginBottom:32 }} />
        <div style={{ display:"flex", flexDirection:"column", gap:14, marginBottom:32 }}>
          {voices.map((v,i) => (
            <FadeUp key={i} delay={i*0.1}>
              <div className="card" style={{ padding:"24px 22px" }}>
                <div style={{ fontSize:32, color:v.c, marginBottom:10, fontFamily:"Georgia,serif", lineHeight:1 }}>"</div>
                <p style={{ fontSize:15, color:"#4A2A10", lineHeight:1.8, marginBottom:18, fontStyle:"italic" }}>{v.quote}</p>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:42, height:42, borderRadius:14, background:`${v.c}18`, border:`2px solid ${v.c}30`, display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:13, color:v.c, fontFamily:"'DM Sans',sans-serif" }}>{v.av}</div>
                  <div>
                    <div style={{ fontWeight:700, color:"#1A0F00", fontSize:15 }}>{v.name}</div>
                    <div className="mono" style={{ fontSize:10, color:"#B09070", letterSpacing:"0.06em" }}>{v.track}</div>
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        <FadeUp>
          <div className="dark-section" style={{ borderRadius:24, padding:"32px 24px", textAlign:"center" }}>
            <h3 className="serif" style={{ fontSize:24, fontWeight:700, color:"#FFF8F0", marginBottom:8 }}>Your story could be next.</h3>
            <p style={{ color:"rgba(255,240,210,0.65)", fontSize:14, marginBottom:22, lineHeight:1.7 }}>Over 500 young people have walked through HOUSE. Each one arrived unsure. Each one left with direction.</p>
            <motion.button className="btn-primary" whileTap={{ scale:0.96 }} onClick={() => nav("join")} style={{ fontSize:15, padding:"13px 32px" }}>Join HOUSE Now</motion.button>
          </div>
        </FadeUp>
      </div>
    </div>
  );
};

const JoinPage = () => {
  const [form, setForm] = useState({ name:"", age:"", phone:"", track:"", goal:"" });
  const [done, setDone] = useState(false);
  const tracks = ["Career Launch","Creator Track (Music/Art)","Tech & Innovation","Leadership & Community","Not sure yet - help me decide"];
  const submit = () => { if(form.name && form.phone) setDone(true); };
  return (
    <div style={{ paddingBottom:100 }}>
      <div style={{ background:"linear-gradient(160deg,#1A0800,#3A1808)", padding:"60px 24px 64px" }}>
        <div style={{ maxWidth:640, margin:"0 auto" }}>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <div className="pill" style={{ marginBottom:20, background:"rgba(255,140,66,0.15)", border:"1px solid rgba(255,140,66,0.3)", color:"#FF8C42" }}>Take the first step</div>
            <h1 className="serif" style={{ fontSize:"clamp(36px,9vw,64px)", fontWeight:900, color:"#FFF8F0", lineHeight:1.05, marginBottom:14 }}>
              Join<br /><span style={{ color:"#FF8C42", fontStyle:"italic" }}>HOUSE.</span>
            </h1>
            <p style={{ color:"rgba(255,240,210,0.65)", fontSize:15, lineHeight:1.75 }}>No qualifications needed. No money required. Just the will to grow.</p>
          </motion.div>
        </div>
      </div>
      <div style={{ padding:"40px 24px", maxWidth:640, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:12, marginBottom:28 }}>
          {[{ n:"Free", l:"To Join" }, { n:"16-30", l:"Age Range" }, { n:"Open", l:"Enrolment" }].map((s,i) => (
            <div key={i} className="card" style={{ padding:"16px 10px", textAlign:"center" }}>
              <div className="serif" style={{ fontSize:22, fontWeight:700, color:"#E05010" }}>{s.n}</div>
              <div className="mono" style={{ fontSize:10, color:"#B09070", letterSpacing:"0.08em", marginTop:4 }}>{s.l}</div>
            </div>
          ))}
        </div>
        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key="form" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="card" style={{ padding:"32px 24px" }}>
              <h3 className="serif" style={{ fontSize:22, fontWeight:700, color:"#1A0F00", marginBottom:24 }}>Application Form</h3>
              {[
                { k:"name",  label:"Full Name",         ph:"Your name" },
                { k:"age",   label:"Age",               ph:"How old are you?" },
                { k:"phone", label:"WhatsApp / Phone",  ph:"+256 XXX XXX XXX" },
              ].map(f => (
                <div key={f.k} style={{ marginBottom:18 }}>
                  <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#5A3A1A", marginBottom:7 }}>{f.label}</label>
                  <input value={form[f.k]} onChange={e => setForm({...form,[f.k]:e.target.value})} placeholder={f.ph}
                    style={{ width:"100%", padding:"13px 16px", borderRadius:12, border:"1.5px solid #F0E0C8", background:"#FDFAF5", fontSize:15, color:"#1A0F00", outline:"none", transition:"border 0.2s" }}
                    onFocus={e => e.target.style.borderColor="#E05010"}
                    onBlur={e => e.target.style.borderColor="#F0E0C8"} />
                </div>
              ))}
              <div style={{ marginBottom:18 }}>
                <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#5A3A1A", marginBottom:7 }}>Which Track Interests You?</label>
                <select value={form.track} onChange={e => setForm({...form,track:e.target.value})}
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, border:"1.5px solid #F0E0C8", background:"#FDFAF5", fontSize:15, color:form.track?"#1A0F00":"#B09070", outline:"none" }}>
                  <option value="">Select a track...</option>
                  {tracks.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div style={{ marginBottom:26 }}>
                <label style={{ display:"block", fontSize:13, fontWeight:600, color:"#5A3A1A", marginBottom:7 }}>What is Your Biggest Goal Right Now?</label>
                <textarea value={form.goal} onChange={e => setForm({...form,goal:e.target.value})}
                  placeholder="Tell us what you are hoping to achieve or figure out..." rows={3}
                  style={{ width:"100%", padding:"13px 16px", borderRadius:12, border:"1.5px solid #F0E0C8", background:"#FDFAF5", fontSize:15, color:"#1A0F00", outline:"none", resize:"vertical" }} />
              </div>
              <motion.button className="btn-primary" whileHover={{ scale:1.02 }} whileTap={{ scale:0.96 }} onClick={submit}
                style={{ width:"100%", fontSize:16, padding:"16px 0" }}>Apply to Join HOUSE</motion.button>
            </motion.div>
          ) : (
            <motion.div key="done" initial={{ opacity:0, scale:0.96 }} animate={{ opacity:1, scale:1 }} className="dark-section"
              style={{ borderRadius:24, padding:"52px 28px", textAlign:"center" }}>
              <div className="float" style={{ fontSize:60, marginBottom:20 }}>🔥</div>
              <h3 className="serif" style={{ fontSize:28, fontWeight:700, color:"#FFF8F0", marginBottom:10 }}>
                You are in, {form.name.split(" ")[0]}.
              </h3>
              <p style={{ color:"rgba(255,240,210,0.65)", marginBottom:24, lineHeight:1.75, fontSize:15 }}>
                Your application has been received. A HOUSE team member will reach out within 48 hours. Get ready — your journey starts now.
              </p>
              <div className="mono" style={{ fontSize:11, color:"#FF8C42", letterSpacing:"0.18em" }}>WELCOME TO THE HOUSE.</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const Footer = ({ nav }) => (
  <footer style={{ background:"#1A0800", padding:"52px 24px 32px" }}>
    <div style={{ maxWidth:680, margin:"0 auto" }}>
      <img src={LOGO} alt="G. House" style={{ height:44, filter:"brightness(0) saturate(100%) invert(75%) sepia(50%) saturate(600%) hue-rotate(5deg) brightness(110%)", marginBottom:16 }} />
      <p style={{ color:"rgba(255,220,170,0.45)", fontSize:14, lineHeight:1.7, maxWidth:380, marginBottom:36 }}>
        Empowering Uganda's next generation through career guidance, artistry, and technology. Free to join. Open to all.
      </p>
      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:24, marginBottom:36 }}>
        <div>
          <div className="mono" style={{ fontSize:11, color:"#E05010", marginBottom:12, letterSpacing:"0.14em" }}>PROGRAMS</div>
          {["Career Launch","Creator Track","Tech & Innovation","Leadership"].map(l => (
            <div key={l} style={{ color:"rgba(255,220,170,0.35)", fontSize:13, marginBottom:8, cursor:"pointer" }} onClick={() => nav("programs")}>{l}</div>
          ))}
        </div>
        <div>
          <div className="mono" style={{ fontSize:11, color:"#E05010", marginBottom:12, letterSpacing:"0.14em" }}>ACTIVITIES</div>
          {["Weekly Training","Innovation Challenges","Talent Showcases","Mentorship Programs"].map(l => (
            <div key={l} style={{ color:"rgba(255,220,170,0.35)", fontSize:13, marginBottom:8 }}>{l}</div>
          ))}
        </div>
      </div>
      <div style={{ borderTop:"1px solid rgba(255,150,80,0.1)", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:8 }}>
        <div className="mono" style={{ fontSize:10, color:"rgba(255,200,130,0.25)", letterSpacing:"0.08em" }}>2025 G. HOUSE · KIWATULE, UGANDA</div>
        <div className="mono" style={{ fontSize:10, color:"#E05010", letterSpacing:"0.16em" }}>KNOW YOUR VALUE.</div>
      </div>
    </div>
  </footer>
);

export default function HOUSE() {
  const [page, setPage] = useState("home");
  const nav = (p) => { setPage(p); if(typeof window!=="undefined") window.scrollTo({ top:0, behavior:"smooth" }); };
  const PAGES = {
    home:<HomePage nav={nav} />, about:<AboutPage nav={nav} />, programs:<ProgramsPage nav={nav} />,
    activities:<ActivitiesPage />, community:<CommunityPage nav={nav} />, join:<JoinPage />,
  };
  return (
    <>
      <style>{S}</style>
      <div style={{ background:"#FDFAF5", minHeight:"100svh" }}>
        <TopNav active={page} nav={nav} />
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-10 }} transition={{ duration:0.2 }}>
            {PAGES[page] || <HomePage nav={nav} />}
          </motion.div>
        </AnimatePresence>
        <Footer nav={nav} />
        <BottomNav active={page} nav={nav} />
      </div>
    </>
  );
}
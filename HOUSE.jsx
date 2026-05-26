import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";

const LOGO = "https://raw.githubusercontent.com/Seank3/house-app/main/logo.png";

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Jost:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;}
  html,body{background:#0A0603;color:#F0E0C8;font-family:'Jost',sans-serif;overflow-x:hidden;}
  .raj{font-family:'Rajdhani',sans-serif;} .mono{font-family:'Space Mono',monospace;}
  .glass-warm{background:rgba(200,100,20,0.08);backdrop-filter:blur(20px);border:1px solid rgba(220,120,30,0.18);}
  .glow-o{box-shadow:0 0 24px rgba(220,88,16,0.25),0 0 48px rgba(220,88,16,0.08);}
  .glow-text{text-shadow:0 0 30px rgba(220,100,20,0.6);}
  .btn-fire{background:linear-gradient(135deg,#E05810,#C44010);color:#fff;border:none;cursor:pointer;font-family:'Rajdhani',sans-serif;font-weight:700;letter-spacing:0.06em;border-radius:10px;position:relative;overflow:hidden;transition:all 0.2s;}
  .btn-fire:hover{box-shadow:0 0 20px rgba(220,88,16,0.4);}
  .btn-ghost{background:transparent;color:#E8A050;border:1.5px solid rgba(220,100,20,0.4);cursor:pointer;font-family:'Rajdhani',sans-serif;font-weight:700;letter-spacing:0.06em;border-radius:10px;transition:all 0.2s;}
  .btn-ghost:hover{background:rgba(220,100,20,0.12);border-color:#E05810;}
  .card-dark{background:rgba(28,12,4,0.8);border:1px solid rgba(180,90,20,0.12);border-radius:20px;}
  .card-glow{background:rgba(32,14,4,0.9);border:1px solid rgba(220,88,16,0.2);border-radius:20px;}
  .grid-bg{background-image:linear-gradient(rgba(200,100,20,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(200,100,20,0.04) 1px,transparent 1px);background-size:40px 40px;}
  .accent{color:#E05810;} .muted{color:#7A5A3A;}
  .tag{display:inline-flex;align-items:center;background:rgba(220,88,16,0.12);border:1px solid rgba(220,88,16,0.25);border-radius:999px;color:#E8A050;font-family:'Space Mono',monospace;font-size:10px;letter-spacing:0.12em;padding:4px 12px;}
  ::-webkit-scrollbar{width:3px;} ::-webkit-scrollbar-track{background:#0A0603;} ::-webkit-scrollbar-thumb{background:#E05810;border-radius:2px;}
  @keyframes pulse{0%,100%{opacity:0.5;transform:scale(1);}50%{opacity:0.8;transform:scale(1.04);}}
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
  .float{animation:float 5s ease-in-out infinite;} .pulse{animation:pulse 3s ease-in-out infinite;}
  @media(min-width:768px){.md-show{display:flex!important;}.md-hide{display:none!important;}}
`;

const Counter = ({ to, suf = "" }) => {
  const [n, setN] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  useEffect(() => {
    if (!inView) return;
    let v = 0; const step = to / 70;
    const t = setInterval(() => { v += step; if (v >= to) { setN(to); clearInterval(t); } else setN(Math.floor(v)); }, 22);
    return () => clearInterval(t);
  }, [inView, to]);
  return <span ref={ref}>{n.toLocaleString()}{suf}</span>;
};

const Orbs = () => (
  <div style={{ position:"absolute",inset:0,overflow:"hidden",pointerEvents:"none",zIndex:0 }}>
    <div className="pulse" style={{ position:"absolute",top:"5%",right:"-10%",width:"40vw",height:"40vw",borderRadius:"50%",background:"radial-gradient(circle,rgba(220,88,16,0.10) 0%,transparent 70%)",filter:"blur(40px)" }} />
    <div className="pulse" style={{ position:"absolute",bottom:"5%",left:"-10%",width:"35vw",height:"35vw",borderRadius:"50%",background:"radial-gradient(circle,rgba(180,60,10,0.08) 0%,transparent 70%)",filter:"blur(50px)",animationDelay:"1.5s" }} />
  </div>
);

const NAV_ITEMS = [
  { id:"home",l:"Home" },{ id:"about",l:"About" },{ id:"programs",l:"Programs" },
  { id:"activities",l:"Activities" },{ id:"community",l:"Community" },{ id:"join",l:"Join Us" },
];

const TopNav = ({ active, nav }) => {
  const [open, setOpen] = useState(false);
  return (
    <header style={{ position:"sticky",top:0,zIndex:50,background:"rgba(10,6,3,0.92)",backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(180,80,10,0.12)",padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between" }}>
      <img src={LOGO} alt="G. House" style={{ height:40,filter:"brightness(0) saturate(100%) invert(72%) sepia(60%) saturate(800%) hue-rotate(5deg) brightness(105%)" }} />
      <nav className="md-show" style={{ display:"none",gap:2,alignItems:"center" }}>
        {NAV_ITEMS.map(p => (
          <button key={p.id} onClick={() => nav(p.id)} style={{ background:active===p.id?"rgba(220,88,16,0.15)":"transparent",color:active===p.id?"#E8A050":"#8A6644",border:active===p.id?"1px solid rgba(220,88,16,0.3)":"1px solid transparent",cursor:"pointer",padding:"7px 16px",borderRadius:8,fontFamily:"'Rajdhani',sans-serif",fontWeight:600,fontSize:14,letterSpacing:"0.04em",transition:"all 0.2s" }}>{p.l}</button>
        ))}
      </nav>
      <div style={{ display:"flex",gap:10 }}>
        <motion.button className="btn-fire md-show" style={{ display:"none",fontSize:13,padding:"9px 20px" }} whileTap={{ scale:0.95 }} onClick={() => nav("join")}>JOIN HOUSE</motion.button>
        <button className="md-hide" onClick={() => setOpen(!open)} style={{ background:"rgba(220,88,16,0.1)",border:"1px solid rgba(220,88,16,0.2)",color:"#E8A050",cursor:"pointer",padding:"8px 12px",borderRadius:8,fontSize:16 }}>☰</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity:0,y:-10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-10 }}
            style={{ position:"absolute",top:"100%",left:0,right:0,background:"#0F0703",borderBottom:"1px solid rgba(180,80,10,0.2)",padding:"12px 20px",display:"flex",flexDirection:"column",gap:2 }}>
            {NAV_ITEMS.map(p => (
              <button key={p.id} onClick={() => { nav(p.id); setOpen(false); }} style={{ background:active===p.id?"rgba(220,88,16,0.12)":"transparent",color:active===p.id?"#E8A050":"#A07850",border:"none",cursor:"pointer",padding:"13px 16px",borderRadius:8,fontFamily:"'Rajdhani',sans-serif",fontWeight:600,fontSize:16,textAlign:"left",letterSpacing:"0.04em",transition:"all 0.2s" }}>{p.l}</button>
            ))}
            <button className="btn-fire" onClick={() => { nav("join"); setOpen(false); }} style={{ marginTop:8,fontSize:14,padding:"12px 0" }}>JOIN HOUSE</button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const BottomNav = ({ active, nav }) => {
  const items = [{ id:"home",icon:"⌂",l:"Home" },{ id:"about",icon:"◎",l:"About" },{ id:"programs",icon:"◈",l:"Tracks" },{ id:"activities",icon:"◆",l:"Activities" },{ id:"join",icon:"→",l:"Join" }];
  return (
    <div className="md-hide" style={{ position:"fixed",bottom:0,left:0,right:0,zIndex:40,background:"rgba(10,6,3,0.97)",backdropFilter:"blur(20px)",borderTop:"1px solid rgba(180,80,10,0.12)",display:"flex",justifyContent:"space-around",padding:"10px 0 16px" }}>
      {items.map(it => (
        <button key={it.id} onClick={() => nav(it.id)} style={{ background:"none",border:"none",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",gap:3,padding:"2px 8px" }}>
          <span style={{ fontSize:16,color:active===it.id?"#E05810":"#5A3A1A",transition:"color 0.2s" }}>{it.icon}</span>
          <span style={{ fontFamily:"'Rajdhani',sans-serif",fontSize:10,fontWeight:600,color:active===it.id?"#E8A050":"#5A3A1A",letterSpacing:"0.06em" }}>{it.l}</span>
        </button>
      ))}
    </div>
  );
};

const HomePage = ({ nav }) => (
  <div style={{ paddingBottom:80 }}>
    <section className="grid-bg" style={{ minHeight:"92svh",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",padding:"60px 24px 48px",position:"relative",overflow:"hidden",textAlign:"center" }}>
      <Orbs />
      <div style={{ position:"absolute",top:20,left:20,width:36,height:36,borderTop:"1.5px solid rgba(220,88,16,0.4)",borderLeft:"1.5px solid rgba(220,88,16,0.4)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",top:20,right:20,width:36,height:36,borderTop:"1.5px solid rgba(220,88,16,0.4)",borderRight:"1.5px solid rgba(220,88,16,0.4)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:50,left:20,width:36,height:36,borderBottom:"1.5px solid rgba(220,88,16,0.4)",borderLeft:"1.5px solid rgba(220,88,16,0.4)",pointerEvents:"none" }} />
      <div style={{ position:"absolute",bottom:50,right:20,width:36,height:36,borderBottom:"1.5px solid rgba(220,88,16,0.4)",borderRight:"1.5px solid rgba(220,88,16,0.4)",pointerEvents:"none" }} />
      <div style={{ position:"relative",zIndex:1,maxWidth:720 }}>
        <motion.div className="float" initial={{ opacity:0,scale:0.9 }} animate={{ opacity:1,scale:1 }} transition={{ delay:0.1 }} style={{ marginBottom:28 }}>
          <img src={LOGO} alt="G. House" style={{ height:90,filter:"drop-shadow(0 0 24px rgba(220,100,20,0.5)) brightness(0) saturate(100%) invert(72%) sepia(60%) saturate(800%) hue-rotate(5deg) brightness(105%)" }} />
        </motion.div>
        <motion.div initial={{ opacity:0,y:20 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.2 }} style={{ marginBottom:20 }}>
          <div className="tag">YOUTH · GROWTH · EMPOWERMENT</div>
        </motion.div>
        <motion.h1 className="raj" initial={{ opacity:0,y:24 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.35 }}
          style={{ fontSize:"clamp(46px,12vw,96px)",fontWeight:700,lineHeight:0.95,letterSpacing:"-1px",color:"#F5E8D0",marginBottom:20 }}>
          KNOW YOUR<br /><span className="accent glow-text">VALUE.</span><br />OWN YOUR<br />FUTURE.
        </motion.h1>
        <motion.p initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.5 }}
          style={{ fontSize:"clamp(15px,3vw,18px)",color:"#8A6644",lineHeight:1.7,maxWidth:540,margin:"0 auto 36px" }}>
          HOUSE guides young people to discover their path through career development, artistry, and the opportunities that technology unlocks in today's world.
        </motion.p>
        <motion.div initial={{ opacity:0,y:12 }} animate={{ opacity:1,y:0 }} transition={{ delay:0.65 }} style={{ display:"flex",gap:14,justifyContent:"center",flexWrap:"wrap" }}>
          <motion.button className="btn-fire glow-o" whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => nav("join")} style={{ fontSize:16,padding:"14px 36px" }}>JOIN THE MOVEMENT</motion.button>
          <motion.button className="btn-ghost" whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => nav("about")} style={{ fontSize:16,padding:"14px 32px" }}>LEARN MORE</motion.button>
        </motion.div>
      </div>
      <div style={{ position:"absolute",bottom:30,left:"50%",transform:"translateX(-50%)",display:"flex",flexDirection:"column",alignItems:"center",gap:8,opacity:0.4 }}>
        <div className="mono" style={{ fontSize:9,letterSpacing:"0.2em",color:"#E05810" }}>SCROLL</div>
        <motion.div animate={{ y:[0,8,0] }} transition={{ duration:1.5,repeat:Infinity }} style={{ width:1,height:28,background:"linear-gradient(#E05810,transparent)" }} />
      </div>
    </section>
    <section style={{ padding:"48px 20px",borderTop:"1px solid rgba(180,80,10,0.1)",borderBottom:"1px solid rgba(180,80,10,0.1)" }}>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:12,maxWidth:640,margin:"0 auto" }}>
        {[{ v:500,s:"+",l:"Youth Empowered" },{ v:7,s:"+",l:"Active Programs" },{ v:12,s:"+",l:"Partner Orgs" },{ v:3,s:"",l:"Cities Reached" }].map((st,i) => (
          <motion.div key={i} className="card-dark" initial={{ opacity:0,y:10 }} whileInView={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} viewport={{ once:true }}
            style={{ padding:"24px 16px",textAlign:"center",position:"relative",overflow:"hidden" }}>
            <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,transparent,rgba(220,88,16,${0.3+i*0.1}),transparent)` }} />
            <div className="raj accent" style={{ fontSize:"clamp(32px,8vw,48px)",fontWeight:700 }}><Counter to={st.v} suf={st.s} /></div>
            <div className="mono" style={{ fontSize:11,color:"#7A5A3A",letterSpacing:"0.1em",marginTop:4 }}>{st.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
    <section style={{ padding:"56px 20px 48px",maxWidth:680,margin:"0 auto" }}>
      <motion.div initial={{ opacity:0,y:16 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}>
        <div className="tag" style={{ marginBottom:16 }}>WHAT IS HOUSE</div>
        <h2 className="raj" style={{ fontSize:"clamp(28px,7vw,50px)",fontWeight:700,color:"#F5E8D0",lineHeight:1.1,marginBottom:20 }}>A HOME FOR YOUTH<br /><span className="accent">WHO ARE READY</span><br />TO RISE.</h2>
        <p style={{ color:"#8A6644",fontSize:16,lineHeight:1.8,marginBottom:16 }}>HOUSE is built for young people who do not yet know what to do and that is exactly okay. We meet you where you are and help you find your direction.</p>
        <p style={{ color:"#8A6644",fontSize:16,lineHeight:1.8,marginBottom:28 }}>Through structured programs, mentorship, and creative exploration, HOUSE helps you discover your strengths whether in music, visual art, technology, entrepreneurship, or leadership.</p>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10 }}>
          {[{ icon:"🎯",l:"Career Paths" },{ icon:"🎨",l:"Artistry" },{ icon:"💡",l:"Tech & Innovation" }].map((p,i) => (
            <motion.div key={i} className="card-glow" initial={{ opacity:0 }} whileInView={{ opacity:1 }} transition={{ delay:i*0.12 }} viewport={{ once:true }} style={{ padding:"18px 12px",textAlign:"center" }}>
              <div style={{ fontSize:26,marginBottom:8 }}>{p.icon}</div>
              <div className="raj" style={{ fontSize:14,color:"#D4A060",fontWeight:600 }}>{p.l}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
    <section style={{ padding:"0 20px 60px",maxWidth:680,margin:"0 auto" }}>
      <motion.div className="glass-warm glow-o" initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }}
        style={{ borderRadius:24,padding:"36px 28px",textAlign:"center",position:"relative",overflow:"hidden" }}>
        <div style={{ position:"absolute",top:-40,right:-40,width:180,height:180,borderRadius:"50%",background:"rgba(220,88,16,0.08)",pointerEvents:"none" }} />
        <h3 className="raj" style={{ fontSize:28,fontWeight:700,color:"#F5E8D0",marginBottom:10 }}>YOUR STORY STARTS HERE.</h3>
        <p style={{ color:"#8A6644",marginBottom:24,fontSize:15,lineHeight:1.6 }}>No experience needed. Just the will to grow. HOUSE is your launchpad.</p>
        <motion.button className="btn-fire" whileHover={{ scale:1.04 }} whileTap={{ scale:0.95 }} onClick={() => nav("join")} style={{ fontSize:16,padding:"13px 36px" }}>GET STARTED</motion.button>
      </motion.div>
    </section>
  </div>
);

const AboutPage = ({ nav }) => (
  <div style={{ padding:"40px 20px 100px",maxWidth:680,margin:"0 auto" }}>
    <motion.div initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }}>
      <div className="tag" style={{ marginBottom:16 }}>OUR MISSION</div>
      <h1 className="raj" style={{ fontSize:"clamp(34px,9vw,60px)",fontWeight:700,color:"#F5E8D0",lineHeight:1.05,marginBottom:24 }}>BUILT FOR<br /><span className="accent">THE NEXT</span><br />GENERATION.</h1>
    </motion.div>
    <div style={{ display:"flex",flexDirection:"column",gap:14,marginBottom:36 }}>
      {[
        { title:"Why HOUSE Exists",icon:"🏠",body:"Many young people reach a crossroads without a clear direction. HOUSE is a safe inspiring space where youth can pause reflect and map out what is next with real support and real community." },
        { title:"Career & Life Paths",icon:"🎯",body:"We guide youth through career exploration skills assessment and goal-setting. Whether in tech business media or the arts HOUSE connects you to the roadmap and the people who can help you walk it." },
        { title:"Music & Visual Art",icon:"🎵",body:"Artistry is a legitimate career. HOUSE nurtures emerging musicians and visual artists helping them produce promote and monetise their creative work in collaboration with G. House Records and partners." },
        { title:"Technology Era",icon:"💡",body:"We live in the most opportunity-rich era in history. HOUSE equips youth with digital skills AI literacy and entrepreneurial thinking so they can compete and create in the global economy." },
      ].map((s,i) => (
        <motion.div key={i} className="card-dark" initial={{ opacity:0,x:-12 }} animate={{ opacity:1,x:0 }} transition={{ delay:i*0.1 }}
          whileHover={{ x:4 }} style={{ padding:"22px 20px" }}>
          <div style={{ display:"flex",gap:14,alignItems:"flex-start" }}>
            <div style={{ width:50,height:50,borderRadius:14,background:"rgba(220,88,16,0.1)",border:"1px solid rgba(220,88,16,0.2)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0 }}>{s.icon}</div>
            <div>
              <div className="raj" style={{ fontSize:18,fontWeight:700,color:"#D4A060",marginBottom:6 }}>{s.title}</div>
              <p style={{ fontSize:14,color:"#7A5A3A",lineHeight:1.7 }}>{s.body}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
    <motion.button className="btn-fire" whileTap={{ scale:0.96 }} onClick={() => nav("join")} style={{ width:"100%",fontSize:16,padding:"15px 0" }}>JOIN HOUSE TODAY</motion.button>
  </div>
);

const ProgramsPage = ({ nav }) => {
  const tracks = [
    { name:"Career Launch",icon:"🚀",tag:"CAREER",color:"#E05810",desc:"For youth who want to understand the job market build employability skills and chart a professional career path.",skills:["CV & interview coaching","Professional branding","Job market navigation","Goal-setting framework","Industry mentors"] },
    { name:"Creator Track",icon:"🎨",tag:"MUSIC & ART",color:"#C8920A",desc:"For young artists and musicians ready to turn their passion into a profession with production promotion and portfolio support.",skills:["Music production basics","Visual art & design","Portfolio development","Content monetisation","Artist management"] },
    { name:"Tech & Innovation",icon:"⚡",tag:"TECHNOLOGY",color:"#3A8AB8",desc:"For curious driven youth who want to build in the digital economy from coding and AI to startup thinking and problem solving.",skills:["Digital literacy & AI","Intro to coding","Startup ideation","Product thinking","Pitch & present"] },
    { name:"Leadership",icon:"🌍",tag:"IMPACT",color:"#5A8A4A",desc:"For youth who want to lead organise and drive positive change through community projects and outreach.",skills:["Community project design","Public speaking","Team leadership","Outreach & advocacy","Impact measurement"] },
  ];
  return (
    <div style={{ padding:"40px 20px 100px",maxWidth:700,margin:"0 auto" }}>
      <motion.div initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }}>
        <div className="tag" style={{ marginBottom:16 }}>WHAT WE OFFER</div>
        <h1 className="raj" style={{ fontSize:"clamp(32px,8vw,58px)",fontWeight:700,color:"#F5E8D0",lineHeight:1.05,marginBottom:10 }}>FOUR TRACKS.<br /><span className="accent">ONE MISSION.</span></h1>
        <p style={{ color:"#7A5A3A",fontSize:15,marginBottom:36,lineHeight:1.7 }}>Choose the path that resonates or explore all four. Every HOUSE member starts with a discovery session.</p>
      </motion.div>
      <div style={{ display:"flex",flexDirection:"column",gap:16 }}>
        {tracks.map((tr,i) => (
          <motion.div key={i} className="card-dark" initial={{ opacity:0,y:14 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.09 }}
            style={{ padding:"24px 20px",position:"relative",overflow:"hidden",cursor:"pointer" }}
            whileHover={{ y:-3 }}>
            <div style={{ position:"absolute",top:0,left:0,right:0,height:2,background:`linear-gradient(90deg,${tr.color},${tr.color}40)` }} />
            <div style={{ display:"flex",gap:14,alignItems:"flex-start",marginBottom:16 }}>
              <div style={{ width:56,height:56,borderRadius:16,background:`${tr.color}15`,border:`1px solid ${tr.color}30`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0 }}>{tr.icon}</div>
              <div>
                <div style={{ display:"flex",gap:8,alignItems:"center",marginBottom:4,flexWrap:"wrap" }}>
                  <div className="raj" style={{ fontSize:20,fontWeight:700,color:"#F0D8B0" }}>{tr.name}</div>
                  <span style={{ fontSize:9,padding:"2px 8px",borderRadius:4,background:`${tr.color}18`,color:tr.color,fontFamily:"'Space Mono',monospace",letterSpacing:"0.1em" }}>{tr.tag}</span>
                </div>
                <p style={{ fontSize:14,color:"#7A5A3A",lineHeight:1.6 }}>{tr.desc}</p>
              </div>
            </div>
            <div style={{ display:"flex",flexWrap:"wrap",gap:8 }}>
              {tr.skills.map((sk,j) => <span key={j} style={{ fontSize:12,padding:"4px 10px",borderRadius:6,background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",color:"#9A7050" }}>{sk}</span>)}
            </div>
          </motion.div>
        ))}
      </div>
      <div style={{ marginTop:32,textAlign:"center" }}>
        <motion.button className="btn-fire" whileTap={{ scale:0.96 }} onClick={() => nav("join")} style={{ fontSize:16,padding:"14px 40px" }}>APPLY FOR A TRACK</motion.button>
      </div>
    </div>
  );
};

const ActivitiesPage = () => {
  const acts = [
    { title:"Weekly Training Sessions",icon:"📚",freq:"Every Week",desc:"Hands-on skill-building workshops led by industry professionals and mentors across all four tracks.",color:"#E05810" },
    { title:"Monthly Innovation Challenges",icon:"⚡",freq:"Every Month",desc:"Themed challenge sprints where teams compete to build pitch and present creative solutions to real-world problems.",color:"#C8920A" },
    { title:"Talent Showcases",icon:"🎤",freq:"Quarterly",desc:"Live events spotlighting HOUSE members creative and professional work including performances exhibitions and pitches.",color:"#9A5AC8" },
    { title:"Networking Meetups",icon:"🤝",freq:"Monthly",desc:"Curated evenings connecting youth with mentors industry professionals and like-minded peers across disciplines.",color:"#3A8AB8" },
    { title:"Community Outreach Projects",icon:"🌍",freq:"Ongoing",desc:"Real community-impact projects that HOUSE members design and execute building leadership and empathy in action.",color:"#5A8A4A" },
    { title:"Internship & Mentorship Programs",icon:"🎯",freq:"Per Cohort",desc:"Structured placement and one-on-one mentoring with professionals across music tech business and visual arts.",color:"#C84A4A" },
    { title:"Collaborative Startup Projects",icon:"🚀",freq:"Per Cohort",desc:"Cross-discipline teams develop and launch micro-ventures pitching to investors and community partners.",color:"#2A8A88" },
  ];
  return (
    <div style={{ padding:"40px 20px 100px",maxWidth:700,margin:"0 auto" }}>
      <motion.div initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }}>
        <div className="tag" style={{ marginBottom:16 }}>POSSIBLE ACTIVITIES</div>
        <h1 className="raj" style={{ fontSize:"clamp(30px,8vw,54px)",fontWeight:700,color:"#F5E8D0",lineHeight:1.05,marginBottom:10 }}>HOW WE<br /><span className="accent">MAKE IT REAL.</span></h1>
        <p style={{ color:"#7A5A3A",fontSize:15,marginBottom:36,lineHeight:1.7 }}>These are the programmes and experiences that turn HOUSE from an idea into a life-changing movement.</p>
      </motion.div>
      <div style={{ display:"flex",flexDirection:"column",gap:12 }}>
        {acts.map((a,i) => (
          <motion.div key={i} className="card-dark" initial={{ opacity:0,x:-14 }} animate={{ opacity:1,x:0 }} transition={{ delay:i*0.07 }}
            whileHover={{ x:5 }} style={{ padding:"20px 18px 20px 22px",cursor:"pointer",position:"relative" }}>
            <div style={{ position:"absolute",left:0,top:0,bottom:0,width:3,background:a.color,borderRadius:"3px 0 0 3px",opacity:0.6 }} />
            <div style={{ display:"flex",gap:14,alignItems:"flex-start" }}>
              <div style={{ width:48,height:48,borderRadius:12,background:`${a.color}12`,border:`1px solid ${a.color}25`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,flexShrink:0 }}>{a.icon}</div>
              <div style={{ flex:1 }}>
                <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:5,flexWrap:"wrap" }}>
                  <div className="raj" style={{ fontSize:17,fontWeight:700,color:"#E8CCA0" }}>{a.title}</div>
                  <span className="mono" style={{ fontSize:9,padding:"2px 8px",borderRadius:4,background:`${a.color}15`,color:a.color,letterSpacing:"0.08em" }}>{a.freq}</span>
                </div>
                <p style={{ fontSize:13,color:"#7A5A3A",lineHeight:1.6 }}>{a.desc}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

const CommunityPage = ({ nav }) => {
  const voices = [
    { name:"Aisha M.",track:"Creator Track",quote:"I had been making music for 2 years but had no idea how to turn it into a career. HOUSE showed me the full picture.",av:"AM",c:"#C8920A" },
    { name:"Brian K.",track:"Tech & Innovation",quote:"The startup challenge was the first time I actually shipped something. Now I am building a mobile app with my team.",av:"BK",c:"#3A8AB8" },
    { name:"Priscilla N.",track:"Career Launch",quote:"I came in completely lost. Within three months I had a clear career plan a CV and my first internship offer.",av:"PN",c:"#E05810" },
    { name:"David O.",track:"Leadership",quote:"Running a community project through HOUSE taught me more about leadership than anything I studied at school.",av:"DO",c:"#5A8A4A" },
  ];
  return (
    <div style={{ padding:"40px 20px 100px",maxWidth:700,margin:"0 auto" }}>
      <motion.div initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }}>
        <div className="tag" style={{ marginBottom:16 }}>THE MOVEMENT</div>
        <h1 className="raj" style={{ fontSize:"clamp(30px,8vw,54px)",fontWeight:700,color:"#F5E8D0",lineHeight:1.05,marginBottom:10 }}>YOUNG PEOPLE<br /><span className="accent">CHANGING</span><br />EVERYTHING.</h1>
        <p style={{ color:"#7A5A3A",fontSize:15,marginBottom:36,lineHeight:1.7 }}>HOUSE members are already creating building and leading. Here are some of their stories.</p>
      </motion.div>
      <div style={{ display:"flex",flexDirection:"column",gap:14,marginBottom:36 }}>
        {voices.map((v,i) => (
          <motion.div key={i} className="card-dark" initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} transition={{ delay:i*0.1 }} style={{ padding:"22px 20px" }}>
            <div style={{ fontSize:28,color:v.c,marginBottom:12,opacity:0.7 }}>"</div>
            <p style={{ fontSize:15,color:"#C0A070",lineHeight:1.7,marginBottom:16,fontStyle:"italic" }}>{v.quote}</p>
            <div style={{ display:"flex",alignItems:"center",gap:12 }}>
              <div style={{ width:40,height:40,borderRadius:12,background:`${v.c}18`,border:`1px solid ${v.c}30`,display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"'Rajdhani',sans-serif",fontWeight:700,fontSize:14,color:v.c }}>{v.av}</div>
              <div>
                <div className="raj" style={{ fontWeight:700,color:"#E8CCA0",fontSize:15 }}>{v.name}</div>
                <div className="mono" style={{ fontSize:10,color:"#6A4A2A",letterSpacing:"0.06em" }}>{v.track}</div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <motion.div className="glass-warm" initial={{ opacity:0 }} whileInView={{ opacity:1 }} viewport={{ once:true }} style={{ borderRadius:20,padding:"30px 22px",textAlign:"center" }}>
        <div className="raj" style={{ fontSize:22,fontWeight:700,color:"#F5E8D0",marginBottom:8 }}>YOUR STORY COULD BE NEXT.</div>
        <p style={{ color:"#7A5A3A",fontSize:14,marginBottom:20,lineHeight:1.6 }}>Over 500 young people have walked through HOUSE. Each one arrived unsure. Each one left with direction.</p>
        <motion.button className="btn-fire" whileTap={{ scale:0.96 }} onClick={() => nav("join")} style={{ fontSize:15,padding:"12px 32px" }}>JOIN HOUSE NOW</motion.button>
      </motion.div>
    </div>
  );
};

const JoinPage = () => {
  const [form,setForm] = useState({ name:"",age:"",phone:"",track:"",goal:"" });
  const [done,setDone] = useState(false);
  const tracks = ["Career Launch","Creator Track (Music/Art)","Tech & Innovation","Leadership & Community","Not sure yet - help me decide"];
  const submit = () => { if(form.name && form.phone) setDone(true); };
  return (
    <div style={{ padding:"40px 20px 100px",maxWidth:640,margin:"0 auto" }}>
      <motion.div initial={{ opacity:0,y:16 }} animate={{ opacity:1,y:0 }}>
        <div className="tag" style={{ marginBottom:16 }}>TAKE THE FIRST STEP</div>
        <h1 className="raj" style={{ fontSize:"clamp(30px,8vw,54px)",fontWeight:700,color:"#F5E8D0",lineHeight:1.05,marginBottom:10 }}>JOIN<br /><span className="accent">HOUSE.</span></h1>
        <p style={{ color:"#7A5A3A",fontSize:15,marginBottom:32,lineHeight:1.7 }}>No qualifications needed. Just ambition and the willingness to show up. We will take it from there.</p>
      </motion.div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:28 }}>
        {[{ n:"Free",l:"To Join" },{ n:"16-30",l:"Age Range" },{ n:"Open",l:"Enrolment" }].map((s,i) => (
          <div key={i} className="card-dark" style={{ padding:"14px 10px",textAlign:"center" }}>
            <div className="raj accent" style={{ fontSize:22,fontWeight:700 }}>{s.n}</div>
            <div className="mono" style={{ fontSize:10,color:"#6A4A2A",letterSpacing:"0.08em" }}>{s.l}</div>
          </div>
        ))}
      </div>
      <AnimatePresence mode="wait">
        {!done ? (
          <motion.div key="form" initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }} className="card-dark" style={{ padding:"28px 22px" }}>
            <div className="raj" style={{ fontSize:20,fontWeight:700,color:"#E8CCA0",marginBottom:22,letterSpacing:"0.04em" }}>APPLICATION FORM</div>
            {[{ k:"name",label:"Full Name",ph:"Your name" },{ k:"age",label:"Age",ph:"How old are you?" },{ k:"phone",label:"WhatsApp / Phone",ph:"+XXX XXX XXX" }].map(f => (
              <div key={f.k} style={{ marginBottom:16 }}>
                <label className="raj" style={{ display:"block",fontSize:13,fontWeight:600,color:"#E05810",marginBottom:6,letterSpacing:"0.06em" }}>{f.label}</label>
                <input value={form[f.k]} onChange={e => setForm({...form,[f.k]:e.target.value})} placeholder={f.ph}
                  style={{ width:"100%",padding:"12px 14px",borderRadius:10,border:"1px solid rgba(180,80,10,0.2)",background:"rgba(255,255,255,0.02)",fontSize:15,color:"#E0C8A0",outline:"none",fontFamily:"'Jost',sans-serif" }} />
              </div>
            ))}
            <div style={{ marginBottom:16 }}>
              <label className="raj" style={{ display:"block",fontSize:13,fontWeight:600,color:"#E05810",marginBottom:6,letterSpacing:"0.06em" }}>Which Track Interests You?</label>
              <select value={form.track} onChange={e => setForm({...form,track:e.target.value})}
                style={{ width:"100%",padding:"12px 14px",borderRadius:10,border:"1px solid rgba(180,80,10,0.2)",background:"#160C04",fontSize:15,color:form.track?"#E0C8A0":"#5A3A1A",outline:"none",fontFamily:"'Jost',sans-serif" }}>
                <option value="">Select a track</option>
                {tracks.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:24 }}>
              <label className="raj" style={{ display:"block",fontSize:13,fontWeight:600,color:"#E05810",marginBottom:6,letterSpacing:"0.06em" }}>What Is Your Biggest Goal Right Now?</label>
              <textarea value={form.goal} onChange={e => setForm({...form,goal:e.target.value})} placeholder="Tell us what you are hoping to achieve or figure out" rows={3}
                style={{ width:"100%",padding:"12px 14px",borderRadius:10,border:"1px solid rgba(180,80,10,0.2)",background:"rgba(255,255,255,0.02)",fontSize:15,color:"#E0C8A0",outline:"none",resize:"vertical",fontFamily:"'Jost',sans-serif" }} />
            </div>
            <motion.button className="btn-fire" whileHover={{ scale:1.02 }} whileTap={{ scale:0.96 }} onClick={submit} style={{ width:"100%",fontSize:16,padding:"15px 0" }}>APPLY TO JOIN HOUSE</motion.button>
          </motion.div>
        ) : (
          <motion.div key="done" initial={{ opacity:0,scale:0.95 }} animate={{ opacity:1,scale:1 }} className="card-glow" style={{ padding:"48px 24px",textAlign:"center" }}>
            <div style={{ fontSize:56,marginBottom:20 }}>🔥</div>
            <h3 className="raj" style={{ fontSize:28,fontWeight:700,color:"#F5E8D0",marginBottom:10 }}>YOU ARE IN {form.name.toUpperCase().split(" ")[0]}.</h3>
            <p style={{ color:"#8A6644",marginBottom:24,lineHeight:1.7 }}>Your application has been received. A HOUSE team member will reach out within 48 hours. Get ready.</p>
            <div className="mono" style={{ fontSize:11,color:"#E05810",letterSpacing:"0.15em" }}>WELCOME TO THE HOUSE.</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Footer = () => (
  <footer style={{ background:"#060402",borderTop:"1px solid rgba(180,80,10,0.1)",padding:"40px 24px 28px" }}>
    <div style={{ maxWidth:680,margin:"0 auto" }}>
      <img src={LOGO} alt="G. House" style={{ height:44,filter:"brightness(0) saturate(100%) invert(72%) sepia(60%) saturate(800%) hue-rotate(5deg) brightness(105%)",marginBottom:12 }} />
      <p style={{ color:"#5A3A1A",fontSize:13,lineHeight:1.6,maxWidth:360,marginBottom:24 }}>Empowering the next generation of African youth through career guidance artistry and technology.</p>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:20,marginBottom:28 }}>
        <div>
          <div className="raj" style={{ fontSize:13,color:"#E05810",marginBottom:10,letterSpacing:"0.12em" }}>PROGRAMS</div>
          {["Career Launch","Creator Track","Tech & Innovation","Leadership"].map(l => <div key={l} style={{ color:"#4A2A0A",fontSize:13,marginBottom:5 }}>{l}</div>)}
        </div>
        <div>
          <div className="raj" style={{ fontSize:13,color:"#E05810",marginBottom:10,letterSpacing:"0.12em" }}>ACTIVITIES</div>
          {["Weekly Training","Innovation Challenges","Talent Showcases","Mentorship Programs"].map(l => <div key={l} style={{ color:"#4A2A0A",fontSize:13,marginBottom:5 }}>{l}</div>)}
        </div>
      </div>
      <div style={{ borderTop:"1px solid rgba(180,80,10,0.08)",paddingTop:20,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:8 }}>
        <div className="mono" style={{ fontSize:10,color:"#3A1A08",letterSpacing:"0.08em" }}>2025 G. HOUSE · EMPOWERING YOUTH</div>
        <div className="mono" style={{ fontSize:10,color:"#E05810",letterSpacing:"0.12em" }}>KNOW YOUR VALUE.</div>
      </div>
    </div>
  </footer>
);

export default function HOUSE() {
  const [page,setPage] = useState("home");
  const nav = (p) => { setPage(p); if(typeof window!=="undefined") window.scrollTo({ top:0,behavior:"smooth" }); };
  const PAGES = { home:<HomePage nav={nav} />,about:<AboutPage nav={nav} />,programs:<ProgramsPage nav={nav} />,activities:<ActivitiesPage />,community:<CommunityPage nav={nav} />,join:<JoinPage /> };
  return (
    <>
      <style>{S}</style>
      <div style={{ background:"#0A0603",minHeight:"100svh" }}>
        <TopNav active={page} nav={nav} />
        <AnimatePresence mode="wait">
          <motion.div key={page} initial={{ opacity:0,y:10 }} animate={{ opacity:1,y:0 }} exit={{ opacity:0,y:-10 }} transition={{ duration:0.18 }}>
            {PAGES[page] || <HomePage nav={nav} />}
          </motion.div>
        </AnimatePresence>
        <Footer />
        <BottomNav active={page} nav={nav} />
      </div>
    </>
  );
}
EO


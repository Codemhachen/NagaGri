import { useState, useEffect, useRef } from "react";
import {
  Home, ShoppingCart, Users, Cloud, Leaf, MessageCircle, User,
  Search, Bell, ChevronDown, TrendingUp, Droplets, Wind, Sun,
  MapPin, Star, ArrowRight, Menu, X, Plus, Heart, Share2,
  ThumbsUp, Send, Filter, ChevronRight, LogOut, Settings,
  Thermometer, Eye, Zap, BookOpen, Phone, Mail, Globe, Check,
  Camera, Edit3, Package, BarChart2, Award, Clock, Sprout,
  ShoppingBag, AlertCircle, ChevronUp, RefreshCw
} from "lucide-react";

/* ─── DESIGN TOKENS ─── */
const C = {
  forest: "#1e4d2b",
  pine: "#2d6a4f",
  sage: "#52b788",
  mint: "#95d5b2",
  cream: "#faf7f0",
  parchment: "#f0ead6",
  gold: "#c9922a",
  amber: "#e6a817",
  earth: "#6b4226",
  clay: "#a0522d",
  charcoal: "#1a2520",
  mist: "#e8f0ea",
  white: "#ffffff",
  textDark: "#1a2520",
  textMid: "#3d5a45",
  textLight: "#6b8f72",
};

const s = (styles) => styles;

/* ─── DUMMY DATA ─── */
const marketItems = [
  { id:1, crop:"Naga King Chilli", price:"₹2,400/kg", location:"Dimapur", seller:"Ahoto K.", rating:4.8, qty:"50 kg", img:"🌶️", tag:"Hot" },
  { id:2, crop:"Organic Ginger", price:"₹180/kg", location:"Kohima", seller:"Mhono S.", rating:4.6, qty:"200 kg", img:"🫚", tag:"Organic" },
  { id:3, crop:"Bamboo Shoots", price:"₹120/kg", location:"Mokokchung", seller:"Temjen A.", rating:4.9, qty:"100 kg", img:"🎋", tag:"Fresh" },
  { id:4, crop:"Black Rice", price:"₹280/kg", location:"Tuensang", seller:"Zuchamo L.", rating:4.7, qty:"500 kg", img:"🌾", tag:"Premium" },
  { id:5, crop:"Taro Root", price:"₹60/kg", location:"Wokha", seller:"Rosemary N.", rating:4.5, qty:"300 kg", img:"🥔", tag:"Local" },
  { id:6, crop:"Assam Lemon", price:"₹40/kg", location:"Zunheboto", seller:"Vihoto S.", rating:4.3, qty:"150 kg", img:"🍋", tag:"Fresh" },
];

const communityPosts = [
  { id:1, author:"Ahoto Kikon", role:"Farmer · Dimapur", time:"2h ago", content:"My King Chilli crop is doing really well this season! Used the vermicompost recipe from the Natural Farming section — yield is up by 40%. Anyone else trying organic methods?", likes:48, comments:12, avatar:"AK", tag:"Success Story" },
  { id:2, author:"Mhono Swu", role:"Farmer · Kohima", time:"5h ago", content:"⚠️ Warning: Spotted some unusual leaf curl disease on my ginger plants around Zone 3. Has anyone else seen this? Would appreciate expert advice before it spreads further.", likes:23, comments:31, avatar:"MS", tag:"Alert" },
  { id:3, author:"Temjen Ao", role:"Farmer · Mokokchung", time:"1d ago", content:"Just sold my entire bamboo shoot harvest through NagaGri Market! Got 25% better price than local mandi. The platform connection with Guwahati buyers is a game changer 🙌", likes:104, comments:19, avatar:"TA", tag:"Testimonial" },
];

const farmingCards = [
  { title:"Panchagavya Fertilizer", type:"Fertilizer", ingredients:"Cow dung · Cow urine · Milk · Curd · Ghee", benefits:"Boosts plant immunity, enhances growth, improves soil health", usage:"Dilute 3% in water, spray every 15 days", icon:"🐄", color:"#e8f5e9" },
  { title:"Neem Pesticide Spray", type:"Pesticide", ingredients:"Neem leaves · Garlic · Chilli · Wood ash", benefits:"Repels 200+ pest species, safe for pollinators, no chemical residue", usage:"Spray early morning, repeat after rain", icon:"🌿", color:"#f1f8e9" },
  { title:"Jeevamrutha Solution", type:"Fertilizer", ingredients:"Cow dung · Jaggery · Pulse flour · Soil", benefits:"Activates soil microbes, improves nutrient absorption", usage:"Apply 200L per acre monthly", icon:"🪣", color:"#e8f5e9" },
  { title:"Dashaparni Kashayam", type:"Pesticide", ingredients:"10 types of medicinal leaves + Neem", benefits:"Broad spectrum pest control, strengthens plant cell walls", usage:"1:10 dilution, spray bi-weekly", icon:"🍃", color:"#f9fbe7" },
];

const weeklyWeather = [
  { day:"Mon", icon:"☀️", high:28, low:18, rain:"10%" },
  { day:"Tue", icon:"⛅", high:26, low:17, rain:"30%" },
  { day:"Wed", icon:"🌧️", high:22, low:15, rain:"80%" },
  { day:"Thu", icon:"🌦️", high:24, low:16, rain:"55%" },
  { day:"Fri", icon:"☀️", high:29, low:19, rain:"5%" },
  { day:"Sat", icon:"⛅", high:27, low:18, rain:"20%" },
  { day:"Sun", icon:"☀️", high:30, low:20, rain:"8%" },
];

const chatMessages = [
  { id:1, from:"ai", text:"Namaste! I'm NagaGri AI, your smart farming assistant. How can I help you today?" },
  { id:2, from:"user", text:"My ginger leaves are turning yellow. What could be the problem?" },
  { id:3, from:"ai", text:"Yellow ginger leaves can indicate 3 common issues:\n\n1. 🟡 **Overwatering** — Check if soil is waterlogged\n2. 🦠 **Bacterial Wilt** — Look for mushy rhizomes\n3. 🌱 **Nitrogen deficiency** — Leaves pale uniformly\n\nCan you describe whether the yellowing starts from leaf tips or the center?" },
  { id:4, from:"user", text:"It starts from the tips and moves inward" },
  { id:5, from:"ai", text:"That pattern suggests **Tip Burn from Salt Stress** or **Magnesium Deficiency**. \n\nI recommend:\n• Flush soil with clean water (remove excess fertilizer)\n• Apply 2% Epsom salt spray on leaves\n• Reduce fertilizer frequency by 50%\n\nWould you like me to generate a full treatment plan?" },
];

/* ─── UTILITY COMPONENTS ─── */
const Badge = ({ children, color = C.sage }) => (
  <span style={{ background: color + "22", color, fontSize:11, fontWeight:700, padding:"2px 8px", borderRadius:20, letterSpacing:"0.5px", textTransform:"uppercase" }}>
    {children}
  </span>
);

const Card = ({ children, style = {}, className = "" }) => (
  <div className={className} style={{ background: C.white, borderRadius:16, padding:20, boxShadow:"0 2px 12px rgba(30,77,43,0.08)", border:`1px solid ${C.mist}`, ...style }}>
    {children}
  </div>
);

const Avatar = ({ name, size = 38, bg = C.pine }) => {
  const initials = name.split(" ").map(w => w[0]).join("").slice(0,2);
  return (
    <div style={{ width:size, height:size, borderRadius:"50%", background:bg, color:"#fff", display:"flex", alignItems:"center", justifyContent:"center", fontWeight:700, fontSize:size*0.35, flexShrink:0 }}>
      {initials}
    </div>
  );
};

const Skeleton = ({ w = "100%", h = 16, r = 8 }) => (
  <div style={{ width:w, height:h, borderRadius:r, background:"linear-gradient(90deg,#e8f0ea 25%,#d5e8da 50%,#e8f0ea 75%)", backgroundSize:"200% 100%", animation:"shimmer 1.5s infinite" }} />
);

/* ─── LANDING PAGE ─── */
const LandingPage = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const features = [
    { icon:"🤖", title:"AI Crop Doctor", desc:"Diagnose plant diseases instantly from photos and get treatment plans in your local language." },
    { icon:"📈", title:"Live Market Prices", desc:"Real-time crop prices from Nagaland and Northeast India markets. Sell directly to buyers." },
    { icon:"🌤️", title:"Hyperlocal Weather", desc:"Village-level forecasts integrated with farming calendars and harvest advisories." },
    { icon:"👨‍🌾", title:"Expert Network", desc:"Connect with agronomy experts, government officers, and successful farmers." },
    { icon:"🌱", title:"Natural Farming", desc:"Proven zero-budget natural farming recipes tailored for Northeast India's soil & climate." },
    { icon:"🤝", title:"Farmer Community", desc:"Share experiences, ask questions, and learn from 10,000+ farmers across Nagaland." },
  ];

  return (
    <div style={{ fontFamily:"'DM Sans', sans-serif", background:C.cream, overflowX:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        @keyframes shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes fadeUp { from{opacity:0;transform:translateY(30px)} to{opacity:1;transform:translateY(0)} }
        @keyframes slideIn { from{opacity:0;transform:translateX(-20px)} to{opacity:1;transform:translateX(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.6} }
        * { box-sizing:border-box; margin:0; padding:0; }
        body { background:${C.cream}; }
        .fade-up { animation:fadeUp 0.7s ease both; }
        .fade-up-2 { animation:fadeUp 0.7s 0.15s ease both; }
        .fade-up-3 { animation:fadeUp 0.7s 0.3s ease both; }
        .hero-float { animation:float 5s ease-in-out infinite; }
        .feature-card:hover { transform:translateY(-6px); box-shadow:0 16px 40px rgba(30,77,43,0.15)!important; }
        .feature-card { transition:all 0.3s ease; }
        .cta-btn:hover { transform:translateY(-2px); box-shadow:0 8px 25px rgba(30,77,43,0.35)!important; }
        .cta-btn { transition:all 0.25s ease; }
        .nav-link:hover { color:${C.sage}!important; }
        .nav-link { transition:color 0.2s; }
      `}</style>

      {/* NAV */}
      <nav style={{ position:"fixed", top:0, left:0, right:0, zIndex:100, background: scrolled ? "rgba(250,247,240,0.95)" : "transparent", backdropFilter: scrolled ? "blur(16px)" : "none", borderBottom: scrolled ? `1px solid ${C.mist}` : "none", transition:"all 0.3s ease", padding:"0 5%" }}>
        <div style={{ maxWidth:1200, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", height:70 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10 }}>
            <div style={{ width:38, height:38, borderRadius:10, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>🌾</div>
            <span style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:800, color: scrolled ? C.forest : C.white }}>NagaGri</span>
          </div>
          <div style={{ display:"flex", gap:32, alignItems:"center" }}>
            {["Features","Market","Community","About"].map(l => (
              <span key={l} className="nav-link" style={{ color: scrolled ? C.textMid : "rgba(255,255,255,0.85)", fontSize:14, fontWeight:500, cursor:"pointer" }}>{l}</span>
            ))}
            <button onClick={() => onNavigate("login")} className="cta-btn" style={{ background: scrolled ? C.forest : "rgba(255,255,255,0.15)", color:C.white, border: scrolled ? "none" : "1px solid rgba(255,255,255,0.4)", padding:"9px 22px", borderRadius:10, fontSize:14, fontWeight:600, cursor:"pointer", backdropFilter:"blur(8px)" }}>
              Login
            </button>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight:"100vh", background:`linear-gradient(160deg, ${C.forest} 0%, ${C.pine} 50%, #1a5c35 100%)`, display:"flex", alignItems:"center", position:"relative", overflow:"hidden", padding:"0 5%" }}>
        {/* Decorative circles */}
        <div style={{ position:"absolute", top:-80, right:-80, width:400, height:400, borderRadius:"50%", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)" }} />
        <div style={{ position:"absolute", bottom:-120, right:80, width:300, height:300, borderRadius:"50%", background:"rgba(255,255,255,0.03)", border:"1px solid rgba(255,255,255,0.06)" }} />
        <div style={{ position:"absolute", top:"30%", right:"5%", fontSize:120, opacity:0.06, pointerEvents:"none" }}>🌾</div>
        <div style={{ position:"absolute", bottom:"10%", left:"3%", fontSize:80, opacity:0.08, pointerEvents:"none" }}>🌿</div>

        <div style={{ maxWidth:1200, margin:"0 auto", display:"grid", gridTemplateColumns:"1fr 1fr", gap:60, alignItems:"center", width:"100%", paddingTop:70 }}>
          <div>
            <div className="fade-up" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"rgba(255,255,255,0.1)", backdropFilter:"blur(8px)", border:"1px solid rgba(255,255,255,0.15)", borderRadius:30, padding:"6px 14px", marginBottom:24 }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:C.amber, animation:"pulse 2s infinite" }} />
              <span style={{ color:"rgba(255,255,255,0.9)", fontSize:13, fontWeight:500 }}>Now available in Nagali & Hindi</span>
            </div>
            <h1 className="fade-up-2" style={{ fontFamily:"'Playfair Display',serif", fontSize:58, fontWeight:800, color:C.white, lineHeight:1.1, marginBottom:20 }}>
              Empowering<br/>
              <span style={{ color:C.amber }}>Farmers,</span><br/>
              Transforming<br/>Agriculture
            </h1>
            <p className="fade-up-3" style={{ color:"rgba(255,255,255,0.75)", fontSize:17, lineHeight:1.7, marginBottom:36, maxWidth:480 }}>
              AI-powered platform for sustainable farming & market access — built specifically for Northeast India's unique crops, climate, and farming traditions.
            </p>
            <div className="fade-up-3" style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
              <button onClick={() => onNavigate("register")} className="cta-btn" style={{ background:`linear-gradient(135deg,${C.gold},${C.amber})`, color:C.white, border:"none", padding:"14px 30px", borderRadius:12, fontSize:15, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
                Get Started <ArrowRight size={16} />
              </button>
              <button onClick={() => onNavigate("login")} className="cta-btn" style={{ background:"rgba(255,255,255,0.12)", color:C.white, border:"1px solid rgba(255,255,255,0.3)", padding:"14px 30px", borderRadius:12, fontSize:15, fontWeight:600, cursor:"pointer", backdropFilter:"blur(8px)" }}>
                Login
              </button>
            </div>
            <div style={{ display:"flex", gap:32, marginTop:40 }}>
              {[["10K+","Farmers"],["50+","Crops"],["98%","Accuracy"]].map(([n,l]) => (
                <div key={l}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:26, fontWeight:800, color:C.amber }}>{n}</div>
                  <div style={{ color:"rgba(255,255,255,0.6)", fontSize:13 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display:"flex", justifyContent:"center", alignItems:"center" }}>
            <div className="hero-float" style={{ position:"relative" }}>
              <div style={{ width:340, height:340, borderRadius:"40% 60% 55% 45%/45% 50% 50% 55%", background:`linear-gradient(135deg, rgba(149,213,178,0.2), rgba(45,106,79,0.3))`, border:"1px solid rgba(255,255,255,0.12)", backdropFilter:"blur(20px)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:160 }}>
                🌾
              </div>
              {/* Floating badges */}
              <div style={{ position:"absolute", top:20, right:-30, background:"rgba(255,255,255,0.95)", borderRadius:14, padding:"10px 14px", boxShadow:"0 8px 24px rgba(0,0,0,0.15)", display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:20 }}>📈</span>
                <div><div style={{ fontSize:11, color:C.textLight, fontWeight:500 }}>Market Price</div><div style={{ fontSize:14, fontWeight:700, color:C.forest }}>₹2,400/kg</div></div>
              </div>
              <div style={{ position:"absolute", bottom:30, left:-40, background:"rgba(255,255,255,0.95)", borderRadius:14, padding:"10px 14px", boxShadow:"0 8px 24px rgba(0,0,0,0.15)", display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:20 }}>🤖</span>
                <div><div style={{ fontSize:11, color:C.textLight, fontWeight:500 }}>AI Diagnosis</div><div style={{ fontSize:14, fontWeight:700, color:C.forest }}>98% Accurate</div></div>
              </div>
              <div style={{ position:"absolute", bottom:-10, right:10, background:C.amber, borderRadius:14, padding:"10px 14px", boxShadow:"0 8px 24px rgba(201,146,42,0.4)" }}>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.85)", fontWeight:500 }}>Weather</div>
                <div style={{ fontSize:14, fontWeight:700, color:C.white }}>28°C ☀️</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section style={{ padding:"80px 5%", background:C.parchment }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span style={{ color:C.gold, fontWeight:600, fontSize:13, textTransform:"uppercase", letterSpacing:2 }}>The Challenge</span>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:40, fontWeight:800, color:C.forest, marginTop:8 }}>Farmers Deserve Better</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            {[
              { icon:"💰", title:"Low Income", desc:"Farmers in Nagaland earn 60% less than market value due to middlemen and lack of price information." },
              { icon:"🌿", title:"Knowledge Gap", desc:"Limited access to modern agricultural knowledge, pest management, and weather-based farming." },
              { icon:"🌐", title:"Market Isolation", desc:"Geographic barriers cut off farmers from larger markets in Guwahati, Kolkata, and beyond." },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="feature-card" style={{ background:C.white, borderRadius:20, padding:32, boxShadow:"0 4px 20px rgba(30,77,43,0.07)", border:`1px solid ${C.mist}` }}>
                <div style={{ fontSize:40, marginBottom:16 }}>{icon}</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, color:C.forest, marginBottom:10 }}>{title}</h3>
                <p style={{ color:C.textLight, lineHeight:1.7, fontSize:15 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section style={{ padding:"80px 5%", background:C.cream }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:56 }}>
            <span style={{ color:C.sage, fontWeight:600, fontSize:13, textTransform:"uppercase", letterSpacing:2 }}>Our Solution</span>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:40, fontWeight:800, color:C.forest, marginTop:8 }}>Everything a Farmer Needs</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:24 }}>
            {features.map(({ icon, title, desc }) => (
              <div key={title} className="feature-card" style={{ background:C.white, borderRadius:20, padding:28, boxShadow:"0 4px 20px rgba(30,77,43,0.07)", border:`1px solid ${C.mist}`, cursor:"default" }}>
                <div style={{ width:52, height:52, borderRadius:14, background:`linear-gradient(135deg,${C.mist},#c8e6c9)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, marginBottom:16 }}>{icon}</div>
                <h3 style={{ fontSize:17, fontWeight:700, color:C.forest, marginBottom:8 }}>{title}</h3>
                <p style={{ color:C.textLight, lineHeight:1.7, fontSize:14 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ padding:"80px 5%", background:`linear-gradient(135deg,${C.forest},${C.pine})` }}>
        <div style={{ maxWidth:700, margin:"0 auto", textAlign:"center" }}>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:44, fontWeight:800, color:C.white, marginBottom:16 }}>
            Join 10,000+ Farmers<br/>Across Nagaland
          </h2>
          <p style={{ color:"rgba(255,255,255,0.75)", fontSize:16, lineHeight:1.7, marginBottom:36 }}>
            Start your journey to better income and sustainable farming today. Free to join, always free for small farmers.
          </p>
          <button onClick={() => onNavigate("register")} className="cta-btn" style={{ background:`linear-gradient(135deg,${C.gold},${C.amber})`, color:C.white, border:"none", padding:"16px 40px", borderRadius:14, fontSize:16, fontWeight:700, cursor:"pointer", display:"inline-flex", alignItems:"center", gap:10 }}>
            Start Free Today <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ background:C.charcoal, padding:"56px 5% 32px", color:"rgba(255,255,255,0.6)" }}>
        <div style={{ maxWidth:1200, margin:"0 auto" }}>
          <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:40 }}>
            <div>
              <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
                <div style={{ width:36, height:36, borderRadius:10, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🌾</div>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:800, color:C.white }}>NagaGri</span>
              </div>
              <p style={{ lineHeight:1.8, fontSize:14, maxWidth:280 }}>Empowering farmers across Northeast India with AI-powered agricultural technology and market access.</p>
              <div style={{ display:"flex", gap:12, marginTop:20 }}>
                {[Phone, Mail, Globe].map((Icon, i) => (
                  <div key={i} style={{ width:36, height:36, borderRadius:10, background:"rgba(255,255,255,0.08)", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                    <Icon size={16} color="rgba(255,255,255,0.6)" />
                  </div>
                ))}
              </div>
            </div>
            {[
              { title:"Platform", links:["Market","Community","Weather","Natural Farming"] },
              { title:"Support", links:["Help Center","Expert Guidance","Report Issue","FAQs"] },
              { title:"Company", links:["About Us","Blog","Careers","Privacy Policy"] },
            ].map(({ title, links }) => (
              <div key={title}>
                <div style={{ color:C.white, fontWeight:600, marginBottom:16, fontSize:15 }}>{title}</div>
                {links.map(l => <div key={l} style={{ marginBottom:10, fontSize:14, cursor:"pointer" }}>{l}</div>)}
              </div>
            ))}
          </div>
          <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:24, display:"flex", justifyContent:"space-between", alignItems:"center", fontSize:13 }}>
            <span>© 2025 NagaGri Technologies · Made with ❤️ for Northeast India</span>
            <span>Nagaland · Manipur · Assam · Meghalaya</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

/* ─── AUTH PAGE ─── */
const AuthPage = ({ mode, onNavigate }) => {
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [showPass, setShowPass] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ name:"", phone:"", email:"", password:"", district:"" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => { setLoading(false); onNavigate("dashboard"); }, 1500);
  };

  const districts = ["Dimapur","Kohima","Mokokchung","Tuensang","Wokha","Zunheboto","Phek","Mon","Longleng","Kiphire","Peren"];

  return (
    <div style={{ minHeight:"100vh", display:"flex", fontFamily:"'DM Sans',sans-serif", background:C.cream }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');
      @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
      .auth-input:focus{border-color:${C.sage}!important;outline:none;box-shadow:0 0 0 3px rgba(82,183,136,0.15)!important;}
      .auth-input{transition:all 0.2s;}
      `}</style>
      {/* Left panel */}
      <div style={{ flex:1, background:`linear-gradient(160deg,${C.forest},${C.pine})`, display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", padding:60, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-60, right:-60, width:300, height:300, borderRadius:"50%", background:"rgba(255,255,255,0.04)" }} />
        <div style={{ position:"absolute", bottom:-80, left:-40, width:250, height:250, borderRadius:"50%", background:"rgba(255,255,255,0.04)" }} />
        <div style={{ zIndex:1, textAlign:"center", maxWidth:380 }}>
          <div style={{ fontSize:80, marginBottom:24 }}>🌾</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:800, color:C.white, marginBottom:16 }}>
            Grow Smarter,<br/>Earn Better
          </h2>
          <p style={{ color:"rgba(255,255,255,0.7)", lineHeight:1.8, fontSize:15 }}>
            Join thousands of farmers transforming their agriculture with AI guidance, live market prices, and community support.
          </p>
          <div style={{ display:"flex", gap:20, justifyContent:"center", marginTop:36 }}>
            {[["🌶️","King Chilli"],["🫚","Ginger"],["🎋","Bamboo"],["🌾","Black Rice"]].map(([e,l]) => (
              <div key={l} style={{ background:"rgba(255,255,255,0.1)", borderRadius:12, padding:"10px 14px", textAlign:"center" }}>
                <div style={{ fontSize:22 }}>{e}</div>
                <div style={{ fontSize:11, color:"rgba(255,255,255,0.7)", marginTop:4 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div style={{ width:480, display:"flex", flexDirection:"column", justifyContent:"center", padding:"60px 48px", overflowY:"auto" }}>
        <div onClick={() => onNavigate("landing")} style={{ display:"flex", alignItems:"center", gap:8, marginBottom:40, cursor:"pointer" }}>
          <div style={{ width:36, height:36, borderRadius:10, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:18 }}>🌾</div>
          <span style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:800, color:C.forest }}>NagaGri</span>
        </div>
        <div style={{ animation:"fadeUp 0.5s ease" }}>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:800, color:C.forest, marginBottom:6 }}>
            {isLogin ? "Welcome back 👋" : "Create Account"}
          </h2>
          <p style={{ color:C.textLight, fontSize:15, marginBottom:32 }}>
            {isLogin ? "Login to your NagaGri account" : "Join the farming revolution today"}
          </p>

          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {!isLogin && (
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:C.textMid, marginBottom:6, display:"block" }}>Full Name</label>
                <input className="auth-input" value={formData.name} onChange={e => setFormData({...formData,name:e.target.value})} placeholder="Ahoto Kikon" style={{ width:"100%", padding:"12px 16px", borderRadius:10, border:`1.5px solid ${C.mist}`, background:C.white, fontSize:15, color:C.textDark, fontFamily:"inherit" }} />
              </div>
            )}
            <div>
              <label style={{ fontSize:13, fontWeight:600, color:C.textMid, marginBottom:6, display:"block" }}>Phone / Email</label>
              <input className="auth-input" value={formData.phone} onChange={e => setFormData({...formData,phone:e.target.value})} placeholder="+91 98765 43210" style={{ width:"100%", padding:"12px 16px", borderRadius:10, border:`1.5px solid ${C.mist}`, background:C.white, fontSize:15, color:C.textDark, fontFamily:"inherit" }} />
            </div>
            {!isLogin && (
              <div>
                <label style={{ fontSize:13, fontWeight:600, color:C.textMid, marginBottom:6, display:"block" }}>District</label>
                <select value={formData.district} onChange={e => setFormData({...formData,district:e.target.value})} style={{ width:"100%", padding:"12px 16px", borderRadius:10, border:`1.5px solid ${C.mist}`, background:C.white, fontSize:15, color:C.textDark, fontFamily:"inherit", appearance:"none", cursor:"pointer" }}>
                  <option value="">Select District</option>
                  {districts.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            )}
            <div>
              <label style={{ fontSize:13, fontWeight:600, color:C.textMid, marginBottom:6, display:"block" }}>Password</label>
              <div style={{ position:"relative" }}>
                <input className="auth-input" type={showPass?"text":"password"} value={formData.password} onChange={e => setFormData({...formData,password:e.target.value})} placeholder="Min 8 characters" style={{ width:"100%", padding:"12px 16px", paddingRight:46, borderRadius:10, border:`1.5px solid ${C.mist}`, background:C.white, fontSize:15, color:C.textDark, fontFamily:"inherit" }} />
                <Eye size={18} onClick={() => setShowPass(!showPass)} style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", color:C.textLight, cursor:"pointer" }} />
              </div>
            </div>

            {isLogin && (
              <div style={{ textAlign:"right" }}>
                <span style={{ color:C.sage, fontSize:13, fontWeight:600, cursor:"pointer" }}>Forgot password?</span>
              </div>
            )}

            <button onClick={handleSubmit} disabled={loading} style={{ background:`linear-gradient(135deg,${C.pine},${C.sage})`, color:C.white, border:"none", padding:"14px", borderRadius:12, fontSize:15, fontWeight:700, cursor:"pointer", marginTop:8, display:"flex", alignItems:"center", justifyContent:"center", gap:8, opacity: loading ? 0.8 : 1 }}>
              {loading ? <><RefreshCw size={16} style={{ animation:"spin 1s linear infinite" }} /> Processing...</> : isLogin ? "Login to NagaGri" : "Create Account"}
            </button>
          </div>

          <div style={{ textAlign:"center", marginTop:24 }}>
            <span style={{ color:C.textLight, fontSize:14 }}>
              {isLogin ? "New to NagaGri? " : "Already have an account? "}
              <span onClick={() => setIsLogin(!isLogin)} style={{ color:C.pine, fontWeight:700, cursor:"pointer" }}>
                {isLogin ? "Create Account" : "Login"}
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

/* ─── APP SHELL (DASHBOARD LAYOUT) ─── */
const AppShell = ({ children, activePage, onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [notifOpen, setNotifOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navItems = [
    { id:"home", label:"Home", icon:Home },
    { id:"market", label:"Market", icon:ShoppingCart },
    { id:"community", label:"Community", icon:Users },
    { id:"weather", label:"Weather", icon:Cloud },
    { id:"farming", label:"Natural Farming", icon:Leaf },
    { id:"expert", label:"Expert Help", icon:MessageCircle },
    { id:"profile", label:"Profile", icon:User },
  ];

  return (
    <div style={{ display:"flex", height:"100vh", fontFamily:"'DM Sans',sans-serif", background:C.cream, overflow:"hidden" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap');
        @keyframes shimmer{0%{background-position:200% 0}100%{background-position:-200% 0}}
        @keyframes spin{100%{transform:rotate(360deg)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        @keyframes slideRight{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        * { box-sizing:border-box; margin:0; padding:0; }
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:#f0ead6} ::-webkit-scrollbar-thumb{background:#95d5b2;border-radius:4px}
        .nav-item:hover { background:rgba(82,183,136,0.12)!important; color:${C.pine}!important; }
        .nav-item { transition:all 0.2s; }
        .hover-card:hover { transform:translateY(-3px); box-shadow:0 12px 32px rgba(30,77,43,0.12)!important; }
        .hover-card { transition:all 0.25s; }
        .search-input:focus { outline:none; border-color:${C.sage}!important; }
        .search-input { transition:border-color 0.2s; }
      `}</style>

      {/* SIDEBAR */}
      <aside style={{ width: sidebarOpen ? 240 : 70, background:C.white, borderRight:`1px solid ${C.mist}`, display:"flex", flexDirection:"column", transition:"width 0.3s ease", overflow:"hidden", flexShrink:0, zIndex:20 }}>
        <div style={{ padding:"20px 16px", display:"flex", alignItems:"center", gap:10, borderBottom:`1px solid ${C.mist}`, minHeight:70 }}>
          <div style={{ width:38, height:38, borderRadius:10, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, flexShrink:0 }}>🌾</div>
          {sidebarOpen && <span style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:800, color:C.forest, whiteSpace:"nowrap" }}>NagaGri</span>}
        </div>

        <nav style={{ flex:1, padding:"12px 10px", overflowY:"auto" }}>
          {navItems.map(({ id, label, icon:Icon }) => (
            <div key={id} className="nav-item" onClick={() => onNavigate(id)} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 12px", borderRadius:12, marginBottom:4, cursor:"pointer", background: activePage === id ? `linear-gradient(135deg,${C.pine},${C.sage})` : "transparent", color: activePage === id ? C.white : C.textMid }}>
              <Icon size={19} style={{ flexShrink:0, color: activePage === id ? C.white : C.textMid }} />
              {sidebarOpen && <span style={{ fontSize:14, fontWeight: activePage === id ? 700 : 500, whiteSpace:"nowrap" }}>{label}</span>}
            </div>
          ))}
        </nav>

        <div style={{ padding:"12px 10px", borderTop:`1px solid ${C.mist}` }}>
          <div className="nav-item" onClick={() => onNavigate("landing")} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 12px", borderRadius:12, cursor:"pointer", color:C.textMid }}>
            <LogOut size={19} style={{ flexShrink:0 }} />
            {sidebarOpen && <span style={{ fontSize:14, fontWeight:500 }}>Logout</span>}
          </div>
        </div>
      </aside>

      {/* MAIN AREA */}
      <div style={{ flex:1, display:"flex", flexDirection:"column", overflow:"hidden" }}>
        {/* TOP NAV */}
        <header style={{ height:70, background:C.white, borderBottom:`1px solid ${C.mist}`, display:"flex", alignItems:"center", padding:"0 24px", gap:16, zIndex:10, flexShrink:0 }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)} style={{ background:"none", border:"none", cursor:"pointer", padding:4, color:C.textMid, display:"flex" }}>
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div style={{ flex:1, maxWidth:420, position:"relative" }}>
            <Search size={16} style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", color:C.textLight }} />
            <input className="search-input" placeholder="Search crops, tips, farmers..." style={{ width:"100%", padding:"10px 16px 10px 38px", borderRadius:10, border:`1.5px solid ${C.mist}`, background:C.cream, fontSize:14, fontFamily:"inherit", color:C.textDark }} />
          </div>
          <div style={{ marginLeft:"auto", display:"flex", alignItems:"center", gap:14 }}>
            {/* Language */}
            <div style={{ position:"relative" }}>
              <div onClick={() => setLangOpen(!langOpen)} style={{ display:"flex", alignItems:"center", gap:6, padding:"8px 14px", borderRadius:10, border:`1px solid ${C.mist}`, cursor:"pointer", fontSize:13, fontWeight:600, color:C.textMid, background:C.cream }}>
                <Globe size={15} /> EN <ChevronDown size={12} />
              </div>
              {langOpen && (
                <div style={{ position:"absolute", top:42, right:0, background:C.white, borderRadius:12, boxShadow:"0 8px 32px rgba(0,0,0,0.12)", border:`1px solid ${C.mist}`, overflow:"hidden", zIndex:100, minWidth:140 }}>
                  {[["EN","English"],["NG","Nagamese"],["HI","हिंदी"],["AS","অসমীয়া"]].map(([c,l]) => (
                    <div key={c} onClick={() => setLangOpen(false)} style={{ padding:"10px 16px", fontSize:14, cursor:"pointer", display:"flex", gap:10, alignItems:"center", color:C.textMid }} className="nav-item">
                      <span style={{ fontWeight:700, color:C.forest, minWidth:24 }}>{c}</span> {l}
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* Notif */}
            <div style={{ position:"relative" }}>
              <div onClick={() => setNotifOpen(!notifOpen)} style={{ width:38, height:38, borderRadius:10, background:C.cream, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", position:"relative" }}>
                <Bell size={18} color={C.textMid} />
                <div style={{ position:"absolute", top:8, right:8, width:8, height:8, borderRadius:"50%", background:"#e53935", border:"2px solid white" }} />
              </div>
              {notifOpen && (
                <div style={{ position:"absolute", top:46, right:0, background:C.white, borderRadius:16, boxShadow:"0 8px 32px rgba(0,0,0,0.12)", border:`1px solid ${C.mist}`, zIndex:100, width:300 }}>
                  <div style={{ padding:"16px 20px", borderBottom:`1px solid ${C.mist}`, fontWeight:700, color:C.forest, fontSize:14 }}>Notifications</div>
                  {[
                    { icon:"📈", text:"Ginger price up 15% in Kohima market", time:"2m" },
                    { icon:"🌧️", text:"Heavy rain expected tomorrow — protect crops", time:"1h" },
                    { icon:"💬", text:"Expert replied to your query about leaf curl", time:"3h" },
                  ].map((n,i) => (
                    <div key={i} style={{ padding:"12px 20px", borderBottom:`1px solid ${C.mist}`, display:"flex", gap:12, alignItems:"flex-start", cursor:"pointer" }} className="nav-item">
                      <span style={{ fontSize:22 }}>{n.icon}</span>
                      <div style={{ flex:1 }}>
                        <div style={{ fontSize:13, color:C.textDark, lineHeight:1.5 }}>{n.text}</div>
                        <div style={{ fontSize:11, color:C.textLight, marginTop:4 }}>{n.time} ago</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            {/* Avatar */}
            <div onClick={() => onNavigate("profile")} style={{ cursor:"pointer" }}>
              <Avatar name="Ahoto Kikon" size={38} bg={`linear-gradient(135deg,${C.pine},${C.sage})`} />
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main style={{ flex:1, overflowY:"auto", padding:24 }}>
          {children}
        </main>
      </div>
    </div>
  );
};

/* ─── HOME PAGE ─── */
const HomePage = ({ onNavigate }) => {
  const [loading, setLoading] = useState(true);
  useEffect(() => { setTimeout(() => setLoading(false), 1000); }, []);

  const quickCards = [
    { icon:"🌤️", label:"Weather", value:"28°C · Partly Cloudy", sub:"Good for spraying today", color:`${C.sage}22`, accent:C.sage, page:"weather" },
    { icon:"📈", label:"King Chilli Price", value:"₹2,400/kg", sub:"↑ 12% from last week", color:`${C.gold}18`, accent:C.gold, page:"market" },
    { icon:"🤖", label:"AI Tip", value:"Water stress alert", sub:"Check Zone B irrigation", color:`${C.pine}15`, accent:C.pine, page:"expert" },
    { icon:"👥", label:"Community", value:"23 new posts", sub:"3 farmers need help", color:`${C.amber}18`, accent:C.amber, page:"community" },
  ];

  const tips = [
    { icon:"💧", title:"Irrigation Tip", desc:"Water before 8 AM to minimize evaporation and fungal risk. Reduce frequency for ginger this week." },
    { icon:"🌱", title:"Planting Calendar", desc:"Optimal window for garlic sowing in Nagaland — next 10 days before monsoon onset." },
    { icon:"🐛", title:"Pest Alert", desc:"Aphid outbreak reported in Kohima district. Apply neem spray preventively this week." },
  ];

  return (
    <div style={{ animation:"fadeUp 0.4s ease", maxWidth:1100 }}>
      {/* Greeting */}
      <div style={{ marginBottom:28 }}>
        <div style={{ fontSize:13, color:C.textLight, fontWeight:500, marginBottom:4 }}>Saturday, 25 April 2025</div>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, fontWeight:800, color:C.forest }}>Good morning, Ahoto 👋</h1>
        <p style={{ color:C.textLight, fontSize:15, marginTop:4 }}>Here's your farm overview for today</p>
      </div>

      {/* Quick Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16, marginBottom:28 }}>
        {loading ? [1,2,3,4].map(i => (
          <div key={i} style={{ background:C.white, borderRadius:16, padding:20, border:`1px solid ${C.mist}` }}>
            <Skeleton w="60%" h={14} r={6} /><div style={{margin:"10px 0"}}><Skeleton w="80%" h={22} r={6}/></div><Skeleton w="90%" h={12} r={6}/>
          </div>
        )) : quickCards.map(({ icon, label, value, sub, color, accent, page }) => (
          <div key={label} onClick={() => onNavigate(page)} className="hover-card" style={{ background:C.white, borderRadius:16, padding:20, border:`1px solid ${C.mist}`, boxShadow:"0 2px 12px rgba(30,77,43,0.06)", cursor:"pointer" }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:12 }}>
              <div style={{ width:42, height:42, borderRadius:12, background:color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>{icon}</div>
              <ChevronRight size={16} color={C.textLight} />
            </div>
            <div style={{ fontSize:12, color:C.textLight, fontWeight:600, marginBottom:4, textTransform:"uppercase", letterSpacing:"0.5px" }}>{label}</div>
            <div style={{ fontSize:17, fontWeight:700, color:C.forest, marginBottom:3 }}>{value}</div>
            <div style={{ fontSize:12, color:accent, fontWeight:600 }}>{sub}</div>
          </div>
        ))}
      </div>

      {/* Two-column layout */}
      <div style={{ display:"grid", gridTemplateColumns:"1.5fr 1fr", gap:20 }}>
        {/* Today's Tips */}
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:C.forest }}>Today's Farming Tips</h2>
            <Badge color={C.sage}>AI Generated</Badge>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {tips.map(({ icon, title, desc }) => (
              <div key={title} style={{ display:"flex", gap:14, padding:14, borderRadius:12, background:C.cream, border:`1px solid ${C.mist}` }}>
                <div style={{ fontSize:28, flexShrink:0 }}>{icon}</div>
                <div>
                  <div style={{ fontWeight:700, color:C.forest, fontSize:14, marginBottom:4 }}>{title}</div>
                  <div style={{ fontSize:13, color:C.textMid, lineHeight:1.6 }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Market Snapshot */}
        <Card>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:20 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:C.forest }}>Market Prices</h2>
            <span onClick={() => onNavigate("market")} style={{ color:C.sage, fontSize:13, fontWeight:600, cursor:"pointer" }}>View all →</span>
          </div>
          {[
            { crop:"King Chilli 🌶️", price:"₹2,400/kg", change:"+12%", up:true },
            { crop:"Ginger 🫚", price:"₹180/kg", change:"+5%", up:true },
            { crop:"Black Rice 🌾", price:"₹280/kg", change:"-3%", up:false },
            { crop:"Bamboo Shoot 🎋", price:"₹120/kg", change:"+8%", up:true },
            { crop:"Taro Root 🥔", price:"₹60/kg", change:"0%", up:true },
          ].map(({ crop, price, change, up }) => (
            <div key={crop} style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${C.mist}` }}>
              <span style={{ fontSize:14, fontWeight:500, color:C.textDark }}>{crop}</span>
              <div style={{ textAlign:"right" }}>
                <div style={{ fontSize:14, fontWeight:700, color:C.forest }}>{price}</div>
                <div style={{ fontSize:12, fontWeight:600, color: up ? "#2e7d32" : "#c62828" }}>{change}</div>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
};

/* ─── MARKET PAGE ─── */
const MarketPage = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [view, setView] = useState("buy");
  const filters = ["All","Spices","Vegetables","Grains","Fruits","Bamboo"];

  return (
    <div style={{ animation:"fadeUp 0.4s ease", maxWidth:1100 }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:24 }}>
        <div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:800, color:C.forest }}>Crop Market</h1>
          <p style={{ color:C.textLight, fontSize:14, marginTop:4 }}>Buy & sell directly with farmers across Northeast India</p>
        </div>
        <button style={{ background:`linear-gradient(135deg,${C.pine},${C.sage})`, color:C.white, border:"none", padding:"11px 22px", borderRadius:12, fontSize:14, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", gap:8 }}>
          <Plus size={16} /> List Crop
        </button>
      </div>

      {/* Buy/Sell toggle */}
      <div style={{ display:"flex", gap:0, marginBottom:20, background:C.mist, borderRadius:12, padding:4, width:"fit-content" }}>
        {["buy","sell"].map(v => (
          <button key={v} onClick={() => setView(v)} style={{ padding:"8px 28px", borderRadius:10, border:"none", fontSize:14, fontWeight:600, cursor:"pointer", background: view===v ? C.pine : "transparent", color: view===v ? C.white : C.textMid, transition:"all 0.2s", textTransform:"capitalize" }}>
            {v === "buy" ? "🛒 Buy" : "💰 Sell"}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div style={{ display:"flex", gap:10, marginBottom:24, flexWrap:"wrap" }}>
        {filters.map(f => (
          <button key={f} onClick={() => setActiveFilter(f)} style={{ padding:"7px 18px", borderRadius:30, border: activeFilter===f ? "none" : `1px solid ${C.mist}`, background: activeFilter===f ? C.forest : C.white, color: activeFilter===f ? C.white : C.textMid, fontSize:13, fontWeight:600, cursor:"pointer", transition:"all 0.2s" }}>
            {f}
          </button>
        ))}
        <button style={{ padding:"7px 18px", borderRadius:30, border:`1px solid ${C.mist}`, background:C.white, color:C.textMid, fontSize:13, fontWeight:600, cursor:"pointer", display:"flex", alignItems:"center", gap:6 }}>
          <Filter size={13} /> Filters
        </button>
      </div>

      {/* Crop Cards */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18 }}>
        {marketItems.map(({ id, crop, price, location, seller, rating, qty, img, tag }) => (
          <div key={id} className="hover-card" style={{ background:C.white, borderRadius:18, overflow:"hidden", boxShadow:"0 2px 12px rgba(30,77,43,0.07)", border:`1px solid ${C.mist}` }}>
            <div style={{ height:100, background:`linear-gradient(135deg,${C.mist},#d4eed8)`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:60, position:"relative" }}>
              {img}
              <div style={{ position:"absolute", top:10, left:12 }}>
                <Badge color={C.pine}>{tag}</Badge>
              </div>
              <button style={{ position:"absolute", top:8, right:10, background:"rgba(255,255,255,0.9)", border:"none", borderRadius:"50%", width:32, height:32, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
                <Heart size={15} color={C.textMid} />
              </button>
            </div>
            <div style={{ padding:16 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                <h3 style={{ fontSize:15, fontWeight:700, color:C.forest }}>{crop}</h3>
                <span style={{ fontFamily:"'Playfair Display',serif", fontSize:15, fontWeight:800, color:C.pine }}>{price}</span>
              </div>
              <div style={{ display:"flex", gap:10, marginBottom:10 }}>
                <span style={{ fontSize:12, color:C.textLight, display:"flex", alignItems:"center", gap:4 }}><MapPin size={11} />{location}</span>
                <span style={{ fontSize:12, color:C.textLight, display:"flex", alignItems:"center", gap:4 }}><Package size={11} />{qty}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div style={{ display:"flex", alignItems:"center", gap:6 }}>
                  <Avatar name={seller} size={26} bg={C.sage} />
                  <span style={{ fontSize:12, color:C.textMid, fontWeight:500 }}>{seller}</span>
                </div>
                <div style={{ display:"flex", alignItems:"center", gap:4 }}>
                  <Star size={12} color={C.amber} fill={C.amber} />
                  <span style={{ fontSize:12, fontWeight:700, color:C.forest }}>{rating}</span>
                </div>
              </div>
              <button style={{ width:"100%", marginTop:12, padding:"10px", borderRadius:10, background:`linear-gradient(135deg,${C.pine},${C.sage})`, color:C.white, border:"none", fontSize:13, fontWeight:700, cursor:"pointer" }}>
                {view === "buy" ? "Contact Seller" : "View Offer"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── COMMUNITY PAGE ─── */
const CommunityPage = () => {
  const [postText, setPostText] = useState("");

  return (
    <div style={{ animation:"fadeUp 0.4s ease", maxWidth:750 }}>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:800, color:C.forest, marginBottom:6 }}>Community</h1>
      <p style={{ color:C.textLight, fontSize:14, marginBottom:24 }}>Connect with farmers across Northeast India</p>

      {/* Create Post */}
      <Card style={{ marginBottom:20 }}>
        <div style={{ display:"flex", gap:12, marginBottom:12 }}>
          <Avatar name="Ahoto Kikon" />
          <textarea value={postText} onChange={e => setPostText(e.target.value)} placeholder="Share a farming update, question, or success story..." style={{ flex:1, padding:"10px 14px", borderRadius:10, border:`1.5px solid ${C.mist}`, background:C.cream, fontSize:14, fontFamily:"inherit", resize:"none", height:80, color:C.textDark }} />
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
          <div style={{ display:"flex", gap:10 }}>
            {[["📷","Photo"],["📍","Location"],["🏷️","Tag Crop"]].map(([e,l]) => (
              <button key={l} style={{ display:"flex", alignItems:"center", gap:6, padding:"6px 12px", borderRadius:8, border:`1px solid ${C.mist}`, background:C.cream, color:C.textMid, fontSize:12, fontWeight:600, cursor:"pointer" }}>
                {e} {l}
              </button>
            ))}
          </div>
          <button style={{ background: postText ? `linear-gradient(135deg,${C.pine},${C.sage})` : C.mist, color: postText ? C.white : C.textLight, border:"none", padding:"9px 22px", borderRadius:10, fontSize:13, fontWeight:700, cursor: postText ? "pointer" : "default", display:"flex", alignItems:"center", gap:6, transition:"all 0.2s" }}>
            <Send size={14} /> Post
          </button>
        </div>
      </Card>

      {/* Feed */}
      {communityPosts.map(({ id, author, role, time, content, likes, comments, avatar, tag }) => (
        <Card key={id} style={{ marginBottom:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:14 }}>
            <div style={{ display:"flex", gap:12, alignItems:"center" }}>
              <Avatar name={author} bg={C.pine} />
              <div>
                <div style={{ fontWeight:700, color:C.forest, fontSize:15 }}>{author}</div>
                <div style={{ fontSize:12, color:C.textLight }}>{role} · {time}</div>
              </div>
            </div>
            <Badge color={tag==="Alert"?"#c62828":tag==="Success Story"?C.sage:C.gold}>{tag}</Badge>
          </div>
          <p style={{ color:C.textDark, lineHeight:1.75, fontSize:14, marginBottom:16 }}>{content}</p>
          <div style={{ display:"flex", gap:20, paddingTop:14, borderTop:`1px solid ${C.mist}` }}>
            {[
              { icon:ThumbsUp, label:`${likes} Likes`, color:C.pine },
              { icon:MessageCircle, label:`${comments} Comments`, color:C.sage },
              { icon:Share2, label:"Share", color:C.textLight },
            ].map(({ icon:Icon, label, color }) => (
              <button key={label} style={{ display:"flex", alignItems:"center", gap:6, background:"none", border:"none", color, fontSize:13, fontWeight:600, cursor:"pointer" }}>
                <Icon size={15} /> {label}
              </button>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
};

/* ─── WEATHER PAGE ─── */
const WeatherPage = () => {
  const stats = [
    { icon:Thermometer, label:"Temperature", value:"28°C", sub:"Feels like 30°C", color:C.amber },
    { icon:Droplets, label:"Humidity", value:"72%", sub:"Moderate", color:C.sage },
    { icon:Wind, label:"Wind Speed", value:"14 km/h", sub:"S to NW", color:C.pine },
    { icon:Eye, label:"Visibility", value:"8.5 km", sub:"Clear", color:C.gold },
  ];

  return (
    <div style={{ animation:"fadeUp 0.4s ease", maxWidth:900 }}>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:800, color:C.forest, marginBottom:6 }}>Weather Forecast</h1>
      <p style={{ color:C.textLight, fontSize:14, marginBottom:24 }}>Hyperlocal weather for your farm · Dimapur, Nagaland</p>

      {/* Hero Card */}
      <div style={{ borderRadius:24, background:`linear-gradient(135deg,${C.pine},${C.sage})`, padding:32, marginBottom:20, position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", right:-30, top:-30, fontSize:180, opacity:0.15 }}>☀️</div>
        <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", zIndex:1, position:"relative" }}>
          <div>
            <div style={{ color:"rgba(255,255,255,0.75)", fontSize:14, marginBottom:6 }}>Today · Saturday, 25 April</div>
            <div style={{ fontSize:80, fontWeight:800, color:C.white, lineHeight:1, fontFamily:"'Playfair Display',serif" }}>28°</div>
            <div style={{ color:"rgba(255,255,255,0.9)", fontSize:20, fontWeight:600, marginTop:8 }}>Partly Cloudy</div>
            <div style={{ color:"rgba(255,255,255,0.7)", fontSize:14, marginTop:4 }}>🌾 Good day for field work · Low rain risk</div>
          </div>
          <div style={{ textAlign:"right" }}>
            <div style={{ color:"rgba(255,255,255,0.8)", fontSize:14 }}>Dimapur, Nagaland</div>
            <div style={{ color:"rgba(255,255,255,0.7)", fontSize:13, marginTop:4 }}>Rain: 10% · UV: Moderate</div>
            <div style={{ marginTop:16, background:"rgba(255,255,255,0.15)", borderRadius:12, padding:"10px 16px", backdropFilter:"blur(8px)" }}>
              <div style={{ color:C.white, fontSize:12, fontWeight:700 }}>⚠️ Farming Advisory</div>
              <div style={{ color:"rgba(255,255,255,0.85)", fontSize:12, marginTop:4 }}>Ideal for pesticide application this morning</div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
        {stats.map(({ icon:Icon, label, value, sub, color }) => (
          <Card key={label} className="hover-card" style={{ textAlign:"center", padding:16 }}>
            <div style={{ width:44, height:44, borderRadius:12, background:color+"22", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 12px" }}>
              <Icon size={22} color={color} />
            </div>
            <div style={{ fontSize:22, fontWeight:800, color:C.forest, fontFamily:"'Playfair Display',serif" }}>{value}</div>
            <div style={{ fontSize:12, fontWeight:600, color:C.textMid, marginTop:2 }}>{label}</div>
            <div style={{ fontSize:11, color:C.textLight, marginTop:3 }}>{sub}</div>
          </Card>
        ))}
      </div>

      {/* 7-day forecast */}
      <Card>
        <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.forest, marginBottom:18 }}>7-Day Forecast</h3>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:8 }}>
          {weeklyWeather.map(({ day, icon, high, low, rain }) => (
            <div key={day} style={{ textAlign:"center", padding:"14px 8px", borderRadius:12, background:C.cream, border:`1px solid ${C.mist}` }}>
              <div style={{ fontSize:12, fontWeight:700, color:C.textLight, marginBottom:8 }}>{day}</div>
              <div style={{ fontSize:28, marginBottom:8 }}>{icon}</div>
              <div style={{ fontSize:15, fontWeight:800, color:C.forest }}>{high}°</div>
              <div style={{ fontSize:12, color:C.textLight }}>{low}°</div>
              <div style={{ fontSize:11, color:rain>"50%"?"#1565c0":C.textLight, fontWeight:600, marginTop:6 }}>💧{rain}</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

/* ─── NATURAL FARMING PAGE ─── */
const FarmingPage = () => {
  const [activeTab, setActiveTab] = useState("All");
  const tabs = ["All","Fertilizer","Pesticide"];

  return (
    <div style={{ animation:"fadeUp 0.4s ease", maxWidth:1100 }}>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:800, color:C.forest, marginBottom:6 }}>Natural Farming</h1>
      <p style={{ color:C.textLight, fontSize:14, marginBottom:24 }}>Zero-budget natural farming recipes for Northeast India</p>

      <div style={{ display:"flex", gap:10, marginBottom:24 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ padding:"8px 22px", borderRadius:30, border: activeTab===t ? "none" : `1px solid ${C.mist}`, background: activeTab===t ? C.forest : C.white, color: activeTab===t ? C.white : C.textMid, fontSize:13, fontWeight:600, cursor:"pointer", transition:"all 0.2s" }}>
            {t === "Fertilizer" ? "🌱 Fertilizer" : t === "Pesticide" ? "🌿 Pesticide" : "All"}</button>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:20 }}>
        {farmingCards.filter(f => activeTab === "All" || f.type === activeTab).map(({ title, type, ingredients, benefits, usage, icon, color }) => (
          <Card key={title} className="hover-card" style={{ padding:0, overflow:"hidden" }}>
            <div style={{ background:color, padding:"20px 24px", display:"flex", gap:16, alignItems:"center" }}>
              <div style={{ fontSize:44 }}>{icon}</div>
              <div>
                <div style={{ fontSize:11, fontWeight:700, color:C.pine, textTransform:"uppercase", letterSpacing:"1px", marginBottom:4 }}>{type}</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:700, color:C.forest }}>{title}</h3>
              </div>
            </div>
            <div style={{ padding:"20px 24px" }}>
              {[
                { label:"🧪 Ingredients", value:ingredients },
                { label:"✅ Benefits", value:benefits },
                { label:"📋 Usage", value:usage },
              ].map(({ label, value }) => (
                <div key={label} style={{ marginBottom:14 }}>
                  <div style={{ fontSize:12, fontWeight:700, color:C.textMid, marginBottom:4 }}>{label}</div>
                  <div style={{ fontSize:13, color:C.textDark, lineHeight:1.65 }}>{value}</div>
                </div>
              ))}
              <button style={{ width:"100%", marginTop:4, padding:"10px", borderRadius:10, background:`${C.pine}15`, color:C.pine, border:`1px solid ${C.pine}30`, fontSize:13, fontWeight:700, cursor:"pointer" }}>
                View Full Recipe →
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

/* ─── EXPERT / AI CHAT PAGE ─── */
const ExpertPage = () => {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);

  const sendMsg = async () => {
    if (!input.trim()) return;
    const userMsg = { id:Date.now(), from:"user", text:input };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    setTimeout(() => {
      setMessages(prev => [...prev, { id:Date.now()+1, from:"ai", text:"Thank you for sharing that. Based on what you've described, I'd recommend checking the soil pH level and conducting a root inspection. This is a common issue during the pre-monsoon transition period in Nagaland. I'll generate a detailed treatment plan for you." }]);
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ animation:"fadeUp 0.4s ease", maxWidth:720, height:"calc(100vh - 118px)", display:"flex", flexDirection:"column" }}>
      <div style={{ marginBottom:16 }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:800, color:C.forest }}>Expert Help</h1>
        <p style={{ color:C.textLight, fontSize:14, marginTop:4 }}>AI-powered agricultural assistant — always available</p>
      </div>

      {/* Chat header */}
      <div style={{ background:C.white, borderRadius:"16px 16px 0 0", border:`1px solid ${C.mist}`, borderBottom:"none", padding:"14px 20px", display:"flex", alignItems:"center", gap:12 }}>
        <div style={{ width:42, height:42, borderRadius:12, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:22 }}>🤖</div>
        <div>
          <div style={{ fontWeight:700, color:C.forest, fontSize:15 }}>NagaGri AI Assistant</div>
          <div style={{ fontSize:12, color:C.sage, fontWeight:600, display:"flex", alignItems:"center", gap:5 }}>
            <div style={{ width:7, height:7, borderRadius:"50%", background:C.sage }} /> Online · Responds instantly
          </div>
        </div>
        <div style={{ marginLeft:"auto", display:"flex", gap:8 }}>
          {[Phone, Video].map((Icon, i) => (
            <div key={i} style={{ width:36, height:36, borderRadius:10, background:C.mist, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer" }}>
              {i===0 ? <Phone size={16} color={C.textMid} /> : <span style={{fontSize:16}}>📹</span>}
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex:1, background:C.cream, border:`1px solid ${C.mist}`, borderTop:"none", borderBottom:"none", padding:"16px 20px", overflowY:"auto" }}>
        {messages.map(({ id, from, text }) => (
          <div key={id} style={{ display:"flex", justifyContent: from==="user" ? "flex-end" : "flex-start", marginBottom:16 }}>
            {from==="ai" && (
              <div style={{ width:32, height:32, borderRadius:10, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, marginRight:10, flexShrink:0, alignSelf:"flex-end" }}>🤖</div>
            )}
            <div style={{ maxWidth:"75%", padding:"12px 16px", borderRadius: from==="user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: from==="user" ? `linear-gradient(135deg,${C.pine},${C.sage})` : C.white, color: from==="user" ? C.white : C.textDark, fontSize:14, lineHeight:1.7, boxShadow:"0 2px 10px rgba(30,77,43,0.08)", whiteSpace:"pre-wrap", border: from==="ai" ? `1px solid ${C.mist}` : "none" }}>
              {text}
            </div>
          </div>
        ))}
        {loading && (
          <div style={{ display:"flex", gap:10, alignItems:"center", marginBottom:16 }}>
            <div style={{ width:32, height:32, borderRadius:10, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:16 }}>🤖</div>
            <div style={{ background:C.white, borderRadius:"18px 18px 18px 4px", padding:"14px 18px", border:`1px solid ${C.mist}`, display:"flex", gap:5, alignItems:"center" }}>
              {[0,1,2].map(i => <div key={i} style={{ width:8, height:8, borderRadius:"50%", background:C.sage, animation:`pulse 1.2s ${i*0.2}s infinite` }} />)}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Suggestions */}
      <div style={{ background:C.white, padding:"10px 20px", border:`1px solid ${C.mist}`, display:"flex", gap:8, flexWrap:"wrap" }}>
        {["🌱 Soil health tips","🐛 Identify pests","💧 Irrigation advice","📅 Planting calendar"].map(s => (
          <button key={s} onClick={() => setInput(s.slice(3))} style={{ padding:"5px 12px", borderRadius:20, border:`1px solid ${C.mist}`, background:C.cream, color:C.textMid, fontSize:12, fontWeight:600, cursor:"pointer" }}>{s}</button>
        ))}
      </div>

      {/* Input */}
      <div style={{ background:C.white, borderRadius:"0 0 16px 16px", border:`1px solid ${C.mist}`, borderTop:"none", padding:"14px 16px", display:"flex", gap:10, alignItems:"flex-end" }}>
        <textarea value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => { if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();sendMsg();}}} placeholder="Describe your farming problem..." style={{ flex:1, padding:"10px 14px", borderRadius:12, border:`1.5px solid ${C.mist}`, background:C.cream, fontSize:14, fontFamily:"inherit", resize:"none", height:44, color:C.textDark, lineHeight:1.5 }} />
        <button onClick={sendMsg} disabled={!input.trim()} style={{ width:44, height:44, borderRadius:12, background: input.trim() ? `linear-gradient(135deg,${C.pine},${C.sage})` : C.mist, border:"none", display:"flex", alignItems:"center", justifyContent:"center", cursor: input.trim() ? "pointer" : "default", flexShrink:0 }}>
          <Send size={18} color={input.trim() ? C.white : C.textLight} />
        </button>
      </div>
    </div>
  );
};

/* ─── PROFILE PAGE ─── */
const ProfilePage = ({ onNavigate }) => {
  const stats = [
    { label:"Crops Listed", value:"8", icon:"🌿" },
    { label:"Sales This Month", value:"₹24,500", icon:"💰" },
    { label:"Community Posts", value:"34", icon:"💬" },
    { label:"Farmer Rating", value:"4.8 ★", icon:"⭐" },
  ];

  return (
    <div style={{ animation:"fadeUp 0.4s ease", maxWidth:800 }}>
      {/* Header */}
      <Card style={{ padding:0, overflow:"hidden", marginBottom:20 }}>
        <div style={{ height:120, background:`linear-gradient(135deg,${C.forest},${C.pine})`, position:"relative" }}>
          <div style={{ position:"absolute", right:20, bottom:20 }}>
            <button style={{ background:"rgba(255,255,255,0.2)", color:C.white, border:"1px solid rgba(255,255,255,0.3)", padding:"7px 16px", borderRadius:10, fontSize:13, fontWeight:600, cursor:"pointer", backdropFilter:"blur(8px)", display:"flex", alignItems:"center", gap:6 }}>
              <Edit3 size={13} /> Edit Profile
            </button>
          </div>
        </div>
        <div style={{ padding:"0 28px 28px", position:"relative" }}>
          <div style={{ width:80, height:80, borderRadius:20, background:`linear-gradient(135deg,${C.pine},${C.sage})`, display:"flex", alignItems:"center", justifyContent:"center", fontSize:36, marginTop:-40, border:"4px solid white", marginBottom:12, boxShadow:"0 4px 16px rgba(30,77,43,0.2)" }}>👨‍🌾</div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
            <div>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:800, color:C.forest }}>Ahoto Kikon</h2>
              <p style={{ color:C.textLight, fontSize:14, marginTop:4 }}>Farmer · Dimapur District · Since 2022</p>
              <div style={{ display:"flex", gap:10, marginTop:10 }}>
                <Badge color={C.sage}>Verified Farmer</Badge>
                <Badge color={C.gold}>Premium Member</Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:20 }}>
        {stats.map(({ label, value, icon }) => (
          <Card key={label} style={{ textAlign:"center", padding:18 }} className="hover-card">
            <div style={{ fontSize:28, marginBottom:8 }}>{icon}</div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:20, fontWeight:800, color:C.forest }}>{value}</div>
            <div style={{ fontSize:12, color:C.textLight, marginTop:4 }}>{label}</div>
          </Card>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:20 }}>
        {/* Farm Details */}
        <Card>
          <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.forest, marginBottom:16 }}>Farm Details</h3>
          {[
            { label:"📍 Location", value:"Dimapur, Nagaland" },
            { label:"🌾 Farm Size", value:"3.5 Acres" },
            { label:"🌱 Primary Crops", value:"King Chilli, Ginger" },
            { label:"🌿 Farming Method", value:"Natural / Organic" },
            { label:"📱 Phone", value:"+91 98765 43210" },
          ].map(({ label, value }) => (
            <div key={label} style={{ display:"flex", justifyContent:"space-between", padding:"10px 0", borderBottom:`1px solid ${C.mist}`, fontSize:14 }}>
              <span style={{ color:C.textLight }}>{label}</span>
              <span style={{ fontWeight:600, color:C.forest }}>{value}</span>
            </div>
          ))}
        </Card>

        {/* Settings */}
        <Card>
          <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, fontWeight:700, color:C.forest, marginBottom:16 }}>Settings</h3>
          {[
            { icon:"🌐", label:"Language", value:"English" },
            { icon:"🔔", label:"Notifications", value:"On" },
            { icon:"📍", label:"Location Access", value:"On" },
            { icon:"🔒", label:"Privacy Mode", value:"Off" },
            { icon:"💎", label:"Subscription", value:"Free Plan" },
          ].map(({ icon, label, value }) => (
            <div key={label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"11px 0", borderBottom:`1px solid ${C.mist}` }}>
              <span style={{ fontSize:14, color:C.textDark }}>{icon} {label}</span>
              <div style={{ display:"flex", alignItems:"center", gap:8 }}>
                <span style={{ fontSize:13, color:C.textLight }}>{value}</span>
                <ChevronRight size={14} color={C.textLight} />
              </div>
            </div>
          ))}
          <button onClick={() => onNavigate("landing")} style={{ width:"100%", marginTop:16, padding:"11px", borderRadius:10, background:"#fef2f2", color:"#c62828", border:"1px solid #fecaca", fontSize:13, fontWeight:700, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", gap:6 }}>
            <LogOut size={15} /> Logout
          </button>
        </Card>
      </div>
    </div>
  );
};

/* ─── VIDEO IMPORT FIX ─── */
const Video = ({ size, color }) => (
  <div style={{ width:size, height:size, display:"flex", alignItems:"center", justifyContent:"center" }}>
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color||"currentColor"} strokeWidth="2">
      <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
    </svg>
  </div>
);

/* ─── ROOT APP ─── */
export default function NagaGri() {
  const [page, setPage] = useState("landing");

  const dashboardPages = ["home","market","community","weather","farming","expert","profile"];

  const navigate = (p) => setPage(p);

  if (page === "landing") return <LandingPage onNavigate={navigate} />;
  if (page === "login" || page === "register") return <AuthPage mode={page} onNavigate={navigate} />;

  const actualPage = dashboardPages.includes(page) ? page : "home";

  return (
    <AppShell activePage={actualPage} onNavigate={navigate}>
      {actualPage === "home" && <HomePage onNavigate={navigate} />}
      {actualPage === "market" && <MarketPage />}
      {actualPage === "community" && <CommunityPage />}
      {actualPage === "weather" && <WeatherPage />}
      {actualPage === "farming" && <FarmingPage />}
      {actualPage === "expert" && <ExpertPage />}
      {actualPage === "profile" && <ProfilePage onNavigate={navigate} />}
    </AppShell>
  );
}

import { useState, useEffect, useRef } from "react";

const CONFIG = {
  name: "MediCare Pharmacy",
  nameBn: "মেডিকেয়ার ফার্মেসি",
  tagline: "সুস্বাস্থ্যের বিশ্বস্ত সঙ্গী",
  subtitle:
    "প্রামাণিক ওষুধ, দ্রুত ডেলিভারি ও বিশেষজ্ঞ পরামর্শ — একটাই জায়গায়",
  logo: "⚕️",
  estYear: "২০০৮",
  license: "ড্রাগ লাইসেন্স: BD-DL-2024-XXXXX",
  phone: "01894-007153",
  phone2: "01927-907376",
  email: "care@medicare-pharmacy.com.bd",
  address: "৪৫, ধানমন্ডি ২৭, ঢাকা-১২০৯",
  hours: "সকাল ৮টা – রাত ১১টা (সাতদিন খোলা)",
  whatsapp: "01894007153",
  colors: {
    primary: "#0B4D3B",
    primaryLight: "#0F6B52",
    accent: "#27AE7A",
    accentSoft: "#E8F7F1",
    gold: "#D4A853",
    dark: "#0D1F1A",
    text: "#1A2E28",
    muted: "#6B8278",
    light: "#F5FAF7",
    white: "#FFFFFF",
  },
  stats: [
    { val: "১৬+", label: "বছরের বিশ্বাস", icon: "🏅" },
    { val: "৫০,০০০+", label: "সন্তুষ্ট গ্রাহক", icon: "😊" },
    { val: "১০,০০০+", label: "ওষুধের মজুদ", icon: "💊" },
    { val: "৩০ মিনিট", label: "ডেলিভারি টাইম", icon: "🚚" },
  ],
  categories: [
    {
      icon: "💊",
      name: "প্রেসক্রিপশন ওষুধ",
      count: "৮,০০০+ আইটেম",
      color: "#0B4D3B",
    },
    {
      icon: "🌿",
      name: "হার্বাল ও আয়ুর্বেদিক",
      count: "৫০০+ প্রোডাক্ট",
      color: "#27AE7A",
    },
    {
      icon: "👶",
      name: "শিশু স্বাস্থ্য",
      count: "৩০০+ পণ্য",
      color: "#D4A853",
    },
    {
      icon: "💉",
      name: "ভ্যাকসিন ও ইনজেকশন",
      count: "১০০+ ধরন",
      color: "#0B4D3B",
    },
    {
      icon: "🧴",
      name: "স্কিন কেয়ার",
      count: "৬০০+ প্রোডাক্ট",
      color: "#27AE7A",
    },
    {
      icon: "🦷",
      name: "ডেন্টাল কেয়ার",
      count: "২০০+ পণ্য",
      color: "#D4A853",
    },
    {
      icon: "🏃",
      name: "স্পোর্টস নিউট্রিশন",
      count: "৪০০+ আইটেম",
      color: "#0B4D3B",
    },
    {
      icon: "❤️",
      name: "হার্ট ও ডায়াবেটিস",
      count: "১,২০০+ ওষুধ",
      color: "#27AE7A",
    },
  ],
  products: [
    {
      name: "ভিটামিন সি ১০০০mg",
      brand: "Square",
      price: "৳৩৫০",
      oldPrice: "৳৪২০",
      badge: "২০% ছাড়",
      icon: "🟡",
    },
    {
      name: "ওমেগা-৩ ফিশ অয়েল",
      brand: "Acme",
      price: "৳৫৮০",
      oldPrice: "",
      badge: "নতুন",
      icon: "🐟",
    },
    {
      name: "Paracetamol 500mg",
      brand: "Beximco",
      price: "৳৪৫",
      oldPrice: "",
      badge: "বেস্টসেলার",
      icon: "💊",
    },
    {
      name: "ডায়াবেটিস টেস্ট কিট",
      brand: "Accu-Chek",
      price: "৳১,২০০",
      oldPrice: "৳১,৪৫০",
      badge: "১৫% ছাড়",
      icon: "🔬",
    },
    {
      name: "শিশু মাল্টিভিটামিন",
      brand: "Eskayef",
      price: "৳২৮০",
      oldPrice: "",
      badge: "জনপ্রিয়",
      icon: "👶",
    },
    {
      name: "BP মনিটর (Digital)",
      brand: "Omron",
      price: "৳২,৮০০",
      oldPrice: "৳৩,২০০",
      badge: "১২% ছাড়",
      icon: "🩺",
    },
  ],
  services: [
    {
      icon: "🚚",
      title: "দ্রুত হোম ডেলিভারি",
      desc: "ঢাকার মধ্যে মাত্র ৩০ মিনিটে ওষুধ পৌঁছে দিই। জরুরি সময়ে আমরা সবচেয়ে কাছে।",
      cta: "অর্ডার করুন",
    },
    {
      icon: "👨‍⚕️",
      title: "ফার্মাসিস্ট পরামর্শ",
      desc: "রেজিস্টার্ড ফার্মাসিস্টের সাথে বিনামূল্যে পরামর্শ করুন। ওষুধ নিয়ে যেকোনো প্রশ্ন করুন।",
      cta: "পরামর্শ নিন",
    },
    {
      icon: "📋",
      title: "প্রেসক্রিপশন ম্যানেজমেন্ট",
      desc: "আপনার প্রেসক্রিপশন আমাদের কাছে সেভ করুন। পরবর্তীতে সহজেই রিফিল করুন।",
      cta: "সেভ করুন",
    },
    {
      icon: "🔬",
      title: "ডায়াগনস্টিক সার্ভিস",
      desc: "ব্লাড টেস্ট, সুগার, BP চেক ও অন্যান্য বেসিক পরীক্ষা আমাদের শাখায় করুন।",
      cta: "বুকিং করুন",
    },
  ],
  pharmacists: [
    {
      initials: "DR",
      name: "ড. রাহেলা বেগম",
      degree: "Pharm.D, BUET",
      exp: "১৪ বছরের অভিজ্ঞতা",
      spec: "ক্লিনিক্যাল ফার্মেসি",
      color: "#0B4D3B",
    },
    {
      initials: "MH",
      name: "মো. হাসান আলী",
      degree: "B.Pharm, DU",
      exp: "১০ বছরের অভিজ্ঞতা",
      spec: "পেডিয়াট্রিক ফার্মেসি",
      color: "#27AE7A",
    },
    {
      initials: "SA",
      name: "সামিয়া আক্তার",
      degree: "M.Pharm, Jahangirnagar",
      exp: "৮ বছরের অভিজ্ঞতা",
      spec: "নিউট্রিশন ও সাপ্লিমেন্ট",
      color: "#D4A853",
    },
  ],
  reviews: [
    {
      name: "নাফিস আহমেদ",
      loc: "ধানমন্ডি",
      stars: 5,
      text: "রাত ১১টায় জরুরি ওষুধ দরকার ছিল। মাত্র ২৫ মিনিটে বাসায় পৌঁছে দিল। অসাধারণ সার্ভিস!",
      date: "২ দিন আগে",
    },
    {
      name: "সুমাইয়া রহমান",
      loc: "মোহাম্মদপুর",
      stars: 5,
      text: "ফার্মাসিস্ট খুবই সহায়ক। ওষুধের পার্শ্বপ্রতিক্রিয়া নিয়ে বিস্তারিত বুঝিয়ে দিলেন।",
      date: "১ সপ্তাহ আগে",
    },
    {
      name: "করিম সাহেব",
      loc: "গুলশান",
      stars: 5,
      text: "দাম একটু বেশি কিন্তু মান নিশ্চিত। সব ওষুধ অরিজিনাল এবং মেয়াদ ঠিক আছে।",
      date: "২ সপ্তাহ আগে",
    },
  ],
  brands: [
    "Square",
    "Beximco",
    "Incepta",
    "ACI",
    "Eskayef",
    "Opsonin",
    "Acme",
    "Renata",
  ],
};

// ─── UTILITIES ────────────────────────────────────────────────
const useInView = (ref) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setVisible(true);
      },
      { threshold: 0.12 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
};

const AnimSection = ({ children, style, className = "", id }) => {
  const ref = useRef(null);
  const vis = useInView(ref);
  return (
    <div
      id={id}
      ref={ref}
      className={className}
      style={{
        opacity: vis ? 1 : 0,
        transform: vis ? "translateY(0)" : "translateY(36px)",
        transition: "opacity .65s ease, transform .65s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
};

const Stars = ({ n = 5 }) => (
  <div style={{ display: "flex", gap: 2 }}>
    {Array.from({ length: n }).map((_, i) => (
      <span key={i} style={{ color: CONFIG.colors.gold, fontSize: 14 }}>
        ★
      </span>
    ))}
  </div>
);

// ══════════════════════════════════════════════════════════════
// MAIN COMPONENT
// ══════════════════════════════════════════════════════════════
export default function PharmacyTemplate() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeReview, setActiveReview] = useState(0);
  const [cartCount, setCartCount] = useState(0);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({ name: "", phone: "", issue: "" });
  const [formSent, setFormSent] = useState(false);
  const { colors } = CONFIG;

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 70);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const t = setInterval(
      () => setActiveReview((p) => (p + 1) % CONFIG.reviews.length),
      4500,
    );
    return () => clearInterval(t);
  }, []);

  const addToCart = (name) => {
    setCartCount((p) => p + 1);
    setToast(`✅ "${name}" কার্টে যোগ হয়েছে`);
    setTimeout(() => setToast(null), 2800);
  };

  const goto = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div
      style={{
        fontFamily: "'Hind Siliguri','Noto Sans Bengali','Segoe UI',sans-serif",
        background: colors.white,
        overflowX: "hidden",
        color: colors.text,
      }}
    >
      {/* ── GLOBAL STYLES ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap');
        *{box-sizing:border-box;margin:0;padding:0;}
        html{scroll-behavior:smooth;}
 
        .btn-green{background:${colors.accent};color:#fff;border:none;padding:13px 28px;border-radius:50px;font-weight:700;font-size:15px;cursor:pointer;transition:all .22s;font-family:inherit;}
        .btn-green:hover{background:${colors.primaryLight};transform:translateY(-2px);box-shadow:0 8px 22px rgba(39,174,122,.38);}
        .btn-dark{background:${colors.primary};color:#fff;border:none;padding:13px 28px;border-radius:50px;font-weight:700;font-size:15px;cursor:pointer;transition:all .22s;font-family:inherit;}
        .btn-dark:hover{background:${colors.primaryLight};transform:translateY(-2px);box-shadow:0 8px 22px rgba(11,77,59,.35);}
        .btn-outline{background:transparent;color:${colors.primary};border:2px solid ${colors.primary};padding:12px 26px;border-radius:50px;font-weight:700;font-size:14px;cursor:pointer;transition:all .22s;font-family:inherit;}
        .btn-outline:hover{background:${colors.primary};color:#fff;}
        .btn-ghost{background:transparent;color:#fff;border:2px solid rgba(255,255,255,.55);padding:12px 26px;border-radius:50px;font-weight:600;font-size:14px;cursor:pointer;transition:all .22s;font-family:inherit;}
        .btn-ghost:hover{background:rgba(255,255,255,.12);}
 
        .card{background:#fff;border:1.5px solid #e8f0ec;border-radius:20px;transition:all .3s;overflow:hidden;}
        .card:hover{transform:translateY(-7px);box-shadow:0 22px 55px rgba(11,77,59,.13);border-color:${colors.accent}44;}
        .cat-card{border-radius:18px;padding:26px 20px;cursor:pointer;transition:all .3s;text-align:center;border:1.5px solid #e8f0ec;background:#fff;}
        .cat-card:hover{transform:translateY(-6px);box-shadow:0 18px 44px rgba(11,77,59,.12);}
        .prod-card{background:#fff;border:1.5px solid #e8f0ec;border-radius:20px;padding:22px;transition:all .3s;position:relative;}
        .prod-card::after{content:'';position:absolute;inset:0;border-radius:20px;box-shadow:0 20px 50px rgba(11,77,59,.14);opacity:0;transition:opacity .3s;}
        .prod-card:hover::after{opacity:1;}
        .prod-card:hover{transform:translateY(-6px);}
        .serv-card{background:#fff;border:1.5px solid #e8f0ec;border-radius:22px;padding:32px 28px;transition:all .3s;position:relative;overflow:hidden;}
        .serv-card::before{content:'';position:absolute;top:0;left:0;right:0;height:4px;background:linear-gradient(90deg,${colors.accent},${colors.primary});transform:scaleX(0);transform-origin:left;transition:transform .35s;}
        .serv-card:hover::before{transform:scaleX(1);}
        .serv-card:hover{transform:translateY(-7px);box-shadow:0 22px 56px rgba(11,77,59,.13);}
 
        .nav-a{color:${colors.text};text-decoration:none;font-weight:600;font-size:14.5px;padding:6px 13px;border-radius:8px;cursor:pointer;transition:all .2s;}
        .nav-a:hover{background:${colors.accentSoft};color:${colors.accent};}
 
        .s-label{display:inline-block;background:${colors.accentSoft};color:${colors.accent};font-weight:700;font-size:12px;text-transform:uppercase;letter-spacing:2px;padding:6px 16px;border-radius:40px;margin-bottom:14px;}
        .s-title{font-family:'DM Serif Display',Georgia,serif;font-size:clamp(26px,3.5vw,40px);font-weight:400;color:${colors.text};line-height:1.25;margin-bottom:16px;}
        .s-sub{color:${colors.muted};font-size:15px;line-height:1.85;max-width:560px;}
 
        .stagger > *:nth-child(1){transition-delay:.05s}
        .stagger > *:nth-child(2){transition-delay:.13s}
        .stagger > *:nth-child(3){transition-delay:.21s}
        .stagger > *:nth-child(4){transition-delay:.29s}
        .stagger > *:nth-child(5){transition-delay:.37s}
        .stagger > *:nth-child(6){transition-delay:.45s}
        .stagger > *:nth-child(7){transition-delay:.53s}
        .stagger > *:nth-child(8){transition-delay:.61s}
 
        .badge{display:inline-block;font-size:10px;font-weight:700;padding:3px 10px;border-radius:20px;text-transform:uppercase;letter-spacing:.4px;}
        .badge-sale{background:#FFEEEE;color:#CC2222;}
        .badge-new{background:${colors.accentSoft};color:${colors.accent};}
        .badge-hot{background:#FFF3E0;color:#E65100;}
 
        @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes pulse-ring{0%{transform:scale(.85);opacity:1}100%{transform:scale(1.6);opacity:0}}
        @keyframes shimmer-move{0%{background-position:-300% center}100%{background-position:300% center}}
        @keyframes ticker{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}
        .float-anim{animation:float 4s ease-in-out infinite;}
        .shimmer-g{background:linear-gradient(90deg,${colors.gold} 0%,#fff9ee 50%,${colors.gold} 100%);background-size:300% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer-move 4s linear infinite;}
 
        .ticker-wrap{overflow:hidden;white-space:nowrap;background:${colors.primary};padding:10px 0;}
        .ticker-inner{display:inline-flex;animation:ticker 30s linear infinite;}
        .ticker-inner span{padding:0 40px;font-size:13px;color:rgba(255,255,255,.8);font-weight:500;}
        .ticker-inner strong{color:${colors.gold};}
 
        .trust-item{display:flex;align-items:center;gap:10px;padding:14px 22px;background:#fff;border-radius:14px;border:1.5px solid ${colors.accentSoft};transition:all .25s;}
        .trust-item:hover{border-color:${colors.accent}55;transform:translateY(-3px);}
 
        .price-new{font-size:20px;font-weight:800;color:${colors.primary};}
        .price-old{font-size:13px;color:${colors.muted};text-decoration:line-through;margin-left:6px;}
 
        .form-input{width:100%;padding:13px 18px;border:1.5px solid #dde8e3;border-radius:12px;font-size:14px;font-family:inherit;outline:none;background:#fff;transition:border-color .2s;}
        .form-input:focus{border-color:${colors.accent};}
        textarea.form-input{resize:vertical;min-height:100px;}
 
        @media(max-width:900px){
          .hide-mob{display:none!important;}
          .show-mob{display:flex!important;}
          .grid-3{grid-template-columns:repeat(2,1fr)!important;}
          .grid-4{grid-template-columns:repeat(2,1fr)!important;}
          .grid-2{grid-template-columns:1fr!important;}
          .hero-grid{grid-template-columns:1fr!important;text-align:center;}
          .hero-btns{justify-content:center!important;}
          .hero-badges{justify-content:center!important;}
        }
        @media(max-width:580px){
          .grid-2-sm{grid-template-columns:1fr!important;}
          .grid-3{grid-template-columns:1fr!important;}
          .cat-grid{grid-template-columns:repeat(2,1fr)!important;}
          .prod-grid{grid-template-columns:1fr!important;}
          .sec-pad{padding:56px 5%!important;}
        }
        @media(min-width:901px){.show-mob{display:none!important;}}
 
        .mob-menu{position:fixed;inset:0;background:rgba(11,77,59,.98);z-index:999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;}
 
        .toast{position:fixed;bottom:28px;left:50%;transform:translateX(-50%);background:${colors.primary};color:#fff;padding:12px 24px;border-radius:50px;font-size:14px;font-weight:600;z-index:500;box-shadow:0 8px 28px rgba(0,0,0,.2);animation:toast-in .3s ease;}
        @keyframes toast-in{from{opacity:0;transform:translateX(-50%) translateY(20px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}
 
        .float-cta{position:fixed;bottom:20px;right:20px;z-index:90;animation:float 3.5s ease-in-out infinite;}
        @media(min-width:901px){.float-cta{display:none;}}
 
        ::-webkit-scrollbar{width:5px;}
        ::-webkit-scrollbar-track{background:#f0f7f4;}
        ::-webkit-scrollbar-thumb{background:${colors.accent};border-radius:10px;}
      `}</style>

      {/* ── TOAST ── */}
      {toast && <div className="toast">{toast}</div>}

      {/* ── FLOATING CTA ── */}
      <div className="float-cta">
        <button
          className="btn-green"
          style={{ padding: "11px 18px", fontSize: 13 }}
          onClick={() => goto("contact")}
        >
          📞 ডাকুন
        </button>
      </div>

      {/* ── NAVBAR ── */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 200,
          background: scrolled ? "rgba(255,255,255,.97)" : "#fff",
          backdropFilter: "blur(16px)",
          borderBottom: `1.5px solid ${scrolled ? colors.accentSoft : "#f0f0f0"}`,
          boxShadow: scrolled ? "0 4px 24px rgba(11,77,59,.1)" : "none",
          transition: "all .35s",
          padding: "0 5%",
        }}
      >
        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            height: 70,
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              cursor: "pointer",
            }}
            onClick={() => goto("hero")}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 22,
              }}
            >
              {CONFIG.logo}
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'DM Serif Display', serif",
                  fontSize: 18,
                  color: colors.primary,
                  lineHeight: 1.1,
                }}
              >
                {CONFIG.name}
              </div>
              <div
                style={{
                  fontSize: 10,
                  color: colors.muted,
                  fontWeight: 500,
                  letterSpacing: 0.5,
                }}
              >
                Trusted Since {CONFIG.estYear}
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <div
            className="hide-mob"
            style={{ display: "flex", alignItems: "center", gap: 2 }}
          >
            {[
              ["পণ্যসমূহ", "products"],
              ["সেবা", "services"],
              ["ফার্মাসিস্ট", "pharmacists"],
              ["রিভিউ", "reviews"],
              ["যোগাযোগ", "contact"],
            ].map(([label, id]) => (
              <span key={id} className="nav-a" onClick={() => goto(id)}>
                {label}
              </span>
            ))}
          </div>

          {/* CTA + Cart */}
          <div
            className="hide-mob"
            style={{ display: "flex", alignItems: "center", gap: 12 }}
          >
            <div
              style={{ position: "relative", cursor: "pointer" }}
              onClick={() => setToast("শপিং কার্ট খুলছে...")}
            >
              <span style={{ fontSize: 22 }}>🛒</span>
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -8,
                    background: "#FF4444",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 18,
                    height: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 800,
                  }}
                >
                  {cartCount}
                </span>
              )}
            </div>
            <button
              className="btn-green"
              style={{ padding: "10px 22px", fontSize: 14 }}
              onClick={() => goto("contact")}
            >
              📞 ডাকুন
            </button>
          </div>

          {/* Hamburger */}
          <div
            className="show-mob"
            style={{ display: "none", alignItems: "center", gap: 12 }}
          >
            <div
              style={{ position: "relative", cursor: "pointer" }}
              onClick={() => setToast("শপিং কার্ট খুলছে...")}
            >
              <span style={{ fontSize: 22 }}>🛒</span>
              {cartCount > 0 && (
                <span
                  style={{
                    position: "absolute",
                    top: -6,
                    right: -8,
                    background: "#FF4444",
                    color: "#fff",
                    borderRadius: "50%",
                    width: 18,
                    height: 18,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 10,
                    fontWeight: 800,
                  }}
                >
                  {cartCount}
                </span>
              )}
            </div>
            <div
              onClick={() => setMenuOpen(true)}
              style={{
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
                gap: 5,
              }}
            >
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    display: "block",
                    width: 24,
                    height: 2,
                    background: colors.primary,
                    borderRadius: 2,
                  }}
                ></span>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* ── MOBILE MENU ── */}
      {menuOpen && (
        <div className="mob-menu">
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: "absolute",
              top: 24,
              right: 24,
              background: "transparent",
              border: "none",
              color: "#fff",
              fontSize: 30,
              cursor: "pointer",
            }}
          >
            ✕
          </button>
          {[
            ["পণ্যসমূহ", "products"],
            ["সেবা", "services"],
            ["ফার্মাসিস্ট", "pharmacists"],
            ["রিভিউ", "reviews"],
            ["যোগাযোগ", "contact"],
          ].map(([label, id]) => (
            <span
              key={id}
              style={{
                color: "#fff",
                fontSize: 22,
                fontWeight: 700,
                cursor: "pointer",
              }}
              onClick={() => goto(id)}
            >
              {label}
            </span>
          ))}
          <button
            className="btn-green"
            style={{ marginTop: 10 }}
            onClick={() => goto("contact")}
          >
            📞 এখনই ডাকুন
          </button>
        </div>
      )}

      {/* ── TICKER ── */}
      <div className="ticker-wrap">
        <div className="ticker-inner">
          {[...Array(3)].map((_, i) =>
            CONFIG.brands.map((b, j) => (
              <span key={`${i}-${j}`}>
                💊 <strong>{b}</strong> — সকল পণ্য পাওয়া যাচ্ছে
              </span>
            )),
          )}
        </div>
      </div>

      {/* ── HERO ── */}
      <section
        id="hero"
        style={{
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.primaryLight} 55%, #1A6B4E 100%)`,
          padding: "80px 5% 100px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-80px",
            right: "-60px",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${colors.accent}18, transparent 70%)`,
            pointerEvents: "none",
          }}
        ></div>
        <div
          style={{
            position: "absolute",
            bottom: "-60px",
            left: "10%",
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: "rgba(255,255,255,.03)",
            pointerEvents: "none",
          }}
        ></div>
        {[200, 290, 380].map((s, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              top: "20%",
              right: "12%",
              width: s,
              height: s,
              borderRadius: "50%",
              border: "1.5px solid rgba(39,174,122,.22)",
              pointerEvents: "none",
              animation: `pulse-ring 2.5s ease-out ${i * 0.8}s infinite`,
            }}
          ></div>
        ))}

        <div
          style={{
            maxWidth: 1200,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
          className="hero-grid"
        >
          {/* Left */}
          <div style={{ position: "relative", zIndex: 1 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(39,174,122,.18)",
                border: "1px solid rgba(39,174,122,.35)",
                borderRadius: 40,
                padding: "7px 18px",
                marginBottom: 24,
                color: colors.accent,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: colors.accent,
                  display: "inline-block",
                  animation: "pulse-ring 1.5s ease-out infinite",
                }}
              ></span>
              ড্রাগ লাইসেন্সপ্রাপ্ত • ১০০% অরিজিনাল ওষুধ
            </div>
            <h1
              style={{
                fontFamily: "'DM Serif Display', Georgia, serif",
                fontSize: "clamp(32px, 5vw, 58px)",
                fontWeight: 400,
                color: "#fff",
                lineHeight: 1.18,
                marginBottom: 10,
              }}
            >
              {CONFIG.tagline}
            </h1>
            <h2
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "clamp(20px, 3vw, 32px)",
                marginBottom: 22,
              }}
            >
              <span className="shimmer-g">{CONFIG.name}</span>
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,.72)",
                fontSize: "clamp(14px, 1.6vw, 17px)",
                lineHeight: 1.85,
                marginBottom: 38,
                maxWidth: 520,
              }}
            >
              {CONFIG.subtitle}
            </p>
            <div
              className="hero-btns"
              style={{
                display: "flex",
                gap: 14,
                flexWrap: "wrap",
                marginBottom: 40,
              }}
            >
              <button
                className="btn-green"
                style={{ fontSize: 16, padding: "15px 34px" }}
                onClick={() => goto("products")}
              >
                💊 ওষুধ খুঁজুন
              </button>
              <button className="btn-ghost" onClick={() => goto("services")}>
                📋 সেবা দেখুন →
              </button>
            </div>
            <div
              className="hero-badges"
              style={{ display: "flex", gap: 20, flexWrap: "wrap" }}
            >
              {[
                ["✅", "অরিজিনাল ওষুধ"],
                ["🚚", "৩০ মিনিট ডেলিভারি"],
                ["💬", "বিনামূল্যে পরামর্শ"],
              ].map(([ic, tx], i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 7,
                    color: "rgba(255,255,255,.75)",
                    fontSize: 13,
                  }}
                >
                  <span>{ic}</span>
                  <span>{tx}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Floating Card */}
          <div
            className="hide-mob float-anim"
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "relative",
            }}
          >
            <div
              style={{
                background: "rgba(255,255,255,.07)",
                backdropFilter: "blur(20px)",
                border: "1.5px solid rgba(255,255,255,.18)",
                borderRadius: 28,
                padding: 36,
                width: "100%",
                maxWidth: 380,
              }}
            >
              <div style={{ textAlign: "center", marginBottom: 28 }}>
                <div style={{ fontSize: 60 }}>💊</div>
                <div
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    color: "#fff",
                    fontSize: 20,
                    marginTop: 8,
                  }}
                >
                  দ্রুত প্রেসক্রিপশন পাঠান
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,.6)",
                    fontSize: 13,
                    marginTop: 4,
                  }}
                >
                  ছবি তুলে WhatsApp করুন — ৩০ মিনিটে ডেলিভারি
                </div>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,.1)",
                  borderRadius: 16,
                  padding: "14px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  marginBottom: 14,
                }}
              >
                <span style={{ fontSize: 28 }}>📱</span>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                    WhatsApp করুন
                  </div>
                  <div
                    style={{
                      color: colors.accent,
                      fontWeight: 600,
                      fontSize: 13,
                    }}
                  >
                    {CONFIG.whatsapp}
                  </div>
                </div>
              </div>
              <div
                style={{
                  background: "rgba(255,255,255,.1)",
                  borderRadius: 16,
                  padding: "14px 20px",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 28 }}>⭐</span>
                <div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 15 }}>
                    রেটিং ৪.৯/৫
                  </div>
                  <div style={{ color: "rgba(255,255,255,.6)", fontSize: 12 }}>
                    ৫,০০০+ রিভিউ
                  </div>
                </div>
              </div>
              <button
                className="btn-green"
                style={{ width: "100%", marginTop: 20, padding: 14 }}
                onClick={() => goto("contact")}
              >
                🚚 এখনই অর্ডার করুন
              </button>
            </div>
          </div>
        </div>

        {/* Wave bottom */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            overflow: "hidden",
            lineHeight: 0,
          }}
        >
          <svg
            viewBox="0 0 1440 55"
            preserveAspectRatio="none"
            style={{ width: "100%", height: 55, display: "block" }}
          >
            <path
              d="M0,35 C480,70 960,5 1440,35 L1440,55 L0,55 Z"
              fill={colors.white}
            />
          </svg>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: colors.white, padding: "52px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 20,
              }}
              className="grid-4 stagger"
            >
              {CONFIG.stats.map((s, i) => (
                <div
                  key={i}
                  className="trust-item"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    padding: "20px 22px",
                    background: i % 2 === 0 ? colors.accentSoft : colors.white,
                  }}
                >
                  <span style={{ fontSize: 32 }}>{s.icon}</span>
                  <div>
                    <div
                      style={{
                        fontFamily: "'DM Serif Display', serif",
                        fontSize: "clamp(22px, 2.5vw, 30px)",
                        color: colors.primary,
                        lineHeight: 1,
                      }}
                    >
                      {s.val}
                    </div>
                    <div
                      style={{
                        color: colors.muted,
                        fontSize: 13,
                        marginTop: 3,
                        fontWeight: 500,
                      }}
                    >
                      {s.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── CATEGORIES ── */}
      <section
        style={{ background: colors.light, padding: "72px 5%" }}
        id="products"
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: 48 }}>
            <span className="s-label">ক্যাটাগরি</span>
            <h2 className="s-title" style={{ margin: "0 auto" }}>
              সব ধরনের ওষুধ ও স্বাস্থ্যপণ্য
            </h2>
          </AnimSection>
          <AnimSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 18,
              }}
              className="cat-grid stagger"
            >
              {CONFIG.categories.map((c, i) => (
                <div
                  key={i}
                  className="cat-card"
                  onClick={() => setToast(`"${c.name}" ক্যাটাগরি খুলছে...`)}
                >
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 18,
                      background: `${c.color}15`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 14px",
                      fontSize: 28,
                    }}
                  >
                    {c.icon}
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 14,
                      color: colors.text,
                      marginBottom: 5,
                    }}
                  >
                    {c.name}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: colors.muted,
                      fontWeight: 500,
                    }}
                  >
                    {c.count}
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ── */}
      {/* BUG FIX: removed stray empty <AnimSection/> and fixed closing tags */}
      <section style={{ background: colors.white, padding: "72px 5%" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              marginBottom: 44,
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div>
              <span className="s-label">ফিচার্ড প্রোডাক্ট</span>
              <h2 className="s-title">আজকের বিশেষ অফার</h2>
            </div>
            <button
              className="btn-outline"
              onClick={() => setToast("সব পণ্য লোড হচ্ছে...")}
            >
              সব দেখুন →
            </button>
          </AnimSection>
          <AnimSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 22,
              }}
              className="grid-3 prod-grid stagger"
            >
              {CONFIG.products.map((p, i) => (
                <div key={i} className="prod-card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      marginBottom: 16,
                    }}
                  >
                    <div
                      style={{
                        width: 64,
                        height: 64,
                        borderRadius: 16,
                        background: colors.accentSoft,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 28,
                      }}
                    >
                      {p.icon}
                    </div>
                    <span
                      className={`badge ${p.badge.includes("ছাড়") ? "badge-sale" : p.badge === "নতুন" ? "badge-new" : "badge-hot"}`}
                    >
                      {p.badge}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: colors.accent,
                      fontWeight: 600,
                      marginBottom: 4,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    {p.brand}
                  </div>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: 15,
                      color: colors.text,
                      marginBottom: 10,
                      lineHeight: 1.4,
                    }}
                  >
                    {p.name}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div>
                      <span className="price-new">{p.price}</span>
                      {p.oldPrice && (
                        <span className="price-old">{p.oldPrice}</span>
                      )}
                    </div>
                    <button
                      className="btn-green"
                      style={{ padding: "8px 16px", fontSize: 13 }}
                      onClick={() => addToCart(p.name)}
                    >
                      + কার্ট
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section
        style={{ background: colors.light, padding: "72px 5%" }}
        id="services"
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: 52 }}>
            <span className="s-label">আমাদের সেবা</span>
            <h2 className="s-title" style={{ margin: "0 auto 14px" }}>
              স্বাস্থ্যসেবায় আমরা সবার আগে
            </h2>
            <p className="s-sub" style={{ margin: "0 auto" }}>
              শুধু ওষুধ বিক্রি নয় — আপনার সুস্বাস্থ্য নিশ্চিত করাই আমাদের
              লক্ষ্য।
            </p>
          </AnimSection>
          <AnimSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4,1fr)",
                gap: 22,
              }}
              className="grid-4 stagger"
            >
              {CONFIG.services.map((s, i) => (
                <div key={i} className="serv-card">
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: 18,
                      background: `linear-gradient(135deg, ${colors.primary}15, ${colors.accent}20)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 28,
                      marginBottom: 18,
                    }}
                  >
                    {s.icon}
                  </div>
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: 16,
                      color: colors.text,
                      marginBottom: 10,
                      lineHeight: 1.3,
                    }}
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{
                      color: colors.muted,
                      fontSize: 13.5,
                      lineHeight: 1.75,
                      marginBottom: 20,
                    }}
                  >
                    {s.desc}
                  </p>
                  <button
                    className="btn-outline"
                    style={{ fontSize: 13, padding: "9px 18px" }}
                    onClick={() => goto("contact")}
                  >
                    {s.cta} →
                  </button>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section
        style={{
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`,
          padding: "64px 5%",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "-40px",
            right: "-40px",
            width: 280,
            height: 280,
            borderRadius: "50%",
            background: `${colors.accent}12`,
            pointerEvents: "none",
          }}
        ></div>
        <AnimSection>
          <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🚚</div>
            <h2
              style={{
                fontFamily: "'DM Serif Display', serif",
                fontSize: "clamp(24px, 3.5vw, 38px)",
                color: "#fff",
                marginBottom: 14,
              }}
            >
              প্রেসক্রিপশন পাঠালেই ৩০ মিনিটে ডেলিভারি!
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,.72)",
                fontSize: 15,
                lineHeight: 1.8,
                marginBottom: 32,
              }}
            >
              ঢাকার যেকোনো এলাকায় জরুরি ওষুধ পৌঁছে দিই। রাত ১১টা পর্যন্ত
              সার্ভিস চালু।
            </p>
            <div
              style={{
                display: "flex",
                gap: 14,
                justifyContent: "center",
                flexWrap: "wrap",
              }}
            >
              <button
                className="btn-green"
                style={{ fontSize: 16, padding: "14px 32px" }}
                onClick={() => goto("contact")}
              >
                📱 WhatsApp করুন
              </button>
              <button className="btn-ghost" onClick={() => goto("contact")}>
                📞 {CONFIG.phone}
              </button>
            </div>
          </div>
        </AnimSection>
      </section>

      {/* ── PHARMACISTS ── */}
      <section
        style={{ background: colors.white, padding: "72px 5%" }}
        id="pharmacists"
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: 52 }}>
            <span className="s-label">আমাদের টিম</span>
            <h2 className="s-title" style={{ margin: "0 auto 14px" }}>
              অভিজ্ঞ ফার্মাসিস্টবৃন্দ
            </h2>
            <p className="s-sub" style={{ margin: "0 auto" }}>
              রেজিস্টার্ড ফার্মাসিস্টের তত্ত্বাবধানে প্রতিটি ওষুধ বিতরণ করা হয়।
            </p>
          </AnimSection>
          <AnimSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3,1fr)",
                gap: 28,
              }}
              className="grid-3 stagger"
            >
              {CONFIG.pharmacists.map((ph, i) => (
                <div
                  key={i}
                  className="card"
                  style={{ padding: "36px 28px", textAlign: "center" }}
                >
                  <div
                    style={{
                      width: 86,
                      height: 86,
                      borderRadius: "50%",
                      background: `linear-gradient(135deg, ${ph.color}, ${ph.color}cc)`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      margin: "0 auto 20px",
                      fontSize: 26,
                      fontWeight: 800,
                      color: "#fff",
                      boxShadow: `0 8px 24px ${ph.color}44`,
                    }}
                  >
                    {ph.initials}
                  </div>
                  <h3
                    style={{
                      fontWeight: 700,
                      fontSize: 18,
                      color: colors.text,
                      marginBottom: 6,
                    }}
                  >
                    {ph.name}
                  </h3>
                  <div
                    style={{
                      fontSize: 12,
                      color: colors.accent,
                      fontWeight: 600,
                      marginBottom: 8,
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                    }}
                  >
                    {ph.degree}
                  </div>
                  <div
                    style={{
                      display: "inline-block",
                      background: colors.accentSoft,
                      color: colors.accent,
                      borderRadius: 20,
                      padding: "4px 14px",
                      fontSize: 12,
                      fontWeight: 600,
                      marginBottom: 10,
                    }}
                  >
                    {ph.spec}
                  </div>
                  <div style={{ color: colors.muted, fontSize: 13 }}>
                    {ph.exp}
                  </div>
                </div>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section
        style={{ background: colors.light, padding: "72px 5%" }}
        id="reviews"
      >
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <AnimSection>
            <span className="s-label">গ্রাহকদের মতামত</span>
            <h2 className="s-title" style={{ margin: "0 auto 48px" }}>
              আমাদের গ্রাহকরা যা বলেন
            </h2>
          </AnimSection>
          <AnimSection>
            <div
              style={{
                background: colors.white,
                borderRadius: 28,
                padding: "44px 48px",
                border: `1.5px solid ${colors.accentSoft}`,
                boxShadow: "0 16px 48px rgba(11,77,59,.09)",
                transition: "all .4s",
              }}
            >
              <Stars n={CONFIG.reviews[activeReview].stars} />
              <p
                style={{
                  fontSize: "clamp(15px, 1.8vw, 19px)",
                  color: colors.text,
                  lineHeight: 1.9,
                  margin: "20px 0 28px",
                  fontStyle: "italic",
                }}
              >
                "{CONFIG.reviews[activeReview].text}"
              </p>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 14,
                }}
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 14,
                  }}
                >
                  {CONFIG.reviews[activeReview].name.charAt(0)}
                </div>
                <div style={{ textAlign: "left" }}>
                  <div
                    style={{
                      fontWeight: 700,
                      color: colors.text,
                      fontSize: 15,
                    }}
                  >
                    {CONFIG.reviews[activeReview].name}
                  </div>
                  <div style={{ color: colors.muted, fontSize: 12 }}>
                    📍 {CONFIG.reviews[activeReview].loc} •{" "}
                    {CONFIG.reviews[activeReview].date}
                  </div>
                </div>
              </div>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: 10,
                marginTop: 24,
              }}
            >
              {CONFIG.reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveReview(i)}
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    border: "none",
                    cursor: "pointer",
                    background: i === activeReview ? colors.accent : "#cce3d8",
                    transform: i === activeReview ? "scale(1.3)" : "scale(1)",
                    transition: "all .3s",
                  }}
                ></button>
              ))}
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── BRANDS ── */}
      <section
        style={{
          background: colors.white,
          padding: "48px 5%",
          borderTop: `1px solid ${colors.accentSoft}`,
        }}
      >
        <AnimSection style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 28 }}>
            <span className="s-label">আমাদের ব্র্যান্ড পার্টনার</span>
          </div>
          <div
            style={{
              display: "flex",
              gap: 20,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {CONFIG.brands.map((b, i) => (
              <div
                key={i}
                style={{
                  padding: "12px 24px",
                  background: colors.light,
                  borderRadius: 50,
                  border: `1.5px solid ${colors.accentSoft}`,
                  fontWeight: 700,
                  color: colors.primary,
                  fontSize: 14,
                  transition: "all .25s",
                  cursor: "pointer",
                }}
                onMouseOver={(e) => {
                  e.currentTarget.style.background = colors.accentSoft;
                  e.currentTarget.style.color = colors.accent;
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.background = colors.light;
                  e.currentTarget.style.color = colors.primary;
                }}
              >
                {b}
              </div>
            ))}
          </div>
        </AnimSection>
      </section>

      {/* ── CONTACT ── */}
      <section
        style={{ background: colors.light, padding: "72px 5%" }}
        id="contact"
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <AnimSection style={{ textAlign: "center", marginBottom: 52 }}>
            <span className="s-label">যোগাযোগ</span>
            <h2 className="s-title" style={{ margin: "0 auto 14px" }}>
              আজই আমাদের সাথে কথা বলুন
            </h2>
            <p className="s-sub" style={{ margin: "0 auto" }}>
              অর্ডার দিন, পরামর্শ নিন বা যেকোনো প্রশ্ন করুন।
            </p>
          </AnimSection>
          <AnimSection>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 40,
              }}
              className="grid-2"
            >
              {/* Form */}
              <div
                style={{
                  background: colors.white,
                  borderRadius: 24,
                  padding: "40px 36px",
                  border: `1.5px solid ${colors.accentSoft}`,
                  boxShadow: "0 8px 32px rgba(11,77,59,.07)",
                }}
              >
                {!formSent ? (
                  <>
                    <h3
                      style={{
                        fontFamily: "'DM Serif Display', serif",
                        fontSize: 22,
                        color: colors.text,
                        marginBottom: 8,
                      }}
                    >
                      ওষুধ অর্ডার করুন
                    </h3>
                    <p
                      style={{
                        color: colors.muted,
                        fontSize: 13,
                        marginBottom: 24,
                      }}
                    >
                      ফর্ম পূরণ করুন — আমরা ৩০ মিনিটে ডেলিভারি দেব।
                    </p>
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <input
                        className="form-input"
                        placeholder="আপনার নাম"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                      <input
                        className="form-input"
                        placeholder="মোবাইল নম্বর"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                      <textarea
                        className="form-input"
                        placeholder="ওষুধের নাম / প্রেসক্রিপশন বিবরণ / আপনার সমস্যা লিখুন..."
                        value={formData.issue}
                        onChange={(e) =>
                          setFormData({ ...formData, issue: e.target.value })
                        }
                      ></textarea>
                    </div>
                    <button
                      className="btn-green"
                      style={{
                        width: "100%",
                        marginTop: 20,
                        padding: 15,
                        fontSize: 15,
                      }}
                      onClick={() => setFormSent(true)}
                    >
                      🚚 অর্ডার কনফার্ম করুন
                    </button>
                    <p
                      style={{
                        textAlign: "center",
                        color: colors.muted,
                        fontSize: 12,
                        marginTop: 12,
                      }}
                    >
                      ✅ বিনামূল্যে পরামর্শ • ৩০ মিনিটে ডেলিভারি
                    </p>
                  </>
                ) : (
                  <div style={{ textAlign: "center", padding: "48px 0" }}>
                    <div style={{ fontSize: 56, marginBottom: 14 }}>✅</div>
                    <h3
                      style={{
                        fontFamily: "'DM Serif Display', serif",
                        color: colors.primary,
                        fontSize: 22,
                        marginBottom: 10,
                      }}
                    >
                      অর্ডার পেয়েছি!
                    </h3>
                    <p style={{ color: colors.muted, lineHeight: 1.8 }}>
                      আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব। ধন্যবাদ!
                    </p>
                    <button
                      className="btn-outline"
                      style={{ marginTop: 20 }}
                      onClick={() => setFormSent(false)}
                    >
                      আবার অর্ডার করুন
                    </button>
                  </div>
                )}
              </div>

              {/* Info */}
              <div
                style={{ display: "flex", flexDirection: "column", gap: 18 }}
              >
                {[
                  {
                    icon: "📞",
                    label: "ফোন",
                    val: CONFIG.phone,
                    sub: CONFIG.phone2,
                    hint: "সাতদিন খোলা",
                  },
                  {
                    icon: "💬",
                    label: "WhatsApp",
                    val: CONFIG.whatsapp,
                    hint: "প্রেসক্রিপশন পাঠান",
                  },
                  {
                    icon: "📧",
                    label: "ইমেইল",
                    val: CONFIG.email,
                    hint: "২৪ ঘণ্টায় জবাব",
                  },
                  {
                    icon: "📍",
                    label: "ঠিকানা",
                    val: CONFIG.address,
                    hint: CONFIG.hours,
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 16,
                      background: colors.white,
                      borderRadius: 16,
                      padding: "18px 20px",
                      border: `1.5px solid ${colors.accentSoft}`,
                      transition: "all .25s",
                    }}
                    onMouseOver={(e) => {
                      e.currentTarget.style.borderColor = `${colors.accent}66`;
                      e.currentTarget.style.transform = "translateX(4px)";
                    }}
                    onMouseOut={(e) => {
                      e.currentTarget.style.borderColor = colors.accentSoft;
                      e.currentTarget.style.transform = "translateX(0)";
                    }}
                  >
                    <div
                      style={{
                        width: 48,
                        height: 48,
                        borderRadius: 14,
                        background: colors.accentSoft,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 20,
                        flexShrink: 0,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div
                        style={{
                          color: colors.muted,
                          fontSize: 11,
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: 1,
                        }}
                      >
                        {item.label}
                      </div>
                      <div
                        style={{
                          color: colors.text,
                          fontWeight: 700,
                          fontSize: 14,
                          marginTop: 2,
                        }}
                      >
                        {item.val}
                      </div>
                      {item.sub && (
                        <div
                          style={{
                            color: colors.accent,
                            fontWeight: 600,
                            fontSize: 13,
                          }}
                        >
                          {item.sub}
                        </div>
                      )}
                      <div
                        style={{
                          color: colors.muted,
                          fontSize: 11,
                          marginTop: 1,
                        }}
                      >
                        {item.hint}
                      </div>
                    </div>
                  </div>
                ))}
                {/* Emergency box */}
                <div
                  style={{
                    background: `linear-gradient(135deg, ${colors.primary}, ${colors.primaryLight})`,
                    borderRadius: 18,
                    padding: "22px 24px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      color: colors.gold,
                      fontSize: 13,
                      fontWeight: 700,
                      marginBottom: 6,
                    }}
                  >
                    🚨 জরুরি সেবা ২৪/৭
                  </div>
                  <div
                    style={{
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 17,
                      marginBottom: 6,
                    }}
                  >
                    রাতের ওষুধেও আমরা আছি
                  </div>
                  <div
                    style={{
                      color: "rgba(255,255,255,.65)",
                      fontSize: 12,
                      marginBottom: 14,
                    }}
                  >
                    রাত ১১টা পর্যন্ত ডেলিভারি সার্ভিস চালু
                  </div>
                  <button
                    className="btn-green"
                    style={{ width: "100%", padding: 12 }}
                    onClick={() => goto("contact")}
                  >
                    📞 এখনই কল করুন
                  </button>
                </div>
              </div>
            </div>
          </AnimSection>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ background: colors.dark, padding: "60px 5% 28px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr 1fr 1fr",
              gap: 40,
              marginBottom: 48,
              paddingBottom: 40,
              borderBottom: "1px solid rgba(255,255,255,.08)",
            }}
            className="grid-4"
          >
            {/* Brand */}
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  marginBottom: 16,
                }}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                  }}
                >
                  {CONFIG.logo}
                </div>
                <span
                  style={{
                    fontFamily: "'DM Serif Display', serif",
                    fontSize: 18,
                    color: "#fff",
                  }}
                >
                  {CONFIG.name}
                </span>
              </div>
              <p
                style={{
                  color: "rgba(255,255,255,.5)",
                  fontSize: 13,
                  lineHeight: 1.85,
                  marginBottom: 20,
                }}
              >
                {CONFIG.license}
                <br />
                প্রামাণিক ওষুধ, বিশেষজ্ঞ পরামর্শ ও দ্রুত ডেলিভারি — আমাদের
                প্রতিশ্রুতি।
              </p>
              <div style={{ display: "flex", gap: 10 }}>
                {["📘", "📸", "▶️", "💬"].map((ic, i) => (
                  <div
                    key={i}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9,
                      background: "rgba(255,255,255,.07)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      fontSize: 14,
                      transition: "background .2s",
                    }}
                    onMouseOver={(e) =>
                      (e.currentTarget.style.background = colors.accent)
                    }
                    onMouseOut={(e) =>
                      (e.currentTarget.style.background =
                        "rgba(255,255,255,.07)")
                    }
                  >
                    {ic}
                  </div>
                ))}
              </div>
            </div>

            {[
              {
                title: "পণ্যসমূহ",
                links: [
                  "প্রেসক্রিপশন ওষুধ",
                  "ওটিসি ওষুধ",
                  "হার্বাল পণ্য",
                  "শিশু স্বাস্থ্য",
                  "স্কিন কেয়ার",
                ],
              },
              {
                title: "সেবা",
                links: [
                  "হোম ডেলিভারি",
                  "ফার্মাসিস্ট পরামর্শ",
                  "প্রেসক্রিপশন সেভ",
                  "ডায়াগনস্টিক",
                  "ইন্স্যুরেন্স",
                ],
              },
              {
                title: "তথ্য",
                links: [
                  CONFIG.address,
                  CONFIG.phone,
                  CONFIG.email,
                  CONFIG.hours,
                  "গোপনীয়তা নীতি",
                ],
              },
            ].map((col, i) => (
              <div key={i}>
                <h4
                  style={{
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 15,
                    marginBottom: 18,
                  }}
                >
                  {col.title}
                </h4>
                <ul
                  style={{
                    listStyle: "none",
                    display: "flex",
                    flexDirection: "column",
                    gap: 9,
                  }}
                >
                  {col.links.map((l, j) => (
                    <li
                      key={j}
                      style={{
                        color: "rgba(255,255,255,.47)",
                        fontSize: 13,
                        cursor: "pointer",
                        transition: "color .2s",
                      }}
                      onMouseOver={(e) =>
                        (e.target.style.color = colors.accent)
                      }
                      onMouseOut={(e) =>
                        (e.target.style.color = "rgba(255,255,255,.47)")
                      }
                    >
                      {l}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 12,
            }}
          >
            <p style={{ color: "rgba(255,255,255,.3)", fontSize: 12 }}>
              © {new Date().getFullYear()} {CONFIG.name}. সকল স্বত্ব সংরক্ষিত।
            </p>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
              {["ড্রাগ লাইসেন্সপ্রাপ্ত", "DGDA অনুমোদিত", "১০০% অরিজিনাল"].map(
                (t, i) => (
                  <span
                    key={i}
                    style={{
                      background: "rgba(39,174,122,.12)",
                      color: colors.accent,
                      fontSize: 11,
                      fontWeight: 600,
                      padding: "4px 12px",
                      borderRadius: 20,
                    }}
                  >
                    ✓ {t}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

import { useState, useEffect, useRef } from "react";
import {
  BarChart2, TrendingUp, Users, Link2, DollarSign, Eye, Heart, MessageCircle,
  Plus, RefreshCw, LogOut, Menu, X, ChevronRight, ChevronLeft, Star, Share2,
  Award, CheckCircle, Bell, Search, Settings, Home, Briefcase, Video,
  BookOpen, ExternalLink, ArrowUpRight, Send, Filter, FileText, Zap,
  TrendingDown, Clock, AlertCircle, CheckSquare, Mail, Inbox, ChevronDown,
  BarChart, PieChart, Activity, Target, Shield, Sparkles, SlidersHorizontal,
  MessageSquare, FileCheck, UserCheck, Hash, Globe, Percent, ThumbsUp
} from "lucide-react";

// ─── Seed Data ───────────────────────────────────────────────────────────────
const SEED_CAMPAIGNS = [
  { id: 1, brand: "Nike Türkiye", title: "Yaz Koleksiyonu Tanıtımı", platform: "Instagram", budget: 15000, brief: "Yeni Yaz 2025 spor giyim koleksiyonunu tanıtacak, enerjik ve dinamik içerik üretimi beklenmektedir.", category: "Spor & Moda", deadline: "15 Ağu 2025", status: "active", applicants: 12 },
  { id: 2, brand: "Migros", title: "Sağlıklı Yaşam Serisi", platform: "TikTok", budget: 8500, brief: "Organik ürünler ve sağlıklı tarif videoları, mutfak içerikleri. GenZ ve Millennial hedef kitle.", category: "Gıda & Yaşam", deadline: "20 Tem 2025", status: "active", applicants: 7 },
  { id: 3, brand: "Garanti BBVA", title: "Dijital Bankacılık Farkındalık", platform: "Instagram", budget: 22000, brief: "GenZ hedef kitleye yönelik dijital bankacılık avantajlarını anlatan yaratıcı, özgün içerik.", category: "Finans & Teknoloji", deadline: "30 Tem 2025", status: "active", applicants: 19 },
  { id: 4, brand: "Türk Telekom", title: "5G Gençlik Kampanyası", platform: "TikTok", budget: 18000, brief: "5G teknolojisinin gençlerin hayatına kattığı yenilikleri eğlenceli ve viral bir dille anlat.", category: "Teknoloji", deadline: "10 Ağu 2025", status: "active", applicants: 31 },
  { id: 5, brand: "Hepsiburada", title: "Back-to-School Serisi", platform: "Instagram", budget: 12000, brief: "Okul dönemi alışveriş içerikleri, ürün tanıtımları ve indirim duyuruları.", category: "E-Ticaret", deadline: "1 Eyl 2025", status: "active", applicants: 5 },
];

const SEED_INFLUENCERS = [
  { id: 1, name: "Elif Yılmaz", handle: "@elifylmz", followers: 1200000, category: "Yaşam Tarzı", avatar: "EY", score: 94, engRate: 7.2, avgViews: 890000, location: "İstanbul", verified: true },
  { id: 2, name: "Burak Doğan", handle: "@burakdogan", followers: 890000, category: "Teknoloji", avatar: "BD", score: 87, engRate: 6.1, avgViews: 540000, location: "Ankara", verified: true },
  { id: 3, name: "Selin Kaya", handle: "@selinkaya", followers: 2100000, category: "Moda", avatar: "SK", score: 98, engRate: 8.5, avgViews: 1600000, location: "İstanbul", verified: true },
  { id: 4, name: "Mert Arslan", handle: "@mertarslan", followers: 445000, category: "Spor", avatar: "MA", score: 79, engRate: 9.1, avgViews: 310000, location: "İzmir", verified: false },
];

const SEED_VIDEOS = [
  { id: 1, influencer: "Elif Yılmaz", link: "https://www.instagram.com/p/abc123", views: 1240000, likes: 89000, comments: 3400, budget: 12000, platform: "Instagram" },
  { id: 2, influencer: "Burak Doğan", link: "https://www.tiktok.com/@burak/video/111", views: 870000, likes: 54000, comments: 2100, budget: 8000, platform: "TikTok" },
  { id: 3, influencer: "Selin Kaya", link: "https://www.instagram.com/p/xyz456", views: 2100000, likes: 178000, comments: 9200, budget: 20000, platform: "Instagram" },
  { id: 4, influencer: "Mert Arslan", link: "https://www.tiktok.com/@mert/video/222", views: 330000, likes: 28000, comments: 890, budget: 5000, platform: "TikTok" },
  { id: 5, influencer: "Elif Yılmaz", link: "https://www.instagram.com/p/def789", views: 980000, likes: 71000, comments: 2800, budget: 10000, platform: "Instagram" },
  { id: 6, influencer: "Selin Kaya", link: "https://www.tiktok.com/@selin/video/333", views: 1560000, likes: 120000, comments: 6700, budget: 15000, platform: "TikTok" },
  { id: 7, influencer: "Burak Doğan", link: "https://www.instagram.com/p/ghi012", views: 445000, likes: 32000, comments: 1100, budget: 6000, platform: "Instagram" },
  { id: 8, influencer: "Mert Arslan", link: "https://www.instagram.com/p/jkl345", views: 210000, likes: 18000, comments: 540, budget: 3500, platform: "Instagram" },
];

const SEED_MESSAGES = [
  { id: 1, from: "Nike Türkiye", fromRole: "brand", avatar: "NT", text: "Merhaba! Yaz koleksiyonu kampanyamız için profilinizi inceledik, çok beğendik. İş birliği yapmak ister misiniz?", time: "10:32", read: false },
  { id: 2, from: "Garanti BBVA", fromRole: "brand", avatar: "GB", text: "Dijital bankacılık projemiz için teklif hazırladık. Uygun olduğunuzda görüşebilir miyiz?", time: "Dün", read: false },
  { id: 3, from: "Hepsiburada", fromRole: "brand", avatar: "HB", text: "Back-to-School serimiz için sizi düşünüyoruz. Brief paylaşabiliriz.", time: "Pazartesi", read: true },
];

const SEED_NOTIFICATIONS = [
  { id: 1, type: "offer", text: "Nike Türkiye size teklif gönderdi", time: "5 dk önce", read: false, icon: "💼" },
  { id: 2, type: "match", text: "Profiliniz 3 yeni kampanya ile eşleşti", time: "1 saat önce", read: false, icon: "✨" },
  { id: 3, type: "contract", text: "Garanti BBVA sözleşmesi onay bekliyor", time: "3 saat önce", read: false, icon: "📄" },
  { id: 4, type: "payment", text: "Migros kampanyası ödemesi onaylandı", time: "Dün", read: true, icon: "💰" },
  { id: 5, type: "view", text: "Videolarınız bugün 45K yeni izlenme aldı", time: "Dün", read: true, icon: "📈" },
];

const SEED_CONTRACTS = [
  { id: 1, brand: "Nike Türkiye", campaign: "Yaz Koleksiyonu", amount: 15000, status: "pending", date: "10 Tem 2025", deliverables: "3 Reels + 5 Story" },
  { id: 2, brand: "Migros", campaign: "Sağlıklı Yaşam", amount: 8500, status: "signed", date: "5 Tem 2025", deliverables: "2 TikTok + 3 Story" },
  { id: 3, brand: "Garanti BBVA", campaign: "Dijital Bankacılık", amount: 22000, status: "negotiating", date: "12 Tem 2025", deliverables: "4 Reels + 2 IGTV" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────
const fmt = n => n >= 1000000 ? (n/1000000).toFixed(1)+"M" : n >= 1000 ? (n/1000).toFixed(0)+"K" : n;
const fmtFull = n => n.toLocaleString("tr-TR");
const eng = (v,l,c) => (((l+c)/v)*100).toFixed(2);
const bib = (b,v) => ((b/v)*1000).toFixed(2);
const badge = v => v>=1000000 ? { label:"🥇 Altın Rozet", color:"text-yellow-600 bg-yellow-50 border-yellow-200" }
  : v>=100000 ? { label:"🥈 Gümüş Rozet", color:"text-slate-600 bg-slate-100 border-slate-200" } : null;

const scoreColor = s => s>=90 ? "text-emerald-600 bg-emerald-50" : s>=75 ? "text-indigo-600 bg-indigo-50" : "text-amber-600 bg-amber-50";

// ─── Components ──────────────────────────────────────────────────────────────
function StatCard({ icon: Icon, label, value, sub, color="indigo", trend }) {
  const c = { indigo:"bg-indigo-50 text-indigo-500", violet:"bg-violet-50 text-violet-500", emerald:"bg-emerald-50 text-emerald-500", amber:"bg-amber-50 text-amber-500", rose:"bg-rose-50 text-rose-500" };
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-3">
        <div className={`w-9 h-9 ${c[color]} rounded-xl flex items-center justify-center`}><Icon size={17}/></div>
        {trend !== undefined && (
          <span className={`text-xs font-semibold flex items-center gap-0.5 ${trend>=0?"text-emerald-600":"text-rose-500"}`}>
            {trend>=0 ? <ArrowUpRight size={11}/> : <TrendingDown size={11}/>}{Math.abs(trend)}%
          </span>
        )}
      </div>
      <p className="text-slate-400 text-xs font-medium mb-0.5">{label}</p>
      <p className="text-slate-800 text-xl font-bold">{value}</p>
      {sub && <p className="text-slate-400 text-xs mt-0.5">{sub}</p>}
    </div>
  );
}

function Tag({ children, color="slate" }) {
  const c = { slate:"bg-slate-100 text-slate-600", indigo:"bg-indigo-50 text-indigo-600", emerald:"bg-emerald-50 text-emerald-600", amber:"bg-amber-50 text-amber-600", rose:"bg-rose-50 text-rose-600", violet:"bg-violet-50 text-violet-600", pink:"bg-pink-50 text-pink-600" };
  return <span className={`text-xs px-2 py-0.5 rounded-full font-semibold ${c[color]}`}>{children}</span>;
}

// ─── LINE CHART (SVG) ─────────────────────────────────────────────────────────
function LineChart({ data, color="#6366f1" }) {
  const w=300, h=80, pad=8;
  const max=Math.max(...data), min=Math.min(...data);
  const pts = data.map((v,i)=>{
    const x = pad + (i/(data.length-1))*(w-2*pad);
    const y = pad + (1-(v-min)/(max-min||1))*(h-2*pad);
    return `${x},${y}`;
  });
  const area = `M${pts[0]} L${pts.join(" L")} L${300-pad},${h-pad} L${pad},${h-pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.25"/><stop offset="100%" stopColor={color} stopOpacity="0"/></linearGradient></defs>
      <path d={area} fill="url(#lg)"/>
      <polyline points={pts.join(" ")} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((pt,i)=>{const[x,y]=pt.split(",");return <circle key={i} cx={x} cy={y} r="3" fill={color} stroke="white" strokeWidth="1.5"/>;})}
    </svg>
  );
}

function BarChartSVG({ items }) {
  const max = Math.max(...items.map(i=>i.value));
  const colors = ["#6366f1","#8b5cf6","#06b6d4","#10b981","#f59e0b"];
  return (
    <div className="flex items-end gap-2 h-32 pt-4">
      {items.map((item,i)=>{
        const pct = (item.value/max)*100;
        return (
          <div key={i} className="flex flex-col items-center flex-1 gap-1">
            <span className="text-xs text-slate-500 font-medium">{fmt(item.value)}</span>
            <div className="w-full rounded-t-lg transition-all duration-500" style={{height:`${pct*0.85}%`, minHeight:4, backgroundColor:colors[i%colors.length]}}/>
            <span className="text-xs text-slate-400 text-center leading-tight truncate w-full text-center">{item.label}</span>
          </div>
        );
      })}
    </div>
  );
}

// ─── AUTH ─────────────────────────────────────────────────────────────────────
function AuthPage({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState(null);
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-2">
            <div className="w-9 h-9 bg-indigo-500 rounded-xl flex items-center justify-center"><BarChart2 size={20} className="text-white"/></div>
            <span className="text-2xl font-bold text-white">InfMetrics</span>
          </div>
          <p className="text-slate-400 text-sm">Influencer Pazarlama Yönetim Platformu</p>
        </div>
        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl">
          <div className="flex bg-white/5 rounded-xl p-1 mb-5">
            {["login","register"].map(m=>(
              <button key={m} onClick={()=>setMode(m)} className={`flex-1 py-2 text-sm font-medium rounded-lg transition-all ${mode===m?"bg-indigo-600 text-white shadow":"text-slate-400 hover:text-white"}`}>
                {m==="login"?"Giriş Yap":"Kayıt Ol"}
              </button>
            ))}
          </div>
          {mode==="register" && (
            <div className="mb-5">
              <p className="text-slate-300 text-xs mb-3 font-semibold uppercase tracking-wider">Hesap Türü</p>
              <div className="grid grid-cols-2 gap-3">
                {[{key:"brand",icon:Briefcase,label:"Marka",sub:"Şirket / Ajans"},{key:"influencer",icon:Video,label:"İçerik Üretici",sub:"Influencer / Creator"}].map(({key,icon:Icon,label,sub})=>(
                  <button key={key} onClick={()=>setRole(key)} className={`p-4 rounded-xl border-2 text-left transition-all ${role===key?"border-indigo-500 bg-indigo-500/20":"border-white/10 bg-white/5 hover:border-white/25"}`}>
                    <Icon size={20} className={role===key?"text-indigo-400":"text-slate-400"}/>
                    <p className="text-white font-semibold text-sm mt-2">{label}</p>
                    <p className="text-slate-400 text-xs">{sub}</p>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="space-y-3 mb-4">
            {mode==="register" && <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500" placeholder="Ad Soyad / Şirket"/>}
            <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500" placeholder="E-posta" type="email"/>
            <input className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500" placeholder="Şifre" type="password"/>
          </div>
          <button onClick={()=>onLogin(role||"brand")} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-semibold py-3 rounded-xl text-sm mb-5 transition-all">
            {mode==="login"?"Giriş Yap":"Hesap Oluştur"}
          </button>
          <div className="border-t border-white/10 pt-5">
            <p className="text-slate-500 text-xs text-center mb-3">⚡ Hızlı Demo Girişi</p>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={()=>onLogin("brand")} className="bg-indigo-600/30 hover:bg-indigo-600/50 border border-indigo-500/40 text-indigo-300 text-xs font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5"><Briefcase size={13}/>Marka Paneli</button>
              <button onClick={()=>onLogin("influencer")} className="bg-violet-600/30 hover:bg-violet-600/50 border border-violet-500/40 text-violet-300 text-xs font-semibold py-2.5 rounded-xl flex items-center justify-center gap-1.5"><Video size={13}/>İçerik Üretici</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── SIDEBAR ──────────────────────────────────────────────────────────────────
function Sidebar({ role, active, setActive, collapsed, setCollapsed, onLogout, notifCount, msgCount }) {
  const brandNav = [
    {key:"dashboard",icon:Home,label:"Genel Bakış"},
    {key:"campaigns",icon:Briefcase,label:"Kampanyalar"},
    {key:"analytics",icon:BarChart2,label:"Performans"},
    {key:"influencers",icon:Users,label:"Influencer Keşfet"},
    {key:"messages",icon:MessageSquare,label:"Mesajlar",badge:msgCount},
    {key:"contracts",icon:FileText,label:"Sözleşmeler"},
  ];
  const infNav = [
    {key:"dashboard",icon:Home,label:"Genel Bakış"},
    {key:"jobs",icon:BookOpen,label:"İlan Havuzu"},
    {key:"portfolio",icon:Video,label:"Portfolyo & Analiz"},
    {key:"messages",icon:MessageSquare,label:"Mesajlar",badge:msgCount},
    {key:"contracts",icon:FileText,label:"Teklifler & Sözleşme"},
    {key:"notifications",icon:Bell,label:"Bildirimler",badge:notifCount},
  ];
  const nav = role==="brand" ? brandNav : infNav;

  return (
    <div className={`flex flex-col bg-slate-900 border-r border-slate-800 h-screen transition-all duration-300 ${collapsed?"w-16":"w-56"} flex-shrink-0`}>
      <div className={`flex items-center ${collapsed?"justify-center":"px-4"} py-4 border-b border-slate-800`}>
        {!collapsed && <><div className="flex items-center gap-2 flex-1"><div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center"><BarChart2 size={14} className="text-white"/></div><span className="font-bold text-white text-sm">InfMetrics</span></div><button onClick={()=>setCollapsed(true)} className="text-slate-500 hover:text-white"><ChevronLeft size={15}/></button></>}
        {collapsed && <div className="w-7 h-7 bg-indigo-500 rounded-lg flex items-center justify-center"><BarChart2 size={14} className="text-white"/></div>}
      </div>
      {collapsed && <div className="flex justify-center py-2 border-b border-slate-800"><button onClick={()=>setCollapsed(false)} className="text-slate-500 hover:text-white"><ChevronRight size={15}/></button></div>}
      {!collapsed && (
        <div className="mx-3 mt-3 mb-1 px-3 py-2 bg-indigo-600/20 rounded-xl border border-indigo-500/20">
          <p className="text-indigo-400 text-xs font-semibold">{role==="brand"?"🏢 Marka Hesabı":"🎬 İçerik Üretici"}</p>
          <p className="text-slate-500 text-xs mt-0.5">{role==="brand"?"demo.marka@infmetrics.io":"demo.creator@infmetrics.io"}</p>
        </div>
      )}
      <nav className="flex-1 px-2 py-2 space-y-0.5 overflow-y-auto">
        {nav.map(({key,icon:Icon,label,badge:b})=>(
          <button key={key} onClick={()=>setActive(key)} className={`w-full flex items-center ${collapsed?"justify-center":"px-3"} py-2.5 rounded-xl text-sm font-medium transition-all relative ${active===key?"bg-indigo-600 text-white":"text-slate-400 hover:bg-slate-800 hover:text-white"}`}>
            <Icon size={16} className="flex-shrink-0"/>
            {!collapsed && <span className="ml-2.5 flex-1 text-left">{label}</span>}
            {!collapsed && b>0 && <span className="bg-rose-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">{b}</span>}
            {collapsed && b>0 && <span className="absolute top-1 right-1 bg-rose-500 w-2 h-2 rounded-full"/>}
          </button>
        ))}
      </nav>
      <div className="p-2 border-t border-slate-800">
        <button onClick={onLogout} className={`w-full flex items-center ${collapsed?"justify-center":"px-3"} py-2.5 rounded-xl text-sm text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all`}>
          <LogOut size={16}/>{!collapsed && <span className="ml-2.5">Çıkış Yap</span>}
        </button>
      </div>
    </div>
  );
}

// ─── MESSAGES ────────────────────────────────────────────────────────────────
function MessagesPanel({ role }) {
  const [selected, setSelected] = useState(SEED_MESSAGES[0]);
  const [threads, setThreads] = useState(SEED_MESSAGES);
  const [input, setInput] = useState("");
  const [replies, setReplies] = useState({ 1:[{from:"me",text:"Merhaba! Teklifinizi inceliyorum, detayları konuşabiliriz.",time:"10:35"}], 2:[], 3:[] });

  const send = () => {
    if(!input.trim()) return;
    setReplies(r=>({...r,[selected.id]:[...(r[selected.id]||[]),{from:"me",text:input,time:new Date().toLocaleTimeString("tr-TR",{hour:"2-digit",minute:"2-digit"})}]}));
    setInput("");
    setThreads(t=>t.map(th=>th.id===selected.id?{...th,read:true}:th));
  };

  return (
    <div className="flex gap-4 h-[calc(100vh-120px)]">
      {/* Thread list */}
      <div className="w-64 flex-shrink-0 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col">
        <div className="p-3 border-b border-slate-100">
          <p className="font-bold text-slate-700 text-sm">Mesajlar</p>
        </div>
        <div className="flex-1 overflow-y-auto">
          {threads.map(t=>(
            <button key={t.id} onClick={()=>{ setSelected(t); setThreads(ts=>ts.map(th=>th.id===t.id?{...th,read:true}:th)); }}
              className={`w-full p-3 text-left border-b border-slate-50 hover:bg-slate-50 transition-colors ${selected?.id===t.id?"bg-indigo-50":""}`}>
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">{t.avatar}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between"><p className="text-slate-700 font-semibold text-xs truncate">{t.from}</p><span className="text-slate-400 text-xs">{t.time}</span></div>
                  {!t.read && <span className="inline-block w-2 h-2 bg-indigo-500 rounded-full mt-0.5"/>}
                </div>
              </div>
              <p className="text-slate-400 text-xs truncate pl-10">{t.text}</p>
            </button>
          ))}
        </div>
        <div className="p-3 border-t border-slate-100">
          <button className="w-full bg-indigo-600 text-white text-xs font-semibold py-2 rounded-xl hover:bg-indigo-500 flex items-center justify-center gap-1.5"><Plus size={13}/>Yeni Mesaj</button>
        </div>
      </div>
      {/* Chat */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden">
        {selected ? <>
          <div className="p-4 border-b border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-sm font-bold">{selected.avatar}</div>
            <div><p className="text-slate-800 font-bold text-sm">{selected.from}</p><p className="text-emerald-500 text-xs">● Çevrimiçi</p></div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            <div className="flex gap-2">
              <div className="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">{selected.avatar}</div>
              <div className="bg-slate-100 rounded-2xl rounded-tl-sm px-4 py-2.5 max-w-xs"><p className="text-slate-700 text-sm">{selected.text}</p><p className="text-slate-400 text-xs mt-1">{selected.time}</p></div>
            </div>
            {(replies[selected.id]||[]).map((r,i)=>(
              <div key={i} className={`flex gap-2 ${r.from==="me"?"justify-end":""}`}>
                {r.from!=="me" && <div className="w-7 h-7 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 text-xs font-bold flex-shrink-0">{selected.avatar}</div>}
                <div className={`rounded-2xl px-4 py-2.5 max-w-xs ${r.from==="me"?"bg-indigo-600 rounded-tr-sm":"bg-slate-100 rounded-tl-sm"}`}>
                  <p className={`text-sm ${r.from==="me"?"text-white":"text-slate-700"}`}>{r.text}</p>
                  <p className={`text-xs mt-1 ${r.from==="me"?"text-indigo-200":"text-slate-400"}`}>{r.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-100 flex gap-2">
            <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()}
              className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-400"
              placeholder="Mesajınızı yazın..."/>
            <button onClick={send} className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl transition-all"><Send size={15}/></button>
          </div>
        </> : <div className="flex-1 flex items-center justify-center text-slate-400 text-sm">Bir konuşma seçin</div>}
      </div>
    </div>
  );
}

// ─── CONTRACTS ───────────────────────────────────────────────────────────────
function ContractsPanel({ role }) {
  const [contracts, setContracts] = useState(SEED_CONTRACTS);
  const [showNew, setShowNew] = useState(false);

  const statusMap = { pending:{ label:"Onay Bekliyor", color:"amber" }, signed:{ label:"İmzalandı", color:"emerald" }, negotiating:{ label:"Müzakerede", color:"indigo" }, rejected:{ label:"Reddedildi", color:"rose" } };

  const sign = id => setContracts(cs=>cs.map(c=>c.id===id?{...c,status:"signed"}:c));
  const reject = id => setContracts(cs=>cs.map(c=>c.id===id?{...c,status:"rejected"}:c));

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="text-slate-800 font-bold text-xl">{role==="brand"?"Sözleşmeler":"Teklifler & Sözleşmeler"}</h2><p className="text-slate-400 text-sm">{contracts.length} sözleşme</p></div>
        {role==="brand" && <button onClick={()=>setShowNew(true)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"><Plus size={15}/>Sözleşme Oluştur</button>}
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-3">
        {[{label:"Onay Bekleyen",value:contracts.filter(c=>c.status==="pending").length,color:"amber"},{label:"İmzalanan",value:contracts.filter(c=>c.status==="signed").length,color:"emerald"},{label:"Toplam Değer",value:`₺${(contracts.filter(c=>c.status==="signed").reduce((a,c)=>a+c.amount,0)/1000).toFixed(0)}K`,color:"indigo"}].map(item=>(
          <div key={item.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm text-center">
            <p className="text-slate-400 text-xs mb-1">{item.label}</p>
            <p className={`text-2xl font-bold text-${item.color}-600`}>{item.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {contracts.map(c=>{
          const st = statusMap[c.status];
          return (
            <div key={c.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Tag color={st.color}>{st.label}</Tag>
                    <span className="text-slate-400 text-xs">{c.date}</span>
                  </div>
                  <h3 className="text-slate-800 font-bold">{c.campaign}</h3>
                  <p className="text-slate-500 text-sm">{c.brand}</p>
                </div>
                <div className="text-right">
                  <p className="text-emerald-600 font-bold text-xl">₺{c.amount.toLocaleString("tr-TR")}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{c.deliverables}</p>
                </div>
              </div>
              {c.status==="pending" && role==="influencer" && (
                <div className="flex gap-2 mt-3 pt-3 border-t border-slate-50">
                  <button onClick={()=>sign(c.id)} className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold py-2 rounded-xl flex items-center justify-center gap-1.5"><CheckCircle size={14}/>İmzala & Kabul Et</button>
                  <button onClick={()=>reject(c.id)} className="flex-1 border border-slate-200 text-slate-600 text-sm font-medium py-2 rounded-xl hover:bg-slate-50">Reddet</button>
                </div>
              )}
              {c.status==="signed" && <div className="flex items-center gap-1.5 mt-2 text-emerald-600 text-xs font-semibold"><CheckCircle size={13}/>Sözleşme imzalandı</div>}
              {c.status==="negotiating" && <div className="flex items-center gap-1.5 mt-2 text-indigo-500 text-xs font-semibold"><MessageSquare size={13}/>Müzakere devam ediyor</div>}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── NOTIFICATIONS ────────────────────────────────────────────────────────────
function NotificationsPanel({ notifications, setNotifications }) {
  const markAll = () => setNotifications(ns=>ns.map(n=>({...n,read:true})));
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <h2 className="text-slate-800 font-bold text-xl">Bildirimler</h2>
        <button onClick={markAll} className="text-indigo-600 text-sm font-semibold hover:text-indigo-500">Tümünü Okundu İşaretle</button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {notifications.map((n,i)=>(
          <div key={n.id} onClick={()=>setNotifications(ns=>ns.map(x=>x.id===n.id?{...x,read:true}:x))}
            className={`flex items-start gap-4 p-4 cursor-pointer hover:bg-slate-50 transition-colors ${i>0?"border-t border-slate-50":""} ${!n.read?"bg-indigo-50/40":""}`}>
            <div className="w-10 h-10 bg-slate-100 rounded-2xl flex items-center justify-center text-lg flex-shrink-0">{n.icon}</div>
            <div className="flex-1 min-w-0">
              <p className={`text-sm ${!n.read?"text-slate-800 font-semibold":"text-slate-600"}`}>{n.text}</p>
              <p className="text-slate-400 text-xs mt-0.5">{n.time}</p>
            </div>
            {!n.read && <div className="w-2 h-2 bg-indigo-500 rounded-full mt-2 flex-shrink-0"/>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── INFLUENCER DISCOVERY (Brand) ─────────────────────────────────────────────
function InfluencerDiscovery() {
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("Tümü");
  const [filterPlatform, setFilterPlatform] = useState("Tümü");
  const [sortBy, setSortBy] = useState("score");
  const cats = ["Tümü","Moda","Teknoloji","Spor","Yaşam Tarzı"];
  const platforms = ["Tümü","Instagram","TikTok"];

  let filtered = SEED_INFLUENCERS
    .filter(i=>filterCat==="Tümü"||i.category===filterCat)
    .filter(i=>i.name.toLowerCase().includes(search.toLowerCase())||i.handle.includes(search.toLowerCase()));

  if(sortBy==="score") filtered.sort((a,b)=>b.score-a.score);
  if(sortBy==="followers") filtered.sort((a,b)=>b.followers-a.followers);
  if(sortBy==="eng") filtered.sort((a,b)=>b.engRate-a.engRate);

  return (
    <div className="space-y-5">
      <div><h2 className="text-slate-800 font-bold text-xl mb-1">Influencer Keşfet</h2><p className="text-slate-400 text-sm">AI skorlama ile en uygun influencer'ı bul</p></div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-32">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input value={search} onChange={e=>setSearch(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-indigo-400" placeholder="İsim veya @handle ara..."/>
          </div>
          <select value={filterCat} onChange={e=>setFilterCat(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-indigo-400">
            {cats.map(c=><option key={c}>{c}</option>)}
          </select>
          <select value={sortBy} onChange={e=>setSortBy(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none focus:border-indigo-400">
            <option value="score">AI Skora Göre</option>
            <option value="followers">Takipçiye Göre</option>
            <option value="eng">Etkileşime Göre</option>
          </select>
        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-4 lg:grid-cols-2">
        {filtered.map(inf=>(
          <div key={inf.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-100 to-violet-100 rounded-2xl flex items-center justify-center text-indigo-700 font-bold text-lg flex-shrink-0 relative">
                {inf.avatar}
                {inf.verified && <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center"><CheckCircle size={11} className="text-white"/></div>}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-slate-800 font-bold">{inf.name}</p>
                  <Tag color="slate">{inf.category}</Tag>
                </div>
                <p className="text-indigo-500 text-sm">{inf.handle}</p>
                <p className="text-slate-400 text-xs mt-0.5">📍 {inf.location} · {fmt(inf.followers)} takipçi</p>
              </div>
              <div className={`px-3 py-1.5 rounded-xl text-center flex-shrink-0 ${scoreColor(inf.score)}`}>
                <p className="text-xs font-semibold opacity-70">AI Skor</p>
                <p className="text-xl font-bold">{inf.score}</p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-4">
              {[{label:"Ort. İzlenme",value:fmt(inf.avgViews)},{label:"Etkileşim",value:`%${inf.engRate}`},{label:"Takipçi",value:fmt(inf.followers)}].map(s=>(
                <div key={s.label} className="bg-slate-50 rounded-xl p-2 text-center">
                  <p className="text-slate-400 text-xs">{s.label}</p>
                  <p className="text-slate-800 font-bold text-sm">{s.value}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 rounded-xl flex items-center justify-center gap-1"><Send size={11}/>Teklif Gönder</button>
              <button className="px-3 py-2 border border-slate-200 rounded-xl text-slate-600 text-xs font-medium hover:bg-slate-50">Profil</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── BRAND PANEL ─────────────────────────────────────────────────────────────
function BrandPanel({ tab }) {
  const [videos, setVideos] = useState(SEED_VIDEOS);
  const [campaigns, setCampaigns] = useState(SEED_CAMPAIGNS);
  const [scraping, setScraping] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [filterPlatform, setFilterPlatform] = useState("Tümü");

  const totalBudget = videos.reduce((a,v)=>a+v.budget,0);
  const totalViews = videos.reduce((a,v)=>a+v.views,0);
  const avgEng = (videos.reduce((a,v)=>a+parseFloat(eng(v.views,v.likes,v.comments)),0)/videos.length).toFixed(2);

  const handleScrape = () => {
    setScraping(true);
    setTimeout(()=>{
      setVideos(vs=>vs.map(v=>({...v,views:Math.round(v.views*(1+Math.random()*0.12)),likes:Math.round(v.likes*(1+Math.random()*0.08)),comments:Math.round(v.comments*(1+Math.random()*0.06))})));
      setScraping(false);
    },1500);
  };

  const filteredVideos = filterPlatform==="Tümü" ? videos : videos.filter(v=>v.platform===filterPlatform);

  if(tab==="dashboard") return (
    <div className="space-y-5">
      <div><h2 className="text-slate-800 font-bold text-xl mb-0.5">Genel Bakış</h2><p className="text-slate-400 text-sm">Tüm kampanyalarınızın anlık özeti</p></div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={DollarSign} label="Toplam Harcama" value={`₺${(totalBudget/1000).toFixed(0)}K`} color="indigo" trend={8}/>
        <StatCard icon={Link2} label="Aktif Video" value={videos.length} color="violet" trend={2}/>
        <StatCard icon={Eye} label="Toplam İzlenme" value={fmt(totalViews)} color="emerald" trend={14}/>
        <StatCard icon={TrendingUp} label="Ort. Etkileşim" value={`%${avgEng}`} color="amber" trend={3}/>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <p className="text-slate-700 font-semibold text-sm mb-1">En Çok İzlenen Videolar</p>
          <p className="text-slate-400 text-xs mb-4">Son 30 gün</p>
          <BarChartSVG items={[...videos].sort((a,b)=>b.views-a.views).slice(0,4).map(v=>({label:v.influencer.split(" ")[0],value:v.views}))}/>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <p className="text-slate-700 font-semibold text-sm mb-1">Haftalık Büyüme</p>
          <p className="text-slate-400 text-xs mb-3">İzlenme trendi</p>
          <div className="h-24"><LineChart data={[320000,450000,410000,620000,590000,780000,920000]}/></div>
          <div className="flex justify-between mt-2">
            {["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"].map(d=><span key={d} className="text-xs text-slate-400">{d}</span>)}
          </div>
        </div>
      </div>
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <p className="text-slate-700 font-semibold text-sm mb-3">Aktif Influencer'lar</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {SEED_INFLUENCERS.map(inf=>(
            <div key={inf.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
              <div className="w-9 h-9 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-xs flex-shrink-0">{inf.avatar}</div>
              <div><p className="text-slate-700 font-semibold text-xs">{inf.name}</p><p className="text-slate-400 text-xs">{fmt(inf.followers)}</p></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  if(tab==="campaigns") return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="text-slate-800 font-bold text-xl mb-1">Kampanyalar</h2><p className="text-slate-400 text-sm">{campaigns.length} aktif ilan</p></div>
        <button onClick={()=>setShowModal(true)} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"><Plus size={15}/>Yeni Kampanya</button>
      </div>
      <div className="grid gap-4">
        {campaigns.map(c=>(
          <div key={c.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0 mr-4">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Tag color={c.platform==="Instagram"?"pink":"slate"}>{c.platform}</Tag>
                  <Tag color="slate">{c.category}</Tag>
                  <Tag color="emerald">● Aktif</Tag>
                </div>
                <h3 className="text-slate-800 font-bold">{c.title}</h3>
                <p className="text-slate-500 text-sm mt-1">{c.brief}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-emerald-600 font-bold text-xl">₺{(c.budget/1000).toFixed(0)}K</p>
                <p className="text-slate-400 text-xs mt-1">📅 {c.deadline}</p>
                <p className="text-slate-400 text-xs">{c.applicants} başvurucu</p>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-md shadow-2xl">
            <div className="flex items-center justify-between mb-5"><h3 className="text-slate-800 font-bold text-lg">Yeni Kampanya</h3><button onClick={()=>setShowModal(false)} className="text-slate-400 hover:text-slate-600"><X size={20}/></button></div>
            <CampaignForm onSave={c=>{setCampaigns(cs=>[...cs,{...c,id:Date.now(),brand:"Demo Marka",status:"active",applicants:0}]);setShowModal(false);}} onCancel={()=>setShowModal(false)}/>
          </div>
        </div>
      )}
    </div>
  );

  if(tab==="analytics") return (
    <div className="space-y-5">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div><h2 className="text-slate-800 font-bold text-xl mb-1">Performans Analizi</h2><p className="text-slate-400 text-sm">{videos.length} video takip ediliyor</p></div>
        <div className="flex items-center gap-2">
          <select value={filterPlatform} onChange={e=>setFilterPlatform(e.target.value)} className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none">
            <option>Tümü</option><option>Instagram</option><option>TikTok</option>
          </select>
          <button onClick={handleScrape} disabled={scraping} className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${scraping?"bg-amber-100 text-amber-600 cursor-not-allowed":"bg-indigo-600 hover:bg-indigo-500 text-white"}`}>
            <RefreshCw size={14} className={scraping?"animate-spin":""}/>{scraping?"Scraping...":"Verileri Güncelle"}
          </button>
        </div>
      </div>
      {scraping && <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 flex items-center gap-2"><RefreshCw size={14} className="text-amber-500 animate-spin"/><p className="text-amber-700 text-sm font-medium">Instagram & TikTok verileri kazınıyor... Lütfen bekleyin.</p></div>}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[700px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>{["Influencer","Platform","Link","İzlenme","Beğeni","Yorum","Etkileşim %","BİB (₺)"].map(h=><th key={h} className="text-left px-4 py-3 text-slate-500 font-semibold whitespace-nowrap">{h}</th>)}</tr>
            </thead>
            <tbody>
              {filteredVideos.map(v=>(
                <tr key={v.id} className="border-t border-slate-50 hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-semibold text-slate-700">{v.influencer}</td>
                  <td className="px-4 py-3"><Tag color={v.platform==="Instagram"?"pink":"slate"}>{v.platform}</Tag></td>
                  <td className="px-4 py-3"><a href={v.link} target="_blank" rel="noreferrer" className="text-indigo-500 hover:text-indigo-700 flex items-center gap-1">Link<ExternalLink size={10}/></a></td>
                  <td className="px-4 py-3 font-semibold text-slate-700">{fmt(v.views)}</td>
                  <td className="px-4 py-3 text-slate-600">{fmt(v.likes)}</td>
                  <td className="px-4 py-3 text-slate-600">{fmt(v.comments)}</td>
                  <td className="px-4 py-3"><Tag color="emerald">%{eng(v.views,v.likes,v.comments)}</Tag></td>
                  <td className="px-4 py-3 text-slate-700 font-medium">₺{bib(v.budget,v.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );

  if(tab==="influencers") return <InfluencerDiscovery/>;
  if(tab==="messages") return <MessagesPanel role="brand"/>;
  if(tab==="contracts") return <ContractsPanel role="brand"/>;
  return null;
}

function CampaignForm({ onSave, onCancel }) {
  const [form, setForm] = useState({title:"",brief:"",platform:"Instagram",budget:"",category:"Genel",deadline:""});
  const set = k=>e=>setForm(f=>({...f,[k]:e.target.value}));
  return (
    <div className="space-y-3">
      <div><label className="text-slate-600 text-xs font-semibold mb-1 block">Başlık</label><input value={form.title} onChange={set("title")} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-400" placeholder="Kampanya başlığı"/></div>
      <div><label className="text-slate-600 text-xs font-semibold mb-1 block">Brief</label><textarea value={form.brief} onChange={set("brief")} rows={3} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-400 resize-none" placeholder="İçerik yönlendirmeleri..."/></div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="text-slate-600 text-xs font-semibold mb-1 block">Platform</label><select value={form.platform} onChange={set("platform")} className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm text-slate-700 focus:outline-none bg-white"><option>Instagram</option><option>TikTok</option></select></div>
        <div><label className="text-slate-600 text-xs font-semibold mb-1 block">Bütçe (₺)</label><input value={form.budget} onChange={set("budget")} type="number" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-400" placeholder="10000"/></div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div><label className="text-slate-600 text-xs font-semibold mb-1 block">Kategori</label><input value={form.category} onChange={set("category")} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-400" placeholder="Moda, Teknoloji..."/></div>
        <div><label className="text-slate-600 text-xs font-semibold mb-1 block">Son Başvuru</label><input value={form.deadline} onChange={set("deadline")} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-400" placeholder="30 Ağu 2025"/></div>
      </div>
      <div className="flex gap-2 pt-2">
        <button onClick={onCancel} className="flex-1 py-2.5 border border-slate-200 rounded-xl text-slate-600 text-sm font-medium hover:bg-slate-50">İptal</button>
        <button onClick={()=>form.title&&onSave(form)} className="flex-1 py-2.5 bg-indigo-600 rounded-xl text-white text-sm font-semibold hover:bg-indigo-500">Oluştur</button>
      </div>
    </div>
  );
}

// ─── MEDIA KIT MODAL ──────────────────────────────────────────────────────────
function MediaKitModal({ videos, onClose }) {
  const total = { views:videos.reduce((a,v)=>a+v.views,0), likes:videos.reduce((a,v)=>a+v.likes,0), comments:videos.reduce((a,v)=>a+v.comments,0) };
  const avgEng = videos.length ? ((total.likes+total.comments)/total.views*100).toFixed(2) : 0;
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-slate-800 font-bold text-lg">📊 Medya Kiti Raporu</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20}/></button>
        </div>
        <p className="text-slate-400 text-xs mb-5">{new Date().toLocaleDateString("tr-TR")} · InfMetrics Pro</p>
        <div className="grid grid-cols-2 gap-3 mb-5">
          {[{label:"Toplam İzlenme",value:fmt(total.views),color:"indigo"},{label:"Toplam Beğeni",value:fmt(total.likes),color:"violet"},{label:"Toplam Yorum",value:fmt(total.comments),color:"emerald"},{label:"Ort. Etkileşim",value:`%${avgEng}`,color:"amber"}].map(({label,value,color})=>(
            <div key={label} className={`bg-${color}-50 border border-${color}-100 rounded-xl p-3`}>
              <p className="text-slate-500 text-xs mb-1">{label}</p>
              <p className="text-slate-800 font-bold text-xl">{value}</p>
            </div>
          ))}
        </div>
        <div className="border border-slate-100 rounded-xl overflow-hidden mb-5">
          <table className="w-full text-xs">
            <thead className="bg-slate-50"><tr>{["Platform","İzlenme","Etkileşim","Rozet"].map(h=><th key={h} className="text-left px-3 py-2 text-slate-500 font-semibold">{h}</th>)}</tr></thead>
            <tbody>{videos.map(v=>{const b=badge(v.views);return(<tr key={v.id} className="border-t border-slate-50"><td className="px-3 py-2 text-slate-600">{v.platform}</td><td className="px-3 py-2 font-semibold text-slate-700">{fmt(v.views)}</td><td className="px-3 py-2 text-emerald-600 font-medium">%{eng(v.views,v.likes,v.comments)}</td><td className="px-3 py-2">{b?<span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${b.color}`}>{b.label}</span>:"—"}</td></tr>);})}</tbody>
          </table>
        </div>
        <button onClick={onClose} className="w-full py-2.5 bg-indigo-600 rounded-xl text-white text-sm font-semibold hover:bg-indigo-500">Kapat</button>
      </div>
    </div>
  );
}

// ─── INFLUENCER PANEL ─────────────────────────────────────────────────────────
function InfluencerPanel({ tab, notifications, setNotifications }) {
  const [applied, setApplied] = useState({});
  const [searchJobs, setSearchJobs] = useState("");
  const [filterPlatform, setFilterPlatform] = useState("Tümü");
  const [filterBudget, setFilterBudget] = useState("Tümü");
  const [videos, setVideos] = useState([
    {id:1,link:"https://www.instagram.com/p/sample1",views:1240000,likes:89000,comments:3400,platform:"Instagram"},
    {id:2,link:"https://www.tiktok.com/@me/video/444",views:320000,likes:24000,comments:870,platform:"TikTok"},
    {id:3,link:"https://www.instagram.com/p/sample3",views:780000,likes:52000,comments:1900,platform:"Instagram"},
  ]);
  const [newLink, setNewLink] = useState("");
  const [adding, setAdding] = useState(false);
  const [showKit, setShowKit] = useState(false);

  const totalViews = videos.reduce((a,v)=>a+v.views,0);
  const totalLikes = videos.reduce((a,v)=>a+v.likes,0);
  const avgEngRate = videos.length ? (videos.reduce((a,v)=>a+parseFloat(eng(v.views,v.likes,v.comments)),0)/videos.length).toFixed(2) : 0;

  const addVideo = () => {
    if(!newLink.trim()) return;
    setAdding(true);
    setTimeout(()=>{
      const isIG = newLink.includes("instagram");
      const v = Math.floor(Math.random()*1500000)+50000;
      setVideos(vs=>[...vs,{id:Date.now(),link:newLink,views:v,likes:Math.floor(v*0.07),comments:Math.floor(v*0.003),platform:isIG?"Instagram":"TikTok"}]);
      setNewLink("");
      setAdding(false);
    },1800);
  };

  let filteredJobs = SEED_CAMPAIGNS
    .filter(c=>filterPlatform==="Tümü"||c.platform===filterPlatform)
    .filter(c=>filterBudget==="Tümü"||(filterBudget==="<10K"&&c.budget<10000)||(filterBudget==="10-20K"&&c.budget>=10000&&c.budget<=20000)||(filterBudget===">20K"&&c.budget>20000))
    .filter(c=>c.title.toLowerCase().includes(searchJobs.toLowerCase())||c.brand.toLowerCase().includes(searchJobs.toLowerCase())||c.brief.toLowerCase().includes(searchJobs.toLowerCase()));

  if(tab==="dashboard") return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="text-slate-800 font-bold text-xl mb-0.5">Hoş Geldin! 🎬</h2><p className="text-slate-400 text-sm">Profilin bu ay harika performans gösteriyor</p></div>
        <button onClick={()=>setShowKit(true)} className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"><Share2 size={15}/>Medya Kiti</button>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Eye} label="Toplam İzlenme" value={fmt(totalViews)} color="indigo" trend={12}/>
        <StatCard icon={Heart} label="Toplam Beğeni" value={fmt(totalLikes)} color="violet" trend={7}/>
        <StatCard icon={TrendingUp} label="Ort. Etkileşim" value={`%${avgEngRate}`} color="emerald" trend={2}/>
        <StatCard icon={Briefcase} label="Aktif İlanlar" value={SEED_CAMPAIGNS.length} color="amber"/>
      </div>

      {/* AI Match Banner */}
      <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 rounded-2xl p-5 text-white">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0"><Sparkles size={20}/></div>
          <div className="flex-1">
            <p className="font-bold text-lg">AI Eşleştirme: 3 Yeni Fırsat!</p>
            <p className="text-white/70 text-sm mt-1">Profilin Nike, Türk Telekom ve Garanti BBVA kampanyalarıyla %89+ uyum sağlıyor.</p>
            <button onClick={()=>{}} className="mt-3 bg-white/20 hover:bg-white/30 text-white text-sm font-semibold px-4 py-2 rounded-xl transition-all inline-flex items-center gap-2"><Zap size={14}/>Fırsatları Gör</button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <p className="text-slate-700 font-semibold text-sm mb-1">Video Performans Trendi</p>
          <p className="text-slate-400 text-xs mb-3">Son 7 gün izlenme</p>
          <div className="h-24"><LineChart data={[120000,210000,180000,340000,290000,410000,520000]} color="#8b5cf6"/></div>
          <div className="flex justify-between mt-2">{["Pzt","Sal","Çar","Per","Cum","Cmt","Paz"].map(d=><span key={d} className="text-xs text-slate-400">{d}</span>)}</div>
        </div>
        <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
          <p className="text-slate-700 font-semibold text-sm mb-3">Sözleşme Durumu</p>
          {SEED_CONTRACTS.map(c=>{
            const colors = {pending:"amber",signed:"emerald",negotiating:"indigo"};
            const labels = {pending:"Onay Bekliyor",signed:"İmzalandı",negotiating:"Müzakerede"};
            return (
              <div key={c.id} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0">
                <div><p className="text-slate-700 text-sm font-medium">{c.brand}</p><p className="text-slate-400 text-xs">{c.deliverables}</p></div>
                <div className="text-right"><Tag color={colors[c.status]}>{labels[c.status]}</Tag><p className="text-slate-700 font-bold text-sm mt-1">₺{c.amount.toLocaleString("tr-TR")}</p></div>
              </div>
            );
          })}
        </div>
      </div>
      {showKit && <MediaKitModal videos={videos} onClose={()=>setShowKit(false)}/>}
    </div>
  );

  if(tab==="jobs") return (
    <div className="space-y-5">
      <div><h2 className="text-slate-800 font-bold text-xl mb-1">Kampanya İlan Havuzu</h2><p className="text-slate-400 text-sm">{filteredJobs.length} ilan listeleniyor</p></div>

      {/* Filters */}
      <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
        <div className="flex flex-wrap gap-3">
          <div className="relative flex-1 min-w-36">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
            <input value={searchJobs} onChange={e=>setSearchJobs(e.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-700 focus:outline-none focus:border-indigo-400" placeholder="İlan ara..."/>
          </div>
          <select value={filterPlatform} onChange={e=>setFilterPlatform(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none">
            <option>Tümü</option><option>Instagram</option><option>TikTok</option>
          </select>
          <select value={filterBudget} onChange={e=>setFilterBudget(e.target.value)} className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-700 focus:outline-none">
            <option>Tümü</option><option value="<10K">₺10K altı</option><option value="10-20K">₺10K-20K</option><option value=">20K">₺20K üstü</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4">
        {filteredJobs.length===0 && <div className="bg-white rounded-2xl p-10 text-center text-slate-400 border border-slate-100"><Search size={32} className="mx-auto mb-2 opacity-30"/><p>Filtrelerinize uygun ilan bulunamadı.</p></div>}
        {filteredJobs.map(c=>(
          <div key={c.id} className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0 mr-4">
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <Tag color={c.platform==="Instagram"?"pink":"slate"}>{c.platform}</Tag>
                  <Tag color="slate">{c.category}</Tag>
                </div>
                <h3 className="text-slate-800 font-bold">{c.title}</h3>
                <p className="text-slate-500 text-xs font-medium mt-0.5">{c.brand}</p>
                <p className="text-slate-500 text-sm mt-2">{c.brief}</p>
                <div className="flex items-center gap-3 mt-3">
                  <span className="text-slate-400 text-xs flex items-center gap-1"><Clock size={11}/>Son: {c.deadline}</span>
                  <span className="text-slate-400 text-xs flex items-center gap-1"><Users size={11}/>{c.applicants} başvuru</span>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <p className="text-emerald-600 font-bold text-xl">₺{(c.budget/1000).toFixed(0)}K</p>
                <button onClick={()=>setApplied(a=>({...a,[c.id]:true}))}
                  className={`mt-3 px-4 py-2 rounded-xl text-xs font-bold transition-all block w-full ${applied[c.id]?"bg-emerald-100 text-emerald-600 cursor-default":"bg-indigo-600 text-white hover:bg-indigo-500"}`}>
                  {applied[c.id] ? <span className="flex items-center justify-center gap-1"><CheckCircle size={12}/>Başvuruldu</span> : "Başvur"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  if(tab==="portfolio") return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div><h2 className="text-slate-800 font-bold text-xl mb-1">Portfolyo & Analiz</h2><p className="text-slate-400 text-sm">{videos.length} video • Medya kitini markalarla paylaş</p></div>
        <button onClick={()=>setShowKit(true)} className="flex items-center gap-2 bg-violet-600 hover:bg-violet-500 text-white px-4 py-2.5 rounded-xl text-sm font-semibold"><Share2 size={14}/>Medya Kitini Paylaş</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        <StatCard icon={Eye} label="Toplam İzlenme" value={fmt(totalViews)} color="indigo"/>
        <StatCard icon={Heart} label="Toplam Beğeni" value={fmt(totalLikes)} color="violet"/>
        <StatCard icon={TrendingUp} label="Ort. Etkileşim" value={`%${avgEngRate}`} color="emerald"/>
      </div>

      {/* Add video */}
      <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm">
        <p className="text-slate-700 font-semibold text-sm mb-3">📎 Video Linki Ekle</p>
        <div className="flex gap-2">
          <input value={newLink} onChange={e=>setNewLink(e.target.value)} onKeyDown={e=>e.key==="Enter"&&addVideo()}
            className="flex-1 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-700 focus:outline-none focus:border-indigo-400"
            placeholder="https://www.instagram.com/p/... veya TikTok linki"/>
          <button onClick={addVideo} disabled={adding} className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all flex-shrink-0 ${adding?"bg-slate-100 text-slate-400 cursor-not-allowed":"bg-indigo-600 text-white hover:bg-indigo-500"}`}>
            {adding?"Ekleniyor...":"Sisteme Ekle"}
          </button>
        </div>
        {adding && <div className="mt-2 flex items-center gap-2 text-indigo-500 text-xs"><RefreshCw size={12} className="animate-spin"/>Video verileri analiz ediliyor...</div>}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[580px]">
            <thead className="bg-slate-50 border-b border-slate-100">
              <tr>{["Platform","Link","İzlenme","Beğeni","Yorum","Etkileşim %","Rozet"].map(h=><th key={h} className="text-left px-4 py-3 text-slate-500 font-semibold">{h}</th>)}</tr>
            </thead>
            <tbody>
              {videos.map(v=>{
                const b=badge(v.views);
                return (
                  <tr key={v.id} className="border-t border-slate-50 hover:bg-slate-50/50">
                    <td className="px-4 py-3"><Tag color={v.platform==="Instagram"?"pink":"slate"}>{v.platform}</Tag></td>
                    <td className="px-4 py-3"><a href={v.link} target="_blank" rel="noreferrer" className="text-indigo-500 hover:text-indigo-700 flex items-center gap-1">Link<ExternalLink size={10}/></a></td>
                    <td className="px-4 py-3 font-semibold text-slate-700">{fmt(v.views)}</td>
                    <td className="px-4 py-3 text-slate-600">{fmt(v.likes)}</td>
                    <td className="px-4 py-3 text-slate-600">{fmt(v.comments)}</td>
                    <td className="px-4 py-3"><Tag color="emerald">%{eng(v.views,v.likes,v.comments)}</Tag></td>
                    <td className="px-4 py-3">{b?<span className={`text-xs px-2 py-0.5 rounded-full font-semibold border ${b.color}`}>{b.label}</span>:<span className="text-slate-300">—</span>}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {showKit && <MediaKitModal videos={videos} onClose={()=>setShowKit(false)}/>}
    </div>
  );

  if(tab==="messages") return <MessagesPanel role="influencer"/>;
  if(tab==="contracts") return <ContractsPanel role="influencer"/>;
  if(tab==="notifications") return <NotificationsPanel notifications={notifications} setNotifications={setNotifications}/>;
  return null;
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState("dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [notifications, setNotifications] = useState(SEED_NOTIFICATIONS);

  const unreadNotifs = notifications.filter(n=>!n.read).length;
  const unreadMsgs = SEED_MESSAGES.filter(m=>!m.read).length;

  const handleLogin = role => { setUser({role}); setTab("dashboard"); };
  const handleLogout = () => { setUser(null); setTab("dashboard"); };

  if(!user) return <AuthPage onLogin={handleLogin}/>;

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      <Sidebar role={user.role} active={tab} setActive={setTab} collapsed={collapsed} setCollapsed={setCollapsed} onLogout={handleLogout} notifCount={unreadNotifs} msgCount={unreadMsgs}/>
      <main className="flex-1 overflow-y-auto flex flex-col">
        {/* Topbar */}
        <div className="sticky top-0 z-10 bg-white/90 backdrop-blur border-b border-slate-100 px-5 py-3 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <button className="lg:hidden text-slate-500" onClick={()=>setCollapsed(!collapsed)}><Menu size={20}/></button>
            <div className="relative hidden sm:block">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"/>
              <input className="bg-slate-100 rounded-xl pl-9 pr-4 py-2 text-sm text-slate-600 focus:outline-none w-44" placeholder="Hızlı ara..."/>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={()=>setTab("notifications")} className="relative w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200">
              <Bell size={15}/>
              {unreadNotifs>0 && <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-rose-500 rounded-full"/>}
            </button>
            <button onClick={()=>setTab("messages")} className="relative w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200">
              <MessageSquare size={15}/>
              {unreadMsgs>0 && <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-rose-500 rounded-full"/>}
            </button>
            <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-xs font-bold">{user.role==="brand"?"M":"İ"}</div>
          </div>
        </div>

        {/* Page */}
        <div className="p-5 max-w-5xl mx-auto w-full">
          {user.role==="brand"
            ? <BrandPanel tab={tab}/>
            : <InfluencerPanel tab={tab} notifications={notifications} setNotifications={setNotifications}/>
          }
        </div>
      </main>
    </div>
  );
}
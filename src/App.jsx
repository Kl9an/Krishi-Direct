import React, { useState, useEffect } from "react";
import Auth from "./components/Auth";
import FarmerDashboard from "./components/FarmerDashboard";
import VendorDashboard from "./components/VendorDashboard";
import LanguageSelector from "./components/LanguageSelector";
import { translations } from "./data/translations";
import { cropsList, getPriceForDistrict, convertADToBS, formatNumber } from "./data/crops";
import { districts } from "./data/districts";
import { LogOut, Leaf, Bell, User, TrendingUp, X, ShoppingBag, MapPin, ArrowLeft, CheckCircle, Heart, ChevronRight, Phone } from "lucide-react";

// Mock postings data to make the feed functional and engaging immediately
const initialPostings = [
  {
    id: "post_1",
    farmerName: "Shyam Thapa",
    farmerPhone: "9851234567",
    farmerDistrictId: "chitwan",
    cropId: "tomato",
    quantity: 450,
    price: 52,
    targetDistrictId: "kathmandu",
    harvestDate: "2026-06-03",
    harvestDateBS: "2083 Jestha 20 B.S.",
    createdAt: "6/2/2026",
  },
  {
    id: "post_2",
    farmerName: "Maya Devi Adhikari",
    farmerPhone: "9845012345",
    farmerDistrictId: "kavrepalanchok",
    cropId: "cauliflower",
    quantity: 600,
    price: 45,
    targetDistrictId: "kaski",
    harvestDate: "2026-06-02",
    harvestDateBS: "2083 Jestha 19 B.S.",
    createdAt: "6/1/2026",
  },
  {
    id: "post_3",
    farmerName: "Ram Chandra Poudel",
    farmerPhone: "9812345678",
    farmerDistrictId: "mustang",
    cropId: "potato",
    quantity: 1200,
    price: 38,
    targetDistrictId: "kathmandu",
    harvestDate: "2026-06-05",
    harvestDateBS: "2083 Jestha 22 B.S.",
    createdAt: "5/28/2026",
  },
  {
    id: "post_4",
    farmerName: "Gita Bhandari",
    farmerPhone: "9860112233",
    farmerDistrictId: "jhapa",
    cropId: "ginger",
    quantity: 300,
    price: 110,
    targetDistrictId: "rupandehi",
    harvestDate: "2026-06-01",
    harvestDateBS: "2083 Jestha 18 B.S.",
    createdAt: "6/2/2026",
  },
  {
    id: "post_5",
    farmerName: "Krishna Bahadur",
    farmerPhone: "9809988776",
    farmerDistrictId: "dhading",
    cropId: "onion",
    quantity: 800,
    price: 64,
    targetDistrictId: "morang",
    harvestDate: "2026-06-04",
    harvestDateBS: "2083 Jestha 21 B.S.",
    createdAt: "6/2/2026",
  }
];

export default function App() {
  const [lang, setLang] = useState(() => {
    const savedUser = localStorage.getItem("krishi_v5_user");
    if (savedUser) {
      const parsed = JSON.parse(savedUser);
      if (parsed.role === "farmer") return "ne";
    }
    return localStorage.getItem("krishi_v5_lang") || "en";
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("krishi_v5_user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const [postings, setPostings] = useState(() => {
    const savedPosts = localStorage.getItem("krishi_v5_postings");
    return savedPosts ? JSON.parse(savedPosts) : initialPostings;
  });

  const [purchases, setPurchases] = useState(() => {
    const savedPurchases = localStorage.getItem("krishi_v5_purchases");
    return savedPurchases ? JSON.parse(savedPurchases) : [];
  });

  const [notifications, setNotifications] = useState(() => {
    const savedNotifs = localStorage.getItem("krishi_v5_notifications");
    return savedNotifs ? JSON.parse(savedNotifs) : [];
  });

  // Dedicated Screen/View Routing
  // Options: "dashboard" | "rates" | "profile"
  const [activeView, setActiveView] = useState("dashboard");

  // Notifications dropdown overlay state (keeps notification list toggleable in header)
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  // Live Rates selector states
  const [lookupCropId, setLookupCropId] = useState(cropsList[0].id);
  const [lookupDistrictId, setLookupDistrictId] = useState("kathmandu");

  // Reset view to dashboard on logout or login
  useEffect(() => {
    setActiveView("dashboard");
    setShowNotifDropdown(false);
  }, [user]);

  // Sync state changes with localStorage
  useEffect(() => {
    localStorage.setItem("krishi_v5_lang", lang);
  }, [lang]);

  useEffect(() => {
    if (user) {
      localStorage.setItem("krishi_v5_user", JSON.stringify(user));
    } else {
      localStorage.removeItem("krishi_v5_user");
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem("krishi_v5_postings", JSON.stringify(postings));
  }, [postings]);

  useEffect(() => {
    localStorage.setItem("krishi_v5_purchases", JSON.stringify(purchases));
  }, [purchases]);

  useEffect(() => {
    localStorage.setItem("krishi_v5_notifications", JSON.stringify(notifications));
  }, [notifications]);

  // Translate labels helper
  const t = translations[lang];

  // Auth login handler
  const handleAuthSuccess = (userData) => {
    setUser(userData);
    if (userData.role === "farmer") {
      setLang("ne");
    } else {
      setLang("en");
    }
  };

  // Farmer posting submission
  const handlePostCrop = (newPost) => {
    setPostings((prev) => [newPost, ...prev]);
  };

  // Vendor buys a posting
  const handlePurchaseSuccess = (purchaseRecord, originalPostId) => {
    // Add purchase record
    const enrichedRecord = {
      ...purchaseRecord,
      vendorName: user.name, // Logged-in vendor name
      vendorPhone: user.phone,
    };
    setPurchases((prev) => [enrichedRecord, ...prev]);
    
    // Find the original post to notify the farmer
    const post = postings.find((p) => p.id === originalPostId);
    
    // Remove the crop post from marketplace since it's bought
    setPostings((prev) => prev.filter((p) => p.id !== originalPostId));

    if (post) {
      const cropNameEn = translations.en[post.cropId] || post.cropId;
      const cropNameNe = translations.ne[post.cropId] || post.cropId;
      const buyerLocEn = districts.find(d => d.id === enrichedRecord.vendorDistrictId)?.en || enrichedRecord.vendorDistrictId;
      const buyerLocNe = districts.find(d => d.id === enrichedRecord.vendorDistrictId)?.ne || enrichedRecord.vendorDistrictId;

      const newNotif = {
        id: "notif_" + Date.now(),
        farmerPhone: post.farmerPhone, // target user
        textEn: `Vendor "${user.name}" purchased ${enrichedRecord.quantity} kg of your ${cropNameEn} for destination ${buyerLocEn}!`,
        textNe: `व्यापारी "${user.name}" ले ${buyerLocNe} का लागि तपाईंको ${enrichedRecord.quantity} केजी ${cropNameNe} खरिद गर्नुभयो!`,
        read: false,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setNotifications((prev) => [newNotif, ...prev]);
    }
  };

  // Vendor updates their current district
  const handleUpdateLocation = (newDistrictId) => {
    setUser((prev) => ({
      ...prev,
      districtId: newDistrictId,
    }));
  };

  const handleLogout = () => {
    setUser(null);
  };

  // Filter notifications for current user
  const userNotifs = user ? notifications.filter(n => n.farmerPhone === user.phone) : [];
  const unreadNotifs = userNotifs.filter(n => !n.read);

  const markAllNotificationsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => (n.farmerPhone === user?.phone ? { ...n, read: true } : n))
    );
  };

  // Filter active and sold items for current user (Farmer only)
  const activePostings = user && user.role === "farmer"
    ? postings.filter(p => p.farmerPhone === user.phone)
    : [];

  const farmerSales = user && user.role === "farmer" 
    ? purchases.filter(p => p.farmerPhone === user.phone) 
    : [];

  // Sparkline Chart Renderer for Live Rates
  const renderSparkline = (prices) => {
    if (!prices || prices.length === 0) return null;
    const min = Math.min(...prices) - 5;
    const max = Math.max(...prices) + 5;
    const range = max - min;
    const height = 80;
    const width = 340;
    
    // Build coordinates
    const points = prices.map((price, i) => {
      const x = (i / (prices.length - 1)) * (width - 40) + 20;
      const y = height - ((price - min) / range) * (height - 30) - 15;
      return { x, y };
    });

    const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(" ");

    return (
      <svg className="w-full h-24 overflow-visible" viewBox={`0 0 ${width} ${height}`}>
        {/* Grid lines */}
        <line x1="20" y1="15" x2={width - 20} y2="15" stroke="#E2E8F0" strokeDasharray="3,3" />
        <line x1="20" y1="40" x2={width - 20} y2="40" stroke="#E2E8F0" strokeDasharray="3,3" />
        <line x1="20" y1="65" x2={width - 20} y2="65" stroke="#E2E8F0" strokeDasharray="3,3" />
        
        {/* Sparkline Path */}
        <polyline
          fill="none"
          stroke="#10B981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={polylinePoints}
        />
        
        {/* Glow effect */}
        <polyline
          fill="none"
          stroke="#10B981"
          strokeWidth="8"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.15"
          points={polylinePoints}
        />

        {/* Interaction nodes & labels */}
        {points.map((p, i) => (
          <g key={i} className="group">
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              className="fill-white stroke-krishi-forest stroke-2 hover:r-6 cursor-pointer transition-all"
            />
            {/* Price badge text on top of dots */}
            <text
              x={p.x}
              y={p.y - 8}
              textAnchor="middle"
              className="text-[9px] font-bold fill-slate-500 opacity-80"
            >
              Rs.{prices[i]}
            </text>
          </g>
        ))}
      </svg>
    );
  };

  return (
    <div className="min-h-screen flex flex-col justify-between bg-gradient-to-br from-[#F4FAF0] to-[#EAF5E5] relative overflow-hidden">
      {/* Global Noticeable Grayscale Crop Stickers background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none select-none z-0">
        {/* Desktop stickers (more items, higher opacity for visibility) */}
        {[
          { icon: "🥦", top: "8%", left: "2%", rot: "15deg" },
          { icon: "🥕", top: "18%", left: "94%", rot: "45deg" },
          { icon: "🍅", top: "28%", left: "3%", rot: "-20deg" },
          { icon: "🥔", top: "38%", left: "95%", rot: "60deg" },
          { icon: "🌽", top: "48%", left: "2%", rot: "10deg" },
          { icon: "🍆", top: "58%", left: "94%", rot: "-35deg" },
          { icon: "🥬", top: "68%", left: "4%", rot: "80deg" },
          { icon: "🧅", top: "78%", left: "93%", rot: "25deg" },
          { icon: "🧄", top: "88%", left: "3%", rot: "-15deg" },
          { icon: "🌶️", top: "93%", left: "95%", rot: "50deg" },
          { icon: "🥦", top: "5%", left: "45%", rot: "-40deg" },
          { icon: "🥕", top: "90%", left: "50%", rot: "30deg" }
        ].map((item, idx) => (
          <span
            key={idx}
            className="absolute text-7xl opacity-[0.32] filter grayscale contrast-[150%] select-none pointer-events-none hidden md:inline-block"
            style={{ top: item.top, left: item.left, transform: `rotate(${item.rot})`, textShadow: "0 0 8px white, 0 0 16px white" }}
          >
            {item.icon}
          </span>
        ))}
        {/* Mobile stickers (more visible, slightly more items) */}
        {[
          { icon: "🥦", top: "12%", left: "4%", rot: "20deg" },
          { icon: "🥕", top: "32%", left: "84%", rot: "-30deg" },
          { icon: "🍅", top: "52%", left: "3%", rot: "45deg" },
          { icon: "🥔", top: "72%", left: "86%", rot: "15deg" },
          { icon: "🍆", top: "92%", left: "5%", rot: "-60deg" }
        ].map((item, idx) => (
          <span
            key={idx}
            className="absolute text-6xl opacity-[0.24] filter grayscale contrast-[150%] select-none pointer-events-none md:hidden"
            style={{ top: item.top, left: item.left, transform: `rotate(${item.rot})`, textShadow: "0 0 6px white, 0 0 12px white" }}
          >
            {item.icon}
          </span>
        ))}
      </div>
      {/* Global Navigation Header - Only shown when logged in */}
      {user && (
        <header className="sticky top-0 bg-white/80 backdrop-blur-md border-b border-slate-100 z-40 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
            
            {/* Logo & Tagline (Redirects back to main Dashboard) */}
            <button 
              onClick={() => setActiveView("dashboard")}
              className="flex items-center gap-1.5 sm:gap-3 text-left focus:outline-none cursor-pointer"
            >
              <div className="w-8 h-8 sm:w-11 sm:h-11 rounded-none bg-krishi-forest flex items-center justify-center text-white shadow-lg shadow-krishi-forest/20 hover:rotate-6 transition-transform duration-300 shrink-0">
                <Leaf className="w-4 h-4 sm:w-6 sm:h-6" />
              </div>
              <div>
                <div className="text-sm sm:text-xl font-black text-slate-800 tracking-tight flex items-center gap-1 leading-none">
                  <span>{t.appName}</span>
                  <span className="text-[8px] sm:text-[10px] text-krishi-clay font-extrabold uppercase px-1 sm:px-1.5 py-0.5 rounded-none bg-krishi-clay/10 leading-none">
                    {lang === "en" ? "Direct" : "सिधा"}
                  </span>
                </div>
                <p className="text-[9px] sm:text-[10px] text-slate-400 font-bold tracking-wide uppercase mt-1 leading-none hidden sm:block">
                  {t.tagline}
                </p>
              </div>
            </button>

            {/* Action buttons & navigation controls */}
            <div className="flex items-center gap-1.5 sm:gap-3">
              
              {/* Global Language Selector */}
              <LanguageSelector lang={lang} setLang={setLang} />

              {/* Profile Page View Selector */}
              {user && (
                <button
                  onClick={() => setActiveView("profile")}
                  className={`w-7 h-7 sm:w-9 sm:h-9 rounded-none flex items-center justify-center active:scale-95 transition-all text-xs sm:text-sm font-bold shadow-md cursor-pointer ${
                    activeView === "profile"
                      ? "bg-krishi-forest text-white shadow-krishi-forest/10"
                      : "bg-white hover:bg-slate-50 text-slate-600 border border-slate-200"
                  }`}
                  title={t.profile}
                >
                  <User className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5" />
                </button>
              )}

              {/* User Session Badge & Logout */}
              {user && (
                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-100 pl-2 sm:pl-3 pr-1 py-1 rounded-none shadow-sm">
                  <span className="text-slate-700 text-xxs sm:text-xs font-bold leading-none hidden md:inline">
                    {user.name.split(" ")[0]}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-none bg-white hover:bg-red-50 text-slate-500 hover:text-red-600 border border-slate-100 flex items-center justify-center active:scale-95 transition-all cursor-pointer"
                    title={t.logout}
                  >
                    <LogOut className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>
      )}

      {/* Floating Language Selector for logged-out home page */}
      {!user && (
        <div className="absolute top-4 right-4 sm:top-6 sm:right-8 z-50">
          <LanguageSelector lang={lang} setLang={setLang} />
        </div>
      )}

      {/* Main Page Workspace */}
      <main className={user ? "flex-grow py-6 sm:py-8 max-w-7xl mx-auto w-full px-4 sm:px-6" : "flex-grow w-full"}>
        {!user ? (
          <Auth lang={lang} onAuthSuccess={handleAuthSuccess} />
        ) : activeView === "rates" ? (
          
          /* ========================================================================= */
          /* 📈 FULL SCREEN LIVE RATES WORKSPACE SCREEN                                 */
          /* ========================================================================= */
          <div className="space-y-6 max-w-4xl mx-auto py-6">
            {/* Back to dashboard button */}
            <button 
              onClick={() => setActiveView("dashboard")}
              className="flex items-center gap-2 text-xs font-bold text-krishi-forest hover:text-krishi-forest-light bg-white border border-slate-100 hover:border-slate-200 px-4 py-2.5 rounded-none transition-all active:scale-95 shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === "en" ? "Back to Dashboard" : "ड्यासबोर्डमा फर्कनुहोस्"}</span>
            </button>

            <div className="bg-white rounded-none border border-slate-100 p-6 sm:p-8 shadow-sm space-y-6">
              <div>
                <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2.5">
                  <TrendingUp className="w-6 h-6 text-krishi-forest" />
                  <span>{t.cropRatesTracker}</span>
                </h2>
                <p className="text-slate-500 text-xs mt-1 leading-normal">{t.trackerSubTitle}</p>
              </div>

              {/* Crop Selector Card Options Grid */}
              <div className="space-y-2.5">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {t.selectCrop}
                </label>
                <div className="grid grid-cols-4 sm:grid-cols-8 gap-2.5">
                  {cropsList.map((crop) => {
                    const isSelected = crop.id === lookupCropId;
                    return (
                      <button
                        key={crop.id}
                        onClick={() => setLookupCropId(crop.id)}
                        className={`flex flex-col items-center p-3 rounded-none border text-center transition-all cursor-pointer ${
                          isSelected 
                            ? "border-krishi-forest bg-krishi-forest/5 ring-1 ring-krishi-forest" 
                            : "border-slate-100 hover:border-slate-200 bg-slate-50/50"
                        }`}
                      >
                        {crop.icon("w-7 h-7 mb-1.5")}
                        <span className="text-[10px] font-bold text-slate-700 leading-tight">
                          {translations[lang][crop.nameKey]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* District Option Selector */}
              <div className="grid md:grid-cols-2 gap-6 items-end">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                    {t.selectMarketDistrict}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
                    <select
                      value={lookupDistrictId}
                      onChange={(e) => setLookupDistrictId(e.target.value)}
                      className="krishi-select pl-11 text-slate-700 font-semibold"
                    >
                      <optgroup label={lang === "en" ? "Wholesale Mandi" : "थोक मण्डी"}>
                        <option value="kathmandu">कालिमाटी (Kalimati Mandi)</option>
                        <option value="balkhu">बल्खु (Balkhu Mandi)</option>
                        <option value="kaski">पोखरा (Pokhara Market)</option>
                        <option value="chitwan">भरतपुर (Chitwan Market)</option>
                      </optgroup>
                      <optgroup label={lang === "en" ? "All Districts of Nepal" : "नेपालका सबै जिल्लाहरू"}>
                        {districts.map((d) => (
                          <option key={d.id} value={d.id}>
                            {lang === "en" ? d.en : d.ne}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                  </div>
                </div>

                {/* Rate displays box */}
                <div className="bg-krishi-cream/40 border border-slate-100 rounded-none p-5 text-center shadow-inner">
                  <span className="text-slate-400 text-xs font-bold uppercase tracking-wider">{t.rateInDistrict}</span>
                  <div className="text-3xl font-black text-krishi-forest mt-1.5">
                    {lang === "en" ? "Rs." : "रु."} {formatNumber(getPriceForDistrict(lookupCropId, lookupDistrictId), lang)} <span className="text-sm font-bold text-slate-500">/ {t.quantityUnit}</span>
                  </div>
                </div>
              </div>

              {/* Trend Chart (7 days) */}
              <div className="bg-slate-50 border border-slate-100 rounded-none p-6 flex flex-col justify-center">
                <div className="flex justify-between items-center mb-4 text-xs font-semibold text-slate-500">
                  <span className="flex items-center gap-1.5">
                    {cropsList.find(c => c.id === lookupCropId)?.icon("w-5 h-5")}
                    <span>{translations[lang][cropsList.find(c => c.id === lookupCropId)?.nameKey]} Wholesale Market Trend</span>
                  </span>
                  <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-none uppercase tracking-wider font-bold">Rates Chart</span>
                </div>
                <div className="w-full flex items-center justify-center py-2 bg-white rounded-none border border-slate-100/50 shadow-inner">
                  {/* Pull graph values from crop mandi prices */}
                  {renderSparkline(cropsList.find(c => c.id === lookupCropId)?.marketPrices.kalimati)}
                </div>
                <div className="flex justify-between text-[9px] text-slate-400 font-bold mt-2.5 px-4 uppercase tracking-wider">
                  <span>{lang === "en" ? "6 Days Ago" : "६ दिन अघि"}</span>
                  <span>{lang === "en" ? "3 Days Ago" : "३ दिन अघि"}</span>
                  <span>{lang === "en" ? "Today" : "आज"}</span>
                </div>
              </div>
            </div>
          </div>

        ) : activeView === "profile" ? (
          
          /* ========================================================================= */
          /* 👤 FULL SCREEN PROFILE SCREEN                                              */
          /* ========================================================================= */
          <div className="max-w-5xl mx-auto py-6 space-y-6">
            
            {/* Back button */}
            <button 
              onClick={() => setActiveView("dashboard")}
              className="flex items-center gap-2 text-xs font-bold text-krishi-forest hover:text-krishi-forest-light bg-white border border-slate-100 hover:border-slate-200 px-4 py-2.5 rounded-none transition-all active:scale-95 shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === "en" ? "Back to Dashboard" : "ड्यासबोर्डमा फर्कनुहोस्"}</span>
            </button>

            {/* Profile Grid */}
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Account Details card */}
              <div className="lg:col-span-4 bg-white border border-slate-100 rounded-none p-6 shadow-sm space-y-6">
                <div>
                  <h3 className="font-extrabold text-lg text-slate-800 mb-4">{t.profile}</h3>
                  <div className="flex flex-col items-center text-center p-4 bg-slate-50 border border-slate-100 rounded-none relative overflow-hidden">
                    <div className="w-16 h-16 rounded-none bg-krishi-forest text-white text-2xl font-bold flex items-center justify-center shadow-lg shadow-krishi-forest/10 mb-3 z-10">
                      {user.name[0]}
                    </div>
                    <h4 className="font-extrabold text-slate-800 text-lg leading-tight">{user.name}</h4>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-krishi-forest/5 text-krishi-forest border border-krishi-forest/10 px-3 py-1 rounded-none mt-2">
                      {user.role === "farmer" ? t.farmer : t.vendor}
                    </span>
                  </div>
                </div>

                <div className="space-y-4 text-xs font-semibold text-slate-600">
                  <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
                    <span className="text-slate-400">{t.phone}</span>
                    <span className="text-slate-800 font-extrabold">{user.phone}</span>
                  </div>
                  <div className="flex justify-between items-center py-2.5 border-b border-slate-100">
                    <span className="text-slate-400">{t.district}</span>
                    <span className="text-slate-800 font-extrabold">
                      {districts.find(d => d.id === user.districtId)?.[lang] || user.districtId}
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleLogout}
                  className="w-full krishi-btn-secondary py-3 text-red-600 border-red-100 hover:bg-red-50 text-sm font-bold flex items-center justify-center gap-2 rounded-none"
                >
                  <LogOut className="w-4 h-4" />
                  <span>{t.logout}</span>
                </button>
              </div>

              {/* Right Column: Ledger Histories */}
              <div className="lg:col-span-8 space-y-6">
                
                 {/* Farmer view lists - cleaned up as requested */}
                 {user.role === "farmer" ? (
                   <div className="bg-white border border-slate-100 rounded-none p-6 sm:p-10 shadow-sm text-center py-16">
                     <div className="text-4xl mb-4">🌾</div>
                     <h3 className="font-extrabold text-lg text-slate-800 mb-2">
                       {lang === "en" ? "Manage Your Produce on the Home Dashboard" : "आफ्नो उत्पादन होम ड्यासबोर्डमा व्यवस्थापन गर्नुहोस्"}
                     </h3>
                     <p className="text-slate-500 text-sm max-w-md mx-auto leading-relaxed">
                       {lang === "en" 
                         ? "For easier access, your active listings and sold crops ledgers are now located directly on your home screen dashboard."
                         : "सजिलो पहुँचका लागि, तपाईंका सक्रिय बिक्री सूची र बिक्री भएका बालीहरूको लेजर सिधै मुख्य गृह स्क्रिनमा स्थानान्तरण गरिएको छ।"}
                     </p>
                     <button
                       onClick={() => setActiveView("dashboard")}
                       className="mt-6 krishi-btn-primary mx-auto rounded-none text-xs px-5 py-2.5 font-bold uppercase tracking-wider"
                     >
                       {lang === "en" ? "Go to Dashboard" : "ड्यासबोर्डमा जानुहोस्"}
                     </button>
                   </div>
                 ) : (
                   
                   /* Vendor view lists */
                   <div className="bg-white border border-slate-100 rounded-none p-6 sm:p-8 shadow-sm">
                    <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-4 border-b border-slate-100 pb-3">
                      <ShoppingBag className="w-5 h-5 text-krishi-clay" />
                      <span>{t.purchaseHistory}</span>
                    </h3>

                    {purchases.filter(p => p.vendorPhone === user.phone).length > 0 ? (
                      <div className="divide-y divide-slate-100 border border-slate-100 rounded-none overflow-hidden shadow-sm">
                        {purchases.filter(p => p.vendorPhone === user.phone).map((purchase) => {
                          const cropObj = cropsList.find((c) => c.id === purchase.cropId);
                          const origin = districts.find((d) => d.id === purchase.farmerDistrictId);
                          return (
                            <div key={purchase.id} className="p-4 bg-white hover:bg-slate-50/50 flex justify-between items-center text-xs font-semibold text-slate-600 transition-colors">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-50 rounded-none flex items-center justify-center border border-slate-100 overflow-hidden">
                                  {cropObj && <img src={cropObj.image} className="w-full h-full object-cover rounded-none" alt="" />}
                                </div>
                                <div>
                                  <div className="text-slate-800 font-extrabold text-sm">
                                    {cropObj ? translations[lang][cropObj.nameKey] : purchase.cropId}
                                  </div>
                                  <span className="text-[10px] text-slate-400 block mt-0.5">
                                    Farmer: <strong>{purchase.farmerName}</strong> • <span className="text-[10px] font-bold text-slate-500">{convertADToBS(purchase.createdAt, lang)}</span>
                                  </span>
                                  <span className="text-[9px] text-slate-400 block mt-0.5">
                                    Origin: <strong>{origin ? origin[lang] : purchase.farmerDistrictId}</strong>
                                  </span>
                                </div>
                              </div>
                              <div className="text-right">
                                <div className="text-slate-800 font-extrabold text-sm">{formatNumber(purchase.quantity, lang)} {t.quantityUnit}</div>
                                <span className="text-xxs font-bold text-krishi-clay mt-1 inline-block bg-krishi-clay/5 border border-krishi-clay/10 px-2 py-0.5 rounded-none">
                                  {lang === "en" ? "Rs." : "रु."} {formatNumber(purchase.totalPaid, lang)}
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="text-center py-10 text-slate-400 text-xs font-semibold border border-dashed border-slate-200 rounded-none bg-slate-50/50">
                        {t.noPurchasesYet}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

        ) : user.role === "farmer" ? (
          <FarmerDashboard
            lang={lang}
            user={user}
            onPostCrop={handlePostCrop}
            postings={postings}
            purchases={purchases}
          />
        ) : (
          <VendorDashboard
            lang={lang}
            user={user}
            postings={postings}
            onPurchaseSuccess={handlePurchaseSuccess}
            purchases={purchases}
            onUpdateLocation={handleUpdateLocation}
          />
        )}
      </main>

      {user && (
        <footer className="bg-white border-t border-slate-100 py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center sm:flex sm:justify-between sm:items-center">
            <div className="text-xs text-slate-400 font-bold tracking-wide uppercase">
              © {formatNumber(new Date().getFullYear(), lang)} {t.appName} {t.nepal}. {lang === "en" ? "Connecting soil to market." : "माटोदेखि बजारसम्मको यात्रा।"}
            </div>
            <div className="text-[10px] text-slate-400 font-medium leading-relaxed max-w-md mx-auto sm:mx-0 mt-3 sm:mt-0 italic">
              {t.slogan}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}

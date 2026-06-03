import React, { useState } from "react";
import { districts } from "../data/districts";
import { translations } from "../data/translations";
import { Phone, User, MapPin, ShieldCheck, Check, Lock } from "lucide-react";

export default function Auth({ lang, onAuthSuccess }) {
  const t = translations[lang];
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [role, setRole] = useState("farmer"); // farmer or vendor
  const [error, setError] = useState("");

  // Simple validation for Nepali mobile numbers (starts with 98 or 97, exactly 10 digits)
  const validateNepaliPhone = (num) => {
    const regex = /^(98|97)\d{8}$/;
    return regex.test(num);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    const cleanedPhone = phone.trim();
    const cleanedPassword = password.trim();

    // Check empty fields first
    if (!cleanedPhone) {
      setError(lang === "en" ? "Please enter your phone number." : "कृपया आफ्नो मोबाइल नम्बर राख्नुहोस्।");
      return;
    }

    if (!validateNepaliPhone(cleanedPhone)) {
      setError(t.phoneError);
      return;
    }

    if (!cleanedPassword) {
      setError(lang === "en" ? "Please enter your password." : "कृपया आफ्नो पासवर्ड राख्नुहोस्।");
      return;
    }

    if (!isLogin) {
      // Registration validation
      if (!name.trim()) {
        setError(lang === "en" ? "Please enter your full name." : "कृपया आफ्नो पूरा नाम राख्नुहोस्।");
        return;
      }
      if (!districtId) {
        setError(t.districtError);
        return;
      }
    }

    // Load registered accounts or save new
    const savedAccounts = localStorage.getItem("krishi_v5_accounts");
    let accounts = savedAccounts ? JSON.parse(savedAccounts) : [
      // Pre-seeded accounts for easy testing
      { phone: "9851234567", password: "password123", name: "Ram Bahadur", role: "farmer", districtId: "chitwan" },
      { phone: "9845012345", password: "password123", name: "Hari Prasad", role: "vendor", districtId: "kathmandu" }
    ];

    if (isLogin) {
      // Login validation
      const account = accounts.find((acc) => acc.phone === cleanedPhone);
      if (!account) {
        setError(lang === "en" ? "No account found with this phone number. Please sign up." : "यो मोबाइल नम्बर भएको खाता भेटिएन। कृपया नयाँ दर्ता गर्नुहोस्।");
        return;
      }
      if (account.role !== role) {
        setError(
          lang === "en"
            ? `Account not available. This phone number is registered as a ${account.role === "farmer" ? "farmer" : "vendor"}.`
            : `खाता उपलब्ध छैन। यो मोबाइल नम्बर ${account.role === "farmer" ? "किसान" : "व्यापारी"} को रूपमा दर्ता गरिएको छ।`
        );
        return;
      }
      if (account.password !== cleanedPassword) {
        setError(lang === "en" ? "Incorrect password. Please try again." : "गलत पासवर्ड। कृपया पुनः प्रयास गर्नुहोस्।");
        return;
      }
      
      // Success Login
      onAuthSuccess({
        name: account.name,
        phone: account.phone,
        districtId: account.districtId,
        role: account.role
      });
    } else {
      // Registration validation checks
      const accountExists = accounts.some((acc) => acc.phone === cleanedPhone);
      if (accountExists) {
        setError(lang === "en" ? "An account with this phone number already exists." : "यो मोबाइल नम्बर भएको खाता पहिल्यै दर्ता छ।");
        return;
      }

      const newAccount = {
        phone: cleanedPhone,
        password: cleanedPassword,
        name: name.trim(),
        role,
        districtId
      };

      accounts.push(newAccount);
      localStorage.setItem("krishi_v5_accounts", JSON.stringify(accounts));

      // Success Auth
      onAuthSuccess({
        name: newAccount.name,
        phone: newAccount.phone,
        districtId: newAccount.districtId,
        role: newAccount.role
      });
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-transparent">
      
      {/* Left Column: Website Details (Green background, full height) */}
      <div className="md:w-5/12 w-full bg-gradient-to-br from-krishi-forest to-krishi-forest-dark text-white p-8 sm:p-12 lg:p-16 flex flex-col justify-between relative overflow-hidden min-h-[40vh] md:min-h-screen rounded-none">
        {/* Subtle decorative circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/5 rounded-none blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-krishi-clay/10 rounded-none blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-6">
          <div className="flex items-center gap-2">
            <div className="w-11 h-11 bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white font-extrabold text-2xl shadow-lg rounded-none">
              🌾
            </div>
            <span className="text-3xl font-black tracking-tight">{t.appName}</span>
          </div>
          
          <div className="space-y-4 pt-8 md:pt-16">
            <h2 className="text-4xl sm:text-5xl font-black leading-tight tracking-tight">
              {lang === "en" ? "Fresh Produce. Fair Trade. Direct Access." : "ताजा उत्पादन। स्वच्छ व्यापार। सिधा पहुँच।"}
            </h2>
            <p className="text-krishi-cream-light/80 text-base sm:text-lg leading-relaxed max-w-sm font-bold">
              {t.slogan}
            </p>
          </div>
        </div>

        <div className="relative z-10 pt-12 md:pt-0">
          <div className="bg-white/10 backdrop-blur-md border border-white/10 p-5 max-w-sm rounded-none">
            <div className="flex gap-3 items-start">
              <span className="p-2 bg-white/15 text-white mt-1 shadow-inner rounded-none">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <h4 className="font-extrabold text-white text-sm">{lang === "en" ? "Direct Payments" : "सिधा भुक्तानी"}</h4>
                <p className="text-krishi-cream-light/70 text-xs mt-1.5 leading-relaxed">
                  {lang === "en" ? "Vendors buy directly from you, avoiding wholesale commission cuts and broker markups." : "बिचौलिया बिना व्यापारीले तपाईंलाई फसलको पूर्ण मूल्य सिधै बुझाउँछन्, जसले गर्दा दुबै पक्षको बचत हुन्छ।"}
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-[10px] text-krishi-cream-light/40 font-bold tracking-wider uppercase mt-8">
            © {new Date().getFullYear()} {t.appName} {t.nepal}
          </div>
        </div>
      </div>

      {/* Right Column: Form Container (Centered, full height) */}
      <div className="md:w-7/12 w-full bg-white flex items-center justify-center p-8 sm:p-12 lg:p-16 min-h-[60vh] md:min-h-screen rounded-none">
        <div className="max-w-md w-full space-y-6">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <h3 className="text-2xl font-bold text-slate-800 mb-6 flex justify-between items-center">
                <span>{isLogin ? t.login : t.signup}</span>
                <span className="text-xs font-medium text-slate-400 bg-slate-100 px-2.5 py-1 uppercase tracking-wider rounded-none">
                  {role === "farmer" ? t.farmer : t.vendor}
                </span>
              </h3>
            </div>

            {/* Role Select cards */}
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setRole("farmer")}
                className={`relative flex flex-col p-4 border text-left transition-all duration-300 cursor-pointer rounded-none ${
                  role === "farmer"
                    ? "border-krishi-forest bg-krishi-forest/5 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <span className={`w-5 h-5 border flex items-center justify-center text-xs absolute top-3 right-3 rounded-none ${
                  role === "farmer" ? "bg-krishi-forest border-transparent text-white" : "border-slate-300"
                }`}>
                  {role === "farmer" && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className="text-xl mb-1">🌾</span>
                <span className="font-bold text-slate-800 text-sm">{t.farmer}</span>
                <span className="text-slate-400 text-xxs mt-0.5 leading-snug">
                  {lang === "en" ? "Post harvests & find peak regional demand" : "फसल सूचीकृत गरी बढी नाफा दिने बजार हेर्नुहोस्"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRole("vendor")}
                className={`relative flex flex-col p-4 border text-left transition-all duration-300 cursor-pointer rounded-none ${
                  role === "vendor"
                    ? "border-krishi-clay bg-krishi-clay/5 shadow-sm"
                    : "border-slate-200 hover:border-slate-300 bg-white"
                }`}
              >
                <span className={`w-5 h-5 border flex items-center justify-center text-xs absolute top-3 right-3 rounded-none ${
                  role === "vendor" ? "bg-krishi-clay border-transparent text-white" : "border-slate-300"
                }`}>
                  {role === "vendor" && <Check className="w-3.5 h-3.5" />}
                </span>
                <span className="text-xl mb-1">🏪</span>
                <span className="font-bold text-slate-800 text-sm">{t.vendor}</span>
                <span className="text-slate-400 text-xxs mt-0.5 leading-snug">
                  {lang === "en" ? "Browse postings, compare distance & buy" : "फसल खोज्नुहोस्, दूरी तुलना गरी सिधै खरिद गर्नुहोस्"}
                </span>
              </button>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-xs px-4 py-3 flex items-center gap-2 animate-pulse rounded-none">
                <span className="w-2 h-2 bg-red-500 rounded-none" />
                <span>{error}</span>
              </div>
            )}

            {/* Form Fields */}
            <div className="space-y-4">
              {!isLogin && (
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    {t.fullName}
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={lang === "en" ? "e.g. Shyam Thapa" : "उदाहरण: श्याम थापा"}
                      className="krishi-input rounded-none"
                      style={{ paddingLeft: "3rem" }}
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  {t.phone}
                </label>
                <div className="relative">
                  <Phone className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="98XXXXXXXX / 97XXXXXXXX"
                    maxLength={10}
                    className="krishi-input rounded-none"
                    style={{ paddingLeft: "3rem" }}
                  />
                </div>
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    {t.district}
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                    <select
                      value={districtId}
                      onChange={(e) => setDistrictId(e.target.value)}
                      className="krishi-select text-slate-700 rounded-none"
                      style={{ paddingLeft: "3rem" }}
                    >
                      <option value="">
                        {lang === "en" ? "-- Choose your district --" : "-- आफ्नो जिल्ला छान्नुहोस् --"}
                      </option>
                      {districts.map((d) => (
                        <option key={d.id} value={d.id}>
                          {lang === "en" ? d.en : d.ne}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Password Field */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  {lang === "en" ? "Password" : "पासवर्ड"}
                </label>
                <div className="relative">
                  <Lock className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={lang === "en" ? "Enter your password" : "पासवर्ड राख्नुहोस्"}
                    className="krishi-input rounded-none"
                    style={{ paddingLeft: "3rem" }}
                  />
                </div>
              </div>
            </div>

            {/* Test accounts alert for helper */}
            {isLogin && (
              <div className="bg-slate-50 border border-slate-200 p-3 text-[10px] text-slate-500 leading-normal rounded-none">
                <strong>💡 Quick Testing:</strong><br />
                • Farmer Login: <strong>9851234567</strong> / password: <strong>password123</strong><br />
                • Vendor Login: <strong>9845012345</strong> / password: <strong>password123</strong>
              </div>
            )}

            {/* Buttons */}
            <div className="pt-2">
              <button
                type="submit"
                className={role === "farmer" ? "krishi-btn-primary w-full py-3.5 rounded-none" : "krishi-btn-clay w-full py-3.5 rounded-none"}
              >
                {isLogin ? t.login : t.signup}
              </button>
            </div>

            {/* Mode Toggler */}
            <div className="text-center pt-2">
              <button
                type="button"
                onClick={() => {
                  setIsLogin(!isLogin);
                  setError("");
                }}
                className="text-sm font-semibold text-krishi-forest hover:text-krishi-forest-light transition-colors cursor-pointer"
              >
                {isLogin ? t.needAccount : t.haveAccount}
              </button>
            </div>
          </form>
        </div>
      </div>

    </div>
  );
}

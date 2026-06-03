import React, { useState, useEffect } from "react";
import { cropsList, getPriceForDistrict, toNepaliDigits, formatBSDate, convertADToBS, formatNumber } from "../data/crops";
import { districts } from "../data/districts";
import { translations } from "../data/translations";
import { Calendar, PlusCircle, CheckCircle, MapPin, Landmark, ArrowLeft, Sparkles, TrendingUp } from "lucide-react";

export default function FarmerDashboard({ lang, user, onPostCrop, postings, purchases = [] }) {
  const t = translations[lang];
  const farmerSales = purchases.filter((p) => p.farmerPhone === user.phone);

  // Navigation flow step
  // "home" | "select_crop" | "details"
  const [flowStep, setFlowStep] = useState("home");

  // Post form state
  const [selectedCropId, setSelectedCropId] = useState(cropsList[0].id);
  const [quantity, setQuantity] = useState("100");
  const [expectedPrice, setExpectedPrice] = useState(cropsList[0].defaultLocalPrice.toString());
  const [targetDistrictId, setTargetDistrictId] = useState("");
  const [harvestDay, setHarvestDay] = useState("15");
  const [harvestMonth, setHarvestMonth] = useState("3");
  const [harvestYear, setHarvestYear] = useState("2083");
  const [showSuccess, setShowSuccess] = useState(false);

  // Trigger price update when crop selection changes
  useEffect(() => {
    const crop = cropsList.find((c) => c.id === selectedCropId);
    if (crop) {
      setExpectedPrice(crop.defaultLocalPrice.toString());
    }
  }, [selectedCropId]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedCropId || !quantity || !expectedPrice || !targetDistrictId) return;

    const nepaliMonths = [
      { val: 1, en: "Baisakh", ne: "वैशाख" },
      { val: 2, en: "Jestha", ne: "जेठ" },
      { val: 3, en: "Ashadh", ne: "असार" },
      { val: 4, en: "Shrawan", ne: "साउन" },
      { val: 5, en: "Bhadra", ne: "भदौ" },
      { val: 6, en: "Ashwin", ne: "असोज" },
      { val: 7, en: "Kartik", ne: "कात्तिक" },
      { val: 8, en: "Mangsir", ne: "मंसिर" },
      { val: 9, en: "Poush", ne: "पुस" },
      { val: 10, en: "Magh", ne: "माघ" },
      { val: 11, en: "Falgun", ne: "फागुन" },
      { val: 12, en: "Chaitra", ne: "चैत" }
    ];

    // Convert B.S. to AD date for Date library math
    const yearAD = parseInt(harvestYear) - 57;
    let monthAD = parseInt(harvestMonth) + 3;
    let finalYearAD = yearAD;
    if (monthAD > 12) {
      monthAD = monthAD - 12;
      finalYearAD = yearAD + 1;
    }
    const dayAD = Math.min(parseInt(harvestDay), 28);
    const finalHarvestDate = `${finalYearAD}-${monthAD.toString().padStart(2, '0')}-${dayAD.toString().padStart(2, '0')}`;

    // Readable B.S. string
    const monthObj = nepaliMonths.find(m => m.val === parseInt(harvestMonth));
    const monthName = lang === "en" ? monthObj.en : monthObj.ne;
    const finalHarvestDateBS = `${harvestYear} ${monthName} ${harvestDay} B.S.`;

    const newPost = {
      id: "post_" + Date.now(),
      farmerName: user.name,
      farmerPhone: user.phone,
      farmerDistrictId: user.districtId,
      cropId: selectedCropId,
      quantity: parseFloat(quantity),
      price: parseFloat(expectedPrice),
      targetDistrictId,
      harvestDate: finalHarvestDate,
      harvestDateBS: finalHarvestDateBS,
      createdAt: new Date().toLocaleDateString(lang === "en" ? "en-US" : "ne-NP"),
    };

    onPostCrop(newPost);
    setShowSuccess(true);

    // Reset fields and go back to home screen
    setQuantity("100");
    setTargetDistrictId("");
    setHarvestDay("15");
    setHarvestMonth("3");
    setHarvestYear("2083");
    setFlowStep("home");

    setTimeout(() => {
      setShowSuccess(false);
    }, 5000);
  };

  const selectedCropObj = cropsList.find((c) => c.id === selectedCropId);

  // Extract user's district info
  const userDistrictObj = districts.find((d) => d.id === user.districtId);
  const userDistrictName = userDistrictObj ? (lang === "en" ? userDistrictObj.en : userDistrictObj.ne) : "";

  // Filter current user's postings
  const userPostings = postings.filter((p) => p.farmerPhone === user.phone);

  // Calculate highest rate districts for selected crop
  const getHighestRateDistricts = () => {
    if (!selectedCropId) return [];
    return [...districts]
      .map((d) => ({
        ...d,
        rate: getPriceForDistrict(selectedCropId, d.id)
      }))
      .sort((a, b) => b.rate - a.rate)
      .slice(0, 10); // Show top 10 high-rate districts
  };
  const highestRateDistricts = getHighestRateDistricts();

  return (
    <div className="font-sans">
      
      {/* 1. HOME SCREEN VIEW */}
      {flowStep === "home" && (
        <div className="space-y-10 py-6 max-w-7xl mx-auto px-4 sm:px-6">
          {/* Farmer Header (Pointed Corners, Large Fonts) - Full bleed covering screen */}
          <div className="bg-gradient-to-br from-krishi-forest to-krishi-forest-dark text-white shadow-xl rounded-none relative w-screen left-1/2 -translate-x-1/2 py-6 sm:py-10 border-x-0">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="space-y-2">
                <span className="bg-white/10 text-sm font-black px-4 py-1.5 uppercase tracking-widest border border-white/10 rounded-none inline-block">
                  {t.farmer} {t.welcome}
                </span>
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none mt-2">
                  {user.name}
                </h1>
                <p className="text-krishi-cream-light/80 text-lg flex items-center gap-1.5 font-bold">
                  <MapPin className="w-5 h-5 text-krishi-clay-light" />
                  <span>{userDistrictName} {lang === "en" ? "District" : "जिल्ला"}</span>
                  <span className="mx-2">•</span>
                  <span>{user.phone}</span>
                </p>
              </div>
              
              <div className="bg-white/10 border border-white/10 p-5 flex gap-5 items-center rounded-none self-start md:self-auto">
                <div className="w-14 h-14 bg-white/20 flex items-center justify-center text-3xl rounded-none">
                  🌾
                </div>
                <div>
                  <div className="text-xs text-krishi-cream-light/70 uppercase font-black tracking-widest">{t.yourPostings}</div>
                  <div className="text-3xl font-black leading-none mt-1">{userPostings.length}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Success Notification */}
          {showSuccess && (
            <div className="bg-emerald-50 border border-emerald-200 p-5 flex gap-4 text-emerald-950 text-lg rounded-none shadow-sm font-bold">
              <CheckCircle className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
              <span>{t.postSuccess}</span>
            </div>
          )}

          {/* Big Prominent Create Post Button */}
          <button
            onClick={() => setFlowStep("select_crop")}
            className="w-full bg-krishi-clay hover:bg-krishi-clay-light text-white font-black text-2xl py-6 flex items-center justify-center gap-3 transition-all transform active:scale-98 shadow-lg shadow-krishi-clay/10 rounded-none cursor-pointer uppercase tracking-wider border-0"
          >
            <PlusCircle className="w-8 h-8" />
            <span>{t.createPost}</span>
          </button>

          {/* Postings History list - Full bleed covering screen */}
          <div className="bg-white border-y border-slate-100 shadow-sm rounded-none relative w-screen left-1/2 -translate-x-1/2 py-8 sm:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-2.5 border-b border-slate-150 pb-4">
                <Landmark className="w-7 h-7 text-krishi-forest" />
                <span>{t.activePostingsTitle}</span>
              </h2>

              {userPostings.length > 0 ? (
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {userPostings.map((p) => {
                    const crop = cropsList.find((c) => c.id === p.cropId);
                    return (
                      <div key={p.id} className="border border-slate-200 p-6 rounded-none bg-slate-50/20 relative shadow-sm hover:shadow-md transition-all">
                        <div className="flex justify-between items-start mb-4">
                          <div className="flex items-center gap-3">
                            {crop && (
                              <img
                                src={crop.image}
                                alt={p.cropId}
                                className="w-14 h-14 object-cover border border-slate-200 rounded-none"
                              />
                            )}
                            <div>
                              <h4 className="font-black text-slate-800 text-lg leading-tight">
                                {crop ? translations[lang][crop.nameKey] : p.cropId}
                              </h4>
                              <div className="space-y-0.5 mt-1">
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">
                                  {t.postedOn}: <span className="text-slate-500 font-extrabold">{convertADToBS(p.createdAt, lang)}</span>
                                </p>
                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider leading-none">
                                  {t.harvestDate}: <span className="text-slate-500 font-extrabold">{p.harvestDateBS ? formatBSDate(p.harvestDateBS, lang) : convertADToBS(p.harvestDate, lang)}</span>
                                </p>
                              </div>
                            </div>
                          </div>
                          <span className="text-[10px] font-black uppercase px-3 py-1 bg-krishi-forest/5 text-krishi-forest border border-krishi-forest/10 rounded-none self-start shrink-0">
                            Active
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-slate-600 text-sm font-bold">
                          <div>
                            <div className="text-xxs text-slate-400 font-black uppercase tracking-wider">{t.quantity}</div>
                            <div className="text-lg font-black text-slate-800 mt-0.5">{formatNumber(p.quantity, lang)} {t.quantityUnit}</div>
                          </div>
                          <div>
                            <div className="text-xxs text-slate-400 font-black uppercase tracking-wider">{t.expectedPrice}</div>
                            <div className="text-lg font-black text-slate-800 mt-0.5">{lang === "en" ? "Rs." : "रु."} {formatNumber(p.price, lang)} /{t.quantityUnit}</div>
                          </div>
                        </div>

                        {p.targetDistrictId && (
                          <p className="text-xs text-slate-500 mt-4 leading-relaxed border-t border-slate-100/50 pt-3 flex flex-wrap items-center gap-1.5 font-bold">
                            <strong>{t.targetDest}:</strong>
                            <span className="text-slate-800 font-black bg-krishi-cream px-3 py-1 rounded-none border border-slate-200 text-xs">
                              {districts.find((d) => d.id === p.targetDistrictId)?.[lang] || p.targetDistrictId}
                            </span>
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-16 text-slate-400 text-lg font-bold border border-dashed border-slate-200 rounded-none bg-slate-50/50">
                  {t.noActivePostings}
                </div>
              )}
            </div>
          </div>

          {/* Sold Crops Ledger - Full bleed covering screen */}
          <div className="bg-white border-y border-slate-100 shadow-sm rounded-none relative w-screen left-1/2 -translate-x-1/2 py-8 sm:py-12 mt-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-2xl font-black text-slate-800 mb-8 flex items-center gap-2.5 border-b border-slate-150 pb-4">
                <CheckCircle className="w-7 h-7 text-krishi-forest" />
                <span>{t.soldCrops}</span>
              </h2>

              {farmerSales.length > 0 ? (
                <div className="divide-y divide-slate-150 border border-slate-200 rounded-none overflow-hidden shadow-sm bg-white">
                  {farmerSales.map((sale) => {
                    const cropObj = cropsList.find((c) => c.id === sale.cropId);
                    const destDistrict = districts.find((d) => d.id === sale.vendorDistrictId);
                    return (
                      <div key={sale.id} className="p-5 hover:bg-slate-50/50 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 text-xs font-semibold text-slate-655 transition-all">
                        <div className="flex items-center gap-4">
                          <div className="w-14 h-14 bg-slate-50 rounded-none flex items-center justify-center border border-slate-200 overflow-hidden shrink-0">
                            {cropObj && <img src={cropObj.image} className="w-full h-full object-cover rounded-none" alt="" />}
                          </div>
                          <div>
                            <div className="text-slate-800 font-black text-base uppercase tracking-wider">
                              {cropObj ? translations[lang][cropObj.nameKey] : sale.cropId}
                            </div>
                            <span className="text-xxs text-slate-400 block mt-1 leading-snug">
                              {t.buyer}: <strong className="text-slate-600">{sale.vendorName || "Retailer"}</strong> • <span className="text-[10px] font-bold text-slate-500">{convertADToBS(sale.createdAt, lang)}</span>
                            </span>
                            <span className="text-[10px] text-slate-400 block mt-1 leading-none">
                              {t.targetDest}: <strong className="text-krishi-clay-dark">{destDistrict ? (lang === "en" ? destDistrict.en : destDistrict.ne) : sale.vendorDistrictId}</strong>
                            </span>
                          </div>
                        </div>

                        <div className="text-left sm:text-right shrink-0">
                          <div className="text-slate-800 font-black text-base">{formatNumber(sale.quantity, lang)} {t.quantityUnit}</div>
                          <span className="text-xs font-black text-emerald-600 mt-1 inline-block bg-emerald-50 px-3 py-1 rounded-none border border-emerald-100">
                            {lang === "en" ? "Rs." : "रु."} {formatNumber(sale.totalPaid, lang)}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-400 text-sm font-bold border border-dashed border-slate-200 rounded-none bg-slate-50/50">
                  {t.noSoldCrops}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 2. CROP GALLERY SELECTION VIEW (Viewport width cover & image highlight, Light Green Theme) */}
      {flowStep === "select_crop" && (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#E2F0D9] via-[#F2F9ED] to-[#E8F5E9] flex flex-col justify-between overflow-hidden">
          {/* Header Bar */}
          <div className="flex justify-between items-center p-4 bg-white/90 backdrop-blur-md border-b border-emerald-200/80 h-20 shrink-0 z-10 relative">
            <h2 className="text-base sm:text-lg font-black text-slate-800 uppercase tracking-wide">
              {t.selectCropToSell || t.selectCrop}
            </h2>
            <button
              onClick={() => setFlowStep("home")}
              className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-900 bg-white hover:bg-emerald-50/50 border border-emerald-200 px-4 py-2.5 rounded-none transition-all active:scale-95 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-krishi-forest" />
              <span>{t.backToHome}</span>
            </button>
          </div>

          {/* Background stickers (Grayscale B&W Crops, noticeable & elegant) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
            {["🥦", "🥕", "🍅", "🥔", "🌽", "🍆", "🥬", "🧅"].map((veg, idx) => {
              const top = (15 + idx * 10) + "%";
              const left = (idx % 2 === 0 ? "5%" : "88%");
              const rot = (idx * 25) + "deg";
              return (
                <span
                  key={idx}
                  className="absolute text-7xl opacity-[0.22] filter grayscale contrast-[140%] select-none pointer-events-none"
                  style={{ top, left, transform: `rotate(${rot})`, textShadow: "0 0 5px white, 0 0 10px white" }}
                >
                  {veg}
                </span>
              );
            })}
          </div>

          {/* Full-screen scrollable crops container, fits exactly 3 crops visible at once */}
          <div className="flex-grow overflow-y-auto h-[calc(100vh-80px)] scroll-snap-type-y-mandatory rounded-none relative z-10 p-4 sm:p-10 max-w-4xl mx-auto w-full space-y-4">
            {cropsList.map((crop) => (
              <button
                key={crop.id}
                type="button"
                onClick={() => {
                  setSelectedCropId(crop.id);
                  setFlowStep("rates_sug");
                }}
                className="w-full h-[calc((100vh-180px)/3)] relative border border-emerald-250/80 bg-white/95 flex items-end text-left focus:outline-none snap-start group rounded-none cursor-pointer p-0 overflow-hidden shadow-sm hover:shadow-md transition-all"
              >
                {/* Background Image: Highly highlighted, vibrant, and interactive */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={crop.image}
                    alt={crop.id}
                    className="w-full h-full object-cover brightness-[0.95] contrast-[1.05] saturate-[1.1] group-hover:scale-105 transition-transform duration-500 rounded-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-transparent to-transparent" />
                </div>
                {/* Crop details overlay: Clean light text card at the bottom */}
                <div className="relative z-10 w-full bg-white/95 backdrop-blur-[2px] px-6 py-4 border-t border-emerald-100 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-800 uppercase tracking-widest leading-none group-hover:text-krishi-forest transition-colors">
                      {translations[lang][crop.nameKey]}
                    </h3>
                    <p className="text-emerald-800 text-xs uppercase tracking-wider mt-1.5 font-bold">
                      {lang === "en" ? "Tap to check rates" : "दरभाउ हेर्न ट्याप गर्नुहोस्"}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">{lang === "en" ? "Market Price" : "बजार मूल्य"}</span>
                    <span className="text-krishi-forest text-lg font-black uppercase tracking-wider mt-0.5 block">
                      {lang === "en" ? "Rs." : "रु."} {formatNumber(crop.defaultLocalPrice, lang)} / kg
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* 2.5 CROP RATES AND DISTRICT SUGGESTION VIEW (Full Screen, No Rounded Corners, Light Green Theme) */}
      {flowStep === "rates_sug" && (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#E2F0D9] via-[#F2F9ED] to-[#E8F5E9] flex flex-col justify-between overflow-hidden">
          {/* Header Bar */}
          <div className="flex justify-between items-center p-4 bg-white/90 backdrop-blur-md border-b border-emerald-200/80 h-20 shrink-0 z-10 relative">
            <h2 className="text-base sm:text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="px-3 py-1 bg-krishi-forest text-white text-xs font-black rounded-none">STEP 2</span>
              <span className="uppercase tracking-wide">{t.step2SelectMarket}</span>
            </h2>
            <button
              onClick={() => setFlowStep("select_crop")}
              className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-900 bg-white hover:bg-emerald-50/50 border border-emerald-200 px-4 py-2.5 rounded-none transition-all active:scale-95 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-krishi-forest" />
              <span>{lang === "en" ? "Back to Crops" : "बाली छनौटमा फर्कनुहोस्"}</span>
            </button>
          </div>

          {/* Background stickers (Grayscale B&W Crops, noticeable & elegant) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
            {["🥬", "🥦", "🥕", "🍅", "🥔", "🌽", "🍆", "🧅"].map((veg, idx) => {
              const top = (15 + idx * 10) + "%";
              const left = (idx % 2 === 0 ? "5%" : "88%");
              const rot = (idx * 25) + "deg";
              return (
                <span
                  key={idx}
                  className="absolute text-7xl opacity-[0.22] filter grayscale contrast-[140%] select-none pointer-events-none"
                  style={{ top, left, transform: `rotate(${rot})`, textShadow: "0 0 5px white, 0 0 10px white" }}
                >
                  {veg}
                </span>
              );
            })}
          </div>

          {/* Scrollable rates & suggestion body */}
          <div className="flex-grow overflow-y-auto relative z-10 p-4 sm:p-10 max-w-4xl mx-auto w-full space-y-6">
            
            {/* Selected Crop Banner */}
            <div className="flex items-center gap-6 bg-white/95 border border-emerald-250/80 p-5 rounded-none shadow-sm">
              <img
                src={selectedCropObj.image}
                alt={selectedCropId}
                className="w-20 h-20 object-cover border border-slate-200 rounded-none shrink-0"
              />
              <div>
                <span className="text-[10px] font-black bg-krishi-forest/10 text-krishi-forest border border-krishi-forest/20 px-2.5 py-1 uppercase tracking-widest rounded-none inline-block mb-1.5">
                  Selected Crop
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-slate-800 uppercase tracking-wide leading-none">
                  {translations[lang][selectedCropObj.nameKey]}
                </h3>
              </div>
            </div>

            {/* Recommendations Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="p-2 bg-krishi-forest text-white rounded-none shadow-sm">
                  <TrendingUp className="w-5 h-5" />
                </span>
                <div>
                  <h4 className="text-lg font-black uppercase tracking-wider text-slate-800">
                    {t.recommendedDistricts}
                  </h4>
                  <p className="text-xs text-slate-500 font-bold">{t.aiSubTitle || "Top regional wholesale rates sorted by highest returns"}</p>
                </div>
              </div>

              {/* Elegant paper-style list table, not looking AI-ish */}
              <div className="border border-emerald-200 bg-white/95 divide-y divide-emerald-100 rounded-none overflow-hidden shadow-md">
                {highestRateDistricts.map((sug, i) => {
                  return (
                    <button
                      key={sug.id}
                      type="button"
                      onClick={() => {
                        setTargetDistrictId(sug.id);
                        setFlowStep("details");
                      }}
                      className="w-full p-5 hover:bg-emerald-50/50 text-slate-700 hover:text-slate-900 text-left flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 transition-colors rounded-none cursor-pointer border-0 bg-transparent"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center gap-3">
                          <span className="text-xs bg-emerald-100 text-emerald-800 font-black px-2.5 py-1 rounded-none border border-emerald-200/50">
                            #{i + 1}
                          </span>
                          <span className="text-xl sm:text-2xl font-black text-slate-850">{lang === "en" ? sug.en : sug.ne}</span>
                        </div>
                        <div className="text-xs text-slate-450 font-bold tracking-wide uppercase">
                          {lang === "en" ? "Tap to select destination" : "लक्षित बजार रोज्न ट्याप गर्नुहोस्"}
                        </div>
                      </div>
                      <div className="text-left sm:text-right">
                        <div className="text-[10px] text-slate-400 font-bold uppercase">{lang === "en" ? "Wholesale Price" : "थोक मूल्य"}</div>
                        <div className="text-2xl sm:text-3xl font-black text-emerald-800 mt-0.5">
                          {lang === "en" ? "Rs." : "रु."} {formatNumber(sug.rate, lang)} <span className="text-xs font-bold text-slate-500">/ kg</span>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Downwards Option: Manual Selection Dropdown */}
            <div className="bg-white/95 border border-emerald-250/80 p-6 sm:p-8 rounded-none space-y-4 shadow-sm">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-krishi-clay" />
                <h4 className="text-sm font-black text-slate-800 uppercase tracking-wider">
                  {t.chooseDistrictDownwards}
                </h4>
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-4.5 w-5 h-5 text-slate-400 pointer-events-none" />
                <select
                  value={targetDistrictId}
                  onChange={(e) => {
                    const val = e.target.value;
                    if (val) {
                      setTargetDistrictId(val);
                      setFlowStep("details");
                    }
                  }}
                  className="w-full bg-white border-2 border-slate-200 text-slate-800 text-base font-bold py-4.5 pl-12 pr-4 rounded-none focus:outline-none focus:ring-2 focus:ring-krishi-forest/50 appearance-none cursor-pointer"
                >
                  <option value="">
                    {lang === "en" ? "-- Select Target District --" : "-- लक्षित जिल्ला रोज्नुहोस् --"}
                  </option>
                  {districts.map((d) => (
                    <option key={d.id} value={d.id}>
                      {lang === "en" ? d.en : d.ne}
                    </option>
                  ))}
                </select>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* 3. DETAILS FORM VIEW (Full Screen, No Rounded Corners, Greenish Theme & B&W Crop Stickers) */}
      {flowStep === "details" && (
        <div className="fixed inset-0 z-50 bg-gradient-to-br from-[#E2F0D9] via-[#F2F9ED] to-[#E8F5E9] flex flex-col overflow-hidden">
          
          {/* Animated Falling Grayscale Vegetables (Noticeable stickers) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
            {["🥦", "🥕", "🍅", "🥔", "🌽", "🍆", "🥬", "🧅", "🥦", "🥕", "🍅", "🥬"].map((veg, idx) => {
              const left = (idx * 8.5) + "%";
              const delay = (idx * 1.6) + "s";
              const duration = (12 + (idx % 4) * 3) + "s";
              return (
                <div
                  key={idx}
                  className="absolute text-6xl sm:text-7xl animate-fall-veg pointer-events-none select-none filter grayscale contrast-[140%] opacity-[0.22]"
                  style={{
                    left,
                    animationDelay: delay,
                    animationDuration: duration,
                    top: "-80px",
                    textShadow: "0 0 5px white, 0 0 10px white"
                  }}
                >
                  {veg}
                </div>
              );
            })}
          </div>

          {/* Static B&W Stickers scattered around for extra premium feel */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
            <span className="absolute text-7xl opacity-[0.22] filter grayscale contrast-[140%] select-none" style={{ top: "15%", left: "4%", transform: "rotate(-15deg)", textShadow: "0 0 5px white, 0 0 10px white" }}>🥦</span>
            <span className="absolute text-7xl opacity-[0.22] filter grayscale contrast-[140%] select-none" style={{ top: "35%", right: "5%", transform: "rotate(20deg)", textShadow: "0 0 5px white, 0 0 10px white" }}>🥕</span>
            <span className="absolute text-7xl opacity-[0.22] filter grayscale contrast-[140%] select-none" style={{ top: "60%", left: "3%", transform: "rotate(40deg)", textShadow: "0 0 5px white, 0 0 10px white" }}>🍅</span>
            <span className="absolute text-7xl opacity-[0.22] filter grayscale contrast-[140%] select-none" style={{ bottom: "15%", right: "4%", transform: "rotate(-25deg)", textShadow: "0 0 5px white, 0 0 10px white" }}>🥔</span>
          </div>

          {/* Header Bar */}
          <div className="flex justify-between items-center p-4 bg-white/90 backdrop-blur-md border-b border-emerald-200/80 h-20 shrink-0 shadow-sm z-10 relative">
            <h2 className="text-base sm:text-lg font-black text-slate-800 flex items-center gap-2">
              <span className="px-3 py-1 bg-krishi-forest text-white text-xs font-black rounded-none">STEP 3</span>
              <span className="uppercase tracking-wide">{t.step3EnterDetails}</span>
            </h2>
            <button
              onClick={() => setFlowStep("rates_sug")}
              className="flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-900 bg-white hover:bg-emerald-50/50 border border-emerald-200 px-4 py-2.5 rounded-none transition-all active:scale-95 cursor-pointer shadow-sm"
            >
              <ArrowLeft className="w-4 h-4 text-krishi-forest" />
              <span>{lang === "en" ? "Back to Rates" : "दरभाउमा फर्कनुहोस्"}</span>
            </button>
          </div>

          {/* Scrollable Content Container: Covers whole screen fully */}
          <div className="flex-grow overflow-y-auto relative z-10 py-6 sm:py-10">
            <div className="w-full space-y-10 pb-24">
              
              {/* Crop & Destination Display (Enlarged photo size, greenish theme, FULL-BLEED left-to-right) */}
              <div className="w-screen relative left-1/2 -translate-x-1/2 bg-white/95 border-y border-emerald-200/85 shadow-md">
                <div className="max-w-4xl mx-auto px-4 py-8 flex flex-col md:flex-row items-center gap-8">
                  <div className="shrink-0 relative">
                    <img
                      src={selectedCropObj.image}
                      alt={selectedCropId}
                      className="w-36 h-36 sm:w-48 sm:h-48 object-cover border-4 border-white shadow-lg rounded-none shrink-0"
                    />
                    <span className="absolute -top-2 -left-2 bg-krishi-forest text-white text-[10px] font-black uppercase px-2.5 py-1 rounded-none border border-emerald-800">
                      {lang === "en" ? "Selected Crop" : "छानिएको बाली"}
                    </span>
                  </div>
                  
                  <div className="flex-grow space-y-4 text-center md:text-left">
                    <div>
                      <h3 className="text-3xl sm:text-4xl font-black text-slate-800 uppercase tracking-wide leading-none">
                        {translations[lang][selectedCropObj.nameKey]}
                      </h3>
                      <p className="text-emerald-850 text-sm font-black mt-2">
                        {lang === "en" ? "Enter your listing details below to publish your harvest to nearby buyers." : "खरीदकर्ताहरूका लागि आफ्नो फसलको विवरण तल भर्नुहोस्।"}
                      </p>
                    </div>

                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                      <div className="bg-emerald-50/80 border border-emerald-200 px-4 py-2 rounded-none text-left min-w-[140px] shadow-sm">
                        <span className="text-[10px] text-emerald-700 font-bold uppercase tracking-wider block leading-none">{lang === "en" ? "Market Base Rate" : "बजार आधार मूल्य"}</span>
                        <strong className="text-slate-800 text-lg sm:text-xl font-black block mt-1">
                          Rs. {selectedCropObj.defaultLocalPrice} / {t.quantityUnit}
                        </strong>
                      </div>
                      
                      <div className="bg-krishi-forest text-white px-4 py-2 rounded-none text-left min-w-[160px] shadow-sm flex items-center gap-3">
                        <MapPin className="w-5 h-5 text-krishi-clay-light shrink-0" />
                        <div>
                          <span className="text-[10px] text-emerald-250 font-bold uppercase tracking-wider block leading-none">{t.targetDest}</span>
                          <strong className="text-white text-lg sm:text-xl font-black block mt-0.5">
                            {districts.find((d) => d.id === targetDistrictId)?.[lang] || targetDistrictId}
                          </strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form fields (FULL-BLEED left-to-right, Large Fonts) */}
              <div className="w-screen relative left-1/2 -translate-x-1/2 bg-white/95 border-y border-emerald-200/85 shadow-lg">
                <form onSubmit={handleSubmit} className="max-w-4xl mx-auto px-4 py-8 sm:py-12 space-y-8">
                  
                  <div className="space-y-2">
                    <label className="block text-lg font-black text-emerald-950 uppercase tracking-wider">
                      {t.quantity} ({t.quantityUnit})
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="w-full px-6 py-5 bg-white border-2 border-slate-200 rounded-none focus:outline-none focus:ring-2 focus:ring-krishi-forest focus:border-transparent transition-all placeholder:text-slate-400 text-2xl sm:text-3xl font-black text-slate-800"
                      placeholder={lang === "en" ? "e.g., 500" : "उदाहरण: ५००"}
                      required
                    />
                    <span className="text-sm text-emerald-800/80 font-bold mt-1 block">
                      {lang === "en" ? "Specify the exact total weight of crop currently ready for dispatch." : "हाल ढुवानीका लागि तयार रहेको बालीको जम्मा तौल उल्लेख गर्नुहोस्।"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-lg font-black text-emerald-950 uppercase tracking-wider">
                      {t.expectedPrice} (Rs. / {t.quantityUnit})
                    </label>
                    <input
                      type="number"
                      min="1"
                      value={expectedPrice}
                      onChange={(e) => setExpectedPrice(e.target.value)}
                      className="w-full px-6 py-5 bg-white border-2 border-slate-200 rounded-none focus:outline-none focus:ring-2 focus:ring-krishi-forest focus:border-transparent transition-all placeholder:text-slate-400 text-2xl sm:text-3xl font-black text-slate-800"
                      placeholder={lang === "en" ? "Expected Rs. per kg" : "प्रति केजी अपेक्षित मूल्य रु."}
                      required
                    />
                    <span className="text-sm text-emerald-800/80 font-bold mt-1 block">
                      {lang === "en" ? "Enter your desired price. Buyers will see this rate in the marketplace." : "आफ्नो अपेक्षित मूल्य राख्नुहोस्। व्यापारीहरूले बजारमा यही मूल्य देख्नेछन्।"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-lg font-black text-emerald-950 uppercase tracking-wider">
                      {t.harvestDate}
                    </label>
                    
                    {/* Google-style Date Select Dropdowns (No overlay calendar issues) */}
                    <div className="grid grid-cols-3 gap-2 sm:gap-4">
                      {/* Day Select */}
                      <div>
                        <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">{lang === "en" ? "Day" : "दिन"}</span>
                        <select
                          value={harvestDay}
                          onChange={(e) => setHarvestDay(e.target.value)}
                          className="w-full py-3 px-2 sm:py-4 px-4 bg-white border-2 border-slate-200 rounded-none focus:outline-none focus:ring-2 focus:ring-krishi-forest/50 focus:border-transparent transition-all text-sm sm:text-lg font-bold text-slate-800 appearance-none cursor-pointer"
                        >
                          {Array.from({ length: 32 }, (_, i) => i + 1).map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>

                      {/* Month Select */}
                      <div>
                        <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">{lang === "en" ? "Month" : "महिना"}</span>
                        <select
                          value={harvestMonth}
                          onChange={(e) => setHarvestMonth(e.target.value)}
                          className="w-full py-3 px-2 sm:py-4 px-4 bg-white border-2 border-slate-200 rounded-none focus:outline-none focus:ring-2 focus:ring-krishi-forest/50 focus:border-transparent transition-all text-sm sm:text-lg font-bold text-slate-800 appearance-none cursor-pointer"
                        >
                          {[
                            { val: 1, en: "Baisakh", ne: "वैशाख" },
                            { val: 2, en: "Jestha", ne: "जेठ" },
                            { val: 3, en: "Ashadh", ne: "असार" },
                            { val: 4, en: "Shrawan", ne: "साउन" },
                            { val: 5, en: "Bhadra", ne: "भदौ" },
                            { val: 6, en: "Ashwin", ne: "असोज" },
                            { val: 7, en: "Kartik", ne: "कात्तिक" },
                            { val: 8, en: "Mangsir", ne: "मंसिर" },
                            { val: 9, en: "Poush", ne: "पुस" },
                            { val: 10, en: "Magh", ne: "माघ" },
                            { val: 11, en: "Falgun", ne: "फागुन" },
                            { val: 12, en: "Chaitra", ne: "चैत" },
                          ].map((m) => (
                            <option key={m.val} value={m.val}>
                              {lang === "en" ? m.en : m.ne}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Year Select */}
                      <div>
                        <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">{lang === "en" ? "Year" : "वर्ष"}</span>
                        <select
                          value={harvestYear}
                          onChange={(e) => setHarvestYear(e.target.value)}
                          className="w-full py-3 px-2 sm:py-4 px-4 bg-white border-2 border-slate-200 rounded-none focus:outline-none focus:ring-2 focus:ring-krishi-forest/50 focus:border-transparent transition-all text-sm sm:text-lg font-bold text-slate-800 appearance-none cursor-pointer"
                        >
                          {Array.from({ length: 15 }, (_, i) => 2080 + i).map((y) => (
                            <option key={y} value={y}>{y} B.S.</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <span className="text-sm text-emerald-800/80 font-bold mt-1 block">
                      {lang === "en" ? "Select the day, month, and year of harvest (Nepali B.S. Calendar)." : "बाली कटनी गरिएको वा गरिने दिन, महिना र वर्ष (नेपाली विक्रम संवत) छान्नुहोस्।"}
                    </span>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-6 bg-krishi-forest hover:bg-krishi-forest-light text-white font-black text-xl sm:text-2xl rounded-none transition-all duration-300 transform active:scale-95 shadow-md shadow-krishi-forest/20 hover:shadow-lg hover:shadow-krishi-forest/30 flex items-center justify-center gap-3 uppercase tracking-wider cursor-pointer border-0 mt-4"
                  >
                    <PlusCircle className="w-7 h-7" />
                    <span>{t.submitPost}</span>
                  </button>
                </form>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
}

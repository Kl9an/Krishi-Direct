import React, { useState } from "react";
import { cropsList, getAIVendorRecommendation, formatBSDate, convertADToBS, formatNumber } from "../data/crops";
import { districts, getDistanceBetweenDistricts } from "../data/districts";
import { translations } from "../data/translations";
import { Search, MapPin, Truck, Phone, ShoppingCart, CheckCircle, ArrowRight, ShieldCheck, RefreshCw, X, Sparkles } from "lucide-react";

export default function VendorDashboard({ lang, user, postings, onPurchaseSuccess, purchases, onUpdateLocation }) {
  const t = translations[lang];

  // Filters state
  const [selectedCropFilter, setSelectedCropFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Buy Checkout state
  const [checkoutPost, setCheckoutPost] = useState(null);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [selectedLocationId, setSelectedLocationId] = useState(user.districtId || "");
  const [alertSuccess, setAlertSuccess] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("cod"); // "cod" | "esewa" | "khalti"

  // Handle location update
  const handleLocationSubmit = (e) => {
    e.preventDefault();
    if (!selectedLocationId) return;
    onUpdateLocation(selectedLocationId);
    setLocationDropdownOpen(false);
  };

  // Buy handler
  const handleBuy = (post) => {
    if (!user.districtId) {
      setLocationDropdownOpen(true);
      return;
    }
    setCheckoutPost(post);
  };

  const confirmPurchase = () => {
    if (!checkoutPost) return;

    if (selectedPaymentMethod === "esewa") {
      window.open("https://esewa.com.np/#/login", "_blank");
    } else if (selectedPaymentMethod === "khalti") {
      window.open("https://khalti.com", "_blank");
    }

    const distance = getDistanceBetweenDistricts(checkoutPost.farmerDistrictId, user.districtId);
    // Rough shipping fee estimate (Rs 0.08 per km per kg + Rs. 1500 base)
    const transportCost = Math.round(1500 + distance * checkoutPost.quantity * 0.06);
    const itemTotal = checkoutPost.price * checkoutPost.quantity;
    const finalTotal = itemTotal + transportCost;

    const record = {
      id: "purchase_" + Date.now(),
      cropId: checkoutPost.cropId,
      quantity: checkoutPost.quantity,
      price: checkoutPost.price,
      farmerName: checkoutPost.farmerName,
      farmerPhone: checkoutPost.farmerPhone,
      farmerDistrictId: checkoutPost.farmerDistrictId,
      vendorDistrictId: user.districtId,
      distanceKm: distance,
      transportCost,
      totalPaid: finalTotal,
      createdAt: new Date().toLocaleDateString(lang === "en" ? "en-US" : "ne-NP"),
      status: t.transitStarted,
    };

    onPurchaseSuccess(record, checkoutPost.id);
    setCheckoutPost(null);
    setAlertSuccess(true);
    setTimeout(() => {
      setAlertSuccess(false);
    }, 6000);
  };

  // Filter postings
  const filteredPostings = postings.filter((post) => {
    const crop = cropsList.find((c) => c.id === post.cropId);
    const cropName = crop ? (translations[lang][crop.nameKey] || "").toLowerCase() : "";
    const districtObj = districts.find((d) => d.id === post.farmerDistrictId);
    const districtName = districtObj ? (lang === "en" ? districtObj.en : districtObj.ne).toLowerCase() : "";
    
    const matchesCrop = selectedCropFilter === "all" || post.cropId === selectedCropFilter;
    const matchesSearch = 
      cropName.includes(searchTerm.toLowerCase()) || 
      districtName.includes(searchTerm.toLowerCase()) ||
      post.farmerName.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCrop && matchesSearch;
  });

  const vendorDistrictObj = districts.find((d) => d.id === user.districtId);
  const vendorDistrictName = vendorDistrictObj ? (lang === "en" ? vendorDistrictObj.en : vendorDistrictObj.ne) : "";

  return (
    <div className="space-y-10 py-6 max-w-7xl mx-auto px-4 sm:px-6">
      
      {/* Upper Panel: Vendor Header & Location Changer - Full bleed */}
      <div className="bg-gradient-to-r from-krishi-clay to-krishi-clay-light text-white shadow-xl rounded-none relative w-screen left-1/2 -translate-x-1/2 py-8 sm:py-12 border-x-0 mb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <span className="bg-white/20 text-xs font-semibold px-3 py-1 uppercase tracking-wider rounded-none">
              {t.vendor} {t.welcome}
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight mt-2 sm:text-4xl">
              {user.name}
            </h1>
            <p className="text-krishi-cream-light/80 text-sm mt-1.5 flex flex-wrap items-center gap-1.5 font-bold">
              <MapPin className="w-4 h-4 text-krishi-amber-light" />
              <span>{t.currentLocation}: </span>
              <strong className="text-white bg-white/10 px-2.5 py-0.5 border border-white/10 rounded-none">
                {user.districtId ? `${vendorDistrictName}` : "Not Set"}
              </strong>
            </p>
          </div>

          {/* Action button to change location */}
          <div className="relative">
            <button
              onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
              className="krishi-btn-secondary bg-white/10 text-white border-white/20 hover:bg-white/20 hover:border-white/30 rounded-none border py-3 px-5 text-sm font-bold flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>{t.changeLocation}</span>
            </button>

            {locationDropdownOpen && (
              <div className="absolute right-0 mt-3 w-72 sm:w-80 max-w-[calc(100vw-32px)] bg-white border border-slate-200 shadow-2xl p-4 text-slate-800 z-30 rounded-none">
                <form onSubmit={handleLocationSubmit} className="space-y-3.5">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {lang === "en" ? "Select Business District" : "व्यवसाय रहेको जिल्ला"}
                  </label>
                  <select
                    value={selectedLocationId}
                    onChange={(e) => setSelectedLocationId(e.target.value)}
                    className="krishi-select w-full rounded-none"
                    required
                  >
                    <option value="">-- Select --</option>
                    {districts.map((d) => (
                      <option key={d.id} value={d.id}>
                        {lang === "en" ? d.en : d.ne}
                      </option>
                    ))}
                  </select>
                  <div className="flex gap-2">
                    <button
                      type="submit"
                      className="krishi-btn-clay flex-1 text-xs py-2.5 rounded-none font-bold"
                    >
                      Save
                    </button>
                    <button
                      type="button"
                      onClick={() => setLocationDropdownOpen(false)}
                      className="krishi-btn-secondary flex-1 text-xs py-2.5 rounded-none font-bold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>

      {alertSuccess && (
        <div className="bg-emerald-50 border border-emerald-100 p-5 flex gap-4 text-emerald-800 text-sm shadow-md max-w-3xl mx-auto rounded-none">
          <CheckCircle className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-extrabold text-slate-800 text-sm mb-1">{t.purchaseSuccess}</h4>
            <p className="text-slate-500 leading-relaxed text-xs">
              {lang === "en" 
                ? "The direct delivery has been requested. Check the transaction log below for direct phone connection details to organize transport."
                : "सिधा ढुवानीको माग पठाइएको छ। ढुवानी व्यवस्थापनका लागि किसानसँग सम्पर्क गर्न तलको खरिद लेजर हेर्नुहोस्।"}
            </p>
          </div>
        </div>
      )}

      {/* Marketplace Feed & Search block - Full bleed */}
      <div className="bg-white border-y border-slate-150 shadow-sm rounded-none relative w-screen left-1/2 -translate-x-1/2 py-8 sm:py-12 mb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div>
              <h2 className="text-2xl font-black text-slate-800 flex items-center gap-2.5">
                <ShoppingCart className="w-6 h-6 text-krishi-clay" />
                <span>{t.marketplace}</span>
              </h2>
              <p className="text-slate-500 text-sm mt-1">{t.marketplaceSubTitle}</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              {/* Search */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
                <input
                  type="text"
                  placeholder={lang === "en" ? "Search crop or district..." : "बाली वा जिल्ला खोज्नुहोस्..."}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="krishi-input pr-4 py-2.5 text-sm w-full sm:w-60 rounded-none"
                  style={{ paddingLeft: "2.75rem" }}
                />
              </div>

              {/* Filter categories */}
              <select
                value={selectedCropFilter}
                onChange={(e) => setSelectedCropFilter(e.target.value)}
                className="krishi-select py-2.5 px-4 text-sm w-full sm:w-44 text-slate-600 rounded-none"
              >
                <option value="all">{lang === "en" ? "All Crops" : "सबै बालीहरू"}</option>
                {cropsList.map((c) => (
                  <option key={c.id} value={c.id}>
                    {translations[lang][c.nameKey]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Marketplace Cards grid */}
          {filteredPostings.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPostings.map((post) => {
                const crop = cropsList.find((c) => c.id === post.cropId);
                const districtObj = districts.find((d) => d.id === post.farmerDistrictId);
                
                // Calculate distance dynamically
                let distance = 0;
                let transitHrs = 0;
                if (user.districtId) {
                  distance = getDistanceBetweenDistricts(post.farmerDistrictId, user.districtId);
                  transitHrs = Math.round((distance / 45) + 2);
                }

                const aiRec = user.districtId 
                  ? getAIVendorRecommendation(post.cropId, post.harvestDate, distance, post.harvestDateBS, lang)
                  : null;

                return (
                  <div
                    key={post.id}
                    className="bg-slate-50/20 border border-slate-200 p-6 flex flex-col justify-between shadow-sm hover:shadow-lg transition-all duration-300 relative group overflow-hidden rounded-none animate-fade-in"
                  >
                    <div>
                      {/* Header */}
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          {crop && (
                            <img
                              src={crop.image}
                              alt={post.cropId}
                              className="w-20 h-20 sm:w-24 sm:h-24 object-cover border border-slate-200 rounded-none group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                          <div>
                            <h3 className="font-extrabold text-slate-800 text-lg sm:text-xl leading-tight">
                              {crop ? translations[lang][crop.nameKey] : post.cropId}
                            </h3>
                            <span className="text-slate-400 text-[10px] font-bold uppercase mt-1.5 tracking-wider block">
                              👨‍🌾 {post.farmerName}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Meta info grid */}
                      <div className="grid grid-cols-2 gap-3 py-3.5 border-y border-slate-100 text-xs font-semibold text-slate-600">
                        <div>
                          <div className="text-[9px] text-slate-400 font-bold uppercase">{t.quantity}</div>
                          <div className="text-sm font-bold text-slate-800">{formatNumber(post.quantity, lang)} {t.quantityUnit}</div>
                        </div>
                        <div>
                          <div className="text-[9px] text-slate-400 font-bold uppercase">{lang === "en" ? "Expected Price" : "किसानको अपेक्षित मूल्य"}</div>
                          <div className="text-sm font-bold text-slate-800">{lang === "en" ? "Rs." : "रु."} {formatNumber(post.price, lang)} /{t.quantityUnit}</div>
                        </div>
                      </div>

                      <div className="py-3.5 space-y-2 text-xxs font-bold text-slate-500">
                        <div className="flex justify-between items-center border-b border-slate-100/50 pb-1.5">
                          <span className="text-slate-400 uppercase tracking-wider">{t.harvestDate}:</span>
                          <span className="text-slate-600 font-extrabold text-[10px]">
                            {post.harvestDateBS ? formatBSDate(post.harvestDateBS, lang) : convertADToBS(post.harvestDate, lang)}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400 uppercase tracking-wider">{t.farmerLoc}:</span>
                          <span className="flex items-center gap-1 text-slate-700 font-extrabold">
                            <MapPin className="w-3.5 h-3.5 text-krishi-clay" />
                            {districtObj ? (lang === "en" ? districtObj.en : districtObj.ne) : post.farmerDistrictId}
                          </span>
                        </div>

                        {user.districtId ? (
                          <>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-400 uppercase tracking-wider">{t.distanceToFarmer}:</span>
                              <span className="flex items-center gap-1 text-slate-700 font-extrabold">
                                <Truck className="w-3.5 h-3.5 text-krishi-forest" />
                                {formatNumber(distance, lang)} {t.km}
                              </span>
                            </div>
                            <div className="flex justify-between items-center">
                              <span className="text-slate-400 uppercase tracking-wider">{t.transitTime}:</span>
                              <span className="text-slate-700 font-extrabold">
                                ~{formatNumber(transitHrs, lang)} {t.hours}
                              </span>
                            </div>
                          </>
                        ) : (
                          <div className="text-slate-400 font-medium italic text-center py-1">
                            {t.selectLocationFirst}
                          </div>
                        )}
                      </div>
                    </div>

                    {post.targetDistrictId && (
                      <div className="bg-krishi-cream/40 border border-slate-100 p-3 text-xxs font-semibold text-slate-600 mb-3.5 flex justify-between items-center rounded-none">
                        <span>{t.targetDest}:</span>
                        <span className="font-extrabold text-slate-800 bg-white border border-slate-100 px-2 py-0.5 shadow-sm rounded-none">
                          {districts.find((d) => d.id === post.targetDistrictId)?.[lang] || post.targetDistrictId}
                        </span>
                      </div>
                    )}

                    {/* AI Recommendation Box */}
                    {aiRec && (
                      <div className="mb-4 p-3 bg-gradient-to-br from-slate-50 to-slate-100/50 border border-slate-150 relative overflow-hidden transition-all duration-300 rounded-none">
                        <div className="flex justify-between items-center mb-1.5">
                          <div className="flex items-center gap-1">
                            <span className="p-0.5 text-emerald-600">
                              <Sparkles className="w-3 h-3 animate-pulse" />
                            </span>
                            <span className="text-[9px] font-black text-slate-500 tracking-tight uppercase">
                              {t.aiPurchaseAnalysis}
                            </span>
                          </div>
                          <span className={`text-[8px] font-extrabold px-2 py-0.5 rounded-none uppercase tracking-wider border ${
                            aiRec.score === "excellent" 
                              ? "bg-emerald-50 text-emerald-700 border-emerald-200" 
                              : aiRec.score === "caution"
                              ? "bg-red-50 text-red-700 border-red-200"
                              : "bg-amber-50 text-amber-700 border-amber-200"
                          }`}>
                            {aiRec.score === "excellent" 
                              ? t.qualityHigh 
                              : aiRec.score === "caution" 
                              ? t.qualityCaution 
                              : t.qualityGood}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-600 font-semibold leading-relaxed">
                          {lang === "en" ? aiRec.enReason : aiRec.neReason}
                        </p>
                        
                        <div className="flex gap-4 mt-2 pt-2 border-t border-slate-200/40 text-[8px] font-bold text-slate-400 uppercase tracking-wider">
                          <div>
                            {t.harvestAge}: <span className="text-slate-700 font-black">
                              {aiRec.diffDays < 0 
                                ? t.futureHarvest 
                                : aiRec.diffDays === 0 
                                ? t.harvestedToday 
                                : `${formatNumber(aiRec.diffDays, lang)} ${t.daysAgo}`}
                            </span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Action buttons */}
                    <div className="mt-4">
                      <button
                        onClick={() => handleBuy(post)}
                        className="w-full krishi-btn-clay py-3.5 text-sm font-black flex items-center justify-center gap-2 transition-all shadow-md rounded-none active:scale-95 cursor-pointer"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        <span>{t.buyNow}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400 text-sm font-medium border border-dashed border-slate-200 bg-slate-50/50 rounded-none">
              {lang === "en" ? "No postings match your search filters." : "खोजिएका फिल्टरहरूसँग मिल्ने कुनै उत्पादनहरू भेटिएनन्।"}
            </div>
          )}
        </div>
      </div>

      {/* Checkout Sheet overlay/modal */}
      {checkoutPost && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white max-w-lg w-full border border-slate-200 shadow-2xl overflow-hidden text-slate-800 rounded-none">
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b border-slate-100 bg-krishi-cream/30">
              <h3 className="font-extrabold text-lg text-slate-800 flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-krishi-clay" />
                <span>{t.confirmPurchase}</span>
              </h3>
              <button
                onClick={() => setCheckoutPost(null)}
                className="w-8 h-8 hover:bg-slate-50 flex items-center justify-center text-slate-500 active:scale-95 transition-all border border-slate-200 rounded-none"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
              {/* Product and Farmer description card */}
              <div className="bg-krishi-cream/40 p-4 border border-slate-100 flex gap-4 rounded-none">
                {cropsList.find((c) => c.id === checkoutPost.cropId) && (
                  <img
                    src={cropsList.find((c) => c.id === checkoutPost.cropId).image}
                    alt={checkoutPost.cropId}
                    className="w-16 h-16 object-cover border border-slate-200 rounded-none"
                  />
                )}
                <div>
                  <h4 className="font-extrabold text-slate-800 text-lg">
                    {cropsList.find((c) => c.id === checkoutPost.cropId)
                      ? translations[lang][cropsList.find((c) => c.id === checkoutPost.cropId).nameKey]
                      : checkoutPost.cropId}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    {t.farmerName}: <strong>{checkoutPost.farmerName}</strong>
                  </p>
                </div>
              </div>

              {/* Transit calculation specifics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="border border-slate-100 p-3.5 text-center bg-slate-50/50 rounded-none">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.distanceToFarmer}</span>
                  <div className="text-xl font-black text-slate-800 mt-1">
                    {formatNumber(getDistanceBetweenDistricts(checkoutPost.farmerDistrictId, user.districtId), lang)} {t.km}
                  </div>
                  <span className="text-[9px] text-slate-500 block mt-0.5">
                    {districts.find((d) => d.id === checkoutPost.farmerDistrictId)?.[lang]} → {vendorDistrictName}
                  </span>
                </div>

                <div className="border border-slate-100 p-3.5 text-center bg-slate-50/50 rounded-none">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t.transitTime}</span>
                  <div className="text-xl font-black text-slate-800 mt-1">
                    ~{formatNumber(Math.round((getDistanceBetweenDistricts(checkoutPost.farmerDistrictId, user.districtId) / 45) + 2), lang)} {t.hours}
                  </div>
                  <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">
                    Direct Shipping
                  </span>
                </div>
              </div>

              {/* Cost break ledger */}
              <div className="space-y-2.5 pt-3 border-t border-slate-100 text-xs font-semibold text-slate-600">
                <div className="flex justify-between">
                  <span>{lang === "en" ? "Produce cost" : "कृषि उपज लागत"}:</span>
                  <span className="text-slate-800">{lang === "en" ? "Rs." : "रु."} {formatNumber(checkoutPost.price * checkoutPost.quantity, lang)}</span>
                </div>
                <div className="flex justify-between">
                  <span>{t.transportCost}:</span>
                  <span className="text-slate-800">
                    {lang === "en" ? "Rs." : "रु."} {formatNumber(Math.round(1500 + getDistanceBetweenDistricts(checkoutPost.farmerDistrictId, user.districtId) * checkoutPost.quantity * 0.06), lang)}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-100 font-extrabold text-sm">
                  <span className="text-slate-800">{t.totalAmount}:</span>
                  <span className="text-krishi-clay-dark">
                    {lang === "en" ? "Rs." : "रु."} {formatNumber(checkoutPost.price * checkoutPost.quantity + Math.round(1500 + getDistanceBetweenDistricts(checkoutPost.farmerDistrictId, user.districtId) * checkoutPost.quantity * 0.06), lang)}
                  </span>
                </div>
              </div>

              {/* Informational banner about direct trade savings */}
              <div className="bg-emerald-50 border border-emerald-100/50 p-4 flex gap-3 text-emerald-800 text-[11px] leading-relaxed rounded-none">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <h5 className="font-bold text-slate-800 mb-0.5">{t.middlemanSaving}</h5>
                  <p className="text-slate-500">{t.middlemanInfo}</p>
                </div>
              </div>

              {/* Payment Option Selection */}
              <div className="space-y-3 pt-3 border-t border-slate-100">
                <label className="block text-xs font-black text-slate-500 uppercase tracking-wider">
                  {lang === "en" ? "Select Payment Method" : "भुक्तानी विधि चयन गर्नुहोस्"}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod("cod")}
                    className={`p-3 border text-center transition-all rounded-none cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                      selectedPaymentMethod === "cod"
                        ? "border-krishi-clay bg-krishi-clay/5 ring-1 ring-krishi-clay font-bold"
                        : "border-slate-200 hover:border-slate-350 bg-white"
                    }`}
                  >
                    <span className="text-xl">💵</span>
                    <span className="text-[10px] font-black uppercase text-slate-700 leading-tight">
                      {lang === "en" ? "Cash on Delivery" : "सामान पाएपछि नगद"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod("esewa")}
                    className={`p-3 border text-center transition-all rounded-none cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                      selectedPaymentMethod === "esewa"
                        ? "border-emerald-600 bg-emerald-50/50 ring-1 ring-emerald-500 font-bold"
                        : "border-slate-200 hover:border-slate-350 bg-white"
                    }`}
                  >
                    <span className="text-xs bg-[#60BB46] text-white px-2 py-0.5 rounded-none font-extrabold">eSewa</span>
                    <span className="text-[10px] font-black uppercase text-slate-700 leading-tight">
                      {lang === "en" ? "eSewa Pay" : "ईसेवा भुक्तानी"}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPaymentMethod("khalti")}
                    className={`p-3 border text-center transition-all rounded-none cursor-pointer flex flex-col items-center justify-center gap-1.5 ${
                      selectedPaymentMethod === "khalti"
                        ? "border-purple-600 bg-purple-50/50 ring-1 ring-purple-500 font-bold"
                        : "border-slate-200 hover:border-slate-350 bg-white"
                    }`}
                  >
                    <span className="text-xs bg-[#5C2D91] text-white px-2 py-0.5 rounded-none font-extrabold">Khalti</span>
                    <span className="text-[10px] font-black uppercase text-slate-700 leading-tight">
                      {lang === "en" ? "Khalti Pay" : "खल्ती भुक्तानी"}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer with Call option and Payment confirm buttons */}
            <div className="flex flex-col sm:flex-row gap-3 p-6 border-t border-slate-100 bg-slate-50/50">
              <a
                href={`tel:${checkoutPost.farmerPhone}`}
                className="krishi-btn-secondary py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-none border border-slate-250 hover:bg-slate-50 text-slate-700 shrink-0"
              >
                <Phone className="w-4 h-4 text-krishi-forest" />
                <span>{t.callFarmer}</span>
              </a>
              <button
                onClick={confirmPurchase}
                className="krishi-btn-clay flex-grow py-3 text-sm font-bold flex items-center justify-center gap-2 rounded-none"
              >
                <span>{selectedPaymentMethod === "cod" ? t.confirmPurchase : (lang === "en" ? "Pay & Confirm" : "भुक्तानी र पुष्टि गर्नुहोस्")}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setCheckoutPost(null)}
                className="krishi-btn-secondary py-3 text-sm font-semibold rounded-none sm:px-6"
              >
                {t.cancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

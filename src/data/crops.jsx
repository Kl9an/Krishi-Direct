import React from "react";

// Crop data with inline SVG renderers so there are no broken images or dependencies.
export const cropsList = [
  {
    id: "tomato",
    nameKey: "tomato",
    defaultLocalPrice: 55, // Rs. per kg
    image: "https://images.unsplash.com/photo-1595855759920-86582396756a?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="13" r="8" fill="#EF4444" />
        <path d="M12 5C11 3.5 9.5 2 9.5 2C9.5 2 11 4 12 5Z" fill="#10B981" />
        <path d="M12 5C13 3.5 14.5 2 14.5 2C14.5 2 13 4 12 5Z" fill="#10B981" />
        <path d="M12 5V2" stroke="#10B981" strokeWidth="2" strokeLinecap="round" />
        <circle cx="10" cy="11" r="1.5" fill="#F87171" opacity="0.6" />
      </svg>
    ),
    marketPrices: {
      kalimati: [58, 62, 70, 75, 82, 85, 90], // price timeline
      balkhu: [55, 60, 68, 72, 78, 80, 88],
      pokhara: [65, 70, 72, 78, 85, 88, 95],
      chitwanRate: [40, 42, 45, 48, 50, 52, 55]
    }
  },
  {
    id: "potato",
    nameKey: "potato",
    defaultLocalPrice: 35,
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="12" cy="12" rx="9" ry="7" fill="#D97706" />
        <circle cx="8" cy="11" r="0.75" fill="#78350F" opacity="0.7" />
        <circle cx="15" cy="10" r="0.75" fill="#78350F" opacity="0.7" />
        <circle cx="11" cy="14" r="0.75" fill="#78350F" opacity="0.7" />
        <circle cx="16" cy="13" r="0.75" fill="#78350F" opacity="0.7" />
      </svg>
    ),
    marketPrices: {
      kalimati: [36, 38, 40, 42, 45, 46, 48],
      balkhu: [34, 36, 38, 40, 42, 44, 45],
      pokhara: [42, 44, 46, 48, 52, 54, 56],
      chitwanRate: [28, 30, 31, 32, 33, 34, 35]
    }
  },
  {
    id: "onion",
    nameKey: "onion",
    defaultLocalPrice: 65,
    image: "https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3C8 3 5 7 5 12C5 17.5 8.5 21 12 21C15.5 21 19 17.5 19 12C19 7 16 3 12 3Z" fill="#C084FC" />
        <path d="M12 2C12 2 11 4 12 5C13 4 12 2 12 2Z" fill="#84CC16" />
        <path d="M9 12C9 8 11.5 5 12 5" stroke="#E9D5FF" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M15 12C15 8 12.5 5 12 5" stroke="#E9D5FF" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M12 21V19" stroke="#E9D5FF" strokeWidth="1" />
      </svg>
    ),
    marketPrices: {
      kalimati: [70, 72, 75, 78, 80, 82, 85],
      balkhu: [68, 70, 72, 74, 76, 78, 81],
      pokhara: [75, 78, 82, 85, 90, 92, 95],
      chitwanRate: [58, 60, 62, 63, 64, 65, 66]
    }
  },
  {
    id: "ginger",
    nameKey: "ginger",
    defaultLocalPrice: 120,
    image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M6 14C5 12 5 10 7 9C9 8 10 9 11 8C12 7 11 5 13 4C15 3 16.5 4.5 15.5 6.5C14.5 8.5 15 10 16.5 11C18 12 20 11 20 13C20 15 18 16.5 16 16C14 15.5 13 16 12.5 18C12 20 10 20.5 8.5 20C7 19.5 7.5 17.5 8.5 16C9.5 14.5 7.5 15 6 14Z" fill="#FBBF24" />
        <path d="M9 11C8 10.5 8 10 8.5 9.5" stroke="#D97706" strokeWidth="1" strokeLinecap="round" />
        <path d="M14 13C14.5 14 15 14.5 15.5 14" stroke="#D97706" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
    marketPrices: {
      kalimati: [130, 132, 135, 140, 145, 150, 160],
      balkhu: [125, 128, 132, 135, 138, 142, 152],
      pokhara: [140, 142, 148, 152, 155, 160, 168],
      chitwanRate: [110, 112, 115, 118, 120, 122, 125]
    }
  },
  {
    id: "cauliflower",
    nameKey: "cauliflower",
    defaultLocalPrice: 50,
    image: "https://images.unsplash.com/photo-1568584711271-6c929fb49b60?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z" fill="#10B981" />
        <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6C8.68629 6 6 8.68629 6 12C6 15.3137 8.68629 18 12 18Z" fill="#F3F4F6" />
        <circle cx="10" cy="10" r="2.5" fill="#E5E7EB" />
        <circle cx="14" cy="11" r="2" fill="#E5E7EB" />
        <circle cx="11" cy="14" r="2.5" fill="#E5E7EB" />
      </svg>
    ),
    marketPrices: {
      kalimati: [48, 52, 55, 58, 62, 65, 70],
      balkhu: [45, 50, 52, 55, 60, 62, 67],
      pokhara: [55, 58, 62, 65, 68, 72, 78],
      chitwanRate: [35, 38, 40, 42, 45, 48, 50]
    }
  },
  {
    id: "cabbage",
    nameKey: "cabbage",
    defaultLocalPrice: 28,
    image: "https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="8" fill="#34D399" />
        <path d="M7 8C8.5 9 10 8 12 7" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M17 8C15.5 9 14 8 12 7" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M12 7V17" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M8 14C10 15 12 14 16 14" stroke="#059669" strokeWidth="1" strokeLinecap="round" />
      </svg>
    ),
    marketPrices: {
      kalimati: [25, 28, 30, 32, 35, 36, 40],
      balkhu: [22, 25, 28, 30, 32, 34, 38],
      pokhara: [32, 35, 38, 40, 42, 45, 48],
      chitwanRate: [18, 20, 22, 24, 25, 26, 28]
    }
  },
  {
    id: "garlic",
    nameKey: "garlic",
    defaultLocalPrice: 180,
    image: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3C8 3 6 7 6 12C6 17.5 8.5 21 12 21C15.5 21 18 17.5 18 12C18 7 16 3 12 3Z" fill="#F9FAFB" />
        <path d="M12 21V11" stroke="#E5E7EB" strokeWidth="1" />
        <path d="M9 20C9 18 10 14 12 11" stroke="#E5E7EB" strokeWidth="1" />
        <path d="M15 20C15 18 14 14 12 11" stroke="#E5E7EB" strokeWidth="1" />
        <path d="M12 3C11.5 4.5 11.5 6 12 7.5" stroke="#84CC16" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    marketPrices: {
      kalimati: [190, 195, 200, 205, 215, 220, 230],
      balkhu: [185, 190, 195, 200, 208, 212, 222],
      pokhara: [200, 205, 210, 220, 225, 235, 245],
      chitwanRate: [170, 172, 175, 178, 180, 182, 185]
    }
  },
  {
    id: "chilli",
    nameKey: "chilli",
    defaultLocalPrice: 75,
    image: "https://images.unsplash.com/photo-1588252390747-d57e4e1a6c4b?auto=format&fit=crop&w=600&q=80",
    icon: (className) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 5C7.5 3.5 6 2 6 2C6 2 7 3.5 7.5 5C8 6.5 7 8 7 8L9.5 8.5C9.5 8.5 9 7.5 8 5Z" fill="#10B981" />
        <path d="M7 8C7 8 8 11 11 14C14 17 18 18 18 18C18 18 18 15 16 12C14 9 10 7.5 7 8Z" fill="#10B981" />
        <path d="M18 18C19.5 18.5 21.5 19.5 21.5 19.5" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="11.5" cy="11.5" r="1" fill="#34D399" opacity="0.5" />
      </svg>
    ),
    marketPrices: {
      kalimati: [75, 80, 85, 90, 92, 95, 100],
      balkhu: [72, 78, 80, 85, 88, 90, 96],
      pokhara: [85, 90, 92, 98, 102, 105, 112],
      chitwanRate: [68, 70, 72, 73, 74, 75, 76]
    }
  }
];

// Heuristics for AI recommendations based on crop and quantity.
// It searches for districts in Nepal with high wholesale market potential.
// To make it look extremely authentic and "human-ish", we pick regions based on real geography:
// - Kathmandu (Kathmandu Valley) has the highest prices because of urban density.
// - Kaski (Pokhara) has high tourism demand and prices.
// - Rupandehi (Butwal/Bhairahawa) has industrial and urban demand.
// - Morang (Biratnagar) has eastern hub demand.
// - Parsa (Birgunj) has central terai demand.
export function getAISuggestions(cropId, quantityKg, originDistrictId, districtsList) {
  const crop = cropsList.find((c) => c.id === cropId);
  if (!crop) return [];

  const originDistrict = districtsList.find((d) => d.id === originDistrictId);
  if (!originDistrict) return [];

  // Candidate districts for selling (large urban/market centers in Nepal)
  const marketCenters = [
    { id: "kathmandu", nameEn: "Kathmandu", nameNe: "काठमाडौँ", basePriceMultiplier: 1.5, demandLevel: "High / उच्च" },
    { id: "kaski", nameEn: "Pokhara (Kaski)", nameNe: "पोखरा (कास्की)", basePriceMultiplier: 1.35, demandLevel: "High / उच्च" },
    { id: "rupandehi", nameEn: "Butwal (Rupandehi)", nameNe: "बुटवल (रुपन्देही)", basePriceMultiplier: 1.25, demandLevel: "Medium-High / मध्यम-उच्च" },
    { id: "morang", nameEn: "Biratnagar (Morang)", nameNe: "विराटनगर (मोरङ)", basePriceMultiplier: 1.2, demandLevel: "Medium / मध्यम" },
    { id: "parsa", nameEn: "Birgunj (Parsa)", nameNe: "वीरगञ्ज (पर्सा)", basePriceMultiplier: 1.15, demandLevel: "Medium / मध्यम" },
  ];

  const results = marketCenters
    .filter((mc) => mc.id !== originDistrictId) // Don't suggest selling to the same district
    .map((mc) => {
      const destinationDistrict = districtsList.find((d) => d.id === mc.id);
      
      // Calculate distance using Haversine formula
      const R = 6371; // Earth radius in km
      const dLat = ((destinationDistrict.lat - originDistrict.lat) * Math.PI) / 180;
      const dLon = ((destinationDistrict.lon - originDistrict.lon) * Math.PI) / 180;
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((originDistrict.lat * Math.PI) / 180) *
          Math.cos((destinationDistrict.lat * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distanceKm = Math.round(R * c);

      // Estimated price in destination (premium over local price)
      const destinationPrice = Math.round(crop.defaultLocalPrice * mc.basePriceMultiplier);
      const localPrice = Math.round(crop.defaultLocalPrice * 0.85); // Middlemen buy locally below average price

      // Transport cost logic:
      // In Nepal, mountain transport is expensive. Let's charge Rs. 0.08 per km per kg of cargo, plus a base fee of Rs. 1500.
      const transportCost = Math.round(1500 + distanceKm * quantityKg * 0.06);

      const revenueDestination = destinationPrice * quantityKg;
      const netProfitDestination = revenueDestination - transportCost;
      const revenueLocal = localPrice * quantityKg; // local selling has 0 transport cost
      
      const profitComparison = netProfitDestination - revenueLocal;

      return {
        districtId: mc.id,
        districtEn: mc.nameEn,
        districtNe: mc.nameNe,
        distanceKm,
        destinationPrice,
        localPrice,
        transportCost,
        netProfit: netProfitDestination,
        profitComparison, // How much more they make vs local
        demandLevel: mc.demandLevel,
      };
    })
    .sort((a, b) => b.profitComparison - a.profitComparison); // Sort by highest profit improvement

  return results.slice(0, 3); // Return top 3 suggestions
}

// Deterministic helper to generate a realistic wholesale market rate for any crop + district combination in Nepal
export function getPriceForDistrict(cropId, districtId) {
  const crop = cropsList.find((c) => c.id === cropId);
  if (!crop) return 0;
  
  // Major market hubs get premium price rates
  if (districtId === "kathmandu" || districtId === "lalitpur" || districtId === "bhaktapur") {
    return Math.round(crop.defaultLocalPrice * 1.45);
  }
  if (districtId === "kaski") {
    return Math.round(crop.defaultLocalPrice * 1.3);
  }
  if (districtId === "rupandehi" || districtId === "morang") {
    return Math.round(crop.defaultLocalPrice * 1.2);
  }
  
  // Deterministic seed based on districtId and cropId for stable rates
  let hash = 0;
  const str = cropId + districtId;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  // Variance between -15% and +20%
  const variancePercent = ((Math.abs(hash) % 36) - 15) / 100;
  return Math.round(crop.defaultLocalPrice * (1 + variancePercent));
}

// AI purchase recommendations for vendors based on crop type, harvest age, and transit logistics.
export function getAIVendorRecommendation(cropId, harvestDate, distanceKm, harvestDateBS = null, lang = "en") {
  const isPerishable = ["tomato", "cauliflower", "cabbage", "chilli"].includes(cropId);
  
  // Parse date
  const harvest = new Date(harvestDate);
  const today = new Date();
  
  // Reset time to midnight to avoid hourly issues
  harvest.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  
  const diffTime = today.getTime() - harvest.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  
  // Transit time in hours
  // 45 km/h average speed in Nepal, adding 2 hours warehouse loading buffer
  const transitHrs = Math.round((distanceKm / 45) + 2);
  
  let score = "good"; // "excellent" | "good" | "caution"
  let code = "GOOD_BUY";
  let enReason = "";
  let neReason = "";
  
  const formattedBS = harvestDateBS 
    ? formatBSDate(harvestDateBS, lang)
    : convertADToBS(harvestDate, lang);
  
  if (diffDays < 0) {
    // Harvest is in the future
    score = "excellent";
    code = "PRE_HARVEST";
    enReason = `Pre-harvest order scheduled for harvest on ${harvestDateBS || harvestDate}. Direct purchase ensures maximum freshness on arrival.`;
    neReason = `यो फसल ${formattedBS} मा कटनी हुने तालिका छ। पूर्व-बुकिङ खरिदले ढुवानी हुँदा पूर्ण ताजगी सुनिश्चित गर्छ।`;
  } else if (isPerishable) {
    const totalAgeDaysWithTransit = diffDays + (transitHrs / 24);
    if (totalAgeDaysWithTransit > 4.5) {
      score = "caution";
      code = "HIGH_RISK";
      enReason = `High Spoilage Risk: Harvested ${diffDays} days ago. Combined with ${transitHrs} hours transit, quality may degrade before delivery.`;
      neReason = `बिग्रेने उच्च जोखिम: फसल कटनी भएको ${toNepaliDigits(diffDays)} दिन भइसक्यो र ${toNepaliDigits(transitHrs)} घण्टाको ढुवानी समयले गर्दा आइपुग्दा गुणस्तर घट्न सक्छ।`;
    } else if (totalAgeDaysWithTransit <= 2 && distanceKm < 150) {
      score = "excellent";
      code = "PEAK_FRESHNESS";
      enReason = `Excellent: Freshly harvested (${diffDays} days ago) and located nearby (${distanceKm} km). Minimal travel spoilage risk.`;
      neReason = `उत्कृष्ट: भर्खरै कटनी गरिएको (${toNepaliDigits(diffDays)} दिन अघि) र नजिकै (${toNepaliDigits(distanceKm)} कि.मी.) रहेको। ढुवानीमा बिग्रिने जोखिम शून्य प्राय छ।`;
    } else {
      score = "good";
      code = "STANDARD_FRESH";
      enReason = `Good Buy: Crop is moderately fresh. Standard transit duration applies (${transitHrs} hours). Recommended to dispatch quickly.`;
      neReason = `राम्रो खरिद: फसल सामान्य ताजा छ। ढुवानी समय (${toNepaliDigits(transitHrs)} घण्टा) अनुकूल छ। चाँडै ढुवानी सुरु गर्न सिफारिस गरिन्छ।`;
    }
  } else {
    // Durable (potato, onion, ginger, garlic)
    if (diffDays > 25) {
      score = "caution";
      code = "INSPECT_QUALITY";
      enReason = `Caution: Harvested ${diffDays} days ago. Ensure appropriate storage conditions to check for sprouts or weight loss.`;
      neReason = `सतर्कता: कटनी गरिएको ${toNepaliDigits(diffDays)} दिन भयो। गुणस्तर जाँच गर्न र उम्रिने/ओस घट्ने समस्या हेर्न आवश्यक छ।`;
    } else if (distanceKm > 320) {
      score = "good";
      code = "LONG_DISTANCE";
      enReason = `Good Buy: Highly durable crop, but transport distance is long (${distanceKm} km). Higher transport costs offset local margins.`;
      neReason = `राम्रो खरिद: लामो समय टिक्ने बाली हो, तर ढुवानी दूरी (${toNepaliDigits(distanceKm)} कि.मी.) धेरै छ। बढी ढुवानी खर्चका कारण नाफा सामान्य रहनेछ।`;
    } else {
      score = "excellent";
      code = "EXCELLENT_DURABLE";
      enReason = `Highly Recommended: Fresh durable stock, low transport cost, and long storage shelf life. Excellent margin.`;
      neReason = `अत्यधिक सिफारिस: ताजा र लामो समय टिक्ने बाली, कम ढुवानी खर्च र धेरै समय भण्डारण गर्न सकिने। उच्च नाफा हुने।`;
    }
  }
  
  return { score, code, enReason, neReason, transitHrs, diffDays };
}

// Helpers for Nepali digits and B.S. calendar formatting
export function toNepaliDigits(str) {
  if (str === undefined || str === null) return "";
  const nepaliDigits = {
    '0': '०', '1': '१', '2': '२', '3': '३', '4': '४',
    '5': '५', '6': '६', '7': '७', '8': '८', '9': '९'
  };
  return str.toString().replace(/[0-9]/g, (w) => nepaliDigits[w]);
}

export function formatBSDate(dateBS, lang) {
  if (!dateBS) return "";
  if (lang === "ne") {
    let formatted = dateBS.replace("B.S.", "वि.सं.");
    return toNepaliDigits(formatted);
  }
  return dateBS;
}

export function convertADToBS(adDateStr, lang) {
  if (!adDateStr) return "";
  // If it's already a BS date (contains B.S. or वि.सं.), return it formatted
  if (adDateStr.includes("B.S.") || adDateStr.includes("वि.सं.")) {
    return formatBSDate(adDateStr, lang);
  }
  
  const date = new Date(adDateStr);
  if (isNaN(date.getTime())) return adDateStr; // Return original if invalid
  
  const yearAD = date.getFullYear();
  const monthAD = date.getMonth(); // 0-11
  const dayAD = date.getDate();
  
  let bsYear = yearAD + 57;
  let bsMonthIndex = 0; // 0-11 for Baisakh-Chaitra
  let bsDay = 1;
  
  const monthsInfo = [
    { nameEn: "Baisakh", nameNe: "वैशाख", startMonthAD: 3, startDayAD: 14 },
    { nameEn: "Jestha", nameNe: "जेठ", startMonthAD: 4, startDayAD: 15 },
    { nameEn: "Ashadh", nameNe: "असार", startMonthAD: 5, startDayAD: 16 },
    { nameEn: "Shrawan", nameNe: "साउन", startMonthAD: 6, startDayAD: 17 },
    { nameEn: "Bhadra", nameNe: "भदौ", startMonthAD: 7, startDayAD: 18 },
    { nameEn: "Ashwin", nameNe: "असोज", startMonthAD: 8, startDayAD: 18 },
    { nameEn: "Kartik", nameNe: "कात्तिक", startMonthAD: 9, startDayAD: 18 },
    { nameEn: "Mangsir", nameNe: "मंसिर", startMonthAD: 10, startDayAD: 17 },
    { nameEn: "Poush", nameNe: "पुस", startMonthAD: 11, startDayAD: 16 },
    { nameEn: "Magh", nameNe: "माघ", startMonthAD: 0, startDayAD: 15 },
    { nameEn: "Falgun", nameNe: "फागुन", startMonthAD: 1, startDayAD: 13 },
    { nameEn: "Chaitra", nameNe: "चैत", startMonthAD: 2, startDayAD: 14 }
  ];
  
  if (monthAD < 3 || (monthAD === 3 && dayAD < 14)) {
    bsYear = yearAD + 56;
  }
  
  const transitionDays = [15, 13, 14, 14, 15, 16, 17, 18, 18, 18, 17, 16]; 
  const beforeMonthBS = [8, 9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7]; 
  const afterMonthBS = [9, 10, 11, 0, 1, 2, 3, 4, 5, 6, 7, 8];
  
  const transDay = transitionDays[monthAD];
  if (dayAD < transDay) {
    bsMonthIndex = beforeMonthBS[monthAD];
    const prevADMonthDays = new Date(yearAD, monthAD, 0).getDate();
    const prevTransitionDay = transitionDays[monthAD === 0 ? 11 : monthAD - 1];
    bsDay = dayAD + (prevADMonthDays - prevTransitionDay + 1);
  } else {
    bsMonthIndex = afterMonthBS[monthAD];
    bsDay = dayAD - transDay + 1;
  }
  
  const monthObj = monthsInfo[bsMonthIndex];
  const monthName = lang === "en" ? monthObj.nameEn : monthObj.nameNe;
  
  const finalStr = `${bsYear} ${monthName} ${bsDay} B.S.`;
  return formatBSDate(finalStr, lang);
}

export function formatNumber(value, lang) {
  if (value === undefined || value === null) return "";
  if (lang === "ne") {
    return toNepaliDigits(value);
  }
  return value.toString();
}


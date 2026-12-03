let currentPage = 1;
const totalPages = 10;

// 1. Page Navigation (Next / Prev / Keyboard Arrows) - Front Page 1 ko kuch change nahi karega
function showPage(pageNumber) {
  for (let i = 1; i <= totalPages; i++) {
    const pageEl = document.getElementById(`page${i}`);
    if (pageEl) pageEl.classList.remove("active");
  }
  const targetPage = document.getElementById(`page${pageNumber}`);
  if (targetPage) targetPage.classList.add("active");

  const indicator = document.getElementById("pageIndicator");
  if (indicator) indicator.innerText = `Page ${pageNumber} / ${totalPages}`;

  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

function nextPage() {
  if (currentPage < totalPages) {
    currentPage++;
    showPage(currentPage);
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    showPage(currentPage);
  }
}

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") nextPage();
  if (e.key === "ArrowLeft") prevPage();
});

// 2. Listen Button (Har Page ka content bolkar sunayega)
function speakCurrentPage() {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const activePage = document.getElementById(`page${currentPage}`);
  if (!activePage) return;

  const speech = new SpeechSynthesisUtterance(activePage.innerText);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}

// 3. Food & Vegetable Nutrition Database
const offlineNutritionLookup = {
  tomato: { name: "Fresh Tomato 🍅", kcal: "18 kcal", fat: "0.2g", carbs: "3.9g", prot: "0.9g", verdict: "Super Healthy & Rich in Lycopene!", vit: "Vitamin C, K", fresh: "98%" },
  carrot: { name: "Organic Carrot 🥕", kcal: "41 kcal", fat: "0.2g", carbs: "9.6g", prot: "0.9g", verdict: "Great for Eyes & Immunity!", vit: "Vitamin A, K1", fresh: "97%" },
  broccoli: { name: "Green Broccoli 🥦", kcal: "34 kcal", fat: "0.4g", carbs: "6.6g", prot: "2.8g", verdict: "High Protein & Detox Superfood!", vit: "Vitamin C, Folate", fresh: "99%" },
  potato: { name: "Potato 🥔", kcal: "77 kcal", fat: "0.1g", carbs: "17g", prot: "2.0g", verdict: "Good Energy & Potassium Source!", vit: "Vitamin C, B6", fresh: "96%" },
  apple: { name: "Fresh Apple 🍎", kcal: "95 kcal", fat: "0.3g", carbs: "25g", prot: "0.5g", verdict: "Super Healthy & High Fiber!", vit: "Vitamin C, Potassium", fresh: "98%" },
  banana: { name: "Ripe Banana 🍌", kcal: "89 kcal", fat: "0.3g", carbs: "23g", prot: "1.1g", verdict: "Instant Energy & Rich in Potassium!", vit: "Vitamin B6, C", fresh: "97%" },
  paneer: { name: "Fresh Paneer 🧀", kcal: "265 kcal", fat: "20g", carbs: "1.2g", prot: "18g", verdict: "High Protein & Calcium Rich!", vit: "Vitamin B12, D", fresh: "95%" },
  spinach: { name: "Fresh Spinach 🥬", kcal: "23 kcal", fat: "0.4g", carbs: "3.6g", prot: "2.9g", verdict: "Iron & Antioxidant Powerhouse!", vit: "Vitamin A, C, K, Iron", fresh: "98%" },
  orange: { name: "Juicy Orange 🍊", kcal: "47 kcal", fat: "0.1g", carbs: "12g", prot: "0.9g", verdict: "Immunity Booster & Hydrating!", vit: "Vitamin C, Folate", fresh: "97%" }
};

// 4. Page 5 Quick Scan Buttons (Dal, Apple, Burger, Salad)
function quickScan(name, emoji, kcal, fat, carbs, prot, verdict, vitamins, freshScore) {
  const preview = document.getElementById("previewImg");
  const scanEmoji = document.getElementById("scanEmoji");
  if (preview) preview.style.display = "none";
  if (scanEmoji) {
    scanEmoji.style.display = "block";
    scanEmoji.innerText = emoji;
  }
  updateScanUI(name, kcal, fat, carbs, prot, verdict, vitamins, freshScore);
}

// Page 5, Page 6 (Nutrition Lab) aur Page 7 (Freshness) ko ek saath update karein
function updateScanUI(name, kcal, fat, carbs, prot, verdict, vitamins, freshScore) {
  if (document.getElementById("scanKcal")) document.getElementById("scanKcal").innerText = kcal;
  if (document.getElementById("scanFat")) document.getElementById("scanFat").innerText = fat;
  if (document.getElementById("scanCarbs")) document.getElementById("scanCarbs").innerText = carbs;
  if (document.getElementById("scanProt")) document.getElementById("scanProt").innerText = prot;
  if (document.getElementById("scanTitle")) document.getElementById("scanTitle").innerText = `Selected: ${name}`;
  if (document.getElementById("scanVerdict")) document.getElementById("scanVerdict").innerText = verdict;

  if (document.getElementById("labKcal")) document.getElementById("labKcal").innerText = kcal;
  if (document.getElementById("labProt")) document.getElementById("labProt").innerText = prot;
  if (document.getElementById("labCarbs")) document.getElementById("labCarbs").innerText = carbs;
  if (document.getElementById("labFat")) document.getElementById("labFat").innerText = fat;
  if (document.getElementById("labVit")) document.getElementById("labVit").innerText = vitamins;
  if (document.getElementById("freshScore")) document.getElementById("freshScore").innerText = `${freshScore} Vibrant & Fresh`;
}

// 5. Page 5 Real Food/Vegetable Photo Upload + Python Backend Connection
async function uploadToBackend() {
  const fileInput = document.getElementById("foodImageInput");
  const file = fileInput.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const preview = document.getElementById("previewImg");
    const scanEmoji = document.getElementById("scanEmoji");
    if (preview) {
      preview.src = e.target.result;
      preview.style.display = "inline-block";
    }
    if (scanEmoji) scanEmoji.style.display = "none";
  };
  reader.readAsDataURL(file);

  document.getElementById("scanTitle").innerText = "Scanning with AI... ⏳";
  document.getElementById("scanVerdict").innerText = "Analyzing food nutrients & freshness...";

  const formData = new FormData();
  formData.append("file", file);

  try {
    const response = await fetch("http://127.0.0", {
      method: "POST",
      body: formData
    });
    if (!response.ok) throw new Error("Backend offline");
    const data = await response.json();
    updateScanUI(
      data.food_name || file.name,
      data.calories || "145 kcal",
      data.fat || "3g",
      data.carbs || "22g",
      data.protein || "6g",
      data.verdict || "Fresh & Healthy Food Detected!",
      data.vitamins || "Vitamin A, C, K",
      data.freshness || "97%"
    );
  } catch (error) {
    const lowerName = file.name.toLowerCase();
    let matched = null;
    for (const key in offlineNutritionLookup) {
      if (lowerName.includes(key)) {
        matched = offlineNutritionLookup[key];
        break;
      }
    }
    if (matched) {
      updateScanUI(matched.name, matched.kcal, matched.fat, matched.carbs, matched.prot, matched.verdict, matched.vit, matched.fresh);
    } else {
      const cleanName = file.name.split(".")[0].replace(/[_-]/g, " ").toUpperCase();
      updateScanUI(cleanName, "125 kcal", "2.1g", "19g", "4.8g", "Healthy & Fresh Food Item! (Smart AI Mode)", "Vitamin A, C, Iron", "96%");
    }
  }
}

// 6. Page 5: Type Food Name Search & Voice Input Scanner
function searchFoodByText() {
  const inputEl = document.getElementById("foodTextInput");
  if (!inputEl) return;
  const query = inputEl.value.trim().toLowerCase();
  if (!query) return alert("Please type a food or vegetable name!");

  let matched = offlineNutritionLookup[query];
  if (!matched) {
    for (const key in offlineNutritionLookup) {
      if (query.includes(key)) {
        matched = offlineNutritionLookup[key];
        break;
      }
    }
  }
  if (!matched) {
    matched = {
      name: query.toUpperCase() + " 🥗",
      kcal: "130 kcal", fat: "1.8g", carbs: "21g", prot: "5.2g",
      verdict: "Healthy & Nutritious Food Choice!", vit: "Vitamin A, C, B6", fresh: "97%"
    };
  }

  if (document.getElementById("previewImg")) document.getElementById("previewImg").style.display = "none";
  if (document.getElementById("scanEmoji")) {
    document.getElementById("scanEmoji").style.display = "block";
    document.getElementById("scanEmoji").innerText = "🥗";
  }
  updateScanUI(matched.name, matched.kcal, matched.fat, matched.carbs, matched.prot, matched.verdict, matched.vit, matched.fresh);
}

function voiceScanFood() {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) return alert("Voice recognition is supported in Chrome/Edge browsers.");
  const rec = new SpeechRec();
  rec.lang = "en-US";
  document.getElementById("scanTitle").innerText = "Listening... Speak a food name 🎙️";
  rec.onresult = (e) => {
    document.getElementById("foodTextInput").value = e.results[0][0].transcript;
    searchFoodByText();
  };
  rec.start();
}

// 7. Page 9: AI Voice Assistant & Smart Food Advisor Chatbot
function askFoodAssistant() {
  const inputEl = document.getElementById("aiChatInput");
  const replyEl = document.getElementById("aiChatReply");}
  if (!inputEl || !replyEl) return;
  const q = inputEl.value.trim().toLowerCase();
  if (!q) return;

  let ans = "You can prepare a healthy Mixed Vegetable Soup or Fresh Sprout Salad rich in vitamins and fiber!";
  if (q.includes("potato") || q.includes("tomato")) {
    ans = "With potatoes and tomatoes, you can make a warm Spiced Potato-Tomato Curry, Roasted Veggie Bowl, or Mixed Veg Sandwich!";
  } else if (q.includes("protein")) {
    ans = "Paneer, lentils (dal), chickpeas, sprouts, nuts, and broccoli are great sources of plant protein and vitamins!";
  } else if (q.includes("breakfast")) {
    ans = "Try a bowl of Fresh Fruit Custard, Oats with nuts, or a Grilled Veggie Paneer Sandwich for a healthy breakfast!";
  } else if (q.includes("leftover")) {
    ans = "Chop leftover vegetables into a quick 15-minute Vegetable Soup or healthy stir-fry wrap to avoid food waste!";
  } else if (q.includes("buy") || q.includes("week")) {
    ans = "This week, buy spinach, broccoli, carrots, tomatoes, apples, oranges, and sprouts for a balanced nutrient-rich diet!";
  }
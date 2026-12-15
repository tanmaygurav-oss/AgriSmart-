const I18N = {
  en: {
    app_title: "AgriSmart AI",
    app_subtitle: "Node ESP32-MH04 • Tomato Plot B",
    node_online: "MQTT Online",
    nav_dashboard: "📊 Field & Irrigation",
    nav_diagnose: "🔬 Leaf Disease AI",
    nav_prices: "📈 Mandi Prices",
    nav_alerts: "🔔 Telegram Alerts",
    kpi_moisture: "Soil Moisture",
    kpi_thresholds: "Target: 32% – 55%",
    kpi_temp: "Air Temp / Humidity",
    kpi_weather: "Open-Meteo (24h Rain)",
    btn_sim_rain: "Simulate 75% Rain",
    kpi_rain_rule: "Skip threshold: ≥ 60%",
    kpi_pump: "Controller State (Rules)",
    kpi_non_ai: "Deterministic Rules • Cap 120s",
    chart_telemetry_title: "Live Telemetry Stream (MQTT → DB)",
    chart_telemetry_sub: "Median of 5 capacitive samples per cycle",
    btn_dry: "Simulate Dry Soil (26%)",
    btn_spike: "Drill: >40pt Spike",
    btn_unplug: "Drill: Unplug Sensor",
    ctrl_title: "Irrigation Safety Controls",
    tag_rules: "Rules + Forecast (Not AI)",
    ctrl_desc: "Hardware & server enforce 120s max runtime and automatic fault lock.",
    btn_pump_start: "💧 Start Pump (Capped 120s)",
    btn_pump_stop: "🛑 Stop Pump Immediately",
    btn_reset_fault: "🔧 Clear Fault & Re-Arm Node",
    water_saved_lbl: "7-Day Water Saved vs Timer:",
    water_saved_note: "Measured flow vs fixed_schedule baseline",
    log_title: "Irrigation Decision Log (Plain-Language Audit)",
    col_time: "Time",
    col_decision: "Decision",
    col_reason: "Reason",
    water_chart_title: "Measured vs Fixed Timer (L)",
    water_chart_sub: "Reported from controller logs only",
    diag_title: "Leaf Disease Classifier (MobileNetV3 + Temp Scaling)",
    diag_sub: "Supports Tomato, Potato, and Pepper. Automatically abstains on blurry, dark, or out-of-domain photos.",
    upload_prompt: "Upload Leaf Photo (JPEG/PNG, max 5MB)",
    upload_hint: "EXIF stripped on ingest • Quality gate checked first",
    feedback_q: "Log outcome to field validation table:",
    btn_confirm: "👍 Confirm Label",
    btn_correct: "✏️ Flag for Agronomist",
    price_title: "Agmarknet Mandi Trend & 14-Day Forecast",
    price_disclaimer: "Estimate, not financial advice",
    price_sub: "Pune (Moshi) Mandi • LightGBM vs Seasonal-Naive Baseline",
    price_last: "Last Known Modal Price",
    price_7d: "7-Day Forecast Band",
    price_eval: "Backtest MAE vs Naive",
    alerts_title: "Telegram Bot Alert Dispatch Log",
    alerts_sub: "Rate-limited alerts for disease results, pump runs, rain holds, and sensor faults",
    btn_test_tg: "✈️ Send Test Alert"
  },
  hi: {
    app_title: "एग्रीस्मार्ट एआई (AgriSmart AI)",
    app_subtitle: "नोड ESP32-MH04 • टमाटर प्लॉट B",
    node_online: "MQTT ऑनलाइन",
    nav_dashboard: "📊 खेत और सिंचाई",
    nav_diagnose: "🔬 पत्ती रोग पहचान AI",
    nav_prices: "📈 मंडी भाव",
    nav_alerts: "🔔 टेलीग्राम अलर्ट",
    kpi_moisture: "मिट्टी की नमी",
    kpi_thresholds: "लक्ष्य: 32% – 55%",
    kpi_temp: "तापमान / आर्द्रता",
    kpi_weather: "मौसम पूर्वानुमान (24h बारिश)",
    btn_sim_rain: "75% बारिश सिमुलेट करें",
    kpi_rain_rule: "रोक सीमा: ≥ 60%",
    kpi_pump: "नियंत्रक स्थिति (नियम आधारित)",
    kpi_non_ai: "सुरक्षा नियम • अधिकतम 120 सेकंड",
    chart_telemetry_title: "लाइव सेंसर डेटा (MQTT → DB)",
    chart_telemetry_sub: "प्रति चक्र 5 कैपेसिटिव रीडिंग का औसत",
    btn_dry: "सूखी मिट्टी टेस्ट (26%)",
    btn_spike: "ड्रिल: >40pt अचानक उछाल",
    btn_unplug: "ड्रिल: सेंसर डिस्कनेक्ट",
    ctrl_title: "सिंचाई सुरक्षा नियंत्रण",
    tag_rules: "नियम + मौसम (AI नहीं)",
    ctrl_desc: "हार्डवेयर और सर्वर 120 सेकंड की सीमा और फॉल्ट लॉक लागू करते हैं।",
    btn_pump_start: "💧 पंप चालू करें (अधिकतम 120s)",
    btn_pump_stop: "🛑 पंप तुरंत बंद करें",
    btn_reset_fault: "🔧 फॉल्ट रीसेट करें",
    water_saved_lbl: "7-दिन में पानी की बचत:",
    water_saved_note: "फिक्स्ड टाइमर की तुलना में मापा गया प्रवाह",
    log_title: "सिंचाई निर्णय लॉग (स्पष्ट कारण सहित)",
    col_time: "समय",
    col_decision: "निर्णय",
    col_reason: "कारण",
    water_chart_title: "मापा गया बनाम फिक्स्ड टाइमर (लीटर)",
    water_chart_sub: "केवल नियंत्रक लॉग से प्राप्त आंकड़े",
    diag_title: "पत्ती रोग पहचान (MobileNetV3 + कैलिब्रेशन)",
    diag_sub: "टमाटर, आलू और मिर्च के लिए। धुंधली या अस्पष्ट फोटो पर स्वचालित रूप से रुक जाता है।",
    upload_prompt: "पत्ती की फोटो अपलोड करें (JPEG/PNG, अधिकतम 5MB)",
    upload_hint: "EXIF हटाया गया • पहले गुणवत्ता जांच",
    feedback_q: "सत्यापन के लिए परिणाम दर्ज करें:",
    btn_confirm: "👍 लेबल सही है",
    btn_correct: "✏️ विशेषज्ञ को भेजें",
    price_title: "एगमार्कनेट मंडी भाव और 14-दिन का अनुमान",
    price_disclaimer: "केवल अनुमान, वित्तीय सलाह नहीं",
    price_sub: "पुणे (मोशी) मंडी • LightGBM बनाम बेसलाइन",
    price_last: "अंतिम ज्ञात मॉडल भाव",
    price_7d: "7-दिन संभावित रेंज",
    price_eval: "बैकटेस्ट त्रुटि (MAE)",
    alerts_title: "टेलीग्राम बॉट अलर्ट लॉग",
    alerts_sub: "रोग परिणाम, पंप चालू/बंद, बारिश रोक और सेंसर फॉल्ट की सूचनाएं",
    btn_test_tg: "✈️ टेस्ट अलर्ट भेजें"
  }
};

let currentLang = "en";
let state = {
  moisture: 34.2,
  raw: 2101,
  temp: 29.1,
  humidity: 61.0,
  rainProb: 20,
  controllerState: "IDLE",
  showGradCam: true,
  currentPreset: "tomato_blight"
};

const decisionLogs = [
  {
    time: "10:15",
    decision: "IDLE",
    en: "Soil moisture 34.2% is above LOW_THRESHOLD (32.0%). No irrigation needed.",
    hi: "मिट्टी की नमी 34.2% न्यूनतम सीमा (32.0%) से अधिक है। सिंचाई की आवश्यकता नहीं।"
  },
  {
    time: "07:30",
    decision: "RAIN_HOLD",
    en: "Held irrigation: rain likely within 24h (70% >= 60% threshold).",
    hi: "सिंचाई रोकी गई: अगले 24 घंटों में बारिश की प्रबल संभावना (70%)।"
  },
  {
    time: "Yesterday",
    decision: "PUMP_DONE",
    en: "Irrigated 95s; moisture rose from 28.4% to 44.1%.",
    hi: "95 सेकंड सिंचाई की गई; नमी 28.4% से बढ़कर 44.1% हो गई।"
  }
];

const alertsList = [
  {
    time: "10:12 AM",
    type: "DISEASE_OK",
    en: "🍅 Tomato Early Blight detected (88% High confidence). Curated care note sent.",
    hi: "🍅 टमाटर में अगेती झुलसा (88% उच्च विश्वास) पाया गया। उपचार नोट भेजा गया।"
  },
  {
    time: "07:30 AM",
    type: "RAIN_HOLD",
    en: "🌧️ Irrigation skipped on Node ESP32-MH04: 70% rain forecast.",
    hi: "🌧️ नोड ESP32-MH04 पर सिंचाई रोकी गई: 70% बारिश का पूर्वानुमान।"
  }
];

const DISEASE_PRESETS = {
  tomato_blight: {
    status: "ok",
    crop: "Tomato",
    confidenceLabelEn: "High Confidence",
    confidenceLabelHi: "उच्च विश्वास",
    top3: [
      { labelEn: "Tomato — Early Blight (Alternaria solani)", labelHi: "टमाटर — अगेती झुलसा (Early Blight)", prob: 88.4 },
      { labelEn: "Tomato — Septoria Leaf Spot", labelHi: "टमाटर — सेप्टोरिया पत्ती धब्बा", prob: 7.9 },
      { labelEn: "Tomato — Target Spot", labelHi: "टमाटर — टारगेट स्पॉट", prob: 2.1 }
    ],
    careEn: "Curated Care Note (ICAR-IIHR Ref #14): Prune lower infected leaves, avoid overhead evening watering, and improve airflow between stakes.",
    careHi: "प्रमाणित देखभाल नोट (ICAR-IIHR #14): निचली संक्रमित पत्तियों को हटा दें, शाम को पत्तियों पर ऊपर से पानी न डालें और हवा का संचार बनाए रखें।"
  },
  potato_late: {
    status: "ok",
    crop: "Potato",
    confidenceLabelEn: "High Confidence",
    confidenceLabelHi: "उच्च विश्वास",
    top3: [
      { labelEn: "Potato — Late Blight (Phytophthora infestans)", labelHi: "आलू — पछेती झुलसा (Late Blight)", prob: 91.2 },
      { labelEn: "Potato — Early Blight", labelHi: "आलू — अगेती झुलसा", prob: 5.4 },
      { labelEn: "Potato — Healthy", labelHi: "आलू — स्वस्थ पत्ती", prob: 1.8 }
    ],
    careEn: "Curated Care Note (CPRI Shimla Ref #08): Remove and destroy affected foliage immediately; monitor humid cool spells closely.",
    careHi: "प्रमाणित देखभाल नोट (CPRI शिमला #08): प्रभावित पत्तियों को तुरंत हटाकर नष्ट करें; ठंडे और नम मौसम में नियमित निगरानी रखें।"
  },
  pepper_healthy: {
    status: "ok",
    crop: "Pepper",
    confidenceLabelEn: "High Confidence",
    confidenceLabelHi: "उच्च विश्वास",
    top3: [
      { labelEn: "Pepper — Healthy Leaf", labelHi: "मिर्च — स्वस्थ पत्ती", prob: 95.6 },
      { labelEn: "Pepper — Bacterial Spot", labelHi: "मिर्च — जीवाणु धब्बा", prob: 2.7 },
      { labelEn: "Tomato — Healthy", labelHi: "टमाटर — स्वस्थ", prob: 1.1 }
    ],
    careEn: "Curated Care Note: No disease lesions detected. Maintain balanced drip irrigation (32%–55% soil moisture).",
    careHi: "प्रमाणित देखभाल नोट: रोग के कोई लक्षण नहीं मिले। ड्रिप सिंचाई से मिट्टी की नमी 32%–55% के बीच बनाए रखें।"
  },
  blurry_fail: {
    status: "abstain",
    reasonEn: "Image failed quality check (Laplacian blur score below threshold) or confidence < 0.70. Model abstained safely—no treatment advice generated.",
    reasonHi: "फोटो गुणवत्ता जांच में विफल रही (धुंधली छवि) या विश्वास 70% से कम है। सुरक्षा के कारण मॉडल रुक गया है—कोई उपचार सलाह नहीं दी गई।"
  }
};

let telemetryChart, waterChart, priceChart;

function setLanguage(lang) {
  currentLang = lang;
  document.getElementById("btn-lang-en").className = lang === "en"
    ? "px-3 py-1 text-xs font-semibold rounded-md bg-emerald-600 text-white transition"
    : "px-3 py-1 text-xs font-semibold rounded-md text-slate-300 hover:text-white transition";
  document.getElementById("btn-lang-hi").className = lang === "hi"
    ? "px-3 py-1 text-xs font-semibold rounded-md bg-emerald-600 text-white transition"
    : "px-3 py-1 text-xs font-semibold rounded-md text-slate-300 hover:text-white transition";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  renderDecisionLog();
  renderAlerts();
  renderDiagnosisResult(state.currentPreset);
}

function switchTab(tab) {
  ["dashboard", "diagnose", "prices", "alerts"].forEach((t) => {
    document.getElementById(`view-${t}`).classList.toggle("hidden", t !== tab);
    document.getElementById(`tab-${t}`).classList.toggle("active-tab", t === tab);
  });
}

function updateUI() {
  document.getElementById("val-moisture").textContent =
    state.moisture === null ? "ERR / NaN" : `${state.moisture.toFixed(1)}%`;
  document.getElementById("val-raw").textContent =
    state.moisture === null ? "ADC: OPEN" : `ADC: ${state.raw}`;
  document.getElementById("val-temp").textContent = `${state.temp.toFixed(1)}°C`;
  document.getElementById("val-hum").textContent = `/ ${state.humidity.toFixed(0)}%`;
  document.getElementById("val-rain").textContent = `${state.rainProb}%`;

  const badge = document.getElementById("state-badge");
  badge.textContent = state.controllerState;
  const resetBtn = document.getElementById("btn-reset-fault");

  if (state.controllerState === "FAULT") {
    badge.className = "px-2.5 py-1 rounded-md text-sm font-bold bg-red-500/20 text-red-300 border border-red-500/40";
    resetBtn.classList.remove("hidden");
  } else if (state.controllerState === "PUMPING") {
    badge.className = "px-2.5 py-1 rounded-md text-sm font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40";
    resetBtn.classList.add("hidden");
  } else if (state.controllerState === "RAIN_HOLD") {
    badge.className = "px-2.5 py-1 rounded-md text-sm font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40";
    resetBtn.classList.add("hidden");
  } else {
    badge.className = "px-2.5 py-1 rounded-md text-sm font-bold bg-slate-800 text-emerald-400 border border-emerald-500/30";
    resetBtn.classList.add("hidden");
  }
}

function addDecision(decision, en, hi) {
  const now = new Date();
  const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
  decisionLogs.unshift({ time: timeStr, decision, en, hi });
  if (decisionLogs.length > 8) decisionLogs.pop();
  renderDecisionLog();
}

function addAlert(type, en, hi) {
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  alertsList.unshift({ time: timeStr, type, en, hi });
  renderAlerts();
}

function renderDecisionLog() {
  const tbody = document.getElementById("decision-log-body");
  tbody.innerHTML = decisionLogs
    .map((row) => {
      const color =
        row.decision === "FAULT"
          ? "text-red-400"
          : row.decision.includes("PUMP")
          ? "text-sky-400"
          : row.decision === "RAIN_HOLD"
          ? "text-amber-300"
          : "text-emerald-400";
      return `
        <tr>
          <td class="py-2.5 text-slate-400 whitespace-nowrap pr-3">${row.time}</td>
          <td class="py-2.5 font-bold ${color} whitespace-nowrap pr-3">${row.decision}</td>
          <td class="py-2.5 text-slate-200">${currentLang === "en" ? row.en : row.hi}</td>
        </tr>
      `;
    })
    .join("");
}

function renderAlerts() {
  const feed = document.getElementById("alerts-feed");
  feed.innerHTML = alertsList
    .map(
      (a) => `
      <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-start justify-between gap-3">
        <div>
          <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-slate-800 text-sky-300">${a.type}</span>
          <p class="text-sm text-slate-200 mt-1.5">${currentLang === "en" ? a.en : a.hi}</p>
        </div>
        <span class="text-xs text-slate-500 whitespace-nowrap">${a.time}</span>
      </div>
    `
    )
    .join("");
}

function evaluateRules() {
  if (state.controllerState === "FAULT") return;
  if (state.moisture < 32.0) {
    if (state.rainProb >= 60) {
      state.controllerState = "RAIN_HOLD";
      addDecision(
        "RAIN_HOLD",
        `Moisture ${state.moisture.toFixed(1)}% < 32%, but held irrigation: rain likely (${state.rainProb}% >= 60%).`,
        `नमी ${state.moisture.toFixed(1)}% < 32%, लेकिन सिंचाई रोकी गई: बारिश की संभावना (${state.rainProb}% >= 60%)।`
      );
      addAlert(
        "RAIN_HOLD",
        `🌧️ Rain hold triggered (${state.rainProb}% forecast). Pump kept OFF.`,
        `🌧️ बारिश के कारण सिंचाई रोकी गई (${state.rainProb}% पूर्वानुमान)। पंप बंद है।`
      );
    } else {
      state.controllerState = "PUMPING";
      addDecision(
        "PUMP_ON",
        `Moisture ${state.moisture.toFixed(1)}% < LOW_THRESHOLD (32%). Running pump (capped at 120s).`,
        `नमी ${state.moisture.toFixed(1)}% न्यूनतम सीमा (32%) से कम। पंप चालू (अधिकतम 120s)।`
      );
      addAlert(
        "PUMP_START",
        `💧 Pump started at ${state.moisture.toFixed(1)}% moisture (120s safety cap).`,
        `💧 ${state.moisture.toFixed(1)}% नमी पर पंप चालू किया गया (120s सुरक्षा सीमा)।`
      );
    }
  } else {
    state.controllerState = "IDLE";
  }
  updateUI();
}

function triggerDryDrop() {
  if (state.controllerState === "FAULT") return;
  state.moisture = 26.4;
  state.raw = 2490;
  pushTelemetryPoint(state.moisture);
  evaluateRules();
}

function toggleRainForecast() {
  state.rainProb = state.rainProb === 20 ? 75 : 20;
  updateUI();
  if (state.moisture !== null && state.moisture < 32) evaluateRules();
}

function triggerSpikeFault() {
  state.moisture = 84.0;
  state.controllerState = "FAULT";
  pushTelemetryPoint(state.moisture);
  addDecision(
    "FAULT",
    "Plausibility check failed: >40 point jump between consecutive samples. Pump locked OFF.",
    "सेंसर जांच विफल: लगातार रीडिंग में >40 अंकों का उछाल। पंप लॉक कर दिया गया।"
  );
  addAlert(
    "FAULT_LOCK",
    "🚨 FAULT: Plausibility jump >40 pts on ESP32-MH04. Pump stopped; manual reset required.",
    "🚨 फॉल्ट: ESP32-MH04 पर >40 अंकों का अचानक उछाल। पंप बंद; रीसेट आवश्यक।"
  );
  updateUI();
}

function triggerSensorFault() {
  state.moisture = null;
  state.controllerState = "FAULT";
  addDecision(
    "FAULT",
    "Sensor reading missing / out-of-range (unplugged capacitive probe). Pump stopped immediately.",
    "सेंसर रीडिंग अनुपलब्ध (सेंसर डिस्कनेक्ट)। पंप तुरंत बंद किया गया।"
  );
  addAlert(
    "FAULT_LOCK",
    "🚨 FAULT: Soil moisture sensor unplugged on ESP32-MH04. Fail-safe engaged.",
    "🚨 फॉल्ट: ESP32-MH04 का नमी सेंसर डिस्कनेक्ट। सुरक्षा लॉक सक्रिय।"
  );
  updateUI();
}

function resetFault() {
  state.moisture = 34.5;
  state.raw = 2095;
  state.controllerState = "IDLE";
  pushTelemetryPoint(state.moisture);
  addDecision(
    "RESET",
    "Operator cleared fault and verified sensor plausibility. Controller re-armed to IDLE.",
    "ऑपरेटर ने फॉल्ट रीसेट किया और सेंसर की पुष्टि की। नियंत्रक पुनः सक्रिय।"
  );
  updateUI();
}

function manualPump(turnOn) {
  if (state.controllerState === "FAULT") return;
  if (turnOn) {
    state.controllerState = "PUMPING";
    addDecision(
      "MANUAL_ON",
      "Farmer manual override: pump ON (enforcing 120s server & firmware cap).",
      "किसान मैनुअल ओवरराइड: पंप चालू (120s सुरक्षा सीमा लागू)।"
    );
  } else {
    state.controllerState = "IDLE";
    addDecision(
      "MANUAL_OFF",
      "Farmer manual override: pump stopped.",
      "किसान मैनुअल ओवरराइड: पंप बंद किया गया।"
    );
  }
  updateUI();
}

function sendTestAlert() {
  addAlert(
    "TEST_PING",
    "✅ Telegram Bot connection verified for Plot B (Node ESP32-MH04).",
    "✅ प्लॉट B (नोड ESP32-MH04) के लिए टेलीग्राम बॉट कनेक्शन सत्यापित।"
  );
}

function drawLeafCanvas(presetKey, customImg = null) {
  const canvas = document.getElementById("leafCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (customImg) {
    ctx.drawImage(customImg, 0, 0, canvas.width, canvas.height);
  } else {
    ctx.fillStyle = "#0f172a";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    if (presetKey === "blurry_fail") ctx.filter = "blur(9px)";

    ctx.beginPath();
    ctx.ellipse(240, 128, 155, 78, -0.12, 0, Math.PI * 2);
    ctx.fillStyle = presetKey === "pepper_healthy" ? "#15803d" : "#166534";
    ctx.fill();

    ctx.strokeStyle = "#86efac";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(95, 145);
    ctx.lineTo(385, 110);
    ctx.stroke();

    if (presetKey === "tomato_blight" || presetKey === "potato_late") {
      const spots = [
        { x: 195, y: 112, r: 18 },
        { x: 265, y: 142, r: 22 },
        { x: 310, y: 105, r: 14 }
      ];
      spots.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = "#78350f";
        ctx.fill();
      });
    }
    ctx.restore();
  }

  const camBtn = document.getElementById("btn-toggle-cam");
  if (presetKey !== "blurry_fail") {
    camBtn.classList.remove("hidden");
    if (state.showGradCam && presetKey !== "pepper_healthy") {
      const hotspots = [
        { x: 195, y: 112, r: 42 },
        { x: 265, y: 142, r: 48 }
      ];
      hotspots.forEach((h) => {
        const grad = ctx.createRadialGradient(h.x, h.y, 4, h.x, h.y, h.r);
        grad.addColorStop(0, "rgba(239, 68, 68, 0.78)");
        grad.addColorStop(0.55, "rgba(245, 158, 11, 0.45)");
        grad.addColorStop(1, "rgba(16, 185, 129, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(h.x, h.y, h.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
  } else {
    camBtn.classList.add("hidden");
  }
}

function toggleGradCam() {
  state.showGradCam = !state.showGradCam;
  drawLeafCanvas(state.currentPreset);
}

function runSampleDiagnosis(presetKey) {
  state.currentPreset = presetKey;
  drawLeafCanvas(presetKey);
  renderDiagnosisResult(presetKey);
}

function handleImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  const img = new Image();
  img.onload = () => {
    state.currentPreset = "tomato_blight";
    drawLeafCanvas("tomato_blight", img);
    renderDiagnosisResult("tomato_blight");
  };
  img.src = URL.createObjectURL(file);
}

function renderDiagnosisResult(presetKey) {
  const data = DISEASE_PRESETS[presetKey];
  const box = document.getElementById("diag-result-container");

  if (data.status === "abstain") {
    box.innerHTML = `
      <div class="p-4 rounded-xl bg-amber-500/15 border border-amber-500/40 space-y-2">
        <div class="flex items-center gap-2 text-amber-300 font-bold">
          <span>⚠️ STATUS: ABSTAIN (SAFE FALLBACK)</span>
        </div>
        <p class="text-sm text-slate-200">${currentLang === "en" ? data.reasonEn : data.reasonHi}</p>
        <ul class="text-xs text-slate-300 list-disc pl-5 pt-1 space-y-1">
          <li>${currentLang === "en" ? "Hold camera 15–20 cm from a single leaf in daylight." : "दिन की रोशनी में एक पत्ती से 15-20 सेमी दूर कैमरा रखें।"}</li>
          <li>${currentLang === "en" ? "Tap screen to focus before capturing." : "फोटो लेने से पहले फोकस करने के लिए स्क्रीन पर टैप करें।"}</li>
        </ul>
      </div>
    `;
    return;
  }

  const bars = data.top3
    .map(
      (item, idx) => `
      <div class="space-y-1">
        <div class="flex justify-between text-xs">
          <span class="${idx === 0 ? "font-bold text-white" : "text-slate-400"}">${currentLang === "en" ? item.labelEn : item.labelHi}</span>
          <span class="font-mono ${idx === 0 ? "text-emerald-400 font-bold" : "text-slate-400"}">${item.prob.toFixed(1)}%</span>
        </div>
        <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
          <div class="h-full ${idx === 0 ? "bg-emerald-500" : "bg-slate-600"}" style="width: ${item.prob}%"></div>
        </div>
      </div>
    `
    )
    .join("");

  box.innerHTML = `
    <div class="flex items-center justify-between">
      <span class="text-xs uppercase tracking-wider text-slate-400">Top-3 Calibrated Softmax</span>
      <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
        ${currentLang === "en" ? data.confidenceLabelEn : data.confidenceLabelHi} (${data.top3[0].prob.toFixed(0)}%)
      </span>
    </div>
    <div class="space-y-3">${bars}</div>
    <div class="p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 leading-relaxed">
      ${currentLang === "en" ? data.careEn : data.careHi}
    </div>
  `;
}

function submitFeedback(confirmed) {
  addAlert(
    "ML_FEEDBACK",
    confirmed
      ? "📋 Farmer confirmed diagnosis label in validation table."
      : "✏️ Farmer flagged diagnosis for agronomist review.",
    confirmed
      ? "📋 किसान ने सत्यापन तालिका में रोग लेबल की पुष्टि की।"
      : "✏️ किसान ने कृषि विशेषज्ञ समीक्षा के लिए लेबल चिह्नित किया।"
  );
}

function initCharts() {
  const ctxTel = document.getElementById("telemetryChart").getContext("2d");
  telemetryChart = new Chart(ctxTel, {
    type: "line",
    data: {
      labels: ["-5m", "-4m", "-3m", "-2m", "-1m", "Now"],
      datasets: [
        {
          label: "Moisture (%)",
          data: [35.4, 35.1, 34.8, 34.5, 34.3, 34.2],
          borderColor: "#34d399",
          backgroundColor: "rgba(52, 211, 153, 0.12)",
          fill: true,
          tension: 0.35
        },
        {
          label: "LOW_THRESHOLD (32%)",
          data: [32, 32, 32, 32, 32, 32],
          borderColor: "#f59e0b",
          borderDash: [5, 5],
          pointRadius: 0
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { min: 15, max: 90, grid: { color: "#1e293b" }, ticks: { color: "#94a3b8" } },
        x: { grid: { display: false }, ticks: { color: "#94a3b8" } }
      },
      plugins: { legend: { labels: { color: "#cbd5e1", font: { size: 11 } } } }
    }
  });

  const ctxWater = document.getElementById("waterChart").getContext("2d");
  waterChart = new Chart(ctxWater, {
    type: "bar",
    data: {
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      datasets: [
        { label: "AgriSmart Rules", data: [90, 0, 85, 0, 95, 0, 80], backgroundColor: "#10b981" },
        { label: "Fixed Timer", data: [110, 110, 110, 110, 110, 110, 110], backgroundColor: "#475569" }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { grid: { color: "#1e293b" }, ticks: { color: "#94a3b8" } },
        x: { grid: { display: false }, ticks: { color: "#94a3b8" } }
      },
      plugins: { legend: { labels: { color: "#cbd5e1", font: { size: 10 } } } }
    }
  });

  const ctxPrice = document.getElementById("priceChart").getContext("2d");
  priceChart = new Chart(ctxPrice, {
    type: "line",
    data: {
      labels: ["D-6", "D-5", "D-4", "D-3", "D-2", "D-1", "Today", "+3d", "+7d", "+14d"],
      datasets: [
        {
          label: "Modal Price / LightGBM Forecast (₹)",
          data: [1680, 1710, 1750, 1740, 1790, 1820, 1840, 1910, 1980, 2040],
          borderColor: "#38bdf8",
          backgroundColor: "rgba(56, 189, 248, 0.12)",
          fill: true,
          tension: 0.3
        },
        {
          label: "Seasonal-Naive Baseline (₹)",
          data: [1650, 1660, 1680, 1690, 1710, 1720, 1730, 1745, 1760, 1775],
          borderColor: "#94a3b8",
          borderDash: [5, 5],
          tension: 0.2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: { grid: { color: "#1e293b" }, ticks: { color: "#94a3b8" } },
        x: { grid: { display: false }, ticks: { color: "#94a3b8" } }
      },
      plugins: { legend: { labels: { color: "#cbd5e1" } } }
    }
  });
}

function pushTelemetryPoint(val) {
  const now = new Date();
  const lbl = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
  telemetryChart.data.labels.push(lbl);
  telemetryChart.data.datasets[0].data.push(val);
  telemetryChart.data.datasets[1].data.push(32);
  if (telemetryChart.data.labels.length > 10) {
    telemetryChart.data.labels.shift();
    telemetryChart.data.datasets[0].data.shift();
    telemetryChart.data.datasets[1].data.shift();
  }
  telemetryChart.update();
}

function updatePriceChart() {
  const crop = document.getElementById("crop-select").value;
  const datasets = {
    tomato: {
      modal: "₹ 1,840 / qtl",
      band: "₹ 1,890 – ₹ 2,060",
      series: [1680, 1710, 1750, 1740, 1790, 1820, 1840, 1910, 1980, 2040],
      naive: [1650, 1660, 1680, 1690, 1710, 1720, 1730, 1745, 1760, 1775]
    },
    potato: {
      modal: "₹ 1,420 / qtl",
      band: "₹ 1,400 – ₹ 1,510",
      series: [1390, 1400, 1410, 1405, 1415, 1418, 1420, 1445, 1465, 1490],
      naive: [1380, 1385, 1390, 1390, 1395, 1400, 1405, 1410, 1415, 1420]
    },
    pepper: {
      modal: "₹ 3,150 / qtl",
      band: "₹ 3,200 – ₹ 3,480",
      series: [2980, 3010, 3040, 3090, 3110, 3130, 3150, 3260, 3340, 3410],
      naive: [2950, 2960, 2970, 2980, 2990, 3000, 3010, 3020, 3030, 3045]
    }
  };
  const d = datasets[crop];
  document.getElementById("price-modal-val").textContent = d.modal;
  document.getElementById("price-band-val").textContent = d.band;
  priceChart.data.datasets[0].data = d.series;
  priceChart.data.datasets[1].data = d.naive;
  priceChart.update();
}

setInterval(() => {
  if (state.controllerState === "FAULT" || state.moisture === null) return;
  if (state.controllerState === "PUMPING") {
    state.moisture = Math.min(55, state.moisture + 2.4);
    if (state.moisture >= 45) {
      state.controllerState = "IDLE";
      addDecision(
        "PUMP_DONE",
        `Target moisture reached (${state.moisture.toFixed(1)}%). Pump turned OFF automatically.`,
        `लक्ष्य नमी (${state.moisture.toFixed(1)}%) प्राप्त हो गई। पंप स्वचालित रूप से बंद हो गया।`
      );
    }
  } else {
    state.moisture = Math.max(25, state.moisture + (Math.random() - 0.54) * 0.35);
  }
  state.raw = Math.round(3100 - state.moisture * 29);
  pushTelemetryPoint(Number(state.moisture.toFixed(1)));
  updateUI();
}, 4000);

window.addEventListener("DOMContentLoaded", () => {
  initCharts();
  renderDecisionLog();
  renderAlerts();
  runSampleDiagnosis("tomato_blight");
  updateUI();
});
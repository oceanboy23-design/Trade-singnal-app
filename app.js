const demoSignals = [
  {
    pair: "BTC/USD",
    signal: "WAIT",
    price: "Live API needed",
    reason: "Demo mode. Connect API URL to show real Python bot signals.",
    time: new Date().toLocaleString()
  },
  {
    pair: "EUR/USD",
    signal: "WAIT",
    price: "Live API needed",
    reason: "Demo mode. Your bot already supports EURUSD=X.",
    time: new Date().toLocaleString()
  },
  {
    pair: "GBP/USD",
    signal: "WAIT",
    price: "Live API needed",
    reason: "Demo mode. Your bot already supports GBPUSD=X.",
    time: new Date().toLocaleString()
  }
];

const cards = document.getElementById("signalCards");
const apiInput = document.getElementById("apiUrl");
const saveBtn = document.getElementById("saveBtn");
const refreshBtn = document.getElementById("refreshBtn");
const appStatus = document.getElementById("appStatus");

apiInput.value = localStorage.getItem("apiUrl") || "";

function signalClass(signal) {
  const s = String(signal || "WAIT").toLowerCase();
  if (s === "buy") return "buy";
  if (s === "sell") return "sell";
  return "wait";
}

function renderSignals(data) {
  cards.innerHTML = data.map(item => `
    <article class="card">
      <div class="card-top">
        <div class="pair">${item.pair}</div>
        <div class="signal ${signalClass(item.signal)}">${item.signal}</div>
      </div>
      <div class="price">${item.price}</div>
      <div class="reason">${item.reason}</div>
      <div class="time">${item.time || new Date().toLocaleString()}</div>
    </article>
  `).join("");
}

async function loadSignals() {
  const apiUrl = localStorage.getItem("apiUrl");

  if (!apiUrl) {
    appStatus.style.background = "#f59e0b";
    renderSignals(demoSignals);
    return;
  }

  try {
    const response = await fetch(apiUrl, { cache: "no-store" });
    if (!response.ok) throw new Error("API error");
    const data = await response.json();
    appStatus.style.background = "#22c55e";
    renderSignals(data);
  } catch (error) {
    appStatus.style.background = "#ef4444";
    renderSignals([
      {
        pair: "Connection Error",
        signal: "WAIT",
        price: "Check API",
        reason: "Could not load signals. Make sure your API URL is correct and online.",
        time: new Date().toLocaleString()
      }
    ]);
  }
}

saveBtn.addEventListener("click", () => {
  localStorage.setItem("apiUrl", apiInput.value.trim());
  loadSignals();
});

refreshBtn.addEventListener("click", loadSignals);

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("service-worker.js");
}

loadSignals();
setInterval(loadSignals, 60000);

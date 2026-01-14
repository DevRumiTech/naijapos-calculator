/* =========================
   THEME SWITCHING (Light / Dark)
   - Works instantly
   - Remembers choice
   - Privacy-safe (local only)
========================= */
const lightBtn = document.getElementById("lightModeBtn");
const darkBtn = document.getElementById("darkModeBtn");
const lightTheme = document.getElementById("light-theme");
const darkTheme = document.getElementById("dark-theme");

function setTheme(theme) {
  if (theme === "dark") {
    darkTheme.disabled = false;
    lightTheme.disabled = true;
    darkBtn.classList.add("active");
    lightBtn.classList.remove("active");
  } else {
    darkTheme.disabled = true;
    lightTheme.disabled = false;
    lightBtn.classList.add("active");
    darkBtn.classList.remove("active");
  }
  localStorage.setItem("naijaPOSTheme", theme);
}

lightBtn.addEventListener("click", () => setTheme("light"));
darkBtn.addEventListener("click", () => setTheme("dark"));

// Load saved theme
setTheme(localStorage.getItem("naijaPOSTheme") || "light");

/* =========================
   CALCULATOR LOGIC
   - Flat ₦ or Percentage %
   - Instant updates
   - Profit breakdown
   - Local save only
========================= */
const amountInput = document.getElementById("transactionAmount");
const chargeInput = document.getElementById("posCharge");
const countInput = document.getElementById("transactionCount");

const profitPerTxnEl = document.getElementById("profitPerTxn");
const dailyProfitEl = document.getElementById("dailyProfit");
const monthlyProfitEl = document.getElementById("monthlyProfit");

const chargeTypeInputs = document.querySelectorAll("input[name='chargeType']");
const resetBtn = document.getElementById("resetBtn");

function getChargeType() {
  const checked = document.querySelector("input[name='chargeType']:checked");
  return checked ? checked.value : "flat";
}

function calculate() {
  const amount = Number(amountInput.value) || 0;
  const chargeValue = Number(chargeInput.value) || 0;
  const count = Number(countInput.value) || 0;

  let profitPerTxn = 0;

  if (getChargeType() === "percent") {
    profitPerTxn = (chargeValue / 100) * amount;
  } else {
    profitPerTxn = chargeValue;
  }

  const dailyProfit = profitPerTxn * count;
  const monthlyProfit = dailyProfit * 30;

  profitPerTxnEl.textContent = `₦${profitPerTxn.toFixed(2)}`;
  dailyProfitEl.textContent = `₦${dailyProfit.toFixed(2)}`;
  monthlyProfitEl.textContent = `₦${monthlyProfit.toFixed(2)}`;

  // Save locally (NO tracking, NO cookies)
  localStorage.setItem(
    "naijaPOSData",
    JSON.stringify({
      amount,
      chargeValue,
      count,
      chargeType: getChargeType()
    })
  );
}

/* =========================
   LOAD SAVED VALUES
========================= */
const savedData = JSON.parse(localStorage.getItem("naijaPOSData"));
if (savedData) {
  amountInput.value = savedData.amount;
  chargeInput.value = savedData.chargeValue;
  countInput.value = savedData.count;

  const savedRadio = document.querySelector(
    `input[name="chargeType"][value="${savedData.chargeType}"]`
  );
  if (savedRadio) savedRadio.checked = true;

  calculate();
}

/* =========================
   EVENTS
========================= */
[amountInput, chargeInput, countInput].forEach(input =>
  input.addEventListener("input", calculate)
);

chargeTypeInputs.forEach(radio =>
  radio.addEventListener("change", calculate)
);

resetBtn.addEventListener("click", () => {
  localStorage.removeItem("naijaPOSData");
  setTimeout(calculate, 0);
});

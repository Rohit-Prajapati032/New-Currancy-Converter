const amount = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");
const result = document.getElementById("result");

const API_KEY = "06fdcec7820ffedca683a4bc";

// Swap currencies
swapBtn.addEventListener("click", () => {
  let temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;
});

// Convert currency
async function convertCurrency() {
  const amt = amount.value;
  const from = fromCurrency.value;
  const to = toCurrency.value;

  if (!amt) {
    result.innerText = "Please enter an amount";
    return;
  }

  try {
    const response = await fetch(`https://v6.exchangerate-api.com/v6/${API_KEY}/latest/${from}`);
    const data = await response.json();

    if (data.result !== "success") {
      result.innerText = "Error fetching exchange rates";
      return;
    }

    const rate = data.conversion_rates[to];
    if (!rate) {
      result.innerText = `Rate not found for ${to}`;
      return;
    }

    const converted = (amt * rate).toFixed(2);

    result.style.opacity = 0;
    setTimeout(() => {
      result.innerText = `${amt} ${from} = ${converted} ${to}`;
      result.style.opacity = 1;
    }, 200);

  } catch (error) {
    result.innerText = "Error fetching data. Try again.";
    console.error(error);
  }
}

convertBtn.addEventListener("click", convertCurrency);

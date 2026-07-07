// daily exchange rates
const exchangeRates = {
  USD: { price: 5.2, symbol: "US$" },
  EUR: { price: 5.9, symbol: "€" },
  GBP: { price: 6.8, symbol: "£" },
};

const form = document.querySelector("form");
const amount = document.getElementById("amount");
const currency = document.getElementById("currency");
const footer = document.querySelector("main footer");
const description = document.getElementById("description");
const result = document.getElementById("result");

// manipulating the input value to accept only numbers
amount.addEventListener("input", () => {
  const hasCharactersRegex = /\D+/g; // \D matches any non-digit character, + means one or more times, g is for global search

  amount.value = amount.value.replace(hasCharactersRegex, "");

  console.log(amount.value);
});

form.onsubmit = (e) => {
  e.preventDefault();

  switch (currency.value) {
    case "USD":
      convertCurrency(amount.value, exchangeRates.USD.price, exchangeRates.USD.symbol);
      break;
    case "EUR":
      convertCurrency(amount.value, exchangeRates.EUR.price, exchangeRates.EUR.symbol);
      break;
    case "GBP":
      convertCurrency(amount.value, exchangeRates.GBP.price, exchangeRates.GBP.symbol);
      break;
  }
};

// function to convert the currency
function convertCurrency(amount, price, symbol) {
  try {
    description.textContent = `${symbol} 1 = ${formatCurrencyBRL(price)}`;

    let total = amount * price;
    total = formatCurrencyBRL(total).replace("R$", "");
    
    result.textContent = `${total} Reais`;

    footer.classList.add("show-result");
  } catch (error) {
    console.log(error);
    footer.classList.remove("show-result");
    alert("An error occurred while displaying the result.");
  }
}

function formatCurrencyBRL(value) {
  return Number(value).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

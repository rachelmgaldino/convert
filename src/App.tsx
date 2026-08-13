import { useState, type ChangeEvent, type SubmitEvent } from "react";

type CurrencyCode = "USD" | "EUR" | "GBP";

interface CurrencyRate {
  price: number;
  symbol: string;
}

const exchangeRates: Record<CurrencyCode, CurrencyRate> = {
  USD: { price: 5.2, symbol: "US$" },
  EUR: { price: 5.9, symbol: "€" },
  GBP: { price: 6.8, symbol: "£" },
};

function formatCurrencyBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

function App() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<CurrencyCode | "">(""); // type: CurrencyCode | "", starts with empty string
  const [result, setResult] = useState<string | null>(null); // type: string | null, starts with null

  const selectedRate = currency ? exchangeRates[currency] : null;

  function handleAmountChange(e: ChangeEvent<HTMLInputElement>) {
    const digitsOnly = e.target.value.replace(/\D/g, "");
    setAmount(digitsOnly);
  }

  function handleCurrencyChange(e: ChangeEvent<HTMLSelectElement>) {
    setCurrency(e.target.value as CurrencyCode);
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!currency) return;

    const { price } = exchangeRates[currency];
    const converted = Number(amount) * price;

    setResult(formatCurrencyBRL(converted));
  }

  return (
    <>
      <img src="/img/logo.svg" alt="Convert logo" />

      <main>
        <form onSubmit={handleSubmit}>
          <label htmlFor="amount">valor</label>
          <input
            value={amount}
            onChange={handleAmountChange}
            type="text"
            name="amount"
            id="amount"
            placeholder="0"
            required
          />

          <label htmlFor="currency">moeda</label>
          <select
            value={currency}
            onChange={handleCurrencyChange}
            name="currency"
            id="currency"
            required
          >
            <option value="" disabled hidden>
              Selecione a moeda
            </option>
            <option value="USD">Dólar Americano</option>
            <option value="EUR">Euro</option>
            <option value="GBP">Libra Esterlina</option>
          </select>

          <button type="submit">Converter em reais</button>
        </form>

        {result && selectedRate && (
          <footer>
            <span>
              {selectedRate.symbol} 1 = {formatCurrencyBRL(selectedRate.price)}
            </span>
            <h1>{result}</h1>
          </footer>
        )}
      </main>
    </>
  );
}

export default App;

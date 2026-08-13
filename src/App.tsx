import { useState, type ChangeEvent } from "react";
import "./App.css";

type CurrencyCode = "USD" | "EUR" | "BRL";

function App() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<CurrencyCode | "">("");

  function handleAmountChange(e: ChangeEvent<HTMLInputElement>) {
    const digitsOnly = e.target.value.replace(/\D/g, "");
    setAmount(digitsOnly);
  }

  function handleCurrencyChange(e: ChangeEvent<HTMLSelectElement>) {
    setCurrency(e.target.value as CurrencyCode);
  }

  return (
    <>
      <img src="/img/logo.svg" alt="Convert logo" />

      <main>
        <form>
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
            <option value="">Selecione a moeda</option>
            <option value="USD">Dólar</option>
            <option value="EUR">Euro</option>
            <option value="BRL">Real</option>
          </select>

          <button type="submit">Converter em reais</button>
        </form>

        <p style={{ padding: "1rem", color: "#b2b8de" }}>
          debug → amount: {amount} | currency: {currency}
        </p>

        <footer className="show-result">
          <span>US$ 1 = R$ 4,86</span>
          <h1>486,00 Reais</h1>
        </footer>
      </main>
    </>
  );
}

export default App;

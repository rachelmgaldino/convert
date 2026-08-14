import { useEffect, useState, type ChangeEvent, type SubmitEvent } from "react";

type CurrencyCode = "USD" | "EUR" | "GBP";

interface CurrencyRate {
  price: number;
  symbol: string;
}

interface FrankfurterRate {
  date: string;
  base: string;
  quote: string;
  rate: number;
}

const currencySymbols: Record<CurrencyCode, string> = {
  USD: "US$",
  EUR: "€",
  GBP: "£",
};

function formatCurrencyBRL(value: number) {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

async function fetchRate(code: CurrencyCode): Promise<CurrencyRate> {
  const response = await fetch(
    `https://api.frankfurter.dev/v2/rates?base=${code}&quotes=BRL`,
  );

  const data: FrankfurterRate[] = await response.json();

  return {
    price: data[0].rate,
    symbol: currencySymbols[code],
  };
}

function App() {
  const [amount, setAmount] = useState("");
  const [currency, setCurrency] = useState<CurrencyCode | "">(""); // type: CurrencyCode | "", starts with empty string
  const [result, setResult] = useState<string | null>(null); // type: string | null, starts with null
  const [exchangeRates, setExchangeRates] = useState<Record<
    CurrencyCode,
    CurrencyRate
  > | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadRates() {
      const [usd, eur, gbp] = await Promise.all([
        fetchRate("USD"),
        fetchRate("EUR"),
        fetchRate("GBP"),
      ]);

      setExchangeRates({ USD: usd, EUR: eur, GBP: gbp });
      setIsLoading(false);
    }

    loadRates();
  }, []);

  const selectedRate =
    currency && exchangeRates ? exchangeRates[currency] : null;

  function handleAmountChange(e: ChangeEvent<HTMLInputElement>) {
    const digitsOnly = e.target.value.replace(/\D/g, "");
    setAmount(digitsOnly);
  }

  function handleCurrencyChange(e: ChangeEvent<HTMLSelectElement>) {
    setCurrency(e.target.value as CurrencyCode);
  }

  function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!currency || !exchangeRates) return;

    const { price } = exchangeRates[currency];
    const converted = Number(amount) * price;

    setResult(formatCurrencyBRL(converted));
  }

  return (
    <>
      <img src="/img/logo.svg" alt="Convert logo" />

      <main>
        {isLoading ? (
          <p style={{ padding: "2rem", textAlign: "center" }}>Carregando...</p>
        ) : (
          <>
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
                  {selectedRate.symbol} 1 ={" "}
                  {formatCurrencyBRL(selectedRate.price)}
                </span>
                <h1>{result}</h1>
              </footer>
            )}
          </>
        )}
      </main>
    </>
  );
}

export default App;

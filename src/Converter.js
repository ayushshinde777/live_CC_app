import { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./Converter.css"; // We'll add CSS here

function Converter() {
  const rAmount = useRef();

  const [amount, setAmount] = useState("");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");
  const [currencies, setCurrencies] = useState([]);
  const [result, setResult] = useState("");

  useEffect(() => {
    axios
      .get("https://api.exchangerate-api.com/v4/latest/USD")
      .then((res) => {
        setCurrencies(Object.keys(res.data.rates));
      })
      .catch((err) => console.error(err));
  }, []);

  const handleConvert = (event) => {
    event.preventDefault();

    if (!amount || amount.trim() === "") {
      alert("Please enter an amount");
      setResult("");
      rAmount.current.focus();
      return;
    }

    axios
      .get(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`)
      .then((res) => {
        const rate = res.data.rates[toCurrency];
        const converted = parseFloat(amount) * rate;
        setResult(`${amount} ${fromCurrency} = ${converted.toFixed(2)} ${toCurrency}`);
      })
      .catch((err) => setResult("Error: " + err));
  };

  return (
    <div className="converter-container">
      <h1>Universal Currency Converter</h1>
      <form onSubmit={handleConvert} className="converter-form">
        <input
          type="number"
          step="0.01"
          placeholder="Amount"
          ref={rAmount}
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <br />
        <br />
        <label>From: </label>
        <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)}>
          {currencies.map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>
        <br />
        <br />
        <label>To: </label>
        <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)}>
          {currencies.map((cur) => (
            <option key={cur} value={cur}>
              {cur}
            </option>
          ))}
        </select>
        <br />
        <br />
        <input type="submit" value="Convert" />
      </form>
      <h2>{result}</h2>
    </div>
  );
}

export default Converter;

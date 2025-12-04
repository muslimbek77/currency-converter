import React, { useState, useEffect } from 'react';
import './CurrencyConverter.css';
import { fetchExchangeRates } from '../services/currencyService';

const CurrencyConverter = () => {
  const [rates, setRates] = useState({});
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('UZS');
  const [fromAmount, setFromAmount] = useState('1');
  const [toAmount, setToAmount] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [lastUpdate, setLastUpdate] = useState('');

  // Load exchange rates on component mount
  useEffect(() => {
    loadRates();
    const interval = setInterval(loadRates, 300000); // Refresh every 5 minutes
    return () => clearInterval(interval);
  }, []);

  // Convert amount when rates, currencies, or amount changes
  useEffect(() => {
    if (rates[fromCurrency] !== undefined && rates[toCurrency] !== undefined && fromAmount) {
      const amount = parseFloat(fromAmount) || 0;
      
      // All rates are stored as: 1 unit of currency = X UZS
      // So USD = 12650 means 1 USD = 12650 UZS
      
      let converted;
      if (fromCurrency === 'UZS') {
        // From UZS to other currency: amount / rate
        converted = amount / rates[toCurrency];
      } else if (toCurrency === 'UZS') {
        // From other currency to UZS: amount * rate
        converted = amount * rates[fromCurrency];
      } else {
        // Between two non-UZS currencies: amount * fromRate / toRate
        converted = (amount * rates[fromCurrency]) / rates[toCurrency];
      }
      
      setToAmount(converted.toFixed(2));
    } else if (fromAmount === '' || fromAmount === '0') {
      setToAmount('0.00');
    }
  }, [fromAmount, fromCurrency, toCurrency, rates]);

  const loadRates = async () => {
    try {
      setLoading(true);
      const exchangeRates = await fetchExchangeRates();
      setRates(exchangeRates);
      setLastUpdate(new Date().toLocaleTimeString('uz-UZ'));
      setError('');
    } catch (err) {
      setError('Kurslarni yuklashda xatolik: ' + err.message);
      console.error('Error fetching rates:', err);
    } finally {
      setLoading(false);
    }
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setFromAmount(toAmount);
  };

  const currencyList = ['USD', 'EUR', 'RUB', 'GBP', 'JPY', 'CNY', 'KZT', 'UZS'];

  return (
    <div className="converter-container">
      <div className="converter-card">
        {error && <div className="error-message">{error}</div>}
        {lastUpdate && <div className="update-time">Oxirgi yangilash: {lastUpdate}</div>}

        <div className="converter-content">
          {/* From Currency Section */}
          <div className="currency-section">
            <label>Shu valyutadan:</label>
            <div className="input-group">
              <input
                type="number"
                value={fromAmount}
                onChange={(e) => setFromAmount(e.target.value)}
                placeholder="0.00"
                min="0"
                step="0.01"
                disabled={loading}
              />
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                disabled={loading}
              >
                {currencyList.map((curr) => (
                  <option key={curr} value={curr}>
                    {curr}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Swap Button */}
          <button className="swap-button" onClick={swapCurrencies} title="Valyutalarni almashtirish">
            ⇅
          </button>

          {/* To Currency Section */}
          <div className="currency-section">
            <label>Shu valyutaga:</label>
            <div className="input-group">
              <input
                type="text"
                value={loading ? 'Yuklanyapti...' : toAmount}
                readOnly
                placeholder="0.00"
              />
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                disabled={loading}
              >
                {currencyList.map((curr) => (
                  <option key={curr} value={curr}>
                    {curr}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Refresh Button */}
        <button
          className="refresh-button"
          onClick={loadRates}
          disabled={loading}
        >
          {loading ? 'Yuklanyapti...' : '🔄 Kurslarni Yangilash'}
        </button>

        {/* Exchange Rates Table */}
        <div className="rates-section">
          <h3>Mavjud Kurslar</h3>
          {loading ? (
            <div className="loading">Kurslar yuklanyapti...</div>
          ) : (
            <div className="rates-grid">
              {Object.entries(rates).map(([currency, rate]) => (
                <div key={currency} className="rate-item">
                  <span className="rate-currency">{currency}</span>
                  <span className="rate-value">{rate.toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverter;

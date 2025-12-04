// Mock data for Uzbek bank exchange rates
// In production, you would fetch from actual bank APIs
const MOCK_RATES = {
  USD: 12650,
  EUR: 13850,
  RUB: 140,
  GBP: 15850,
  JPY: 87,
  CNY: 1750,
  KZT: 26,
  UZS: 1,
};

// Actual API integrations for Uzbek banks
// const BANK_APIS = {
//   // NBU (National Bank of Uzbekistan) API
//   NBU: 'https://nbu.uz/uz/exchange-rates/', // Main source
//   
//   // Individual bank APIs (if available)
//   ASAKA: 'https://www.asaka.uz/api/exchange-rates',
//   IPOTEKA: 'https://www.ipoteka.uz/api/rates',
// };

/**
 * Fetch exchange rates from available sources
 * Priority: NBU > Individual Banks > Mock Data
 */
export const fetchExchangeRates = async () => {
  try {
    // Try to fetch from NBU (National Bank of Uzbekistan)
    const rates = await fetchFromNBU();
    if (rates) return rates;
  } catch (error) {
    console.error('NBU fetch failed:', error);
  }

  // Fallback to mock data
  console.log('Using mock exchange rates');
  return MOCK_RATES;
};

/**
 * Fetch rates from National Bank of Uzbekistan
 */
const fetchFromNBU = async () => {
  try {
    // Using direct NBU API endpoint
    const response = await fetch('https://nbu.uz/uz/exchange-rates-json/');

    if (!response.ok) throw new Error('NBU API failed');

    const data = await response.json();
    return parseNBURates(data);
  } catch (error) {
    console.error('Error fetching from NBU:', error);
    return null;
  }
};

/**
 * Parse NBU response and convert to UZS base
 */
const parseNBURates = (nbuData) => {
  const rates = { UZS: 1 };

  if (Array.isArray(nbuData)) {
    nbuData.forEach((item) => {
      if (item.code && item.rate) {
        rates[item.code] = parseFloat(item.rate);
      }
    });
  }

  return rates;
};

/**
 * Get historical exchange rates
 */
export const getHistoricalRates = async (date) => {
  // This would typically fetch historical data from NBU archive
  // For now, return mock data
  return MOCK_RATES;
};

/**
 * Convert currency amount
 */
export const convertCurrency = (amount, fromRate, toRate) => {
  if (!fromRate || !toRate) return 0;
  return (amount / fromRate) * toRate;
};

/**
 * Get favorite currency pairs for quick access
 */
export const getFavoritePairs = () => {
  return [
    { from: 'USD', to: 'UZS' },
    { from: 'EUR', to: 'UZS' },
    { from: 'RUB', to: 'UZS' },
    { from: 'GBP', to: 'UZS' },
  ];
};

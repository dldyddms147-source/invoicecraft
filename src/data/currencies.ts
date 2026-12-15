import { CurrencyConfig } from '../types/invoice';

export const CURRENCIES: CurrencyConfig[] = [
  { code: 'USD', symbol: '$', pdfSymbol: '$', name: 'US Dollar', decimals: 2 },
  { code: 'EUR', symbol: '€', pdfSymbol: 'EUR ', name: 'Euro', decimals: 2 },
  { code: 'GBP', symbol: '£', pdfSymbol: 'GBP ', name: 'British Pound', decimals: 2 },
  { code: 'CAD', symbol: 'C$', pdfSymbol: 'C$', name: 'Canadian Dollar', decimals: 2 },
  { code: 'AUD', symbol: 'A$', pdfSymbol: 'A$', name: 'Australian Dollar', decimals: 2 },
  { code: 'JPY', symbol: '¥', pdfSymbol: 'JPY ', name: 'Japanese Yen', decimals: 0 },
  { code: 'KRW', symbol: '₩', pdfSymbol: 'KRW ', name: 'South Korean Won', decimals: 0 },
  { code: 'SGD', symbol: 'S$', pdfSymbol: 'S$', name: 'Singapore Dollar', decimals: 2 },
  { code: 'CHF', symbol: 'CHF ', pdfSymbol: 'CHF ', name: 'Swiss Franc', decimals: 2 },
  { code: 'INR', symbol: '₹', pdfSymbol: 'INR ', name: 'Indian Rupee', decimals: 2 },
  { code: 'NZD', symbol: 'NZ$', pdfSymbol: 'NZ$', name: 'New Zealand Dollar', decimals: 2 },
  { code: 'HKD', symbol: 'HK$', pdfSymbol: 'HK$', name: 'Hong Kong Dollar', decimals: 2 },
  { code: 'SEK', symbol: 'kr ', pdfSymbol: 'SEK ', name: 'Swedish Krona', decimals: 2 },
  { code: 'NOK', symbol: 'kr ', pdfSymbol: 'NOK ', name: 'Norwegian Krone', decimals: 2 },
  { code: 'MXN', symbol: 'MX$', pdfSymbol: 'MX$', name: 'Mexican Peso', decimals: 2 },
  { code: 'BRL', symbol: 'R$', pdfSymbol: 'R$', name: 'Brazilian Real', decimals: 2 },
];

export function getCurrencyConfig(code: string): CurrencyConfig {
  return CURRENCIES.find((c) => c.code === code) ?? CURRENCIES[0];
}

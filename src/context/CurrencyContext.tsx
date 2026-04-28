import { createContext, useState, useContext, ReactNode } from 'react';

type Currency = 'USD' | 'CNY';

interface CurrencyContextType {
  currency: Currency;
  toggleCurrency: (cur: Currency) => void;
  formatPrice: (priceUSD: number) => string;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const [currency, setCurrency] = useState<Currency>('USD');

  const toggleCurrency = (cur: Currency) => {
    setCurrency(cur);
  };

  const formatPrice = (priceUSD: number) => {
    if (currency === 'USD') {
      return `$${priceUSD.toFixed(2)}`;
    } else {
      // Simple conversion rate: 1 USD = 7.2 CNY
      return `¥${(priceUSD * 7.2).toFixed(2)}`;
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, toggleCurrency, formatPrice }}>
      {children}
    </CurrencyContext.Provider>
  );
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) throw new Error('useCurrency must be used within a CurrencyProvider');
  return context;
};

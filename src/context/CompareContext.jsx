import { createContext, useContext, useEffect, useState } from 'react';

const CompareContext = createContext(null);

export function CompareProvider({ children }) {
  const [compareList, setCompareList] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('insomate_compare') || '[]');
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('insomate_compare', JSON.stringify(compareList));
  }, [compareList]);

  function toggleCompare(product) {
    setCompareList((prev) => {
      const exists = prev.some((p) => p._id === product._id);
      if (exists) return prev.filter((p) => p._id !== product._id);
      if (prev.length >= 3) {
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  }

  function isCompared(productId) {
    return compareList.some((p) => p._id === productId);
  }

  function removeCompare(productId) {
    setCompareList((prev) => prev.filter((p) => p._id !== productId));
  }

  function clearCompare() {
    setCompareList([]);
  }

  return (
    <CompareContext.Provider value={{ compareList, toggleCompare, isCompared, removeCompare, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
}

export const useCompare = () => useContext(CompareContext);

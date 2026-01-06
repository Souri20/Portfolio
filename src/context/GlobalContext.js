// GlobalContext.js
import React, { createContext, useState, useContext } from "react";

const GlobalContext = createContext();

export const GlobalProvider = ({ children }) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  return (
    <GlobalContext.Provider value={{ selectedIndex, setSelectedIndex }}>
      {children}
    </GlobalContext.Provider>
  );
};

// Custom hook for easy usage
export const useGlobalContext = () => useContext(GlobalContext);
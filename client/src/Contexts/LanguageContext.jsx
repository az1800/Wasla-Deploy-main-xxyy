// import React, { createContext, useState } from "react";

// export const LanguageContext = createContext();

// export const LanguageProvider = ({ children }) => {
//   const [language, setLanguage] = useState(localStorage.getItem("lan") ?? "En");

//   const toggleLanguage = () => {
//     setLanguage((prevLanguage) => (prevLanguage === "En" ? "Ar" : "En"));
//     localStorage.setItem("lan", language === "En" ? "Ar" : "En");
//   };

//   return (
//     <LanguageContext.Provider value={{ language, toggleLanguage }}>
//       {children}
//     </LanguageContext.Provider>
//   );
// };
// LanguageContext.js
import React, { createContext, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

export const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const { i18n } = useTranslation();
  const [language, setLanguage] = useState("En");

  // Sync with i18next language
  useEffect(() => {
    const currentLang = i18n.language === "ar" ? "Ar" : "En";
    setLanguage(currentLang);
  }, [i18n.language]);

  const toggleLanguage = () => {
    const newLang = language === "En" ? "Ar" : "En";
    const i18nLang = newLang === "Ar" ? "ar" : "en";

    // Update i18next language
    i18n.changeLanguage(i18nLang);

    // Update local state
    setLanguage(newLang);

    // Save to localStorage for persistence
    localStorage.setItem("language", newLang);
  };

  // Load saved language on mount
  useEffect(() => {
    const savedLang = localStorage.getItem("language");
    if (savedLang) {
      const i18nLang = savedLang === "Ar" ? "ar" : "en";
      i18n.changeLanguage(i18nLang);
      setLanguage(savedLang);
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
};

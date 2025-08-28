import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector) // auto-detects browser language
  .use(initReactI18next) // passes i18n down to react-i18next
  .init({
    fallbackLng: "en", // default language
    debug: true,
    interpolation: {
      escapeValue: false, // react already escapes
    },
    resources: {
      en: {
        translation: require("./locales/en/translation.json"),
      },
      hi: {
        translation: require("./locales/hi/translation.json"),
      },
    },
  });

export default i18n;

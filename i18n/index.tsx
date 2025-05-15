import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import * as Localization from "expo-localization";
import AsyncStorage from "@react-native-async-storage/async-storage";
import translationEn from "./en";
import _default from "react-native-screens/lib/typescript/components/ScreenStackItem";

const resources = {
    "en-US": { translation: translationEn }

};

const initI18n = async () => {

    i18n.use(initReactI18next).
    init({
        resources,
        fallbackLng: "en-US",
        interpolation: {
            escapeValue: false,
        },
    }, (err) => {console.log("Error loading i18n: " + err)});

};

initI18n();

export default i18n;
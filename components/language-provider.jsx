'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { languages, translations } from '../lib/translations';

const LanguageContext = createContext({ lang: 'en', setLang: () => {} });

export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState('en');

    useEffect(() => {
        const saved = window.localStorage.getItem('lang');
        if (saved && translations[saved]) {
            setLangState(saved);
            document.documentElement.lang = saved;
        }
    }, []);

    const setLang = (code) => {
        if (!translations[code]) return;
        setLangState(code);
        window.localStorage.setItem('lang', code);
        document.documentElement.lang = code;
    };

    return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>;
}

export function useLang() {
    const { lang, setLang } = useContext(LanguageContext);
    return { lang, setLang, t: translations[lang] };
}

export function LanguageSwitcher() {
    const { lang, setLang } = useContext(LanguageContext);
    return (
        <div className="flex items-center gap-1" role="group" aria-label="Language">
            {languages.map(({ code, label, name }) => (
                <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    aria-label={name}
                    className={[
                        'px-2 py-1 text-xs font-bold rounded cursor-pointer transition-colors',
                        lang === code ? 'bg-primary text-primary-content' : 'bg-white/10 text-white hover:bg-white/20'
                    ].join(' ')}
                >
                    {label}
                </button>
            ))}
        </div>
    );
}

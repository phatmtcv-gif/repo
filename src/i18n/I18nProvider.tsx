import { createContext, useEffect, useState } from 'react';
import { IntlProvider } from 'react-intl';

import { DEFAULT_LANG, LANG_CODES } from '@/utils';

const orderLangDetected: () => keyof typeof LANG_CODES = () => DEFAULT_LANG as keyof typeof LANG_CODES;
// (localStorage.getItem('lang') as keyof typeof LANG_CODES) || DEFAULT_LANG;

async function loadLangData(lang: keyof typeof LANG_CODES) {
  let messages: Record<string, string> = {};
  try {
    if (LANG_CODES[lang]) {
      messages = (await import(`./compiled-lang/${lang}.json`)).default;
    } else {
      messages = (await import(`./compiled-lang/${DEFAULT_LANG}.json`)).default;
    }
  } catch (error) {
    console.log(`Cannot load lang file for ${lang}, fallback to ${DEFAULT_LANG}`, error);
    messages = {};
  }
  return messages;
}

const I18nContext = createContext<{ lang: keyof typeof LANG_CODES; setLang: (lang: keyof typeof LANG_CODES) => void }>({
  lang: orderLangDetected(),
  setLang: () => {}
});

const I18nProvider = ({ children }: { children: React.ReactNode }) => {
  const [langData, setLangData] = useState<{
    lang: keyof typeof LANG_CODES;
    messages: Record<string, string>;
  }>({
    lang: orderLangDetected(),
    messages: {}
  });

  const setLang = async (lang: keyof typeof LANG_CODES) => {
    const messages = await loadLangData(lang);

    setLangData({
      lang,
      messages
    });
    localStorage.setItem('lang', lang);
  };

  useEffect(() => {
    setLang(orderLangDetected() as keyof typeof LANG_CODES);
  }, []);

  return (
    <I18nContext.Provider value={{ lang: langData.lang, setLang }}>
      <IntlProvider
        locale={langData.lang}
        defaultLocale={orderLangDetected()}
        messages={langData.messages}
        onError={() => {}}
      >
        {children}
      </IntlProvider>
    </I18nContext.Provider>
  );
};

export { I18nContext };

export default I18nProvider;

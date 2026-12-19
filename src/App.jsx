import { useLanguage } from './hooks/useLanguage';
import { BrandBackdrop } from './components/BrandBackdrop';
import { Header } from './components/Header';
import { CoachIntro } from './components/CoachIntro';
import { MainLinks } from './components/MainLinks';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';

export function App() {
  const { lang, setLang, content } = useLanguage();

  return (
    <div id="top" className="relative min-h-[100dvb]">
      <a href="#brand-heading" className="skip-link visually-hidden">
        {content.skipLink}
      </a>

      <BrandBackdrop watermark={content.header.wordmark} />

      <div className="relative z-10 mx-auto flex min-h-[100dvb] w-full max-w-[504px] flex-col justify-between px-4 py-5 sm:px-6 sm:py-6">
        <Header content={content} lang={lang} onSelectLang={setLang} />

        <main className="my-auto flex flex-col gap-6 py-5 sm:gap-7 sm:py-6">
          <CoachIntro content={content} />
          <MainLinks content={content} />
          <SocialLinks content={content} />
        </main>

        <Footer content={content} />
      </div>
    </div>
  );
}

export default App;

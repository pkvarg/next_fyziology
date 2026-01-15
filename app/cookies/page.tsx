import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SchemaMarkup from '../components/SchemaMarkup';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Cookies',
  description: 'Informácie o používaní cookies na fyziology.sk. Používame analytické cookies Umami Analytics v súlade s GDPR pre zlepšenie našich služieb fyzioterapie v Bratislave.',
};

export default function CookiesPage() {
  return (
    <>
      <SchemaMarkup />
      <div className="cookies-page">
        {/* Hero Section */}
        <section className="px-[5%] py-16 md:py-24 lg:py-20 relative overflow-hidden bg-gray-50">
          {/* Gradient Circle - top left */}
          <div className="absolute top-[2rem] lg:-top-[10rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
            <Image
              src="/assets/svg/Gradient circle.svg"
              alt=""
              width={800}
              height={800}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Informácie o <span className="primary-color">cookies</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
              Transparentné informácie o tom, ako používame cookies na našej webovej stránke
            </p>
          </div>

          {/* Content Section */}
          <div className="container mx-auto max-w-5xl px-[5%] lg:px-0 mt-16">
            <div className="space-y-4 text-gray-700">
              <p className="text-[20px] font-bold primary-color">Čo sú cookies?</p>
              <br />
              <p className="text-[18px]">Cookies sú malé textové súbory, ktoré sa ukladajú do vášho zariadenia (počítač, tablet, telefón) pri návšteve webovej stránky. Umožňujú webovej stránke rozpoznať vaše zariadenie a zapamätať si určité informácie o vašej návšteve.</p>
              <br />

              <p className="text-[20px] font-bold primary-color">Aké cookies používame?</p>
              <br />
              <p className="text-[18px]">Naša webová stránka fyziology.sk používa výhradne <span className="font-bold">analytické cookies</span> na zlepšenie používateľského zážitku. Nepoužívame funkčné ani marketingové cookies.</p>
              <br />

              <p className="text-[18px] font-bold">Analytické cookies (vyžadujú súhlas)</p>
              <br />
              <p className="text-[18px]">Používame nástroj <span className="font-bold">Umami Analytics</span> na zber anonymných štatistických údajov o návštevnosti našej stránky. Tieto cookies nám pomáhajú pochopiť, ako návštevníci používajú našu stránku, aby sme ju mohli neustále vylepšovať.</p>
              <br />

              <p className="text-[18px]"><span className="font-bold">Účel:</span> Meranie návštevnosti, analýza správania návštevníkov, zlepšenie obsahu a funkčnosti stránky</p>
              <p className="text-[18px]"><span className="font-bold">Typ údajov:</span> Anonymné údaje o návštevách (počet návštev, navštívené stránky, dĺžka návštevy, typ zariadenia)</p>
              <p className="text-[18px]"><span className="font-bold">Doba uchovávania:</span> 24 mesiacov</p>
              <p className="text-[18px]"><span className="font-bold">Prenos do tretích krajín:</span> Nie</p>
              <br />

              <p className="text-[20px] font-bold primary-color">Aké sú vaše práva?</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo odmietnuť cookies:</span> Môžete odmietnuť použitie analytických cookies priamo v našom cookie banneri, ktorý sa zobrazí pri prvej návšteve stránky.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo zmeniť svoje rozhodnutie:</span> Svoj súhlas môžete kedykoľvek odvolať vymazaním cookies vo vašom prehliadači alebo vymazaním údajov localStorage pre našu doménu.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Nastavenie v prehliadači:</span> Môžete nastaviť svoj webový prehliadač tak, aby blokoval cookies alebo vás upozorňoval, keď sú cookies odosielané. Väčšina prehliadačov má v menu "Pomoc" informácie o tom, ako to urobiť.</p>
              <br />

              <p className="text-[20px] font-bold primary-color">Ako spravovať cookies?</p>
              <br />
              <p className="text-[18px]">Cookies môžete spravovať a vymazať pomocou nastavení vášho webového prehliadača:</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Google Chrome:</span> Nastavenia → Ochrana súkromia a zabezpečenie → Cookies a ďalšie údaje stránok</p>
              <p className="text-[18px]"><span className="font-bold">Mozilla Firefox:</span> Možnosti → Ochrana súkromia a zabezpečenie → Cookies a údaje stránok</p>
              <p className="text-[18px]"><span className="font-bold">Safari:</span> Predvoľby → Ochrana súkromia → Spravovať údaje webových stránok</p>
              <p className="text-[18px]"><span className="font-bold">Microsoft Edge:</span> Nastavenia → Cookies a povolenia lokalít → Spravovať a odstrániť cookies</p>
              <br />

              <p className="text-[20px] font-bold primary-color">Nevyhnutné cookies</p>
              <br />
              <p className="text-[18px]">Naša stránka nevyužíva technické nevyhnutné cookies (tie, ktoré sú absolútne potrebné pre fungovanie stránky). Všetky funkcie stránky fungujú aj bez akceptovania cookies.</p>
              <br />

              <p className="text-[20px] font-bold primary-color">Marketingové a funkčné cookies</p>
              <br />
              <p className="text-[18px]">Nepoužívame žiadne marketingové, reklamné ani funkčné cookies tretích strán (ako napríklad Facebook Pixel, Google Ads, atď.).</p>
              <br />

              <p className="text-[20px] font-bold primary-color">Aktualizácia tejto politiky</p>
              <br />
              <p className="text-[18px]">Túto informáciu o cookies môžeme príležitostne aktualizovať. Odporúčame vám pravidelne kontrolovať túto stránku, aby ste boli informovaní o akýchkoľvek zmenách.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Posledná aktualizácia:</span> 18.10.2025</p>
              <br />

              <p className="text-[20px] font-bold primary-color">Kontakt</p>
              <br />
              <p className="text-[18px]">Ak máte akékoľvek otázky týkajúce sa našej politiky cookies, kontaktujte nás:</p>
              <br />
              <p className="font-bold">Mgr. Vladimír Chovanec</p>
              <p>Prevádzka Fyziology</p>
              <p>Námestie Martina Benku 12</p>
              <p>81107 Bratislava, Staré Mesto</p>
              <p>E-mail: info@fyziology.sk</p>
              <br />
              <p>Viac informácií o ochrane osobných údajov nájdete v našom <Link href="/ochrana-osobnych-udajov" className="primary-color font-bold underline">vyhlásení o ochrane osobných údajov</Link>.</p>
            </div>
          </div>

          {/* Gradient Circle - bottom right */}
          <div className="absolute bottom-[8rem] lg:top-[70rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
            <Image
              src="/assets/svg/Gradient circle.svg"
              alt=""
              width={800}
              height={800}
              className="w-full h-full object-contain"
            />
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

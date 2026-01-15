import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Bankovanie',
  description: 'Bankovanie je terapeutická technika, ktorá sa používa na zlepšenie prietoku krvi, uvoľnenie svalového napätia a zmiernenie bolesti. V súvislosti s fyzioterapiou sa bankovanie často používa ako doplnková metóda pri liečbe rôznych muskuloskeletálnych problémov.',
};

export default function BankingPage() {
  return (
    <div className="banking bg-gray-50 mt-8">
      {/* Hero Section with Title */}
      <section className="px-[5%] pt-16 pb-8 md:py-20 lg:pt-16 lg:pb-8 relative">
        {/* Gradient Circle - top left */}
        <div className="absolute md:hidden lg:inline 2xl:hidden -top-32 lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-0">
            Bankovanie
          </h1>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="px-[5%] py-4 lg:py-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Hero Image */}
          <div className="mb-12">
            <Image src="/assets/images/bankovanie.jpg" alt="Bankovanie" width={1040} height={400} className="w-full max-w-[65rem] mx-auto rounded-3xl shadow-lg object-cover" style={{ maxHeight: '400px' }} />
          </div>

          {/* Introduction Text */}
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 text-center mb-12">
            <p>
              Bankovanie je terapeutická technika, ktorá sa používa na zlepšenie prietoku krvi, uvoľnenie svalového napätia a zmiernenie bolesti. V súvislosti s fyzioterapiou sa bankovanie často používa ako doplnková metóda pri liečbe rôznych muskuloskeletálnych problémov, ako sú bolesti chrbtice, svalov, zápaly a iné pohybové poruchy.
            </p>
          </div>

          {/* Content */}
          <div className="text-left space-y-4 mb-8 lg:px-[10%] relative">
            {/* Gradient Half Circle - left */}
            <div className="lg:flex absolute top-[0.2rem] -left-[2rem] -lg:top-[40rem] lg:left-[3rem] w-40 h-40 pointer-events-none">
              <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
            </div>
            <h3 className="text-2xl font-black mb-6 ml-8 lg:ml-0">Ako funguje bankovanie?</h3>

            <p className="!mt-6 lg:mt-0 ml-8 lg:ml-0">
              Pri bankovaní sa na pokožku umiestnia špeciálne sklenené alebo plastové "banky", ktoré sa nasajú na pokožku pomocou tepla alebo vákuovej pumpy. Tento proces vytvára podtlak, ktorý má niekoľko účinkov:
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Zvýšenie prietoku krvi:</span> Podtlak z banky zlepšuje cirkuláciu krvi v danom mieste, čo môže pomôcť pri regenerácii tkanív.
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Uvoľnenie svalov:</span> Pomáha zmierniť svalové napätie a bolestivosť tým, že podporí uvoľnenie svalových tkanív.
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Zmiernene bolesti:</span> Môže pomôcť pri liečbe bolesti v danom segmente.
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Zlepšenie pohyblivosti:</span> Uvoľnenie svalového napätia môže viesť k zlepšeniu rozsahu pohybu, čo je dôležité pri rehabilitácii po zraneniach alebo operáciách.
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Zlepšenie regenerácie tkanív</span>
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Pozitívne:</span> pôsobí na lymfatický, imunitný a nervový systém.
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Pozitívne:</span> ovplyvňuje vnútorné orgány (obličky ,žalúdok, slezinu, pečeň, žlčník, vnútorné orgány).
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Zlepšuje:</span> krvný obeh, čistí krv a pozitívne vplýva na činnosť srdca.
            </p>

            <p className="ml-8 lg:ml-0">
              <span className="font-bold primary-color">Pomáha:</span> pri reumatizme či anémii.
            </p>

            <h4 className="font-bold primary-color mt-8 ml-8 lg:ml-0">Kontraindikácie:</h4>
            <ul className="list-none space-y-2 ml-8 lg:ml-0">
              <li>- tehotenstvo</li>
              <li>- čerstvé jazvy po operáciách</li>
              <li>- aneuryzmy</li>
              <li>- hlboká žilová trombóza</li>
              <li>- psoriáza</li>
              <li>- pásový opar</li>
              <li>- kožné lézie a veľké červené znamienka</li>
              <li>- akútne hematómy</li>
              <li>- rakovina, zhubné nádory</li>
              <li>- a ďalšie</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Fotogaléria Section */}
      <section className="px-[5%] py-12 md:py-20 lg:py-16 relative overflow-x-hidden">
        {/* Gradient Circle - desktop only bottom right near Gallery */}
        <div className="absolute md:hidden lg:inline 2xl:hidden -top-[6rem] lg:-top-[6rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-3xl font-black mb-8 text-center">Fotogaléria</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <Image src="/assets/images/bankovanie-1.jpg" alt="Bankovanie v praxi - aplikácia bánok pri fyzioterapii" width={400} height={400} className="w-full h-auto rounded-3xl shadow-lg" />
            <Image src="/assets/images/bankovanie-8.jpg" alt="Terapeutické bankovanie - príklad terapie so suchými bankami" width={400} height={400} className="w-full h-auto rounded-3xl shadow-lg" />
            <Image src="/assets/images/bankovanie-7.jpg" alt="Bankovacia terapia v Bratislave - profesionálna aplikácia bánok" width={400} height={400} className="w-full h-auto rounded-3xl shadow-lg" />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="container mx-auto w-full max-w-6xl lg:max-w-4xl relative z-10 px-[5%] lg:px-0 py-16">
        {/* Gradient Half Circle CTA - left */}
        <div className="lg:flex absolute top-[4.3rem] -left-[2rem] lg:top-[4.25rem] lg:-left-[6.5rem] w-40 h-40 pointer-events-none px-[5%]">
          <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
        </div>

        <h2 className="text-[22px] md:text-xl font-black mb-6 md:mb-8 ml-8 lg:ml-0">Získajte prvú konzultáciu zdarma</h2>
        <p className="text-md md:text-md mb-8 md:mb-10 max-w-3xl text-gray-700 ml-8 lg:ml-0">
          Sme tu pre Vás, pripravení sprevádzať Vás na ceste k lepšiemu zdraviu, väčšej pohyblivosti a celkovej pohode. Veríme, že každý krok smerom k uzdraveniu má zmysel – a tešíme sa, že môžeme byť jeho súčasťou.
        </p>
        <div className="flex lg:justify-start justify-center">
          <Link href="/kontakt" className="inline-block bg-primary-color text-white px-8 py-3 rounded-full text-lg font-semibold hover:opacity-90 transition-opacity lg:-ml-16 mt-4">
            Vstupná konzultácia ZDARMA
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

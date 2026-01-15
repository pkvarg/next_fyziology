import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Služby',
  description: 'Vo Fyziology ponúkame na výber z viacerých možností služieb ako je mobilná či ambulantná fyzioterapia, bankovanie a masáže. Naším cieľom je zlepšiť Váš zdravotný stav, dopriať Vám odpočinok a zabezpečiť pohodu počas terapie.',
};

export default function ServicesPage() {
  return (
    <div className="services relative overflow-hidden">
      <div className="px-[5%] py-16 md:py-24 lg:py-28 text-center relative">
        {/* Gradient Circle - top left */}
        <div className="absolute md:hidden lg:inline 2xl:hidden -top-24 lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <h1 className="text-4xl md:text-6xl font-black mb-5 md:mb-6 relative z-10">Naše služby</h1>
        <p className="max-w-3xl mx-auto md:text-lg relative z-10">Vo Fyziology ponúkame na výber z viacerých  možností služieb ako je mobilná či ambulantná fyzioterapia, bankovanie a masáže. Naším cieľom je zlepšiť Váš zdravotný stav, dopriať Vám odpočinok a zabezpečiť pohodu počas terapie.</p>
      </div>

      <div className="px-[5%] pb-16 lg:pb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Mobilná a ambulantná fyzioterapia */}
          <div className="text-center flex flex-col">
            <Link href="/sluzby/mobilna-fyzioterapia" className="mb-6 overflow-hidden rounded-2xl group relative block">
              <Image src="/assets/images/ambulance.jpg" alt="Mobilná a ambulantná fyzioterapia" width={400} height={300} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary-color/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Link>
            <h3 className="text-xl font-bold lg:mb-4 lg:min-h-[3.5rem]">Mobilná a ambulantná<br />fyzioterapia</h3>
            <Link href="/sluzby/mobilna-fyzioterapia" className="bg-primary-color text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity mx-auto mt-6 lg:mt-0">Viac info</Link>
          </div>

          {/* Bankovanie */}
          <div className="text-center flex flex-col -mt-0 lg:-mt-0">
            <Link href="/sluzby/bankovanie" className="mb-6 overflow-hidden rounded-2xl group relative block">
              <Image src="/assets/images/bankovanie.jpg" alt="Bankovanie" width={400} height={300} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary-color/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Link>
            <h3 className="text-xl font-bold lg:mb-4 lg:min-h-[3.5rem]">Bankovanie</h3>
            <Link href="/sluzby/bankovanie" className="bg-primary-color text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity mx-auto mt-6 lg:mt-0">Viac info</Link>
          </div>

          {/* Masáže */}
          <div className="text-center flex flex-col -mt-0 lg:-mt-0">
            <Link href="/sluzby/masaze" className="mb-6 overflow-hidden rounded-2xl group relative block">
              <Image src="/assets/images/massages-cover.jpg" alt="Masáže" width={400} height={300} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-primary-color/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </Link>
            <h3 className="text-xl font-bold lg:mb-4 min-h-[3.5rem]">Masáže</h3>
            <Link href="/sluzby/masaze" className="bg-primary-color text-white px-6 py-2 rounded-full font-medium hover:opacity-90 transition-opacity mx-auto -mt-2 lg:mt-0">Viac info</Link>
          </div>
        </div>
      </div>

      <section className="px-[5%] -mt-0 lg:mt-0 pt-0 pb-16 md:py-24 lg:py-16 relative">
        {/* Gradient Circle - bottom right near CTA */}
        <div className="absolute md:hidden lg:inline 2xl:hidden -top-[6rem] lg:-top-[14rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <div className="container mx-auto w-full max-w-4xl relative z-10">
          {/* Gradient Half Circle - bottom left */}
          <div className="lg:flex absolute top-[0.25rem] -left-[3.5rem] lg:top-[0.26rem] lg:-left-[6.5rem] w-40 h-40 pointer-events-none px-[5%]">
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
      </section>

      <Footer />
    </div>
  );
}

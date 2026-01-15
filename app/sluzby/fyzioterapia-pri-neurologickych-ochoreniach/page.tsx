import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Fyzioterapia pri neurologických ochoreniach',
  description: 'Vo Fyziology venujeme pozornosť aj odboru ako je neurológia a jej najčastejším ochoreniam. Starostlivosť o pacienta s centrálnou parézou po CMP či fyzioterapii pri periférnych parézach horných a dolných končatín.',
};

export default function NeurologicalPhysiotherapyPage() {
  return (
    <div className="neurological-physiotherapy bg-gray-50 mt-8">
      {/* Hero Section with Gradient Circle */}
      <section className="px-[5%] py-4 lg:py-4 relative overflow-hidden">
        {/* Gradient Circle - top left */}
        <div className="absolute -top-24 lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-center tracking-wider">
            Fyzioterapia pri neurologických ochoreniach
          </h1>

          {/* Hero Image */}
          <div className="mb-12 mt-8">
            <Image src="/assets/images/neuro.jpg" alt="Fyzioterapia pri neurologických ochoreniach" width={1040} height={400} className="w-full max-w-[65rem] mx-auto rounded-3xl shadow-lg object-cover" style={{ maxHeight: '400px' }} />
          </div>

          {/* Introduction Text */}
          <div className="max-w-4xl mx-auto space-y-6 text-lg md:text-xl text-gray-700 text-center">
            <p>
              Vo Fyziology venujeme pozornosť aj odboru ako je neurológia a jej najčastejším ochoreniam. Starostlivosť o pacienta s <span className="font-bold primary-color">centrálnou parézou</span> po CMP (cievnej mozgovej príhode) či fyzioterapii pri <span className="font-bold primary-color">periférnych parézach</span> horných a dolných končatín.
            </p>
            <p>
              V rámci fyzioterapie sa sústreďujeme na <span className="font-bold primary-color">Parkinsonov syndróm, skleróza multiplex</span> ale aj na <span className="font-bold primary-color">spinálne problémy</span>.
            </p>
            <p>
              Starostlivosť o neurologického pacienta je komplexná a vyžaduje osobitný prístup, a preto v rámci fyzioterapie ponúkame:
            </p>
          </div>
        </div>
      </section>

      {/* Key Aspects Section with Gradient Circle */}
      <section className="px-[5%] py-8 lg:py-8 relative overflow-hidden">
        {/* Gradient Circle - bottom right */}
        <div className="absolute -top-[6rem] lg:-top-[10rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
          {/* Gradient Half Circle - Fyzio for Neurological */}
          <div className="lg:flex absolute top-[0.2rem] -left-[2rem] lg:top-[0.3rem] lg:-left-[4rem] w-40 h-40 pointer-events-none">
            <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
          </div>
          <h2 className="text-[1rem] lg:text-[22px] font-black mb-4 ml-8 lg:ml-0">Fyzioterapia pri neurologických ochoreniach</h2>

          <div className="py-[0.5rem] lg:py-[0.75rem] text-[1rem] text-lg text-gray-700 ml-8 lg:ml-0 mt-[1.4rem] lg:-mt-[0.25rem]">
            <p>
              <span className="font-bold primary-color -mt-8">1. Liečebný plán:</span> Vypracovanie individuálneho liečebného plánu v závislosti od diagnózy.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">2. Vzdelávanie a podpora rodiny:</span> Vzdelávanie rodiny o stave pacienta a poskytovanie emocionálnej podpory, aby sa im pomohlo lepšie pochopiť a zvládať situáciu.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">3. Psychologická podpora:</span> Zabezpečenie psychologickej podpory a poradenstva, keďže neurologické ochorenia môžu mať značný vplyv na psychické zdravie.
            </p>

            <p className="mt-4">
              Včasná a pravidelná rehabilitácia je kľúčová a môže výrazne prispieť k obnoveniu funkcií a prevencii komplikácií.
            </p>

            <p className="pt-4 lg:pt-0">
              Fyzioterapeut pri práci s neurologickými pacientmi potrebuje detailne hodnotiť stav pacienta, prispôsobiť terapiu jeho individuálnym potrebám a cieľom a neustále monitorovať pokrok počas liečby.
            </p>

            <p className="mt-4">
              Naším hlavným cieľom je postaviť Vás opäť na nohy, zlepšiť každodenné činnosti (presuny, chôdza, obliekanie, hygiena..), motivovať pacienta a pomôcť k návratu do bežného života čo najskôr!
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="container mx-auto w-full max-w-6xl lg:max-w-4xl relative z-10 px-[5%] lg:px-0 py-16">
        {/* Gradient Half Circle CTA - left */}
        <div className="lg:flex absolute top-[4.3rem] -left-[2rem] lg:top-[4.25rem] lg:-left-[6.5rem] w-40 h-40 pointer-events-none px-[5%]">
          <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
        </div>

        <h2 className="text-[1.2rem] lg:text-[22px] md:text-xl font-black mb-6 md:mb-8 ml-8 lg:ml-0">Získajte prvú konzultáciu zdarma</h2>
        <p className="text-md md:text-md mb-8 md:mb-10 max-w-3xl text-gray-700 ml-8 lg:ml-0 mt-[1.9rem] lg:mt-0">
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

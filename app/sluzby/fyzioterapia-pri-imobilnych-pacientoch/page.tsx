import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Fyzioterapia pri imobilných pacientoch',
  description: 'Fyzioterapia pre imobilných pacientov sa zameriava na zlepšenie fyzickej funkcie, pohyblivosti a kvality života pacientov, ktorí sú obmedzení v pohybe kvôli rôznym zdravotným problémom, ako sú ochrnutia, neurodegeneratívne ochorenia alebo po operáciách.',
};

export default function ImmobilePhysiotherapyPage() {
  return (
    <div className="immobile-physiotherapy bg-gray-50 mt-8">
      {/* Hero Section with Gradient Circle */}
      <section className="px-[5%] py-4 lg:py-4 relative overflow-hidden">
        {/* Gradient Circle - top left */}
        <div className="absolute -top-24 lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-center tracking-wider">
            Fyzioterapia pri imobilných pacientoch
          </h1>

          {/* Hero Image */}
          <div className="mb-12 mt-8">
            <Image src="/assets/images/imobilny-pacienti.jpg" alt="Fyzioterapia pri imobilných pacientoch" width={1040} height={400} className="w-full max-w-[65rem] mx-auto rounded-3xl shadow-lg object-cover" style={{ maxHeight: '400px' }} />
          </div>

          {/* Introduction Text */}
          <div className="max-w-4xl mx-auto space-y-6 text-lg md:text-xl text-gray-700 text-center">
            <p>
              Fyzioterapia pre imobilných pacientov sa zameriava na zlepšenie fyzickej funkcie, pohyblivosti a kvality života pacientov, ktorí sú obmedzení v pohybe kvôli rôznym zdravotným problémom, ako sú ochrnutia, neurodegeneratívne ochorenia (napríklad Parkinsonova choroba) alebo po operáciách.
            </p>
            <p>
              Ciele fyzioterapie pre imobilných pacientov:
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
          {/* Gradient Half Circle - Fyzio for Immobile */}
          <div className="lg:flex absolute top-[0.25rem] -left-[2rem] lg:top-[0.3rem] lg:-left-[4rem] w-40 h-40 pointer-events-none">
            <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
          </div>
          <h2 className="text-[1.15rem] lg:text-2xl font-black mb-4 ml-8 lg:ml-0">Fyzioterapia pri imobilných pacientoch</h2>

          <div className="py-[0.5rem] lg:py-[0.75rem] text-[1rem] lg:text-lg text-gray-700 ml-8 lg:ml-0 mt-[1.3rem] lg:-mt-[0.25rem]">
            <p>
              <span className="font-bold primary-color -mt-8">Prevencia dekubitov a svalovej atrofie:</span> Pravidelné cvičenia na zvýšenie prekrvenia a udržiavanie svalovej hmoty, aj keď pacient nemôže vykonávať intenzívnu pohybovú aktivitu.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Zlepšenie dýchacích funkcií:</span> Pacienti, ktorí sú dlhodobo imobilní, môžu mať problémy s dýchaním. Fyzioterapia zahŕňa techniky, ako je respiračná fyzioterapia a posilňovanie dýchacích svalov.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Úľava od bolesti:</span> Fyzioterapeut môže pomôcť pri polohovaní pacienta a zmiernení bolesti.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Zlepšenie nezávislosti:</span> Pomoc pri učení sa základných pohybových vzorcov a adaptácií na udržiavanie mobility alebo sebaobsluhy.
            </p>

            <p className="mt-4">
              Naši fyzioterapeuti Vám pomôžu pri:
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Pasívne pohybové cvičenia:</span> Fyzioterapeut vykonáva pohyby za pacienta, aby udržal pohyblivosť kĺbov a zabraňoval kontraktúram (skráteniu svalov).
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Aktívne asistované cvičenia:</span> Pacient vykonáva cvičenia s pomocou terapeuta, čo umožňuje postupne zlepšovať silu a rozsah pohybu.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Posilňovanie dýchacích svalov:</span> Techniky ako hlboké dýchanie alebo iné špecifické cvičenia pomáhajú zlepšiť funkciu pľúc a prevenciu respiračných problémov.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Cvičenia na stabilizáciu trupu:</span> Tieto cvičenia môžu pomôcť pacientom, ktorí majú obmedzenú mobilitu, udržať stabilitu a znížiť riziko pádov alebo zranení pri pokuse o pohyb.
            </p>

            <p className="mt-4">
              <span className="font-bold primary-color">Terapia v sede alebo na lôžku</span>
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

        <h2 className="text-[22px] md:text-xl font-black mb-6 md:mb-8 ml-8 lg:ml-0">Získajte prvú konzultáciu zdarma</h2>
        <p className="text-md md:text-md mb-8 md:mb-10 max-w-3xl text-gray-700 ml-8 lg:ml-0 lg:-mt-[0.2rem]">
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

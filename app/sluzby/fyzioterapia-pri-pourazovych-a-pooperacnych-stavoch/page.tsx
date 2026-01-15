import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Fyzioterapia pri poúrazových a pooperačných stavoch',
  description: 'Operačný zákrok je zásah do organizmu, pri ktorom dochádza k narušeniu kože, podkožia, fascie, svalov, ciev, lymfatického systému a nervov. Fyzioterapia je veľmi dôležitou súčasťou liečebného procesu pred a po operácii.',
};

export default function PostoperativePhysiotherapyPage() {
  return (
    <div className="postoperative-physiotherapy bg-gray-50 mt-8">
      {/* Hero Section with Gradient Circle */}
      <section className="px-[5%] py-4 lg:py-4 relative overflow-hidden">
        {/* Gradient Circle - top left */}
        <div className="absolute -top-24 lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-8 text-center tracking-wider">
            Fyzioterapia pri poúrazových a pooperačných stavoch
          </h1>

          {/* Hero Image */}
          <div className="mb-12 mt-8">
            <Image src="/assets/images/pooperacne.jpg" alt="Fyzioterapia pri poúrazových a pooperačných stavoch" width={1040} height={400} className="w-full max-w-[65rem] mx-auto rounded-3xl shadow-lg object-cover" style={{ maxHeight: '400px' }} />
          </div>

          {/* Introduction Text */}
          <div className="max-w-4xl mx-auto space-y-6 text-lg md:text-xl text-gray-700 text-center">
            <p>
              Operačný zákrok je zásah do organizmu, pri ktorom dochádza k narušeniu kože, podkožia, fascie, svalov, ciev, lymfatického systému a nervov.
            </p>
            <p>
              Fyzioterapia je veľmi dôležitou súčasťou liečebného procesu pred a po operácii, a preto je rozdelená na predoperačnú a pooperačnú.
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
          {/* Gradient Half Circle - Fyzio for Postoperative */}
          <div className="lg:flex absolute top-[0rem] -left-[2rem] lg:top-[0.3rem] lg:-left-[4rem] w-40 h-40 pointer-events-none">
            <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
          </div>
          <h2 className="text-[1.5rem] lg:text-2xl font-black mb-4 ml-8 lg:ml-0 leading-6 lg:leading-normal">Fyzioterapia pri poúrazových a pooperačných stavoch</h2>

          <div className="py-[0.5rem] lg:py-[0.75rem] text-lg text-gray-700 ml-8 lg:ml-0 -mt-[0.5rem] lg:-mt-[0.25rem]">
            <p>
              <span className="font-bold primary-color">Cieľom predoperačnej fyzioterapie</span> je pripraviť pacienta na operačný zákrok, edukovať pacienta o význame a potrebe fyzioterapie v pooperačnej fáze.
            </p>

            <p>
              Cvičebná jednotka zahŕňa starostlivosť o dýchacie cesty, správny stereotyp dýchania, respiračnú fyzioterapiu, nácvik kašľania a vykašliavania, výdych proti odporu, kondičné cvičenie horných a dolných končatín či korekčné cvičenia.
            </p>

            <p className="mt-4">
              Pri <span className="font-bold primary-color">pooperačnej fáze,</span> ktorá začína na lôžku, využívame respiračnú fyzioterapiu, kde sa optimalizuje činnosť svalov hrudníka a funkcie dýchania. Cieľom je odstrániť hlien z dýchacích ciest. Využiť môžeme aj polohové drenáže, pri ktorých sa využíva vplyv gravitácie na usmernenie toku hlienu za účelom odstránenia.
            </p>

            <p>
              Súčasťou je taktiež starostlivosť o jazvu a jej mobilizácia či nácviku posturálnych funkcií ako je stoj, chôdza, korekčné cvičenia na ovplyvnenie držania tela.
            </p>

            <p className="font-bold primary-color mt-4">Venujeme sa:</p>
            <p>1. Zlomeninám a úrazom horných končatín (ramenný kĺb, lakťový kĺb, zápästný kĺb, ruka)</p>
            <p>2. Zlomeninám a úrazom dolných končatín (bedrový kĺb, kolenný kĺb, členkový kĺb, noha)</p>
            <p>3. Poraneniam mäkkých štruktúr (svaly, väzy, šľachy, menisky)</p>
            <p>4. ďalšie..</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <div className="container mx-auto w-full max-w-6xl lg:max-w-4xl relative z-10 px-[5%] lg:px-0 py-16">
        {/* Gradient Half Circle CTA - left */}
        <div className="lg:flex absolute top-[4.3rem] -left-[2rem] lg:top-[4.25rem] lg:-left-[6.5rem] w-40 h-40 pointer-events-none px-[5%]">
          <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
        </div>

        <h2 className="text-[1.35rem] lg:text-2xl md:text-xl font-black mb-6 md:mb-8 ml-8 lg:ml-0">Získajte prvú konzultáciu zdarma</h2>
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

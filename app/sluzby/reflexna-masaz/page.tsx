import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../../components/Footer';

export const metadata: Metadata = {
  title: 'Reflexná masáž',
  description: 'Reflexnú masáž zaradzujeme do skupiny liečebných metód s cieľom odstrániť chorobné zmeny na koži a v tkanivách. Liečebný účinok dosahujeme prostredníctvom nervových spojov cez reflexné oblúky. Masáž pôsobí na nervový systém, ktorý je hlavným riadiacim systémom v organizme človeka.',
};

export default function ReflexMassagePage() {
  return (
    <div className="reflex-massage bg-gray-50 mt-8">
      {/* Hero Section with Title */}
      <section className="px-[5%] pt-16 pb-8 relative">
        {/* Gradient Circle - top left */}
        <div className="absolute -top-[8rem] lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
        </div>

        <div className="max-w-6xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-0">
            Reflexná masáž
          </h1>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="px-[5%] py-4 lg:py-4 relative overflow-hidden">
        <div className="max-w-6xl mx-auto relative z-10">
          {/* Hero Image */}
          <div className="mb-12">
            <Image src="/assets/images/masaze-2.jpg" alt="Reflexná masáž" width={1040} height={400} className="w-full max-w-[65rem] mx-auto rounded-3xl shadow-lg object-cover" style={{ maxHeight: '400px' }} />
          </div>

          {/* Introduction Text */}
          <div className="max-w-4xl mx-auto space-y-6 text-lg text-gray-700 text-center mb-12">
            <p>
              Reflexnú masáž zaradzujeme do skupiny liečebných metód s cieľom odstrániť chorobné zmeny na koži a v tkanivách. Liečebný účinok dosahujeme prostredníctvom nervových spojov cez reflexné oblúky. Masáž pôsobí na nervový systém, ktorý je hlavným riadiacim systémom v organizme človeka.
            </p>
            <p>
              Pri masáži sa dráždia receptory, a to sa prenáša dostredivými dráhami do mozgu. Tu sa spracúvajú a odtiaľ vychádzajú spätné reakcie do kože, podkožia, na svaly alebo do orgánov.
            </p>
          </div>

          {/* Content */}
          <div className="text-left space-y-4 mb-8 lg:px-[10%] relative">
            {/* Gradient Half Circle - left */}
            <div className="lg:flex absolute top-[0.2rem] -left-[2rem] -lg:top-[40rem] lg:left-[3rem] w-40 h-40 pointer-events-none">
              <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
            </div>
            <h3 className="text-2xl font-black mb-6 ml-8 lg:ml-0">Cieľ masáže</h3>

            <p className="!mt-[1.5rem] ml-8 lg:ml-0">
              <span className="primary-color font-bold">Cieľom masáže</span> je vyhmatať a masírovať zmeny na koži, podkoží, fascii, svaloch, perioste a určiť miesta so zmenenou kožnou citlivosťou. Reflexnou cestou dosiahneme liečivé účinky t.j. odstránime ťažkosti vyvolané ochorením.
            </p>

            <div className="lg:flex lg:justify-between lg:gap-8 mt-8 ml-8 lg:ml-0">
              <div className="mb-8 lg:mb-0">
                <p className="primary-color font-bold mb-4">Indikácie:</p>
                <ul className="list-none space-y-2">
                  <li>- Funkčné a chronické ochorenia vnútorných orgánov</li>
                  <li>- Poruchy prekrvenia, hlavne dolných končatín</li>
                  <li>- Reumatické ochorenia kĺbov a chrbtice</li>
                  <li>- Poúrazové a pooperačné stavy</li>
                  <li>- Detoxikácia tela či podpora imunitného systému</li>
                  <li>- Problémy so stresom, spánkom</li>
                </ul>
              </div>

              <div>
                <p className="primary-color font-bold mb-4">Kontraindikácie:</p>
                <ul className="list-none space-y-2">
                  <li>- Akútne zápaly tkanív alebo orgánov</li>
                  <li>- Horúčkovité a infekčné ochorenia</li>
                  <li>- Akútne zápaly kože</li>
                  <li>- Embólia pľúc, infarkt myokardu</li>
                  <li>- Gravidita</li>
                  <li>- Oblasť nádorov a nad nádormi</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Gradient Circle - desktop only bottom right */}
        <div className="absolute top-[70rem] lg:top-[20rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
          <Image src="/assets/svg/Gradient circle.svg" alt="" width={1000} height={1000} className="w-full h-full object-contain" />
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

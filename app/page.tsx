import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from './components/Footer';
import SchemaMarkup from './components/SchemaMarkup';
import ReviewSchema from './components/ReviewSchema';

export const metadata: Metadata = {
  title: 'Fyziology | Mobilná fyzioterapia- Rehabilitácia priamo u Vás doma',
  description: 'Fyziology - moderná mobilná a ambulantná fyzioterapia v Bratislave. Profesionálna rehabilitácia priamo u vás doma alebo v našej ambulancii. Prvá konzultácia zdarma. Kontakt: 0918 378 781.',
};

export default function HomePage() {
  const services = [
    {
      href: '/sluzby/fyzioterapia-pre-seniorov',
      image: '/assets/images/fyzio-pre-seniorov.jpg',
      alt: 'Fyzioterapia pre seniorov - cvičenie a rehabilitácia starších ľudí',
      title: 'Fyzioterapia pre seniorov'
    },
    {
      href: '/sluzby/fyzioterapia-pre-dospelych',
      image: '/assets/images/fyzio-pre-dospelych.jpg',
      alt: 'Fyzioterapia pre dospelých - liečba bolesti a rehabilitácia',
      title: 'Fyzioterapia pre dospelých'
    },
    {
      href: '/sluzby/fyzioterapia-pri-ochoreniach-chrbtice',
      image: '/assets/images/verte.jpg',
      alt: 'Fyzioterapia pri ochoreniach chrbtice - liečba bolesti chrbta',
      title: 'Fyzioterapia pri ochoreniach chrbtice'
    },
    {
      href: '/sluzby/fyzioterapia-pri-neurologickych-ochoreniach',
      image: '/assets/images/neuro.jpg',
      alt: 'Fyzioterapia pri neurologických ochoreniach - liečba po CMP a parézy',
      title: 'Fyzioterapia pri neurologických ochoreniach'
    },
    {
      href: '/sluzby/fyzioterapia-pri-imobilnych-pacientoch',
      image: '/assets/images/imobilny-pacienti.jpg',
      alt: 'Fyzioterapia pre imobilných pacientov - domáca rehabilitácia',
      title: 'Fyzioterapia pri imobilných pacientoch'
    },
    {
      href: '/sluzby/fyzioterapia-pri-pourazovych-a-pooperacnych-stavoch',
      image: '/assets/images/pooperacne.jpg',
      alt: 'Fyzioterapia po operácii a úrazoch - pooperačná rehabilitácia',
      title: 'Fyzioterapia pri poúrazových a pooperačných stavoch'
    }
  ];

  const reviews = [
    {
      name: 'Sofia',
      text: 'Fyzioterapiu som vyhľadala kvôli bolestiam v chrbtici a s prístupom a liečbou som bola veľmi spokojná. Terapeut bol profesionálny, dôkladne vyhodnotil môj stav a prispôsobil terapiu mojim potrebám. Bolesť sa výrazne zmiernila a zlepšila sa aj pohyblivosť.'
    },
    {
      name: 'Daniel',
      text: 'Počas terapie som sa cítil príjemne, komunikáciu a prístup hodnotím kladne. Pán Vlado mi ukázal cvičenia, ktoré môžem vykonávať doma a nadobudnúť další pokrok. Celkovo hodnotím svoju skúsenosť pozitívne a odporúčam službu každému kto potrebuje pomoc pri rehabilitácii.'
    },
    {
      name: 'Martina',
      text: 'Vo Fyziology som dostala termín do 24 hodín a vďaka službe mobilnej fyzioterapie prišiel terapeut priamo ku mne domov. Absolvovala som operáciu kolena a keďže som bola do určitej miery imobilná, tak tento typ služby bol pre mňa veľmi prínosný!'
    }
  ];

  return (
    <>
      <SchemaMarkup
        pageTitle="Mobilná fyzioterapia- Rehabilitácia priamo u Vás doma"
        pageDescription="Fyziology - moderná mobilná a ambulantná fyzioterapia v Bratislave. Profesionálna rehabilitácia priamo u vás doma alebo v našej ambulancii. Prvá konzultácia zdarma. Kontakt: 0918 378 781."
      />
      <ReviewSchema />

      <div className="index">
        {/* Hero Section */}
        <section className="px-[5%] py-16 md:py-24 lg:py-16 relative overflow-hidden bg-gray-50">
          <div className="absolute -top-24 lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
            <Image src="/assets/svg/Gradient circle.svg" alt="" width={500} height={500} className="w-full h-full object-contain" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black mb-6 tracking-wider">
              Vitajte vo <span className="primary-color">Fyziology</span>!
            </h1>
            <p className="text-lg md:text-xl max-w-6xl mx-auto mb-8 text-gray-700">
              Fyziology je moderná a dynamická firma zameraná na poskytovanie kvalitných fyzioterapeutických služieb a rehabilitácie v Bratislave a okolí. Naším cieľom je pomáhať klientom dosiahnuť ich maximálny potenciál v oblasti pohybu a zdravia, a to pomocou mobilnej fyzioterapie v domácom prostredí klientov.
            </p>
            <Link href="/kontakt" className="inline-block bg-primary-color text-white px-8 py-3 rounded-full text-lg font-semibold hover:opacity-90 transition-opacity mt-8">
              Vstupná konzultácia ZDARMA
            </Link>
          </div>
        </section>

        {/* Why Choose Fyziology Section */}
        <section className="px-[5%] lg:py-0 relative overflow-hidden">
          <div className="max-w-6xl mx-auto relative z-10">
            <div className="lg:flex absolute top-[4px] -left-[2rem] lg:top-1 lg:left-[6.5rem] w-36 h-36 pointer-events-none">
              <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
            </div>
            <div className="flex flex-col gap-8 items-start lg:mx-[15%]">
              <div className="flex-1">
                <h2 className="text-2xl font-black mb-6 ml-8 lg:ml-0">Prečo si vybrať Fyziology?</h2>
                <p className="text-lg md:text-xl mb-6 text-gray-700 md:ml-8 lg:ml-0 ml-8">
                  Ponúkame fyzioterapiu priamo u Vás doma alebo v našej ambulancii, ktorú zabezpečuje náš tím s dôrazom na profesionalitu, ľudský prístup a ochotu, pričom počas celej terapie poskytujeme neustálu podporu a motiváciu.
                </p>
                <div className="flex flex-col lg:flex-row gap-8 ml-8 md:ml-0">
                  <div className="flex flex-col items-start gap-0">
                    <div className="primary-color font-black text-2xl">Mnoho</div>
                    <div className="text-gray-700">spokojných zákazníkov</div>
                  </div>
                  <div className="flex flex-col items-start gap-0">
                    <div className="primary-color font-black text-2xl">Profesionálna</div>
                    <div className="text-gray-700">starostlivosť o pacientov</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-12">
              <Image src="/assets/images/ambulance.jpg" alt="Ambulancia Fyziology - moderné priestory fyzioterapie v Bratislave" width={1200} height={500} className="w-full max-w-5xl mx-auto rounded-3xl shadow-lg object-cover" style={{ maxHeight: '500px' }} />
            </div>
          </div>
        </section>

        {/* Typy fyzioterapie Section */}
        <section className="px-[5%] py-12 md:py-20 lg:py-24 bg-gray-50 relative overflow-hidden">
          <div className="absolute -top-[7rem] lg:-top-[11rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
            <Image src="/assets/svg/Gradient circle.svg" alt="" width={500} height={500} className="w-full h-full object-contain" />
          </div>

          <div className="max-w-6xl mx-auto relative z-10">
            <div className="lg:flex absolute top-[4px] -left-[2rem] lg:top-1 lg:left-[6.5rem] w-36 h-36 pointer-events-none">
              <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
            </div>
            <div className="flex flex-col gap-8 items-start lg:mx-[15%]">
              <div className="flex-1">
                <h2 className="text-2xl font-black mb-6 ml-8 lg:ml-0">Typy fyzioterapie</h2>
                <p className="text-lg md:text-xl text-gray-700 ml-8 lg:ml-0">
                  Naše fyzioterapie sú určené predovšetkým starším ľuďom s problémami pohybového aparátu, pacientom po operáciách alebo úrazoch, osobám so zníženou mobilitou, pracujúcim s časovým obmedzením, ľuďom trpiacim chronickými bolesťami a neurologickým pacientom, ktorým chceme uľahčiť a individuálne prispôsobiť fyzioterapiu.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 lg:gap-8 max-w-5xl mx-auto mb-8 mt-8 lg:mt-24">
              {services.map((service, index) => (
                <Link key={index} href={service.href} className="text-center flex flex-col group cursor-pointer">
                  <div className="mb-6 overflow-hidden rounded-2xl relative">
                    <Image src={service.image} alt={service.alt} width={400} height={192} className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-[#0c5eb6]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  <h3 className="text-xl font-bold mb-4 min-h-[3.5rem]">{service.title}</h3>
                </Link>
              ))}
            </div>

            <div className="text-center pt-10 lg:pt-16">
              <Link href="/sluzby" className="inline-block bg-primary-color text-white px-8 py-3 rounded-full text-lg font-semibold hover:opacity-90 transition-opacity">
                Všetky služby, ktoré ponúkame
              </Link>
            </div>
          </div>
        </section>

        {/* Náš tím Section */}
        <div className="flex flex-col gap-8 items-start lg:mx-[10%]">
          <section className="px-[5%] py-16 md:py-20 lg:py-8 relative overflow-hidden">
            <div className="max-w-6xl mx-auto relative z-10">
              <div className="flex flex-col gap-8 items-start lg:mx-[12.5%]">
                <div className="lg:flex absolute top-[0.2rem] -left-[2rem] lg:top-[0.2rem] lg:left-[4.25rem] w-36 h-36 pointer-events-none">
                  <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-black mb-6 ml-8 lg:ml-0">Náš tím</h2>
                  <p className="text-lg md:text-xl text-gray-700 ml-8 lg:ml-0">
                    Za našimi službami stojí odborne pripravený fyzioterapeut, ktorý pristupuje ku každému klientovi individuálne, s rešpektom a plným nasadením. Vďaka odbornému vzdelaniu, praxi a ľudskému prístupu vytvárame bezpečné a podporujúce prostredie, v ktorom sa klienti môžu sústrediť na svoje zdravie.
                  </p>
                </div>
              </div>

              <div className="flex flex-col lg:flex-row gap-8 items-center bg-gray-50 rounded-3xl lg:p-8 mt-12 lg:mx-[5%]">
                <div className="flex-shrink-0 relative">
                  <Image src="/assets/images/vlado.jpg" alt="Mgr. Vladimír Chovanec - profesionálny fyzioterapeut v Bratislave" width={256} height={256} className="w-48 h-48 lg:w-64 lg:h-64 rounded-full object-cover shadow-lg" />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-blue-500/20 to-cyan-400/30" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl lg:text-3xl font-bold mb-2 text-center lg:text-justify">Mgr. Vladimír Chovanec</h3>
                  <p className="primary-color font-semibold mb-4 text-center lg:text-justify">Fyzioterapeut</p>
                  <p className="text-gray-700 leading-relaxed mb-4 text-center lg:text-justify">
                    Bakalárske štúdium absolvoval na Slovenskej zdravotníckej univerzite v Bratislave. Počas štúdia nadobudol praktické skúsenosti a znalosti v rôznych nemocniciach a súkromných zdravotníckych zariadeniach. Magisterské štúdium ukončil na Univerzite sv. Cyrila a Metoda v Trnave, počas ktorého pracoval v súkromnom zariadení.
                  </p>
                  <p className="text-gray-700 leading-relaxed text-center lg:text-justify">
                    Tvrdí, že pohyb je medicína a vďaka nemu sa ľudia dokážu vrátiť po zdravotných problémoch do bežného života rýchlejšie. Svoje znalosti naďalej rozvíja, učí sa novým veciam a teší sa ďalším výzvam.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Recenzie Section */}
        <section className="px-[5%] lg:py-16 md:py-20 py-8 relative overflow-hidden">
          <div className="max-w-5xl mx-auto relative z-10">
            <div className="flex flex-col gap-8 items-start lg:mx-[10%]">
              <div className="absolute top-[0.3rem] lg:top-[0.2rem] -left-[2rem] lg:left-[2.25rem] w-32 h-32 lg:w-40 lg:h-40 pointer-events-none opacity-80">
                <Image src="/assets/svg/Gradient half circle.svg" alt="" width={80} height={80} className="w-20 lg:w-20 h-20 lg:h-20 object-contain" />
              </div>
              <div className="flex-1">
                <h2 className="text-[1.45rem] lg:text-2xl font-black mb-6 ml-8 lg:ml-0">Recenzie od našich zákazníkov</h2>
                <p className="text-lg md:text-xl text-gray-700 ml-8 lg:ml-0">
                  Spokojnosť našich klientov je pre nás najlepšou spätnou väzbou a zároveň motiváciou neustále sa zlepšovať. Každá pozitívna skúsenosť, ktorú s nami zdieľate, je dôkazom, že individuálny prístup, odborná starostlivosť a ľudský kontakt majú skutočný význam.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              {reviews.map((review, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-md relative">
                  <div className="absolute -top-4 right-6 w-12 h-12">
                    <Image src="/assets/svg/Uvodzovky.svg" alt="" width={48} height={48} className="w-full h-full object-contain" />
                  </div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full flex items-center justify-center">
                      <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{review.name}</h4>
                      <div className="flex gap-1 overflow-hidden">
                        <Image src="/assets/svg/Review.svg" alt="5-hviezdičkové hodnotenie" width={144} height={24} className="w-36" />
                      </div>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm leading-relaxed">{review.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

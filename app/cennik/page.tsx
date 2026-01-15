import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import SchemaMarkup from '../components/SchemaMarkup';
import Footer from '../components/Footer';

export const metadata: Metadata = {
  title: 'Cenník',
  description: 'Cenník fyzioterapeutických služieb Fyziology v Bratislave. Transparentné ceny za mobilnú fyzioterapiu, ambulantnú fyzioterapiu, bankovanie a masáže. Vstupná konzultácia zdarma.',
};

export default function PricingPage() {
  return (
    <>
      <SchemaMarkup />
      <div className="pricing relative overflow-hidden">
        <div className="px-[5%] py-16 md:py-24 lg:py-8 text-center relative">
          {/* Gradient Circle - top left */}
          <div className="absolute md:hidden lg:inline 2xl:hidden -top-24 lg:-top-[12rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60">
            <Image
              src="/assets/svg/Gradient circle.svg"
              alt=""
              width={800}
              height={800}
              className="w-full h-full object-contain"
            />
          </div>

          <h1 className="text-4xl md:text-6xl font-black mb-5 md:mb-6 relative z-10">Cenník</h1>
          <div className="max-w-3xl mx-auto md:text-lg relative z-10 mt-12">
            <p>Dohodnite si stretnutie s naším fyzioterapeutom a vstupnú konzultáciu máte zdarma.<br />Ak nemáte čas na stretnutie, konzultovať vieme aj telefonicky.</p>
            <p className="mt-4">Využite náš výhodný balík mobilnej fyzioterapie priamo u Vás doma alebo balík<br />ambulantnej fyzioterapie v priestoroch našej prevádzky.</p>
          </div>
        </div>

        <div className="relative overflow-hidden">
          <div className="px-[5%] py-12 lg:py-16 relative z-10">
            <div className="container mx-auto max-w-7xl">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {/* Mobilná fyzioterapia */}
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg">
                  <h3 className="text-xl font-bold mb-6 text-center">Mobilná fyzioterapia</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">25 min./ <span className="font-bold">35 €</span></span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">50 min./ <span className="font-bold">60 €</span></span>
                    </li>
                    <li className="flex items-start">
                      <Image
                        src="/assets/svg/Discount.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="w-5 h-5 mt-1 mr-3 flex-shrink-0"
                      />
                      <span className="font-bold text-primary-color">Balík mobilnej fyzioterapie</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">10x 25 min./ <span className="font-bold">315 € (9+1)</span></span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">10x 50 min./ <span className="font-bold">480 € (8+2)</span></span>
                    </li>
                  </ul>
                </div>

                {/* Ambulantná fyzioterapia */}
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg">
                  <h3 className="text-xl font-bold mb-6 text-center">Ambulantná fyzioterapia</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">25 min./ <span className="font-bold">25 €</span></span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">50 min./ <span className="font-bold">45 €</span></span>
                    </li>
                    <li className="flex items-start">
                      <Image
                        src="/assets/svg/Discount.svg"
                        alt=""
                        width={20}
                        height={20}
                        className="w-5 h-5 mt-1 mr-3 flex-shrink-0"
                      />
                      <span className="font-bold text-primary-color">Balík ambulantnej fyzioterapie</span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">10x 25 min./ <span className="font-bold">225 € (9+1)</span></span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">10x 50 min./ <span className="font-bold">405 € (9+1)</span></span>
                    </li>
                  </ul>
                </div>

                {/* Bankovanie */}
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg">
                  <h3 className="text-xl font-bold mb-6 text-center">Bankovanie</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">25 min./ <span className="font-bold">25 €</span></span>
                    </li>
                  </ul>
                </div>

                {/* Masáže */}
                <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-lg">
                  <h3 className="text-xl font-bold mb-6 text-center">Masáže</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">25 min./ <span className="font-bold">30 €</span></span>
                    </li>
                    <li className="flex items-start">
                      <svg className="w-5 h-5 text-primary-color mt-1 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-gray-700">50 min./ <span className="font-bold">45 €</span></span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Gradient Circle - bottom right near CTA */}
        <div className="absolute md:hidden lg:inline 2xl:hidden top-[84rem] lg:top-[42rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60">
          <Image
            src="/assets/svg/Gradient circle.svg"
            alt=""
            width={800}
            height={800}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="container w-full max-w-3xl lg:max-w-4xl relative z-10 py-16 lg:mx-auto">
          {/* Gradient Half Circle CTA - left */}
          <div className="lg:flex absolute top-[4.3rem] -left-[2.75rem] md:-left-[4.25rem] lg:top-[4.2rem] lg:-left-[6.5rem] w-40 h-40 pointer-events-none px-[5%]">
            <Image
              src="/assets/svg/Gradient half circle.svg"
              alt=""
              width={80}
              height={80}
              className="w-20 lg:w-20 h-20 lg:h-20 object-contain"
            />
          </div>

          <h2 className="text-[22px] md:text-xl font-black mb-6 md:mb-8 ml-10 lg:ml-0">Získajte prvú konzultáciu zdarma</h2>
          <p className="text-sm md:text-md mb-8 md:mb-10 max-w-3xl text-gray-700 ml-10 lg:ml-0">
            Sme tu pre Vás, pripravení sprevádzať Vás na ceste k lepšiemu zdraviu, väčšej pohyblivosti a celkovej pohode. Veríme, že každý krok smerom k uzdraveniu má zmysel – a tešíme sa, že môžeme byť jeho súčasťou.
          </p>
          <div className="flex lg:justify-start justify-center">
            <Link href="/kontakt" className="inline-block bg-primary-color text-white px-8 py-3 rounded-full text-lg font-semibold hover:opacity-90 transition-opacity ml-0 lg:-ml-16 mt-4">
              Vstupná konzultácia ZDARMA
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import Footer from '../components/Footer';
import FAQSchema from '../components/FAQSchema';
import SchemaMarkup from '../components/SchemaMarkup';

const faqs = [
  {
    question: 'Aká je čakacia doba na fyzioterapiu?',
    answer: 'Vo Fyziology dostanete termín ihneď, ako zavoláte, takže na termín v podstate nečakáte.'
  },
  {
    question: 'Ako sa dostanem k Vám na ambulanciu?',
    answer: 'Priestor ambulancie sa nachádza v obchodnej pasáži na prízemí a je bezbariérový. Ak cestujete električkou, tak vystúpite na zastávke Krížna a cesta trvá zhruba 2-3 minúty. Ak cestujete autom, parkovať môžete pred pasážou vo vnútrobloku, kde sa priestor nachádza.'
  },
  {
    question: 'Prijímate platby kartou?',
    answer: 'Platby kartou momentálne neakceptujeme, avšak platiť môžete v hotovosti alebo na faktúru.'
  },
  {
    question: 'Som imobilný pacient a nemám možnosť sa k Vám dostaviť osobne, aké služby môžem využiť?',
    answer: 'Pre imobilných pacientov ponúkame službu domácej fyzioterapie priamo u Vás doma. Vy nás kontaktujete a náš terapeut príde priamo k Vám domov.'
  },
  {
    question: 'Ak chcem využiť službu mobilnej terapie, doplácam niečo za dopravu?',
    answer: 'V závislosti od km a času strávenej na ceste účtujeme doplatok za dopravu. Príklad: Staré Mesto 0 eur. Rovinka 15 eur. Stupava 20 eur.'
  },
  {
    question: 'Mám ležiaceho otca, ktorý má 93 rokov a chcel by som ho postaviť opäť na nohy, viete mi s tým pomôcť?',
    answer: 'Áno, vo Fyziology sa venujeme aj pacientom vo vyššom veku a radi Vám pomôžeme či už ide o rodinného príslušníka, alebo kamaráta. Vek nehrá žiadnu rolu, ale keďže chápeme, že zo začiatku môžu mať pacienti isté obavy, tak pojmy ako ľudskosť, empatia a ochota sú pre nás kľúčové počas terapie.'
  },
  {
    question: 'Ako si môžem rezervovať termín?',
    answer: 'Termín si viete rezervovať na webovej stránke, kde vyplníte formulár alebo na telefónnom čísle.'
  },
  {
    question: 'Potrebujem výmenný lístok od lekára?',
    answer: 'Nie, výmenný lístok nepotrebujete od žiadneho lekára, vy sa len objednáte na terapiu a o zvyšok sa postaráme my.'
  }
];

export default function KontaktPage() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    gdpr: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Form submission disabled as per requirements (no email service integration)
    alert('Ďakujeme za Váš záujem! Pre rýchlejšiu odpoveď nás prosím kontaktujte na telefóne +421 918 378 781.');
  };

  return (
    <>
      <SchemaMarkup
        pageTitle="Kontakt"
        pageDescription="Kontaktujte Fyziology v Bratislave. Objednajte si prvú konzultáciu zdarma na telefóne 0918 378 781 alebo cez kontaktný formulár. Ambulancia na Námestí Martina Benku 12."
      />
      <FAQSchema />

      <div className="contact">
        {/* Contact Form Section */}
        <section className="px-[5%] py-16 md:py-20 lg:py-24 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-black mb-6">Kontaktný formulár</h1>
              <p className="text-lg md:text-xl text-gray-700">
                Sme tu, aby sme Vám pomohli na ceste k lepšiemu zdraviu a pohybu. Tešíme sa na Vás!
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  Meno a Priezvisko
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-0 py-3 border-0 border-b-2 border-[#0c5ea0] bg-transparent focus:outline-none focus:border-[#0c5eb6] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  E-mail
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-0 py-3 border-0 border-b-2 border-[#0c5ea0] bg-transparent focus:outline-none focus:border-[#0c5eb6] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  Telefón
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-0 py-3 border-0 border-b-2 border-[#0c5ea0] bg-transparent focus:outline-none focus:border-[#0c5eb6] transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Správa
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-0 py-3 border-0 border-b-2 border-[#0c5ea0] bg-transparent focus:outline-none focus:border-[#0c5eb6] transition-colors resize-none"
                />
              </div>

              <div className="flex items-start gap-3">
                <input
                  type="checkbox"
                  id="gdpr"
                  checked={formData.gdpr}
                  onChange={(e) => setFormData({ ...formData, gdpr: e.target.checked })}
                  className="w-5 h-5 mt-1 rounded border-gray-300 text-[#0c5eb6] focus:ring-[#0c5eb6]"
                />
                <label htmlFor="gdpr" className="text-sm text-gray-700">
                  Súhlasím so{' '}
                  <Link href="/ochrana-osobnych-udajov" className="underline text-[#0c5eb6]">
                    spracovaním osobných údajov
                  </Link>
                  .
                </label>
              </div>

              <div className="mt-8">
                <button
                  type="submit"
                  className="w-full bg-[#0c5eb6] text-white px-10 py-3 rounded-full text-base font-medium hover:bg-[#0a4c8c] transition-colors"
                >
                  Odoslať
                </button>
              </div>
            </form>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="px-[5%] py-16 md:py-20 lg:py-24 bg-gray-50">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black mb-6">Často kladené otázky</h2>
              <p className="text-lg md:text-xl text-gray-700">
                V tejto časti nájdete prehľad najčastejších otázok, ktoré nám kladú naši klienti,
                spolu s jasnými a praktickými odpoveďami týkajúcimi sa našich fyzioterapeutických
                služieb – od priebehu terapie až po objednávanie a dostupnosť.
              </p>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className={`bg-white rounded-lg p-6 shadow-md cursor-pointer transition-all hover:shadow-lg relative ${
                    activeIndex === index ? 'active' : ''
                  }`}
                  onClick={() => setActiveIndex(activeIndex === index ? -1 : index)}
                >
                  <div className="flex justify-between items-start">
                    <h3 className="text-lg font-bold primary-color pr-10">{faq.question}</h3>
                    <div
                      className={`absolute right-6 top-6 w-3 h-3 border-r-[3px] border-b-[3px] border-[#0c5eb6] transition-transform ${
                        activeIndex === index ? 'rotate-[-135deg]' : 'rotate-45'
                      }`}
                    />
                  </div>
                  {activeIndex === index && (
                    <p className="text-gray-700 mt-4 leading-relaxed">{faq.answer}</p>
                  )}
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

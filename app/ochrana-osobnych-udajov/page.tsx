import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import Footer from '../components/Footer';
import SchemaMarkup from '../components/SchemaMarkup';

export const metadata: Metadata = {
  title: 'Fyziology | Ochrana osobných údajov',
  description: 'Vyhlásenie o ochrane osobných údajov Fyziology v súlade s GDPR. Transparentné informácie o spracovaní osobných údajov pri poskytovaní fyzioterapeutických služieb v Bratislave.',
};

export default function PrivacyPage() {
  return (
    <>
      <SchemaMarkup
        pageTitle="Ochrana osobných údajov"
        pageDescription="Vyhlásenie o ochrane osobných údajov Fyziology v súlade s GDPR. Transparentné informácie o spracovaní osobných údajov pri poskytovaní fyzioterapeutických služieb v Bratislave."
      />

      <div className="privacy-page">
        <section className="px-[5%] py-16 md:py-24 lg:py-20 relative overflow-hidden bg-gray-50">
          <div className="absolute -top-[2rem] lg:-top-[10rem] -left-48 lg:-left-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
            <Image src="/assets/svg/Gradient circle.svg" alt="" width={500} height={500} className="w-full h-full object-contain" />
          </div>

          <div className="max-w-4xl mx-auto text-center relative z-10 mb-12">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
              Vyhlásenie o ochrane <span className="primary-color">osobných údajov</span>
            </h1>
          </div>

          <div className="max-w-5xl mx-auto px-[5%] lg:px-0 py-12 relative z-10">
            <div className="prose prose-lg max-w-none">
              <p className="text-[18px] font-bold">v zmysle Nariadenia Európskeho parlamentu a Rady AÚ č.2016/679 z 27. apríla 2016 o ochrane fyzických osôb pri spracúvaní osobných údajov a o voľnom pohybe takýchto údajov, ktorým sa zrušuje smernica č. 95/46/ES (všeobecné nariadenie o ochrane údajov) (ďalej len ako „Nariadenie GDPR") a zákona č. 18/2018 Z.z. o ochrane osobných údajov v znení neskorších predpisov a ďalších predpisov (ďalej len ako „ZOOÚ")</p>
              <br />
              <p className="text-[18px]">Prevádzka Fyziology, na ul. Námestie Martina Benku 12, 81107 Bratislava, Staré Mesto.</p>
              <br />
              <p className="text-[18px]">Poskytovateľ Mgr. Vladimír Chovanec, s miestom podnikania Tallerova 7/3, 81102 Bratislava, Staré Mesto, IČO: 56641605 (ďalej len ako „Prevádzkovateľ"), dbá na ochranu osobných dát, ctíme súkromie osôb a partnerov a všetky poskytnuté osobné údaje spracovávame s náležitou starostlivosťou. Odo dňa 25. 5. 2018 vstúpilo do účinnosti Nariadenie (EÚ) (2016/679 GDPR), ktoré sa zaoberá spracovaním osobných údajov fyzických osôb a nastavuje pravidlá pre ich spracovanie.</p>
              <br />
              <p className="text-[18px]">Dodržaním tohto Nariadenia vás informujeme o vašich právach z hľadiska ochrany osobných údajov a tiež o účele spracovania poskytnutých osobných údajov.</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Kto je správcom osobných údajov, aké osobné údaje poskytuje klient Poskytovateľovi a na aký účel?</p>
              <br />
              <p className="text-[18px]">Správcom osobných údajov je Prevádzkovateľ. Osobné údaje poskytované klientom sú Prevádzkovateľom používané na účely identifikácie u poskytovateľa zdravotnej starostlivosti, na zabezpečenie rezervácií služieb/terapií, vystavenie daňového dokladu, kontaktu s klientom, na plnenie zmluvy, resp. dohody o poskytovaní zdravotnej starostlivosti.</p>
              <br />
              <p className="text-[18px] font-bold">Poskytovateľ spracováva osobné údaje klienta v rozsahu:</p>
              <p className="text-[18px]">- Základné identifikačne údaje – meno a priezvisko.</p>
              <p className="text-[18px]">- Kontaktné údaje – telefónne číslo, e-mailová adresa.</p>
              <p className="text-[18px]">- U zákonného zástupcu maloletej osoby kontaktné údaje – meno a priezvisko, telefónne číslo, e-mailová adresa.</p>
              <p className="text-[18px]">- Informácie o využitých službách/terapiách.</p>
              <p className="text-[18px]">- Informácie zo záznamov komunikácie, napríklad e-mailom, chatom, SMS správami.</p>
              <p className="text-[18px]">- Informácie o zdravotnom stave – spadajú do osobitnej kategórie osobných údajov, tieto vyžaduje Poskytovateľ v osobitných prípadoch, napr. pri vyšetrení a to z dôvodu získania informácií o zdravotnom stave klienta.</p>
              <p className="text-[18px]">- Ponuka služieb/terapií: Ponuky môže Poskytovateľ na základe súhlasu klienta zaslať elektronickou formou e-mailových správ alebo správ posielaných na mobilné zariadenia cez telefónne číslo, prostredníctvom webovej klientskej zóny, písomnou formou alebo formou telefonického hovoru.</p>
              <p className="text-[18px]">- Automatizované spracúvanie osobných údajov klienta s cieľom prispôsobiť obchodnú ponuku poskytovateľa individuálnym potrebám klienta.</p>
              <p className="text-[18px]">- Prieskumy trhu a prieskumy spokojnosti zákazníkov s využívanými službami/terapiami.</p>
              <br />
              <p className="text-[18px]">Súhlas poskytnutý na marketingové účely je dobrovoľný. Je však nevyhnutný na to, aby sme vám mohli zaslať individuálne ponuky služieb a produktov. Bez takéhoto súhlasu nemôže zasielať Poskytovateľ individuálne ponuky služieb a produktov klientovi.</p>
              <br />
              <p className="text-[18px]">Vaše osobné údaje spracovávame <span className="font-bold">s cieľom uzatvorenia a plnenia zmluvy.</span> Získavame od vás všeobecné osobné údaje, a to údaje identifikačné a adresné, ktorými sú <span className="font-bold">meno a priezvisko, telefónny kontakt a e-mailový kontakt.</span></p>
              <br />
              <p className="text-[18px]">Osobné údaje identifikačné a adresné uchovávame v kmeňových záznamoch počas plnenia zmluvy a po ukončení zmluvného vzťahu v čase, ktorý nám určuje platná legislatíva.</p>
              <br />
              <p className="text-[18px]">Vaše osobné údaje <span className="font-bold">poskytujeme tretím stranám</span> iba v odôvodnených prípadoch. Príjemcami týchto osobných údajov môžu byť iné spoločnosti (poskytovatelia kuriérnej a logistickej služby, pokiaľ je to nutné).</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Z akých zdrojov osobné údaje klienta pochádzajú?</p>
              <br />
              <p className="text-[18px]">Osobné údaje uvedené v predchádzajúcom bode získava Poskytovateľ priamo od klienta. Tieto osobné údaje uvádza klient v kontaktnom formulári Poskytovateľa, ktorý je dostupný na webovom sídle Poskytovateľa, prípadne ich uvádza pri vyšetrení, v objednávke,…</p>
              <br />
              <p className="text-[18px]">Osobné údaje môžu tiež pochádzať z verejne dostupných zdrojov, registrov a evidencií, napríklad z obchodného registra. Osobné údaje môžu pochádzať od tretích osôb, ktoré sú s nimi oprávnené zaobchádzať.</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Ako dlho bude Poskytovateľ spracúvať osobné údaje klienta?</p>
              <br />
              <p className="text-[18px]">Klient udelil súhlas Poskytovateľovi so spracovaním osobných údajov na obdobie trvania zmluvného vzťahu a na nasledujúcich 10 rokov od ukončenia tohto zmluvného vzťahu alebo do momentu, keď klient súhlas odvolá.</p>
              <br />
              <p className="text-[18px]">Po uplynutí termínu budú osobné údaje klienta vymazané v rozsahu a na účely, pre ktoré podľa právnych predpisov nie je potrebný súhlas.</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Kto môže mať prístup k osobným údajom klienta?</p>
              <br />
              <p className="text-[18px]">Pri poskytnutí osobných údajov klient dáva súhlas s ponukami produktov a spracovaním osobných údajov obchodným partnerom Prevádzkovateľa, ktorí rovnako dodržiavajú pravidlá ochrany osobných údajov a má s Poskytovateľom uzatvorenú zmluvu o spracúvaní osobných údajov.</p>
              <br />
              <p className="text-[18px] font-bold">Obchodní partneri sú:</p>
              <br />
              <p className="text-[18px]">Spoločnosť spracúvajúca účtovníctvo – za účelom fakturácie</p>
              <p className="text-[18px]">K spracovaniu údajov na marketingové účely môžu mať k údajom klienta prístup aj ďalšie subjekty, ktoré spracúvajú osobné údaje ako tzv. sprostredkovatelia, ktorých úlohou je poskytovať služby Prevádzkovateľovi, napr. to môžu byť externé spoločnosti, ktoré spravujú systémy alebo iné služby zabezpečujúce riadny chod Prevádzky a Prevádzkovateľa a spracúvanie osobných údajov na marketingové účely. S uvedenými sprostredkovateľmi má Poskytovateľ uzatvorenú zmluvu o spracúvaní osobných údajov, na základe čoho sú tiež povinní dodržiavať pravidlá ochrany osobných údajov.</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Aké máte podľa Nariadenia (EÚ) práva?</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo na výmaz (zabudnutie)</span> – osobné údaje klienta budú vymazané s výnimkou údajov nevyhnutných pre plnenie právnej povinnosti, údajov nevyhnutných pre obhajobu právnych nárokov či údajov nevyhnutných pre ochranu verejných záujmov.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo na prístup (zoznámenie sa s údajmi, ktoré máme)</span> – pokiaľ o to požiadate, môže vám byť poskytnutý prístup k osobným údajom, ktoré o klientovi spracováva Poskytovateľ. Bude vám poskytnutá kópia všetkých osobných údajov, ktoré o vás Poskytovateľ vedie, s výnimkou duševného vlastníctva alebo obchodného tajomstva a ďalej prípadov, keď by mohlo dôjsť k odovzdaniu osobných údajov iných osôb.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo vzniesť námietku proti spracovaniu osobných údajov</span> – klient môže kedykoľvek vzniesť námietku, ktorá bude prerokovaná zodpovedajúcim spôsobom tak, aby nedošlo k poškodeniu jeho záujmov.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo na prenesenie osobných údajov</span> – pokiaľ klient poskytne osobné údaje Poskytovateľovi na základe zmluvy alebo súhlasu, budú tieto osobné údaje vyexportované v štruktúrovanom, bežne používanom elektronickom formáte tak, aby ste si ich mohli preniesť k tretej strane.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo žiadať ľudské preskúmanie v prípade automatizovaného rozhodovania</span> – ak má klient pochybnosť o správnosti automatizovaného rozhodovania na základe poskytnutých osobných údajov, Poskytovateľ zaistí vykonanie rozhodnutia oprávnenou rolou.</p>
              <br />
              <p className="text-[18px]"><span className="font-bold">Právo aktualizovať svoje osobné údaje tak, aby ich neaktuálna verzia nespôsobila ujmu</span> – Poskytovateľ zaistí aktualizáciu osobných údajov klienta na základe jeho podnetu.</p>
              <br />
              <p className="text-[18px]">Prístup k osobným údajom klienta má obmedzený okruh zamestnancov Poskytovateľa viazaných mlčanlivosťou, ktorých prístup je regulovaný technickými a administratívnymi opatreniami. Osobné údaje klienta nie sú a nebudú odovzdávané tretej strane (okrem zákonných dôvodov) a sú v systémoch Prevádzkovateľa a procesoch chránené ako dáta s klasifikáciou dôverné, tzn. sú implementované ďalšie technické a administratívne opatrenie pre ich zabezpečenie.</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Ako môže klient odvolať súhlas so spracovaním osobných údajov?</p>
              <br />
              <p className="text-[18px]">Súhlas so spracúvaním osobných údajov je založený na princípe dobrovoľnosti. To znamená, že ho môže klient kedykoľvek odvolať. Nechcete ďalej dostavať ponuky služieb/terapií Poskytovateľa? Je nám to ľúto, ale rozhodnutie klienta úplne rešpektujeme.</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Čo má odvolanie súhlasu obsahovať?</p>
              <p className="text-[18px]">- Kto odvolanie podáva. Uveďte, prosím, meno a priezvisko, adresu bydliska a dátum narodenia, aby vás vedel Poskytovateľ identifikovať.</p>
              <p className="text-[18px]">- Komu odvolanie podávate.</p>
              <p className="text-[18px]">- Informáciu, že si neželáte, aby Poskytovateľ spracúval osobné údaje klienta.</p>
              <p className="text-[18px]">- Vlastnoručný podpis klienta.</p>
              <br />
              <p className="text-[20px] font-bold primary-color">Akým spôsobom môže poslať klient odvolanie?</p>
              <p className="text-[18px]">- Odvolanie súhlasu so spracúvaním osobných údajov je potrebné poslať v písomnej podobe, a to preto, aby mal Poskytovateľ o odvolaní riadny záznam. Odvolanie súhlasu je možné poslať na e-mail info@fyziology.sk alebo poštou na adresu Prevádzkovateľa: Mgr. Vladimír Chovanec, Tallerova 7/3, 81102 Bratislava, Staré Mesto.</p>
              <br />
              <p className="text-[18px]">Na záver by sme vás chceli ubezpečiť, že vaše osobné údaje sú u nás v bezpečí a správame sa k nim tak, ako by sme boli radi, aby sa k našim osobným dátam správali ostatní.</p>
              <br />
              <p className="text-[18px] font-bold">V prípade otázok ku GDPR nás kontaktujte na: info@fyziology.sk</p>
              <br />
              <p className="text-[18px]">fyziology.sk</p>
              <p className="text-[18px]">Mgr. Vladimír Chovanec</p>
              <p className="text-[18px]">Prevádzka Fyziology</p>
              <p className="text-[18px]">Námestie Martina Benku 12,</p>
              <p className="text-[18px]">81107 Bratislava, Staré Mesto</p>
            </div>
          </div>

          <div className="absolute bottom-[9rem] lg:top-[145rem] -right-48 lg:-right-96 w-[100%] lg:w-[50%] h-auto pointer-events-none opacity-60 md:hidden lg:inline 2xl:hidden">
            <Image src="/assets/svg/Gradient circle.svg" alt="" width={500} height={500} className="w-full h-full object-contain" />
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

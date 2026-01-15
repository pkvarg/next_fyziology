export default function FAQSchema() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Aká je čakacia doba na fyzioterapiu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Vo Fyziology dostanete termín ihneď, ako zavoláte, takže na termín v podstate nečakáte."
        }
      },
      {
        "@type": "Question",
        "name": "Ako sa dostanem k Vám na ambulanciu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Priestor ambulancie sa nachádza v obchodnej pasáži na prízemí a je bezbariérový. Ak cestujete električkou, tak vystúpite na zastávke Krížna a cesta trvá zhruba 2-3 minúty. Ak cestujete autom, parkovať môžete pred pasážou vo vnútrobloku, kde sa priestor nachádza."
        }
      },
      {
        "@type": "Question",
        "name": "Prijímate platby kartou?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Platby kartou momentálne neakceptujeme, avšak platiť môžete v hotovosti alebo na faktúru."
        }
      },
      {
        "@type": "Question",
        "name": "Som imobilný pacient a nemám možnosť sa k Vám dostaviť osobne, aké služby môžem využiť?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Pre imobilných pacientov ponúkame službu domácej fyzioterapie priamo u Vás doma. Vy nás kontaktujete a náš terapeut príde priamo k Vám domov."
        }
      },
      {
        "@type": "Question",
        "name": "Ak chcem využiť službu mobilnej terapie, doplácam niečo za dopravu?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "V závislosti od km a času strávenej na ceste účtujeme doplatok za dopravu. Príklad: Staré Mesto 0 eur. Rovinka 15 eur. Stupava 20 eur."
        }
      },
      {
        "@type": "Question",
        "name": "Mám ležiaceho otca, ktorý má 93 rokov a chcel by som ho postaviť opäť na nohy, viete mi s tým pomôcť?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Áno, vo Fyziology sa venujeme aj pacientom vo vyššom veku a radi Vám pomôžeme či už ide o rodinného príslušníka, alebo kamaráta. Vek nehrá žiadnu rolu, ale keďže chápeme, že zo začiatku môžu mať pacienti isté obavy, tak pojmy ako ľudskosť, empatia a ochota sú pre nás kľúčové počas terapie."
        }
      },
      {
        "@type": "Question",
        "name": "Ako si môžem rezervovať termín?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Termín si viete rezervovať na webovej stránke, kde vyplníte formulár alebo na telefónnom čísle."
        }
      },
      {
        "@type": "Question",
        "name": "Potrebujem výmenný lístok od lekára?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Nie, výmenný lístok nepotrebujete od žiadneho lekára, vy sa len objednáte na terapiu a o zvyšok sa postaráme my."
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

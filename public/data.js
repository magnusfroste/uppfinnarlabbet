/* Uppfinnarlabbet – data och ALL text appen säger, inklusive ihopsatta meningar.
   mp3.py läser filen med node och plockar ut exakt samma strängar som appen
   talar, så varje mening får en mp3-fil. Lgr22 TK.4-6.3.1. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  var FRASER = {
    klart: 'Klart! Alla steg kom i rätt ordning.',
    nasta: 'Nu tar vi nästa uppfinning.',
    nivaKlar: 'Nivån är klar!',
    allaKlar: 'Alla nivåer är klara! Du kan hela vägen från behov till prov.',
    borja: 'Börja med det som hände först.',
    tva: 'Titta på det som pulserar. Det är nästa steg.'
  };

  var nivaer = [
    {
      namn: 'Tre steg',
      intro: 'Nivå 1. Tre steg. Först märker Kotten att något inte fungerar. Sedan bygger Kotten en lösning. Sist provar Kotten om den håller. Tryck på stegen i rätt ordning.',
      hint: 'Börja med det Kotten märkte. Sedan det Kotten byggde. Sist det Kotten provade.',
      uppgifter: [
        { q: 'Kotten tappar sin mugg i backen och den går sönder.',
          steg: ['Kotten märker att muggen går sönder när den tappas',
                 'Kotten bygger en mugg med tjockare botten',
                 'Kotten tappar muggen igen och ser att den håller'],
          ikon: 'mugg' },
        { q: 'Kotten fryser på rasten när det blåser.',
          steg: ['Kotten märker att jackan släpper igenom vind',
                 'Kotten syr en jacka med vindtätt tyg',
                 'Kotten är ute i blåst och känner att den håller värmen'],
          ikon: 'jacka' },
        { q: 'Kotten halkar på isen på väg till skolan.',
          steg: ['Kotten märker att skon glider på isen',
                 'Kotten limmar halkskydd under skon',
                 'Kotten går över isen och står stadigt'],
          ikon: 'sko' },
        { q: 'Kotten tappar böcker ur väskan varje dag.',
          steg: ['Kotten märker att väskan öppnar sig när den vänds',
                 'Kotten syr ett lock med dragkedja',
                 'Kotten skakar väskan upp och ner och böckerna stannar'],
          ikon: 'vaska' },
        { q: 'Kotten kan inte läsa när det blir mörkt i rummet.',
          steg: ['Kotten märker att det är för mörkt vid hyllan',
                 'Kotten sätter en lampa med ledljus på hyllan',
                 'Kotten läser en hel sida utan att blunda'],
          ikon: 'lampa' }
      ]
    },
    {
      namn: 'Fyra steg',
      intro: 'Nivå 2. Fyra steg. Nu tar Kotten reda på hur andra har löst liknande saker innan han bygger. Tryck på stegen i rätt ordning.',
      hint: 'Först behovet, sedan undersökningen, sedan bygget och sist provet.',
      uppgifter: [
        { q: 'Kotten vinglar när han sitter på sin stol.',
          steg: ['Kotten märker att stolen vickar när han lutar sig',
                 'Kotten tittar på hur andra stolar har fyra ben och snedstreck',
                 'Kotten bygger en stol med fyra ben och kryss under sitsen',
                 'Kotten sitter och vickar och stolen står still'],
          ikon: 'stol' },
        { q: 'Fåglarna får inget att äta på vintern.',
          steg: ['Kotten märker att fåglarna letar mat i snön',
                 'Kotten tar reda på hur frön hålls torra och hur katter kan nå',
                 'Kotten bygger ett fågelbord med tak och hög stolpe',
                 'Kotten väntar och ser att fåglarna kan äta i fred'],
          ikon: 'fagel' },
        { q: 'Kotten tappar alla äpplen på väg hem från trädgården.',
          steg: ['Kotten märker att påsen går sönder i botten',
                 'Kotten jämför hur en hink, en korg och en tygpåse bär',
                 'Kotten syr en påse med breda handtag och stark botten',
                 'Kotten bär hem alla äpplen utan att påsen går sönder'],
          ikon: 'pase' },
        { q: 'Kotten har ingenstans att lägga ryggsäcken när han cyklar.',
          steg: ['Kotten märker att ryggsäcken trycker mot ryggen',
                 'Kotten mäter ryggsäcken och tittar på hur korgen sitter fast',
                 'Kotten bygger en korg med fästen runt styret',
                 'Kotten cyklar över en sten och korgen sitter kvar'],
          ikon: 'cykel' },
        { q: 'Det ligger skor över hela hallen.',
          steg: ['Kotten märker att skorna ligger i vägen vid dörren',
                 'Kotten mäter skorna och tittar på hur en hylla kan sitta',
                 'Kotten bygger en hylla med kant så skorna inte glider',
                 'Kotten fyller hyllan och inga skor ramlar'],
          ikon: 'hylla' }
      ]
    },
    {
      namn: 'Fem steg',
      intro: 'Nivå 3. Fem steg. Här ritar Kotten flera förslag innan han bygger, och väljer det som passar bäst. Tryck på alla fem stegen i rätt ordning.',
      hint: 'Behov, undersökning, förslag, konstruktion och sist utprövning. Förslagen kommer före bygget.',
      uppgifter: [
        { q: 'Kotten blir blöt om fötterna varje gång det regnar.',
          steg: ['Kotten märker att skorna blir genomblöta i regnet',
                 'Kotten undersöker vilka material som håller vatten ute',
                 'Kotten ritar tre förslag: gummistövel, regnbyxa och fotpåse',
                 'Kotten bygger det förslag som täcker hela foten',
                 'Kotten trampar i en vattenpöl och är torr'],
          ikon: 'stovel' },
        { q: 'Kotten blandar alla sopor i en och samma hink.',
          steg: ['Kotten märker att hinken blir full av blandade sopor',
                 'Kotten tar reda på vad som kan återvinnas',
                 'Kotten ritar tre förslag på kärl med olika lock',
                 'Kotten bygger fyra kärl med bild på locket',
                 'Kotten sorterar en veckas sopor och allt hamnar rätt'],
          ikon: 'kar' },
        { q: 'Kottens hörlurar trasslar ihop sig i fickan.',
          steg: ['Kotten märker att sladden blir en knut i fickan',
                 'Kotten undersöker hur sladden kan hållas ordnad',
                 'Kotten ritar tre förslag: spole, klämma och påse',
                 'Kotten bygger en spole med ett spår för sladden',
                 'Kotten stoppar lurarna i fickan och tar upp dem utan trassel'],
          ikon: 'lurar' },
        { q: 'Kottens blomma vissnar när han reser bort en vecka.',
          steg: ['Kotten märker att jorden är torr när han kommer hem',
                 'Kotten undersöker hur mycket vatten en kruka behöver',
                 'Kotten ritar tre förslag: veke, dropp och timer',
                 'Kotten bygger en veke från en flaska ner i jorden',
                 'Kotten är borta en vecka och blomman lever'],
          ikon: 'blomma' },
        { q: 'Kotten orkar inte stå och vänta på bussen.',
          steg: ['Kotten märker att benen blir trötta vid hållplatsen',
                 'Kotten undersöker hur en pall kan fällas ihop',
                 'Kotten ritar tre förslag med olika gångjärn',
                 'Kotten bygger en hopfällbar pall som ryms i väskan',
                 'Kotten sitter på pallen vid hållplatsen'],
          ikon: 'pall' }
      ]
    }
  ];

  G.UF = { FRASER: FRASER, nivaer: nivaer };
})();

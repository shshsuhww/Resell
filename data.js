/* 
  Resale Intelligence Academy — Course Data (editable)
  Add / reorder modules here. Layout will adapt automatically.
*/

const DATA = {
  // Demo access codes (client-side only). Replace for production.
  // Tip: You can generate codes offline and paste them here.
  accessCodes: [
    "RIA-2026-AB12",
    "RIA-2026-CD34",
    "RIA-2026-EF56",
    "RIA-TEST-0001"
  ],

  course: {
    name: "Resale Intelligence Academy",
    tagline: "Sicher & smart im Second‑Hand‑Markt: verstehen, erkennen, schützen."
  },

  // Images: Unsplash placeholders (free to use; replace with your own assets later).
  modules: [
    {
      id: 1,
      title: "Einführung: Was ist Resale wirklich?",
      desc: "Grundbegriffe, Chancen & Risiken – ohne Hype.",
      img: "https://images.unsplash.com/photo-1520975916090-3105956dac38?auto=format&fit=crop&w=1200&q=70",
      intro: "Resale klar verstehen: Markt, Motivation, Fallstricke.",
      blocks: [
        { t: "Resale in einem Satz", x: "Resale bedeutet: Güter wechseln den Besitzer im Zweitmarkt – oft über Plattformen – mit eigener Preislogik." },
        { t: "Warum Menschen kaufen", x: "Preis, Nachhaltigkeit, Verfügbarkeit, Sammlerwert. Motive sind relevant für Nachfrage." },
        { t: "Warum Menschen verkaufen", x: "Platz schaffen, Liquidität, Trendwechsel. Verkäufer-Ziele beeinflussen Verhandlung & Risiko." },
        { t: "Was Resale nicht ist", x: "Kein „sicherer Nebenverdienst“ per se. Ohne Marktverständnis wird es schnell teuer." }
      ],
      checklist: [
        "Ich kann Resale vom klassischen Retail unterscheiden.",
        "Ich kenne mindestens 3 Gründe für Kauf- und Verkaufsentscheidungen.",
        "Ich verstehe: Nachfrage treibt Preis – nicht der Neupreis.",
        "Ich kann erklären, warum Risiko-Checks Teil des „Preises“ sind."
      ],
      scenario: {
        q: "Du siehst einen „zu guten“ Deal (50% unter Marktpreis). Der Verkäufer drängt auf schnellen Abschluss. Was ist die beste Next Action?",
        choices: [
          { a: "Sofort zuschlagen, sonst ist er weg.", ok: false, why: "Zeitdruck ist ein klassischer Hebel in Scam-Situationen." },
          { a: "Marktpreis prüfen + Verkäuferprofil/Verlauf checken, dann entscheiden.", ok: true,  why: "Erst Daten, dann Entscheidung: Preisvergleich, Profil, Historie, Fotos, Kommunikation." },
          { a: "Außerhalb der Plattform zahlen, um Gebühren zu sparen.", ok: false, why: "Off-Platform Payment hebelt Schutzmechanismen aus." }
        ]
      },
      quiz: [
        { q: "Was beschreibt Resale am besten?", opts: ["Kauf von Neuware im Sale", "Handel im Zweitmarkt zwischen Privatpersonen/über Plattformen", "Produktion von Ware für den Weiterverkauf"], a: 1 },
        { q: "Welche Aussage ist am sinnvollsten?", opts: ["Neupreis bestimmt immer den Resale-Preis", "Nachfrage & Vertrauen beeinflussen den Preis", "Der günstigste Deal ist immer der beste"], a: 1 },
        { q: "Warum ist Zeitdruck ein Risikosignal?", opts: ["Weil dann oft weniger geprüft wird", "Weil Plattformen dann schneller liefern", "Weil Fakes dadurch original werden"], a: 0 }
      ]
    },

    {
      id: 2,
      title: "Wie Plattformen wie Vinted funktionieren",
      desc: "Listings, Versand, Käuferschutz – und wo es hakt.",
      img: "https://images.unsplash.com/photo-1556745753-b2904692b3cd?auto=format&fit=crop&w=1200&q=70",
      intro: "So läuft’s: Angebot → Deal → Versand. Plus: wo Scams ansetzen.",
      blocks: [
        { t: "Listing → Anfrage → Deal", x: "Angebote sind datengetrieben: Fotos, Beschreibung, Zustand, Preis, Versandoptionen." },
        { t: "Plattform-Schutz", x: "In-App Zahlung + Tracking = Streitfälle sind besser lösbar. Off-Platform = hohes Risiko." },
        { t: "Bewertungen & Historie", x: "Kein Garant, aber ein Signal: Alter des Accounts, Frequenz, Bewertungen, Muster." },
        { t: "Kommunikation", x: "Professionell wirkende Antworten sind gut – aber Copy-Paste kann auch Betrug tarnen." }
      ],
      checklist: [
        "Ich kenne die Kernschritte einer Transaktion auf Resale-Plattformen.",
        "Ich weiß, warum Off-Platform-Zahlung riskant ist.",
        "Ich kann mindestens 3 Profil-Signale prüfen (Alter, Historie, Bewertungen).",
        "Ich habe verstanden, was Käuferschutz typischerweise abdeckt."
      ],
      scenario: {
        q: "Ein Verkäufer bietet dir an: „Zahl per Überweisung, dann mache ich 10€ günstiger.“ Wie reagierst du am besten?",
        choices: [
          { a: "Ja – günstiger ist besser.", ok: false, why: "Du verlierst Käuferschutz & Eskalationspfad." },
          { a: "Nur In-App zahlen; wenn nicht möglich, Deal abbrechen.", ok: true, why: "Du hältst den Schutzkanal aktiv und reduzierst Risiko." },
          { a: "Ich schicke erst die Hälfte, den Rest später.", ok: false, why: "Teilzahlung ändert nichts am Grundrisiko." }
        ]
      },
      quiz: [
        { q: "Was erhöht typischerweise die Sicherheit?", opts: ["In-App Zahlung", "Zahlung außerhalb", "Keine Kommunikation"], a: 0 },
        { q: "Bewertungen sind…", opts: ["immer echt", "ein Signal, kein Beweis", "egal"], a: 1 },
        { q: "Welche Aussage stimmt?", opts: ["Tracking ist unwichtig", "Käuferschutz braucht nachvollziehbare Daten", "Off-Platform ist genauso sicher"], a: 1 }
      ]
    },

    {
      id: 3,
      title: "Preislogik & Nachfrage verstehen",
      desc: "Was „fair“ heißt – und warum Schnäppchen oft teuer werden.",
      img: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=1200&q=70",
      intro: "Preislogik: Marktpreis, Zustand, Risiko, Timing.",
      blocks: [
        { t: "Marktpreis statt Bauchgefühl", x: "Vergleiche real verkaufte Artikel (nicht nur Wunschpreise). Suche nach ähnlichem Zustand." },
        { t: "Zustand ist ein Multiplikator", x: "Neu vs. sehr gut vs. gebraucht: kleine Details ändern Preis stark (z.B. Zubehör, Rechnung, Verpackung)." },
        { t: "Risikoprämie", x: "Je höher das Betrugsrisiko, desto mehr Wert steckt in sauberer Verifizierbarkeit." },
        { t: "Timing & Trends", x: "Saisonalität + Social-Media-Hype treiben Preise – und ziehen Scammer an." }
      ],
      checklist: [
        "Ich kann Marktpreis anhand realer Verkäufe grob abschätzen.",
        "Ich verstehe den Einfluss von Zustand/Zubehör/Rechnung.",
        "Ich kann erklären, warum „zu billig“ ein Risikosignal ist.",
        "Ich habe ein persönliches Preislimit inkl. Risikopuffer."
      ],
      scenario: {
        q: "Du findest 3 ähnliche Artikel: A (teuer, viele Fotos), B (mittel, gute Historie), C (sehr billig, wenig Infos). Welche Wahl ist am rationalsten?",
        choices: [
          { a: "C – billig gewinnt.", ok: false, why: "Niedriger Preis + wenig Infos = hohes Risiko, oft teurer als gedacht." },
          { a: "B – solides Profil + ausreichende Infos.", ok: true, why: "Gutes Risiko/Preis-Verhältnis: genügend Daten, ohne Premium-Aufschlag." },
          { a: "A – teuer ist immer sicher.", ok: false, why: "Preis ist kein Sicherheitsmerkmal. Sicherheit kommt aus Daten & Schutzmechanismen." }
        ]
      },
      quiz: [
        { q: "Was ist der beste Startpunkt für Preisbewertung?", opts: ["Neupreis", "Verkaufte Vergleichsartikel", "Gefühl"], a: 1 },
        { q: "Risikoprämie bedeutet…", opts: ["Extra Geld für Scammer", "Wert von Verifizierbarkeit/Absicherung", "Rabatt auf Fakes"], a: 1 },
        { q: "Welche Kombination ist besonders riskant?", opts: ["Fairer Preis + viele Infos", "Sehr billig + Zeitdruck", "Mittelpreis + Tracking"], a: 1 }
      ]
    },

    {
      id: 4,
      title: "Wie Betrugsmodelle entstehen",
      desc: "Die Logik hinter Scams: Motive, Hebel, Muster.",
      img: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?auto=format&fit=crop&w=1200&q=70",
      intro: "Scam-Hebel erkennen, bevor du kaufst.",
      blocks: [
        { t: "Das Grundprinzip", x: "Betrug versucht, Informationsasymmetrie auszunutzen: du siehst weniger als der Täter." },
        { t: "Hebel 1: Zeitdruck", x: "„Andere wollen es auch“ oder „nur heute“ reduziert Prüfungen." },
        { t: "Hebel 2: Vertrauen simulieren", x: "Fake-Accounts, geklaute Bilder, erfundene Stories, Social Proof." },
        { t: "Hebel 3: Kanal wechseln", x: "Raus aus der Plattform (Chat, Payment) = raus aus dem Schutz." }
      ],
      checklist: [
        "Ich erkenne die 3 Hebel: Zeitdruck, Vertrauen, Kanalwechsel.",
        "Ich kann typische Scam-Signale in Nachrichten markieren.",
        "Ich weiß: Bilder können geklaut sein → Reverse-Image-Check als Option.",
        "Ich habe eine Exit-Regel: Ab wann breche ich ab."
      ],
      scenario: {
        q: "Der Verkäufer sendet sehr viele Emojis und eine lange Story („brauche Geld für…“) und bittet dann um schnelle Zahlung. Was machst du?",
        choices: [
          { a: "Story glauben und helfen.", ok: false, why: "Stories sind oft emotionaler Hebel. Entscheide über Fakten." },
          { a: "Fakten prüfen: Bilder/Details/Profil; nur In-App.", ok: true, why: "Trenne Emotion von Risiko-Prüfung." },
          { a: "Zahlung splitten, damit es fair ist.", ok: false, why: "Split-Zahlung löst das Kernrisiko nicht." }
        ]
      },
      quiz: [
        { q: "Welche Kombination ist ein Scam-Risiko?", opts: ["Viele Details + In-App Zahlung", "Zeitdruck + Off-Platform Payment", "Klare Fotos + Tracking"], a: 1 },
        { q: "Warum wollen Scammer den Kanal wechseln?", opts: ["Weil es bequemer ist", "Weil Plattform-Schutz dann nicht greift", "Weil dann alles automatisch original ist"], a: 1 },
        { q: "Emotionale Stories sind…", opts: ["immer wahr", "immer egal", "ein potenzieller Manipulationshebel"], a: 2 }
      ]
    },

    {
      id: 5,
      title: "Wie Fake-Ware in Umlauf kommt (Analyse)",
      desc: "Supply-Chain, Re-Labeling, Graumarkt – verständlich erklärt.",
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1200&q=70",
      intro: "Wie Fakes auftauchen – als Prävention erklärt.",
      blocks: [
        { t: "Fake ist nicht gleich Fake", x: "Es gibt Qualitätsstufen: billig, „Superfake“, re-labeled. Risiko bleibt: Täuschung." },
        { t: "Typische Einfallstore", x: "Graumarkt, Bulk-Verkäufe, „Restposten“, fehlende Herkunftsnachweise." },
        { t: "Dokumente & Zubehör", x: "Rechnung, Seriennummern, Verpackung können gefälscht sein – prüfe Konsistenz." },
        { t: "Warum es funktioniert", x: "Weil Details fehlen, Käufer unter Druck sind, und weil Bilder/Stories überzeugen sollen." }
      ],
      checklist: [
        "Ich kenne typische Einfallstore (Graumarkt, Restposten-Claims).",
        "Ich weiß: Dokumente können gefälscht sein → Konsistenz prüfen.",
        "Ich habe verstanden, warum Zubehör/Verpackung nur ein Signal ist.",
        "Ich halte mich an Plattformschutz und klare Nachweise."
      ],
      scenario: {
        q: "Ein Angebot nennt „100% original“, hat aber keine Rechnung und nur 2 unscharfe Fotos. Was ist die beste Reaktion?",
        choices: [
          { a: "Kaufen – der Satz reicht.", ok: false, why: "Behauptungen sind kein Nachweis." },
          { a: "Höhere Bildqualität + Detailfotos + Herkunftsfrage anfordern.", ok: true, why: "Mehr Daten reduzieren Unsicherheit und zeigen Reaktionsqualität." },
          { a: "Außerhalb zahlen, damit er mehr Fotos schickt.", ok: false, why: "Du gibst Schutz auf und erhöhst Risiko." }
        ]
      },
      quiz: [
        { q: "Warum werden Claims wie „Restposten“ genutzt?", opts: ["Weil es immer stimmt", "Als plausible Story zur Preis-Erklärung", "Weil Plattformen das fordern"], a: 1 },
        { q: "Welche Aussage stimmt eher?", opts: ["Rechnung ist immer echt", "Zubehör beweist Originalität", "Konsistenz aus mehreren Signalen zählt"], a: 2 },
        { q: "Ziel der Analyse ist…", opts: ["Nachmachen", "Erkennen & vermeiden", "Regeln umgehen"], a: 1 }
      ]
    },

    {
      id: 6,
      title: "Original vs. Fake – typische Merkmale",
      desc: "Prüflogik: Fotos, Details, Abweichungen – ohne Obsession.",
      img: "https://images.unsplash.com/photo-1520975682031-a638f88f3d3a?auto=format&fit=crop&w=1200&q=70",
      intro: "Prüflogik statt Bauchgefühl.",
      blocks: [
        { t: "Sinnvolle Detailfotos", x: "Nähte/Verarbeitung, Labels, Seriennummern, Materialstruktur, Innenleben, Zubehör – je nach Produkt." },
        { t: "Konsistenz-Check", x: "Passt alles zusammen? Preis, Story, Zustand, Fotos, Historie, Lieferweg." },
        { t: "Vergleich mit Referenzen", x: "Nutze offizielle Produktbilder/Trusted Reviews als Referenz – nicht nur Foren-Mythen." },
        { t: "Stop-Regel", x: "Wenn Kerninfos fehlen oder Ausflüchte kommen: nicht eskalieren, sondern abbrechen." }
      ],
      checklist: [
        "Ich kann passende Detailfotos definieren (produktabhängig).",
        "Ich kenne den Konsistenz-Check (Preis, Story, Zustand, Fotos).",
        "Ich vergleiche mit seriösen Referenzen (Brand/Reviews).",
        "Ich habe eine Stop-Regel und halte sie ein."
      ],
      scenario: {
        q: "Der Verkäufer reagiert genervt auf Detailfragen („zu viele Fragen, dann kauf halt nicht“). Was ist sinnvoll?",
        choices: [
          { a: "Trotzdem kaufen, um nicht unhöflich zu sein.", ok: false, why: "Höflichkeit ist kein Sicherheitskriterium." },
          { a: "Freundlich bleiben, aber Deal beenden.", ok: true, why: "Wenig Kooperationsbereitschaft = höhere Unsicherheit." },
          { a: "Mehr Druck machen, sonst Anzeige.", ok: false, why: "Konflikt eskaliert – besser: klar abbrechen und Plattform nutzen." }
        ]
      },
      quiz: [
        { q: "Was ist ein guter Prüfansatz?", opts: ["Ein einziges Merkmal reicht", "Mehrere Signale konsistent bewerten", "Nur auf Story vertrauen"], a: 1 },
        { q: "Welche Referenz ist am sinnvollsten?", opts: ["Random Forum", "Offizielle Produktinfos/Trusted Reviews", "Nur TikTok-Clips"], a: 1 },
        { q: "Wenn Kerninfos fehlen, dann…", opts: ["weiter verhandeln", "Stop-Regel aktivieren", "außerhalb zahlen"], a: 1 }
      ]
    },

    {
      id: 7,
      title: "Psychologie hinter Betrug",
      desc: "Warum wir reinfallen – und wie du dich schützt.",
      img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=70",
      intro: "Psychologie verstehen, Fehler vermeiden.",
      blocks: [
        { t: "Scarcity & FOMO", x: "„Nur noch heute“ erzeugt Stress. Stress senkt Prüfqualität." },
        { t: "Commitment-Effekt", x: "Wenn du schon Zeit investiert hast, willst du es „zu Ende bringen“ – Risiko steigt." },
        { t: "Authority & Social Proof", x: "„Ich bin verifiziert“, „viele Käufer“: Sieht seriös aus, muss aber nicht stimmen." },
        { t: "Dein Gegenmittel", x: "Checkliste + Pause + Fakten. Wenn’s eilig wirkt: genau dann langsamer." }
      ],
      checklist: [
        "Ich kenne FOMO/Scarcity als Manipulationshebel.",
        "Ich erkenne den Commitment-Effekt (zu viel investiert).",
        "Ich vertraue nicht blind auf Autorität/Badges.",
        "Ich mache bei Stress eine Pause + Faktencheck."
      ],
      scenario: {
        q: "Du bist kurz davor zu kaufen, weil du schon 30 Minuten geschrieben hast. Dann taucht ein neues Risikosignal auf. Was machst du?",
        choices: [
          { a: "Ignorieren – sonst war die Zeit umsonst.", ok: false, why: "Das ist genau der Commitment-Effekt." },
          { a: "Pause + Checkliste; wenn unklar, abbrechen.", ok: true, why: "Kosten versenkt ≠ Grund weiterzumachen. Entscheide nach Risiko." },
          { a: "Schnell zahlen, damit es vorbei ist.", ok: false, why: "Schnellzahlen ist oft der Fehler." }
        ]
      },
      quiz: [
        { q: "FOMO bedeutet…", opts: ["Fear of Missing Out", "Fake Original Market Offer", "Free Order Money Option"], a: 0 },
        { q: "Commitment-Effekt heißt…", opts: ["Je mehr investiert, desto objektiver", "Man bleibt eher dran trotz neuer Risiken", "Man prüft automatisch besser"], a: 1 },
        { q: "Bestes Gegenmittel ist…", opts: ["Mehr Druck", "Pause + Faktencheck", "Off-Platform Payment"], a: 1 }
      ]
    },

    {
      id: 8,
      title: "Schutzstrategien für Käufer + Markt-Checklisten",
      desc: "Dein Standardprozess: prüfen, kaufen, dokumentieren.",
      img: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1200&q=70",
      intro: "Dein Standardprozess: prüfen, kaufen, dokumentieren.",
      blocks: [
        { t: "Standardprozess (5 Schritte)", x: "1) Marktpreis 2) Profil/Verlauf 3) Infos/Detailfotos 4) In-App Zahlung 5) Dokumentieren." },
        { t: "Kommunikationsregeln", x: "Kurz, sachlich, schriftlich. Keine emotionalen Deals. Keine Kanalwechsel." },
        { t: "Dokumentation", x: "Screenshots von Angebot, Chat, Versand/Tracking. Hilft bei Streitfällen." },
        { t: "Wenn etwas schiefgeht", x: "Ruhig bleiben, Plattform-Support nutzen, Fristen einhalten, klare Fakten liefern." }
      ],
      checklist: [
        "Ich habe meinen 5‑Schritte‑Prozess verinnerlicht.",
        "Ich zahle ausschließlich im Plattform‑System.",
        "Ich dokumentiere Angebote & Kommunikation.",
        "Ich kenne meinen Plan für Streitfälle (Support, Fristen, Fakten)."
      ],
      scenario: {
        q: "Das Paket kommt an, aber Inhalt passt nicht zur Beschreibung. Was ist die beste Reihenfolge?",
        choices: [
          { a: "Wütende Nachricht + sofort Rückgabe ohne Beweise.", ok: false, why: "Beweise zuerst, Emotion danach (oder gar nicht)." },
          { a: "Beweise sichern (Fotos/Video), dann über Plattform melden.", ok: true, why: "Dokumentation + offizieller Kanal = bessere Durchsetzung." },
          { a: "Privat einigen, außerhalb der Plattform.", ok: false, why: "Du verlierst die geregelte Eskalation." }
        ]
      },
      quiz: [
        { q: "Welche Reihenfolge ist sinnvoll?", opts: ["Zahlen → hoffen", "Prüfen → in-app zahlen → dokumentieren", "Außerhalb zahlen → Belege später"], a: 1 },
        { q: "Dokumentation hilft weil…", opts: ["sie hübsch ist", "sie Fakten für Support/Dispute liefert", "sie Fakes original macht"], a: 1 },
        { q: "Wenn es schiefgeht, dann…", opts: ["emotional eskalieren", "ruhig + Support + Fakten", "gar nichts tun"], a: 1 }
      ]
    }
  ]
};

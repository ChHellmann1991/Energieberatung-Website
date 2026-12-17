# Änderungsspezifikation: NWG-Erweiterung energie-hellmann.de

**Erstellt:** 17. Dezember 2026 · **Rechtsstand recherchiert:** 17.12.2026
**Ziel:** Nichtwohngebäude (NWG) als dritte Säule neben Eigentümern und Handwerksbetrieben auf der Website einführen – mit eigener Landingpage, Einbindung in Navigation, Startseite, Energieausweis-Seite und Kontaktwegen.
**Go-live:** sofort (noch Dezember 2026), sobald Abschnitt 0 ausgefüllt ist.
**Ablage im Repo:** `docs/Website_NWG_Erweiterung_2026-12.md` (per `_config.yml` vom Deploy ausgeschlossen).

**Hinweis für den Agenten**

- Erst im **Plan Mode** arbeiten: CLAUDE.md, `docs/business-context.md` und diese Datei lesen, Plan mit Dateiliste vorlegen, dann umsetzen.
- Statische Site: bestehende Klassen, Kachel- und Preisbox-Muster, Inline-Style-Konventionen und Designsprache wiederverwenden. Keine Frameworks, keine neuen Abhängigkeiten.
- **Nav und Footer sind auf allen 17 Seiten dupliziert** (nicht 10, wie CLAUDE.md noch sagt). Ausnahme: `google2bbd0c286fe9c379.html`.
- **Rechts- und Förderaussagen nur aus Abschnitt 2 übernehmen.** Keine eigenen Zahlen, keine Förderquoten oder Höchstbeträge ergänzen, auch nicht aus eigener Recherche.
- **Preise nur aus Abschnitt 0.** Sind Pflichtfelder leer: stoppen und nachfragen.
- Kein `git push` ohne ausdrückliche Freigabe.

---

## 0. Vom Inhaber vor dem Start auszufüllen (Blocker)

### Preise (Ab-Preise; Rest „individuelles Angebot")

| Platzhalter | Bedeutung | Pflicht | Wert |
|---|---|---|---|
| `{{PREIS_NWG_AUSWEIS}}` | Energiebedarfsausweis Nichtwohngebäude, Einstiegspreis | ja | **ab 1.190 €** |
| `{{NWG_AUSWEIS_BEZUG}}` | Wofür der Ab-Preis gilt | ja | **bis 300 m² Nettogrundfläche, bis zwei Nutzungszonen, Pläne vorhanden** |
| `{{PREIS_MISCH_AUSWEIS}}` | Bedarfsausweis Wohn- und Geschäftshaus (ein gemeinsamer Ausweis, siehe F11) | ja | **ab 1.290 €** |
| `{{PREIS_PFLICHTENCHECK}}` | Pflichten-Check Nichtwohngebäude | ja | **ab 240 €** |
| `{{PREIS_FOERDERSERVICE_NWG}}` | gBzA + gBnD für KfW-Heizungsförderung für Unternehmen (522) | ja | **ab 490 €** |
| `{{PREIS_ENERGIEBERATUNG_NWG}}` | Energieberatung DIN V 18599 | nein | **ab 2.490 €** (bis 200 m² Nettogrundfläche) |
| `{{ANRECHNUNG_PFLICHTENCHECK}}` | Pflichten-Check bei Folgeauftrag innerhalb von 3 Monaten anrechnen? | ja | **ja** |
| `{{UE_GESAMT}}` | Aktualisierte Zahl Weiterbildungs-UE für ueber-mich.html | nein | leer – „200+" bleibt |

Herleitung (17.12.2026): zuerst Marktorientierung (NWG-Bedarfsausweis online ca. 399–899 €, Ingenieurbüros ab ca. 1.500 €; Förderservice Wohngebäude 289–500 €; BAFA-Förderdeckel EBN als Honorar-Anhaltspunkt), danach Gegenrechnung mit 115 €/h.

### Bestätigungen

- [x] Ausstellungsberechtigung für NWG-Energieausweise nach § 88 GModG geprüft – positiv (Inhaber, 17.12.2026).
- [x] Kategoriebezeichnungen aus dem dena-Profil übernommen (Stand 17.12.2026, siehe 4.1 und 5.10).

**Regel für den Agenten:** Vor jedem Commit `grep -rn "{{" --include=*.html .` → muss leer sein.

---

## 1. Zielbild und Positionierung

- **Zielgruppe:** KMU, Freiberufler, Praxen und Kanzleien, Handwerksbetriebe, Eigentümer von Wohn- und Geschäftshäusern; für Energieausweise zusätzlich Hausverwaltungen und Makler. Typische Größe 200–2.000 m², größere Objekte auf Anfrage.
- **Region:** wie Wohngebäude (Landkreis Böblingen, Stuttgart, Richtung Tübingen und Calw).
- **Botschaft:** Pflichten 2027–2033 klar und ruhig einordnen (keine Angstmache), unabhängige Bilanzierung nach DIN 18599, Förderung sauber sichern.
- **Gewichtung:** Wohngebäude bleiben Hauptgeschäft. Startseiten-Hero und Meta-Description der Startseite bleiben unverändert.
- **Arbeitsweise NWG:** Unterlagen zuerst, Begehung vor Ort nur, soweit für die Leistung nötig. Nicht mit „ohne Ortstermin" werben.

---

## 2. Verifizierte Fakten (nur diese verwenden)

| # | Aussage für die Website | Quelle |
|---|---|---|
| F1 | Ab 1. Januar 2027 werden für Nichtwohngebäude **und gemischt genutzte Gebäude** neue Energieausweise nur noch als Bedarfsausweis ausgestellt. | DIHK: dihk.de/de/serviceportal/…/gebaeudemodernisierungsgesetz-sanierungspflichten-energieausweise-und-solarpflichten-fuer-nichtwohngebaeude--194594 |
| F2 | Nichtwohngebäude erhalten Effizienzklassen von A bis G. | CMS (cms.law, Real Estate Update Oktober 2026); Vattenfall Magazin „GEG-Reform Nichtwohngebäude" |
| F3 | Neuer Vorlageanlass: Verlängerung von Miet-, Pacht- und Leasingverträgen (§ 80 Abs. 3 GModG). Vor 2027 ausgestellte Ausweise bleiben bis zum Ablauf gültig. | enbarge.de/wissen/bedarfsausweis-nwg-gmodg (Sekundärquelle) |
| F4 | § 40 GModG: Mindestanforderungen an bestehende Nichtwohngebäude, geregelt ab 1.1.2027; ab 1.1.2030 höchstens das 3,5-Fache, ab 1.1.2033 höchstens das 2,95-Fache des Referenzwerts. Ausnahmen u. a. bei technischer Unmöglichkeit oder wirtschaftlicher Unzumutbarkeit. | IHK Schwaben, Meldung 16.09.2026 |
| F5 | Gebäudeautomation: Schwelle auf 70 kW gesenkt, bestehende Anlagen bis Ende 2029 nachzurüsten. Das System muss u. a. Energieverbräuche überwachen und Effizienzverluste erkennen. | Vattenfall Magazin; CMS Update Oktober 2026 |
| F6 | Die Förderrichtlinie „Energieberatung für Nichtwohngebäude, Anlagen und Systeme" (BAFA) endet am 31.12.2026; eine Nachfolgeregelung ist angekündigt. | Öko-Zentrum NRW (Update 07.12.2026); c-ober.de (Dez. 2026) |
| F7 | Für die BAFA-geförderte Energieberatung muss der Berater in der Kategorie „Energieberatung für Nichtwohngebäude" der Expertenliste stehen. | IHK Halle, Förderprogramm des Monats April 2026 |
| F8 | KfW-Heizungsförderung für Unternehmen (522): vor dem Antrag gewerbliche Bestätigung zum Antrag (gBzA) durch Energieeffizienz-Experten oder Fachunternehmen; nach Abschluss gBnD. | kfw.de/522 |
| F9 | Sanierung zum Effizienzgebäude (KfW 263) nur mit Experten der Kategorie Nichtwohngebäude. | KfW-Produktseite 263 |
| F10 | Die Förderung der Innenbeleuchtung in Nichtwohngebäuden ist seit 21.07.2026 entfallen → **keine Beleuchtungsförderung bewerben.** | IHK Dresden |
| F11 | Ab 1.1.2027 entfällt die Sonderregel für gemischt genutzte Gebäude (§ 106): keine getrennten Ausweise für Gebäudeteile mehr. Ob ein Gebäude als Wohn- oder Nichtwohngebäude gilt, entscheidet die überwiegende Nutzung. Verbrauchsausweise gibt es nur noch für Gebäude, die ausschließlich Wohnzwecken dienen (§ 82). | GModG-Infoportal des Bundes (gmodg.bund.de, „Neuregelungen ab 2027"); § 82: energieausweis.de, wirerstellenihrenenergieausweis.de |

---

## 3. Überblick der Änderungen

| Datei | Änderung |
|---|---|
| `nichtwohngebaeude.html` | **NEU** – Landingpage (Abschnitt 4) |
| alle 17 Seiten mit Nav | Nav-Link „Für Unternehmen" (5.1) |
| alle 17 Seiten mit Footer | Footer-Link „Gewerbe & Nichtwohngebäude" (5.2) |
| `index.html` | 3. Kachel in der Zielgruppen-Weiche, Badge, JSON-LD (5.3) |
| `energieausweis.html` | Tabellenzeilen, NWG-Abschnitt, 1 FAQ (5.4) |
| `leistungen.html` | Teaser-Abschnitt, **keine** Änderung an Preistabelle/Preisboxen (5.5) |
| `partner.html` | Gewerbeobjekte für SHK-Betriebe (5.6) |
| `ueber-mich.html` | Qualifikationen, Meta (5.7) |
| `kontakt.html` | Auswahloptionen (5.8) |
| `sitemap.xml` | neue URL, lastmod (5.9) |
| `docs/business-context.md`, `CLAUDE.md` | NWG-Kontext, Seitenzahl (5.10) |
| `anfrage.html` | **unverändert** |

---

## 4. Neue Seite `nichtwohngebaeude.html`

### 4.0 Head

- `<title>`: `Energieberater für Gewerbe & Nichtwohngebäude | Böblingen`
- `meta description`: `Energiebedarfsausweis, Pflichten-Check (GModG) und Energieberatung nach DIN V 18599 für Büro, Praxis, Handel und Gewerbe in Böblingen und Stuttgart.`
- canonical `https://www.energie-hellmann.de/nichtwohngebaeude.html`, OG-Tags analog `leistungen.html` (og:image `images/hero.jpg`)
- JSON-LD:
  - `Service` mit `"provider": {"@id": "https://www.energie-hellmann.de/#organization"}`, `areaServed` wie in `index.html`, `serviceType`: Energiebedarfsausweis Nichtwohngebäude; Pflichten-Check Nichtwohngebäude; Energieberatung DIN V 18599; Heizlast und Förderservice KfW 522; Fachplanung und Baubegleitung Nichtwohngebäude
  - `BreadcrumbList` (Start › Gewerbe & Nichtwohngebäude)
  - `FAQPage` – **synchron zur sichtbaren FAQ (4.7)**
- Nav-Link dieser Seite mit `nav__link--active`

### 4.1 Hero

- Badge: `Gewerbe & Nichtwohngebäude`
- H1: **Energieberatung für Gewerbe- und Nichtwohngebäude**
- Lead: „Energiebedarfsausweis, Pflichten-Check und geförderte Sanierungsplanung für Büro-, Praxis-, Handels- und Gewerbegebäude im Raum Böblingen und Stuttgart – unabhängig, provisionsfrei und nach DIN V 18599 bilanziert."
- Buttons: `Anfrage für Ihr Gebäude` → `#anfrage` (primary) · `Was ab 2027 gilt` → `#pflichten` (secondary)
- Vertrauenszeile (klein, mit dena-Logo wie auf der Startseite): „Eingetragen in der Energieeffizienz-Expertenliste für Förderprogramme des Bundes – für Wohngebäude und für Nichtwohngebäude: Energieberatung DIN 18599 sowie Bundesförderung für effiziente Gebäude – Nichtwohngebäude (Effizienzgebäude und Einzelmaßnahmen)."

### 4.2 Abschnitt „Was sich für Ihr Gebäude ändert" (`id="pflichten"`)

Drei Karten mit Datums-Badge:

1. **Ab 1. Januar 2027 – Energieausweis nur noch als Bedarfsausweis**
   „Für Nichtwohngebäude und gemischt genutzte Gebäude, etwa Wohn- und Geschäftshäuser, wird ein neuer Energieausweis nur noch auf Basis des berechneten Energiebedarfs ausgestellt; Nichtwohngebäude erhalten dabei erstmals Effizienzklassen von A bis G. Ein gemischt genutztes Gebäude bekommt einen gemeinsamen Ausweis – ob als Wohn- oder als Nichtwohngebäude, entscheidet die überwiegende Nutzung. Vorzulegen ist der Ausweis bei Verkauf, Vermietung, Verpachtung und Leasing, künftig auch bei der Verlängerung solcher Verträge. Bereits ausgestellte Ausweise bleiben bis zum Ablauf gültig." *(F1–F3, F11)*

2. **Ab 2030 – Mindeststandards für bestehende Nichtwohngebäude**
   „Das Gebäudemodernisierungsgesetz legt erstmals Mindestanforderungen an bestehende Nichtwohngebäude fest (§ 40 GModG): Ab 2030 darf der Energiebedarf höchstens das 3,5-Fache, ab 2033 höchstens das 2,95-Fache des Referenzwerts betragen. Es gibt Ausnahmen und Erfüllungsregeln – ob Ihr Gebäude betroffen ist, klärt der Pflichten-Check." *(F4)*

3. **Bis Ende 2029 – Gebäudeautomation ab 70 kW**
   „Nichtwohngebäude, deren Heizungs- oder Klimaanlage mehr als 70 kW leistet, müssen mit einer Gebäudeautomation nachgerüstet werden, die Verbräuche überwacht und Effizienzverluste erkennt." *(F5)*

Fußnote (klein): „Stand: Dezember 2026. Diese Übersicht ersetzt keine Rechtsberatung; maßgeblich ist der Gesetzestext."

### 4.3 Abschnitt „Leistungen" (`id="leistungen"`)

Vier Preisboxen im Stil von `leistungen.html` (`price-box`), je mit Checkliste und Button „Anfragen" → `#anfrage` mit Vorauswahl (siehe 4.8).

**A · Energiebedarfsausweis für Nichtwohn- und Mischgebäude**
- ✓ Bilanzierung nach DIN 18599 mit Nutzungszonen
- ✓ Aufnahme auf Basis Ihrer Pläne und Unterlagen, Begehung vor Ort, soweit erforderlich
- ✓ Effizienzklasse und konkrete Modernisierungsempfehlungen
- ✓ Wohn- und Geschäftshäuser: ein gemeinsamer Ausweis, die Nutzungen als Zonen in einer Bilanz
- ✓ Beauftragung ab sofort, Ausstellung nach dem ab 1. Januar 2027 geltenden Recht
- Preis: **ab `{{PREIS_NWG_AUSWEIS}}` €** (`{{NWG_AUSWEIS_BEZUG}}`) · Wohn- und Geschäftshaus **ab `{{PREIS_MISCH_AUSWEIS}}` €** · größere Objekte nach Angebot
- Vorauswahl-Key: `nwg-ausweis`

**B · Pflichten-Check Nichtwohngebäude**
- ✓ Betroffenheit von den Mindeststandards (§ 40 GModG) inkl. Ausnahmen und Erfüllungsregeln
- ✓ Prüfung der Gebäudeautomationspflicht (Anlagen über 70 kW)
- ✓ Energieausweis: wann Sie welchen brauchen
- ✓ Ergebnis: kurzer schriftlicher Bericht mit Handlungsbedarf, Fristen und sinnvoller Reihenfolge
- Preis: **ab `{{PREIS_PFLICHTENCHECK}}` €**
- Nur wenn `{{ANRECHNUNG_PFLICHTENCHECK}}` = ja: „Wird bei Beauftragung einer Folgeleistung innerhalb von drei Monaten voll angerechnet."
- Vorauswahl-Key: `pflichtencheck`

**C · Energieberatung für Nichtwohngebäude (DIN V 18599)**
- ✓ Ist-Bilanz des Gebäudes nach Nutzungszonen
- ✓ Sanierungsvarianten mit Kosten, Einsparung und Wirtschaftlichkeit
- ✓ Grundlage für Investitionsplanung, Förderanträge und die Mindeststandards
- Hinweisbox (Stil wie bestehende Hinweisboxen): „**Förderung:** Das BAFA bezuschusst Energieberatungen für Nichtwohngebäude. Die aktuelle Förderrichtlinie endet am 31.12.2026, eine Nachfolgeregelung ist angekündigt. Die dann geltenden Konditionen und die richtige Reihenfolge von Antrag und Auftrag kläre ich mit Ihnen vor der Beauftragung." *(F6, F7)*
- Preis: **ab `{{PREIS_ENERGIEBERATUNG_NWG}}` €** (bis 200 m² Nettogrundfläche) · größere Objekte nach Angebot
- Vorauswahl-Key: `beratung`

**D · Heizung, Förderung und Baubegleitung**
- ✓ Heizungstausch: raumweise Heizlast nach DIN EN 12831, hydraulischer Abgleich und gewerbliche Bestätigungen (gBzA/gBnD) für die KfW-Heizungsförderung für Unternehmen (522) *(F8)*
- ✓ Fachplanung und Baubegleitung für geförderte Einzelmaßnahmen: Wärmedämmung, Fenster, Türen und Sonnenschutz, Lüftung und Klima, Wärme- und Kälteerzeugung
- ✓ Sanierung zum Effizienzgebäude (KfW 263): auf Anfrage *(F9)*
- Preis: Förderservice KfW 522 **ab `{{PREIS_FOERDERSERVICE_NWG}}` €** · Heizlast, Abgleich und Baubegleitung nach Angebot (Fläche und Zonen)
- Vorauswahl-Key: `heizung` bzw. `baubegleitung`

Darunter kleine Box **„Nach Aufwand (115 €/h)"**: „Unabhängige Prüfung von Angeboten und Planungen, z. B. ob eine Beleuchtungsplanung Ihre Anforderungen erfüllt." *(keine Beleuchtungsförderung erwähnen – F10)*

Preishinweis (einheitlich): „Alle Preise als Kleinunternehmer nach § 19 UStG – es fällt keine Umsatzsteuer an."

### 4.4 Abschnitt „Für welche Gebäude"

Kachel- oder Chip-Liste: Büro- und Verwaltungsgebäude · Arztpraxen, Kanzleien, Studios · Handel und Gastronomie · Werkstätten und Handwerksbetriebe · Lager und Hallen mit beheizten Bereichen · Wohn- und Geschäftshäuser · Vereins- und Gemeinschaftsgebäude
Text: „Typische Gebäudegröße: 200 bis 2.000 m². Größere Objekte auf Anfrage. Für Hausverwaltungen und Makler: Energieausweise für Verkauf und Vermietung."

### 4.5 Abschnitt „So läuft es ab" (Process-Muster der Startseite)

1. **Eckdaten senden** – Nutzung, Fläche, Baujahr, Anlass; Pläne, falls vorhanden.
2. **Angebot** – in der Regel innerhalb von zwei Werktagen, mit festem Preis bzw. klarem Umfang.
3. **Aufnahme und Berechnung** – auf Basis Ihrer Unterlagen, Begehung mit digitalem Aufmaß, soweit nötig.
4. **Ergebnis und Förderung** – Ausweis oder Bericht, Besprechung, Förderanträge.

### 4.6 Abschnitt „Unabhängig beraten"

Drei kurze Punkte (feature-card): Keine Provisionen, keine Bindung an ausführende Firmen · Bilanzierung nach DIN 18599 in professioneller Software · Feste Preise und Umfang vor Beauftragung.

### 4.7 FAQ (sichtbar **und** als `FAQPage`, wortgleich)

1. **Brauche ich ab 2027 einen neuen Energieausweis?**
   „Nur, wenn ein Anlass besteht: Verkauf, Vermietung, Verpachtung oder Leasing – ab 2027 auch die Verlängerung solcher Verträge. Ein gültiger Ausweis kann bis zum Ablauf weiter genutzt werden. Neu ausgestellt wird für Nichtwohngebäude ab dem 1. Januar 2027 nur noch der Bedarfsausweis."
2. **Ist mein Gebäude von der Sanierungspflicht betroffen?**
   „Das hängt vom berechneten Energiebedarf im Vergleich zum Referenzwert ab. Die erste Stufe gilt ab 2030, die zweite ab 2033. Es gibt Ausnahmen, etwa bei technischer Unmöglichkeit oder wirtschaftlicher Unzumutbarkeit. Der Pflichten-Check gibt Ihnen eine klare Antwort."
3. **Gilt das auch für Wohn- und Geschäftshäuser?**
   „Beim Energieausweis ja: Ab 2027 bekommt ein Wohn- und Geschäftshaus einen gemeinsamen Ausweis, und zwar immer als Bedarfsausweis. Ob er als Wohn- oder Nichtwohngebäude ausgestellt wird, entscheidet die überwiegende Nutzung. Davon hängt auch ab, ob die Mindeststandards für Nichtwohngebäude greifen – das prüfe ich im Einzelfall."
4. **Welche Unterlagen brauchen Sie?**
   „Grundrisse, Schnitte und Ansichten, Flächenangaben, Baujahr und bisherige Sanierungen, Angaben zu Heizung, Lüftung, Kühlung und Beleuchtung. Verbrauchsabrechnungen der letzten Jahre sind hilfreich. Was fehlt, nehme ich vor Ort auf."
5. **Wird die Energieberatung gefördert?**
   „Ja, das BAFA bezuschusst Energieberatungen für Nichtwohngebäude. Die aktuelle Richtlinie endet am 31.12.2026, eine Nachfolgeregelung ist angekündigt. Für Heizungstausch und Sanierung gibt es zusätzlich die Bundesförderung für effiziente Gebäude. Welche Programme für Sie passen, kläre ich vor der Beauftragung."
6. **Bieten Sie Energieaudits nach DIN EN 16247 an?**
   „Derzeit nicht. Mein Schwerpunkt bei Nichtwohngebäuden ist die Gebäudebilanz nach DIN V 18599."

### 4.8 Anfrageformular (`id="anfrage"`)

Web3Forms nach dem Muster von `kontakt.html` (gleicher `access_key`, Honeypot `botcheck`, Datenschutz-Checkbox mit Link).

- `subject`: `NWG-Anfrage über energie-hellmann.de`
- `redirect`: `https://www.energie-hellmann.de/nichtwohngebaeude.html?success=true#anfrage`, Erfolgsmeldung wie in `kontakt.html` (inline-Script-Muster übernehmen)

Felder:

| Feld | Typ | Pflicht |
|---|---|---|
| Leistung | Select: Energiebedarfsausweis (`nwg-ausweis`) · Pflichten-Check (`pflichtencheck`) · Energieberatung DIN V 18599 (`beratung`) · Heizungstausch & Förderung (`heizung`) · Fachplanung & Baubegleitung (`baubegleitung`) · Noch unklar | ja |
| Unternehmen | Text | nein |
| Name | Text | ja |
| E-Mail | E-Mail | ja |
| Telefon | Tel | nein |
| PLZ und Ort des Gebäudes | Text | ja |
| Nutzung | Select: Büro/Verwaltung · Praxis/Kanzlei · Handel/Gastronomie · Werkstatt/Produktion · Lager/Halle · Wohn- und Geschäftshaus · Sonstiges | ja |
| Fläche ca. (m²) | Zahl | nein |
| Baujahr ca. | Zahl | nein |
| Heizung | Text (Energieträger, Leistung in kW, falls bekannt) | nein |
| Anlass | Select: Verkauf/Vermietung/Vertragsverlängerung · Prüfung Sanierungspflicht · Heizungstausch · Sanierung geplant · Sonstiges | nein |
| Nachricht | Textarea | nein |
| Wie aufmerksam geworden? | Select wie in `anfrage.html` | nein |

Vorauswahl per URL-Parameter `?leistung=<key>` (Buttons der Preisboxen verlinken auf `nichtwohngebaeude.html?leistung=<key>#anfrage`): kleines Vanilla-JS in `js/main.js`, nur aktiv, wenn das Select-Element existiert.

---

## 5. Änderungen an bestehenden Seiten

### 5.1 Navigation (alle 17 Seiten mit Nav)

Vor dem Link „Für Handwerksbetriebe" einfügen. Suchmuster (Regex, weil auf `partner.html` `nav__link--active` gesetzt ist):
`<a href="partner.html" class="nav__link[^"]*">Für Handwerksbetriebe</a>`

Einfügen davor (gleiche Einrückung):
```html
<a href="nichtwohngebaeude.html" class="nav__link">Für Unternehmen</a>
```
Danach prüfen: Desktop-Nav bei 1024 px und 1280 px ohne Umbruch/Überlauf (7 Links + CTA-Button), Mobile-Menü vollständig.

### 5.2 Footer (alle 17 Seiten mit Footer)

Suchen:
```html
<a href="energieausweis.html" class="footer__link">Energieausweis</a>
```
Ersetzen durch:
```html
<a href="energieausweis.html" class="footer__link">Energieausweis</a>
        <a href="nichtwohngebaeude.html" class="footer__link">Gewerbe &amp; Nichtwohngebäude</a>
```

### 5.3 `index.html`

- **Zielgruppen-Weiche:** dritte Kachel, Markup identisch zur Kachel „Für Handwerksbetriebe":
  - H3: `Für Unternehmen`
  - Fettzeile: „Sie besitzen oder nutzen ein Gewerbe- oder Nichtwohngebäude?"
  - Text: „Energiebedarfsausweis, Pflichten-Check zu den neuen Mindeststandards und geförderte Sanierungsplanung nach DIN V 18599 – für Büro, Praxis, Handel und Gewerbe."
  - Button (secondary, volle Breite): `Gewerbe & Nichtwohngebäude` → `nichtwohngebaeude.html`
- **Personal-Card-Badge:** `✓ dena-Energieeffizienz-Experte (EEE)` → `✓ dena-Energieeffizienz-Experte (EEE) – Wohn- und Nichtwohngebäude`
- **JSON-LD `OfferCatalog`:** zwei Offers im bestehenden Format ergänzen: „Energiebedarfsausweis für Nichtwohn- und Mischgebäude" (url `…/nichtwohngebaeude.html#leistungen`) und „Pflichten-Check und Energieberatung für Nichtwohngebäude (DIN V 18599)" (gleiche url).
- Hero, Title und Meta-Description **nicht** ändern.

### 5.4 `energieausweis.html`

- **Preistabelle:** nach der Zeile „Mehrfamilienhaus 7–12 Wohneinheiten" zwei Zeilen im selben Stil:
  - `Wohn- und Geschäftshaus (gemischt genutzt)` | `–` | `ab {{PREIS_MISCH_AUSWEIS}} €`
  - `Nichtwohngebäude (Büro, Praxis, Gewerbe)` | `–` | `ab {{PREIS_NWG_AUSWEIS}} €`
- **Neuer kurzer Abschnitt** direkt nach der Preistabelle (vor „So einfach geht's"), H3 „Gewerbe- und gemischt genutzte Gebäude ab 2027": Text aus 4.2 Karte 1, Link „Mehr zu Nichtwohngebäuden" → `nichtwohngebaeude.html`.
- **FAQ** (sichtbar + JSON-LD, wortgleich), neue Frage: „Welcher Energieausweis gilt ab 2027 für Gewerbe- und Mischgebäude?" – Antwort: „Ab dem 1. Januar 2027 werden für Nichtwohngebäude und gemischt genutzte Gebäude neue Energieausweise nur noch als Bedarfsausweis ausgestellt. Ein Wohn- und Geschäftshaus erhält dabei einen gemeinsamen Ausweis; ob als Wohn- oder Nichtwohngebäude, entscheidet die überwiegende Nutzung. Bereits ausgestellte Ausweise bleiben bis zu ihrem Ablauf gültig."
- Bestehende FAQ „Was ändert sich 2026 am Energieausweis?" **nicht** anfassen (separate Prüfung, siehe 6).

### 5.5 `leistungen.html`

Neuer Abschnitt nach „Photovoltaik unabhängig bewerten lassen", vor „Preise im Überblick":
- H2: „Gewerbe- und Nichtwohngebäude"
- Text: „Für Büro-, Praxis-, Handels- und Gewerbegebäude biete ich Energiebedarfsausweise, einen Pflichten-Check zu den neuen Mindeststandards und Energieberatungen nach DIN V 18599 an."
- Button: `Leistungen für Unternehmen` → `nichtwohngebaeude.html`
- Preistabelle, Preisboxen und `FAQPage` **unverändert**.

### 5.6 `partner.html`

In „Für Heizungsbauer & SHK-Betriebe" nach dem kursiven Absatz einen Absatz im Stil der Seite ergänzen:
„**Auch bei Gewerbeobjekten:** Heizlast, hydraulischer Abgleich und gewerbliche Bestätigungen (gBzA/gBnD) für die KfW-Heizungsförderung für Unternehmen (522). Mehr unter [Gewerbe & Nichtwohngebäude](nichtwohngebaeude.html)."

### 5.7 `ueber-mich.html`

- `meta description` und `og:description`: „Schwerpunkt Wohngebäude" → „Wohn- und Nichtwohngebäude"
- Qualifikationsliste: `dena-Energieeffizienz-Expertenliste` → `dena-Energieeffizienz-Expertenliste (Wohn- und Nichtwohngebäude)`; neuer Punkt im selben Format: `Weiterbildung Energieberatung Nichtwohngebäude (DIN V 18599)`
- Falls `{{UE_GESAMT}}` gefüllt: „200+ Unterrichtseinheiten" ersetzen
- JSON-LD-Credential: `Energieeffizienz-Experte (dena-Expertenliste, EEE)` → `Energieeffizienz-Experte (dena-Expertenliste, EEE) – Wohn- und Nichtwohngebäude`

### 5.8 `kontakt.html`

- Select „Ich bin": vor `Sonstiges` → `<option>Unternehmen / Hausverwaltung</option>`
- Select „Worum geht es?": vor „Anfrage als Handwerksbetrieb" drei Optionen:
  `Gewerbe/NWG: Energieausweis` · `Gewerbe/NWG: Pflichten-Check oder Energieberatung` · `Gewerbe/NWG: Heizung, Förderung, Baubegleitung`

### 5.9 `sitemap.xml`

Neuer Eintrag `https://www.energie-hellmann.de/nichtwohngebaeude.html`, priority 0.8, changefreq monthly; `lastmod` = Deploy-Datum für alle geänderten Seiten.

### 5.10 Doku

- `docs/business-context.md`: neuer Abschnitt „Nichtwohngebäude (seit Dezember 2026)" mit stabilen Fakten: Listungskategorien (Energieberatung DIN 18599; BEG Nichtwohngebäude – Effizienzgebäude (KfW) und Einzelmaßnahmen: Wärmedämmung, Fenster/Türen/Sonnenschutz, Lüftung und Klima, Wärme und Kälte, Beleuchtung; Klimafreundlicher Neubau (KFN); nicht gelistet: Contracting-Orientierungsberatung, LCA-Zusatzqualifikation), Zielgruppe und Größe, Leistungen A–D, bewusst **nicht** angeboten (Energieaudit DIN EN 16247, Kühllast, Lichtplanung, Contracting-Orientierungsberatung), SEO-Begriffe (Energieausweis Gewerbe Böblingen, Energieausweis Nichtwohngebäude, Bedarfsausweis Gewerbe, Energieberatung Nichtwohngebäude Stuttgart, Energieberater Gewerbe Sindelfingen). Qualifikationszeile ergänzen. Keine Förderdetails.
- `CLAUDE.md`: „alle 10 Seiten" → „alle Seiten mit Nav/Footer (aktuell 18)"; Seitenliste in der Ordnerstruktur um `nichtwohngebaeude.html` und die Ortsseiten ergänzen; `FAQPage` auch auf `nichtwohngebaeude.html` vermerken.

---

## 6. Nicht im Umfang

- Energieaudit DIN EN 16247, Kühllast VDI 2078, Lichtplanung als eigene Leistung, Contracting-Orientierungsberatung
- Neubau-Themen (Solarpflicht, Nullemissionsgebäude, Ökobilanz) – die Listung „Klimafreundlicher Neubau (KFN)" vorerst nicht bewerben
- Beleuchtung als Fördermaßnahme – trotz Listung nicht bewerben (F10)
- Förderquoten und Höchstbeträge für BAFA-Energieberatung oder BEG NWG
- NWG-Referenzen – **keine erfinden**, Projektarbeit nicht als Referenz darstellen
- Festpreis-Rechner `anfrage.html`, Wohngebäude-Preise und -Texte
- Korrektur der bestehenden WG-FAQ „Was ändert sich 2026" (eigener Auftrag)
- Ortsseiten, Bildoptimierung, Design-Umbau, Google Ads

---

## 7. Ablauf und Abnahme für den Agenten

1. Plan Mode: Dateiliste und Reihenfolge vorlegen, auf Freigabe warten.
2. Abschnitt 0 prüfen – unvollständig → stoppen und nachfragen.
3. Umsetzen.
4. Automatische Prüfungen (Ergebnisse berichten):
   - `grep -rn "{{" --include=*.html .` → leer
   - Jede Seite mit Nav enthält genau 1× `href="nichtwohngebaeude.html" class="nav__link`, jede Seite mit Footer genau 1× `href="nichtwohngebaeude.html" class="footer__link"`
   - Alle `application/ld+json`-Blöcke in geänderten Dateien mit Python `json.loads` parsebar
   - Interne Links: jedes `href="*.html"` zeigt auf eine existierende Datei
   - FAQ-Sync: sichtbare Fragen = JSON-LD-Fragen auf `nichtwohngebaeude.html` und `energieausweis.html`
5. Lokal ansehen (`python -m http.server 8000`): neue Seite, Startseite, Nav bei 1024/1280 px und mobil. **Keine** Testabsendung des Formulars ohne Rückfrage (Web3Forms verschickt echte Mails).
6. Lokal committen, Diff-Zusammenfassung zeigen, **auf Push-Freigabe warten**.
7. Nach dem Push Live-Prüfung mit Cache-Busting (Fastly-Cache ca. 10 min, ggf. wiederholen):
   ```bash
   cb=$(date +%s)
   curl -s "https://www.energie-hellmann.de/nichtwohngebaeude.html?cb=$cb" | grep -c "Energieberatung für Gewerbe- und Nichtwohngebäude"
   curl -s "https://www.energie-hellmann.de/index.html?cb=$cb" | grep -c 'href="nichtwohngebaeude.html"'
   curl -s "https://www.energie-hellmann.de/energieausweis.html?cb=$cb" | grep -c "Wohn- und Geschäftshaus"
   curl -s "https://www.energie-hellmann.de/sitemap.xml?cb=$cb" | grep -c "nichtwohngebaeude.html"
   ```
   Alle Werte ≥ 1 → fertig. Nicht nur `git grep` als Nachweis verwenden.

---

## 8. Offene Punkte für den Inhaber (außerhalb der Website)

- **Nach Veröffentlichung der Nachfolgerichtlinie Energieberatung:** Text in 4.3 C und FAQ 5 aktualisieren. Laut Entwurf kommen strengere Anforderungen an die Datenaufnahme vor Ort – Begehung in die Preise der Energieberatung einplanen.
- **EVEBI:** Ab wann NWG-Ausweise im neuen Format (Klassen A–G, DIN/TS 18599:2025-10) erstellt werden können; Umstellungsschulung. Außerdem klären, wie ein überwiegend wohngenutztes Gebäude mit Gewerbeeinheit als ein gemeinsamer Ausweis mit Zonen abgebildet wird.
- **Mischgebäude:** Woran „überwiegend" gemessen wird, vor dem ersten Grenzfall (etwa 50/50) am Gesetzestext prüfen. Überwiegt die Nichtwohnnutzung, ist es ein NWG-Ausweis – dafür gilt die Ausstellungsberechtigung aus Abschnitt 0.
- **Berufshaftpflicht:** Deckung für NWG-Leistungen und höhere Bausummen prüfen.
- **AGB:** Die aktuellen AGB sind verbraucherorientiert (Widerrufsbelehrung) – für Unternehmenskunden eine B2B-Fassung vorsehen.
- **Kleinunternehmergrenze:** NWG-Aufträge erreichen die Umsatzgrenze schneller – Preisangaben ggf. ab 2028 mit Umsatzsteuer.
- **Sichtbarkeit:** Google-Unternehmensprofil um NWG-Leistungen ergänzen, neue URL in der Search Console zur Indexierung einreichen, dena-Profil auf die neue Seite verlinken.

---

## 9. Umsetzungsnotizen (17.12.2026, Agent)

Abweichungen bei der Umsetzung, der Spezifikationstext oben bleibt unverändert:

- **Seitenzahl:** Bei der Umsetzung gab es 15 Seiten mit Nav und Footer (nicht 17); mit `nichtwohngebaeude.html` und den parallel entstandenen Ortsseiten Tübingen und Calw sind es 18 – so steht es in `CLAUDE.md` und `AGENTS.md`.
- **`anfrage.html`:** inhaltlich unverändert, nur Nav- und Footer-Link aus 5.1/5.2 ergänzt.
- **Navigation:** Mit sieben Links plus Button passte die Desktop-Nav erst ab 1280 px in eine Zeile. Mobile-Menü deshalb bis 1279 px (vorher 1099 px), ab 1280 px engere Abstände (16 statt 24 px) und Kopfbereich bis 1320 px breit (Freigabe des Inhabers, 17.12.2026). Bei 1024 px greift das Mobile-Menü.
- **Neue Seite:** H1 skaliert auf schmalen Bildschirmen (`min(48px, 8.5vw)`), damit „Nichtwohngebäude" nicht überläuft; die dena-Vertrauenszeile steht unter dem Logo; die vier Preisboxen stehen ab ca. 900 px im Raster 2 × 2.

---
title: "BLE-Indoor-Ortung: Wie RSSI und IMU-Koppelnavigation im RTLS zusammenarbeiten"
seoTitle: "BLE-Indoor-Ortung (RTLS): RSSI und IMU-Koppelnavigation erklärt"
description: "Warum BLE-RSSI allein springende Positionen liefert, wie IMU-Koppelnavigation das behebt, was UWB anders macht und was Sie vor einem BLE-RTLS-Projekt planen sollten."
lang: de
key: ble-rtls
draft: true
seoSlug: ble-indoor-ortung-rssi-imu
category: indoor
date: 2026-12-16
tags: [Indoor-Ortung, RTLS, BLE, RSSI, Koppelnavigation, Asset-Tracking]
cover: ../../../assets/misc/indoor-scene.jpg
coverAlt: "Lagermitarbeitende mit OPUS-Indoor-Tags, deren Live-Positionen in der Ortungssoftware angezeigt werden"
links:
  - { title: "OPUS-Indoor RTLS (Type-E, Type-F)", href: "/indoor-positioning" }
  - { title: "Übersicht Indoor-Ortung (PDF)", href: "/docs/OPUS-Embedded_Solutions-Overview-Indoor_2026.pdf" }
  - { title: "Online-Termin vereinbaren", href: "/online-meetings" }
faq:
  - q: "Wie genau ist BLE-Indoor-Ortung?"
    a: "BLE-RSSI-Systeme werden meist im Bereich von 1 bis 5 m beschrieben; das Ergebnis hängt stark von der Gateway-Dichte, dem Gebäude und davon ab, ob Bewegungssensorik genutzt wird. IMU-Koppelnavigation beseitigt vor allem Sprünge und lässt die Spur der echten Bewegung folgen, was genauso wichtig ist wie der reine Fehlerwert."
  - q: "Ist BLE oder UWB besser für die Indoor-Ortung?"
    a: "UWB erreicht 10 bis 30 cm, braucht aber eine dichtere, teurere Infrastruktur und mehr Energie im Tag. BLE ist günstiger, hält länger mit einer Batterie und ist für Fragen auf Raum-, Gang- oder Zonenebene genau genug. Entscheiden Sie nach der Frage, die Sie beantworten müssen, nicht nach der besten Genauigkeit im Datenblatt."
  - q: "Was bringt Koppelnavigation in einem RTLS?"
    a: "Koppelnavigation nutzt Beschleunigungssensor und Gyroskop im Tag, um zu schätzen, wie weit und in welche Richtung er sich seit dem letzten Funk-Update bewegt hat. Das Fusionsfilter verwirft damit RSSI-Ausreißer, glättet die Spur und hält die Position stabil, wenn der Tag stillsteht."
  - q: "Hilft ein RTLS bei Evakuierungen?"
    a: "Ja. Wenn Sie beim Alarm wissen, wo sich jede Person befindet, sehen Sie, wer noch im Gebäude ist und in welchem Bereich. OPUS-Indoor Type-F misst außerdem unterwegs die Innenraumluftqualität, und kommende Software-Versionen ergänzen standortbezogene Frühwarn- und Evakuierungsalarme."
---

Die meisten Indoor-Tracking-Projekte beginnen gleich. Jemand probiert ein paar BLE-Beacons aus, auf dem Grundriss erscheinen Punkte, und dann sieht man zu, wie diese Punkte alle paar Sekunden zwei, drei Meter springen, obwohl die Person mit dem Tag völlig still steht.

Dieses Zittern ist kein Softwarefehler. So verhält sich die Empfangsfeldstärke in Gebäuden nun einmal. Was in der Praxis gut funktioniert: nicht mehr alles vom Funk zu verlangen, sondern einen Teil der Arbeit einem Inertialsensor im Tag zu übertragen. Auf diesem Ansatz beruhen unsere OPUS-Indoor-Tags, und in diesem Beitrag erklären wir, warum er funktioniert.

## So funktioniert BLE-RSSI-Ortung

Ein BLE-Tag sendet mehrmals pro Sekunde ein kurzes Advertising-Paket. Im Gebäude montierte Gateways empfangen es und melden die Empfangsfeldstärke (RSSI) in dBm. Je stärker das Signal, desto näher der Tag, zumindest im Prinzip.

Üblich ist das Log-Distance-Pfadverlustmodell:

```
RSSI(d) = RSSI(1 m) − 10 · n · log10(d)
```

*RSSI(1 m)* ist die Feldstärke in einem Meter Abstand und wird einmal pro Tag-Typ gemessen. *n* ist der Pfadverlustexponent: 2 im freien Raum, in Gebäuden mit Menschen, Regalen und Wänden typischerweise zwischen 2,5 und 4.

Mit Entfernungsschätzungen von drei oder mehr Gateways lässt sich eine Position per Trilateration bestimmen. Alternativ zeichnet man beim *Fingerprinting* während der Einrichtung RSSI-Muster an bekannten Punkten auf und vergleicht später damit. Viele reale Systeme kombinieren beides, ergänzt um einfache Zonenlogik („stärkstes Gateway gewinnt“) für Bereiche, in denen Metergenauigkeit keine Rolle spielt.

## Warum RSSI allein so unruhig ist

Die Gleichung ist sauber, das Gebäude nicht. Drei Effekte dominieren:

- **Mehrwegeausbreitung.** Das Signal erreicht das Gateway auf mehreren Wegen, reflektiert von Boden, Regalen und Decke. Diese Kopien verstärken oder löschen sich je nach exakter Position; 10 cm Verschiebung können den RSSI um mehrere dB ändern.
- **Abschattung durch den Körper.** Der menschliche Körper absorbiert 2,4-GHz-Energie gut. Ein Tag auf der Brust liefert ganz andere Werte, wenn die Person dem Gateway den Rücken zudreht, oft 5 dB oder mehr Unterschied.
- **Veränderungen in der Umgebung.** Ein Stapler parkt im Gang, eine Tür schließt sich, eine Palette kommt an. Die Funklandschaft verschiebt sich im Laufe des Tages.

Was bedeuten ein paar dB für die Entfernung? Bei n = 2 entspricht ein Fehler von 6 dB einem Faktor zwei: Ein Tag in 5 m Entfernung erscheint bei 2,5 m oder bei 10 m. Mittelung hilft, bringt aber Verzögerung mit; eine sich bewegende Person scheint hinterherzuhinken und Kurven abzukürzen.

## Wo die IMU ins Spiel kommt

Ein kleiner MEMS-Beschleunigungssensor und ein Gyroskop im Tag liefern Informationen, die der Funk nicht liefern kann:

- **Bewegt sich der Tag überhaupt?** Allein das beseitigt den Großteil des sichtbaren Zitterns. Meldet die IMU Stillstand, kann das Filter die Position halten, statt jedem RSSI-Ausschlag zu folgen. Außerdem kann der Tag im Stillstand seltener senden, was die Batterie schont.
- **Wie weit hat er sich bewegt?** Bei Personen liefern Schritterkennung und eine Schrittlängenschätzung die zurückgelegte Strecke. Bei Wagen oder Staplern erledigen Beschleunigung und Bewegungsdauer dasselbe, nur gröber.
- **In welche Richtung?** Das Gyroskop verfolgt Drehungen über kurze Zeiträume genau. Ein langfristig absolutes Heading ist in Gebäuden schwieriger, weil Stahlkonstruktionen das Magnetometer stören, aber das Filter braucht ohnehin nur das kurzfristige Heading zwischen zwei Funk-Updates.

Das ist **Koppelnavigation** (Dead Reckoning): die neue Position aus der letzten bekannten Position plus gemessener Bewegung zu schätzen. Für sich allein driftet sie, weil sich kleine Fehler in Schrittlänge und Heading aufsummieren. Zusammen mit RSSI funktioniert sie sehr gut. Der Funk liefert die absolute Referenz, die die Drift stoppt; die IMU liefert die kurzfristige Bewegung, die die Spur glättet und dem Filter erlaubt, physikalisch unmögliche RSSI-Werte zu verwerfen (etwa einen Sprung von 4 m in einer halben Sekunde, obwohl sich der Tag kaum bewegt hat).

In der Sprache des Filters: Die IMU treibt den Prädiktionsschritt, RSSI den Korrekturschritt. Das Ergebnis ist eine Spur, die der Person um die Ecke folgt, statt quer durch Regale zu schneiden.

## BLE, UWB und WLAN im ehrlichen Vergleich

| | BLE-RSSI + IMU | UWB | WLAN-basiert |
| --- | --- | --- | --- |
| Typische Genauigkeit | Meterbereich, Zone und Gang | 10 bis 30 cm | Mehrere Meter |
| Infrastrukturkosten | Niedrig | Höher (dichtere Anker, genauere Montage) | Nutzt vorhandene Access Points |
| Batterielaufzeit des Tags | Lang | Kürzer | Am kürzesten (oder Smartphones) |
| Am besten für | Personen- und Materialfluss, Zonen, Sicherheit, Auslastung | Präzise Werkzeug- oder Fahrzeugposition, Kollisionszonen | Grobe Ortung, wo WLAN schon vorhanden ist |

Einen universellen Sieger gibt es nicht. Lautet die Frage „In welchem Fach liegt dieses Werkzeug, auf 20 cm genau?“, lohnt sich UWB. Lautet sie „Wer ist in Zone C, wie lange stand dieser Wagen an der Laderampe, und ist noch jemand im Ostflügel?“, beantwortet BLE mit Bewegungssensorik das zu einem Bruchteil von Preis und Energiebudget.

## Ein Projekt planen

Einige Dinge, die wir auf echten Standorten gelernt haben:

1. **Zuerst die Frage aufschreiben.** Ortung auf Raum-, Gang- und Meterebene erfordert sehr unterschiedliche Gateway-Dichten. Überzogene Genauigkeitsanforderungen sind der schnellste Weg, ein Budget aufzublähen.
2. **Vor der Montage begehen.** Metallregale, Kühlräume und Aufzugsschächte verändern die Ausbreitung stark. Ein kurzer Rundgang mit einem Test-Tag zeigt, wo die Abdeckung dünn ist.
3. **Gateways über Kopfhöhe und mit Abstand zu Metallflächen montieren.** Direkt an einer Stahlstütze befestigt, ist das Muster auf einer Seite verzerrt.
4. **Mit echten Tags an echten Menschen kalibrieren.** Ein Tag am Umhängeband verhält sich anders als einer auf dem Regal.
5. **Zonen verwenden, wo Koordinaten keinen Mehrwert bringen.** Nicht jeder Bereich braucht x/y-Positionen. „Um 10:42 Uhr das Kühllager betreten“ ist oft nützlicher als ein Punkt auf der Karte.
6. **Den Batteriewechsel vom ersten Tag an einplanen.** Bewegungsabhängiges Senden hilft, aber irgendwann muss trotzdem jemand die Batterien tauschen.

## Mehr als Position: Luftqualität und Evakuierung

Ortung wird deutlich wertvoller, wenn sie mit dem verknüpft wird, was an diesem Ort passiert. Unser **OPUS-Indoor Type-F** nutzt dieselbe Methode aus BLE-RSSI und Koppelnavigation wie Type-E und misst zusätzlich die Innenraumluftqualität, während er sich durch das Gebäude bewegt. Jede Person und jeder Wagen mit Tag wird so zum mobilen Sensor. Sie sehen die Luftqualität dort, wo sich Menschen tatsächlich aufhalten, und nicht nur dort, wo zufällig ein fest installierter Sensor hängt.

Das führt direkt zum Thema Sicherheit. Wenn ein Alarm ausgelöst wird, ist das Wissen, wer noch im Gebäude ist und in welchem Bereich, genau die Information, die ein Evakuierungsteam braucht. Kommende Versionen der OPUSLocatorSoftware ergänzen die vorhandene Sensor- und Gateway-Konfiguration und die Live-Positionsansicht um standortbezogene Frühwarn- und Evakuierungsalarme in Echtzeit.

Typische Einsatzorte für solche Systeme sind Industrieanlagen, Logistikzentren und Lager, Krankenhäuser, Hotels sowie mittlere und große Bürogebäude. Wenn Sie ein Projekt planen, schicken Sie uns einen Grundriss und einen Satz dazu, was Sie wissen möchten. Wir schlagen Ihnen eine Aufteilung und einen Pilotbereich vor, damit Sie das Ergebnis sehen, bevor Sie skalieren.

---
title: "IMU-Datenblatt richtig lesen: Bias-Stabilität, Rauschdichte und Random Walk"
seoTitle: "IMU-Datenblatt lesen: Bias-Stabilität, Rauschdichte, ARW erklärt"
description: "Praxisleitfaden zu IMU-Datenblättern: Bias-Instabilität, Random Walk, Rauschdichte, Bandbreite und Nichtlinearität, mit Rechenbeispielen und typischen Einheitenfallen."
lang: de
key: imu-datasheet
draft: true
seoSlug: imu-datenblatt-lesen
category: engineering
date: 2026-12-02
tags: [IMU-Datenblatt, Bias-Instabilität, Angle Random Walk, Rauschdichte, Allan-Varianz, MEMS-Gyroskop]
cover: ../../../assets/blog/cover-imu-datasheet.jpg
coverAlt: "Allan-Deviation-Diagramm eines MEMS-Gyroskops mit Angle-Random-Walk-Steigung, Bias-Instabilitätsminimum und Rate-Random-Walk-Steigung"
links:
  - { title: "Technische Daten OPUS-Inertial-R-L", href: "/inertial-sensing/type-r/opus-inertial-r-l#specs" }
  - { title: "Technische Daten Type-P / P28-EH", href: "/inertial-sensing/type-p/opus-inertial-p28-eh#specs" }
  - { title: "Technische Daten Type-G", href: "/inertial-sensing/type-g#specs" }
  - { title: "Datenblätter & Downloads", href: "/resources" }
faq:
  - q: "Was ist eine gute Bias-Instabilität für ein MEMS-Gyroskop?"
    a: "Consumer-MEMS-Gyroskope liegen typischerweise bei einigen zehn °/h. Industrielle MEMS-Bauteile erreichen einstellige °/h-Werte; 3 °/h wie bei OPUS R-L, P28-EH und Type-G liegt am oberen Ende dieser Klasse. Taktische Geräte kommen unter 1 °/h."
  - q: "Wie rechne ich Rauschdichte in Angle Random Walk um?"
    a: "Multiplizieren Sie die Rauschdichte in °/s/√Hz mit 60, dann erhalten Sie den ARW in °/√h. Beispiel: 0,005 °/s/√Hz × 60 = 0,3 °/√h. Für Beschleunigungssensoren multiplizieren Sie µg/√Hz mit 9,81 × 10⁻⁶ × 60 und erhalten m/s/√h."
  - q: "Ist Bias-Stabilität dasselbe wie Bias-Fehler?"
    a: "Nein. Die Bias-Instabilität beschreibt, wie stark der Bias während eines Laufs bei konstanter Temperatur wandert. Der Gesamtfehler in der Praxis enthält zusätzlich die Wiederholbarkeit von Einschalten zu Einschalten und die Drift über die Temperatur, die meist größer sind."
  - q: "Was ist der Unterschied zwischen Bandbreite und Ausgaberate?"
    a: "Die Bandbreite ist der Frequenzbereich, auf den der Sensor nach der internen Filterung tatsächlich reagiert. Die Ausgaberate gibt an, wie oft er Ihnen einen Messwert schickt. 1 kHz Ausgabe bei 500 Hz Bandbreite ist in Ordnung; 1 kHz bei 20 Hz Bandbreite wiederholt im Wesentlichen dieselbe Information."
---

Ein IMU-Datenblatt sieht zunächst aus wie eine Wand aus Zahlen mit seltsamen Einheiten: °/h, °/√h, µg/√Hz, %FS. Die meisten davon sind relevant, aber nicht alle für Ihre Anwendung, und einige lassen sich so leicht falsch lesen, dass es richtig Geld kostet. Das hier ist die Erklärung, die wir Ingenieuren geben, die zum ersten Mal Bauteile vergleichen.

Als Beispiele nehmen wir die Gyroskop- und Beschleunigungswerte aus unseren eigenen Datenblättern, weil wir die am besten kennen. Die Methode funktioniert bei jedem Hersteller gleich.

## Zuerst der Messbereich, dann vergessen Sie ihn

Der Messbereich ist die größte Drehrate oder Beschleunigung, die der Sensor erfassen kann, bevor er in die Begrenzung geht. Für unsere EH-Bauteile stehen dort ±4000 °/s und ±50 g, für die R-L ±4000 °/s und ±15 g.

Wählen Sie einen Bereich mit Reserve über dem ungünstigsten Fall Ihrer Plattform, inklusive Vibrationsspitzen und Stößen, nicht nur über der Bewegung, die Sie eigentlich interessiert. Ein Gyroskop, das bei einer harten Landung 20 ms lang begrenzt, verfälscht die Lagelösung deutlich länger als 20 ms.

Danach hören Sie auf, den Messbereich zu optimieren. Mehr Bereich ist nicht gratis: Beim selben Sensor bedeutet eine größere Bereichseinstellung meist gröbere Auflösung und etwas mehr Rauschen. Wenn die Firmware die Wahl lässt (bei uns geht das Gyroskop von ±125 °/s bis ±4000 °/s), stellen Sie ein, was Sie brauchen, nicht das Maximum.

## Bias-Instabilität: die Schlagzeilenzahl

Die **Bias-Instabilität** (oft „In-Run-Bias-Stabilität“ genannt) ist der tiefste Punkt der Allan-Deviation-Kurve des Gyroskops. Sie beschreibt, wie stark der Bias über die Zeit wandert, wenn die Temperatur konstant ist und niemand den Sensor anfasst.

Angegeben wird sie in °/h für Gyroskope und in µg für Beschleunigungssensoren. In unseren Datenblättern stehen 3 °/h für das Gyroskop von R-L, P28-EH und Type-G sowie je nach Modell 16 bis 50 µg für den Beschleunigungssensor.

Was heißt 3 °/h in der Praxis? Würden Sie das Gyroskop völlig ohne Korrektur integrieren, käme durch einen Bias dieser Größe 0,05° Heading-Fehler pro Minute hinzu. In einem AHRS korrigiert das Filter den Großteil davon über Schwerkraft und Magnetometer. Die Zahl sagt also vor allem, wie lange der Sensor überbrücken kann, wenn diese Referenzen fehlen oder unzuverlässig sind.

Zwei Warnungen:

- **Es ist der beste Fall.** Gemessen bei konstanter Temperatur, auf einem ruhigen Tisch, nach dem Aufwärmen. Ihre Plattform ist nichts davon.
- **Es ist nicht der gesamte Bias-Fehler.** Die Wiederholbarkeit von Einschalten zu Einschalten und die Bias-Änderung über die Temperatur sind meist deutlich größer. Stehen sie nicht im Datenblatt, fragen Sie nach. „Temperaturkompensation über den gesamten Arbeitsbereich“ ist eine aussagekräftige Zeile: Der Hersteller hat den Bias über die Temperatur Gerät für Gerät charakterisiert und korrigiert.

Für Beschleunigungssensoren gibt es eine praktische Faustregel: 1 mg Rest-Bias erzeugt bei einer statischen Roll/Pitch-Schätzung etwa 0,06° Neigungsfehler. Eine Bias-Instabilität von 20 µg begrenzt die AHRS-Genauigkeit daher selten. Begrenzend ist der Rest-Bias nach der Kalibrierung und über die Temperatur.

## Rauschdichte und Random Walk sind dasselbe, nur zweimal

Die **Rauschdichte** beschreibt das weiße Rauschen auf jedem Messwert, normiert auf 1 Hz Bandbreite. Einheiten: °/s/√Hz für Gyroskope, µg/√Hz für Beschleunigungssensoren.

Der **Angle Random Walk (ARW)** beschreibt, was dasselbe weiße Rauschen bewirkt, wenn man es zu einem Winkel integriert. Einheit: °/√h. Der **Velocity Random Walk (VRW)** ist das Gegenstück beim Beschleunigungssensor, in m/s/√h.

Beide hängen über eine feste Umrechnung zusammen:

```
ARW [°/√h]   = Rauschdichte [°/s/√Hz] × 60
VRW [m/s/√h] = Rauschdichte [µg/√Hz] × 9,81e-6 × 60
```

Ein Gyroskop mit 0,005 °/s/√Hz Rauschdichte hat also einen ARW von etwa 0,3 °/√h. In unseren Datenblättern finden Sie sowohl 0,005 °/s/√Hz als auch < 0,25 °/√h. Die Werte passen nicht exakt zusammen, und das ist normal. Der ARW wird üblicherweise aus dem Allan-Diagramm bei τ = 1 s abgelesen, die Rauschdichte stammt aus dem Spektrum in einem bestimmten Frequenzband. Beide Messungen gewichten das Rauschen unterschiedlich. Weichen zwei Zahlen im Datenblatt um 20 % ab, liegt das an der Messmethode. Weichen sie um den Faktor 5 ab, sollten Sie nachfragen.

Der ARW wächst mit der Wurzel der Zeit. Bei 0,25 °/√h fügt das Rauschen nach einer Minute reiner Integration etwa 0,03° Winkelunsicherheit hinzu, nach einer Stunde 0,25°. In den meisten AHRS-Anwendungen ist das viel weniger als der Bias-Beitrag, weshalb die Bias-Instabilität die Schlagzeile bekommt.

### Von der Rauschdichte zum Rauschen, das Sie wirklich sehen

Um die Rauschdichte in RMS-Rauschen auf Ihrem Datenstrom umzurechnen, multiplizieren Sie mit der Wurzel der effektiven Rauschbandbreite. Bei einem Tiefpass erster Ordnung beträgt die Rauschbandbreite etwa das 1,57-Fache der Grenzfrequenz.

Beispiel: 0,005 °/s/√Hz mit einem 100-Hz-Filter ergibt 0,005 × √157 ≈ 0,063 °/s RMS. Öffnen Sie das Filter auf 400 Hz, verdoppelt sich der Wert auf etwa 0,125 °/s. Deshalb ist „Bei welcher Filtereinstellung wurde das gemessen?“ bei jedem RMS-Rauschwert eine berechtigte Frage.

## Ein Allan-Deviation-Diagramm lesen

Wenn der Hersteller das Allan-Diagramm mitliefert (oder Sie es mit ein paar Stunden statischer Aufzeichnung selbst messen), lassen sich die meisten Werte direkt ablesen:

1. **Links fällt die Kurve mit Steigung −½.** Das ist weißes Rauschen. Lesen Sie den Wert bei τ = 1 s ab, rechnen Sie von °/s in °/h um (× 3600) und teilen Sie durch 60: Das ist der ARW in °/√h.
2. **Die Kurve flacht zu einem Minimum ab.** Teilen Sie den Minimalwert durch 0,664, dann haben Sie die Bias-Instabilität. Merken Sie sich auch das τ dieses Punkts; es zeigt, ab welcher Zeitskala Mitteln nicht mehr hilft.
3. **Rechts steigt die Kurve mit +½.** Das ist Rate Random Walk, ein langsames Wandern des Bias. Setzt er früh ein, braucht der Sensor häufig externe Korrektur.

Diagramme, die bis ganz rechts glatt aussehen, beruhen meist auf vielen Stunden Aufzeichnung. Kurze Messungen erzeugen verrauschte Enden; interpretieren Sie die letzte Dekade nicht zu stark.

## Nichtlinearität, Bandbreite und Ausgaberate

Die **Nichtlinearität** (%FS) ist die größte Abweichung von einer Ausgleichsgeraden über den Messbereich. Auf dem Papier wirkt sie winzig, bis man sie ausrechnet. 0,01 %FS bei einem ±4000-°/s-Gyroskop sind im ungünstigsten Fall 0,4 °/s. In unseren Beschleunigungsdaten gilt die Nichtlinearität von 0,2 %FS für den Bereich < 25 g, also 0,05 g. Bei hochdynamischen Plattformen sind diese Werte wichtiger als die Bias-Instabilität.

**Abtastrate, Bandbreite und Ausgaberate** sind drei verschiedene Dinge, die ständig verwechselt werden:

- Die *Abtastrate* gibt an, wie schnell der interne ADC arbeitet (2000 Hz bei unseren Gyroskopen und Beschleunigungssensoren).
- Die *Bandbreite* gibt an, wie viel der realen Bewegung die interne Filterung übersteht (500 Hz bei den EH- und G-Bauteilen).
- Die *Ausgaberate (ODR)* gibt an, wie oft Sie über die Schnittstelle einen Wert erhalten (bis zu 1 kHz bei P28-EH und R-L).

Die Bandbreite sollte deutlich über der Bewegung liegen, die Sie sehen müssen, und die ODR mindestens doppelt so hoch sein wie die Bandbreite, die Sie tatsächlich nutzen. Coning- und Sculling-Integrale (oft als Δθ- und ΔV-Ausgaben bezeichnet) helfen hier: Der Sensor integriert mit der hohen internen Rate und liefert Ihnen die aufsummierte Drehung und Geschwindigkeitsänderung mit niedrigerer ODR, ohne dass dazwischen Information verloren geht.

## Die Einheitenfallen

Die meisten Vergleichsfehler, die wir sehen, entstehen durch Einheiten, nicht durch Technik:

- **°/h gegen °/s.** Faktor 3600. Ein Bias von „0,001 °/s“ sind 3,6 °/h und wirken so geschrieben deutlich weniger beeindruckend.
- **µg gegen mg.** Faktor 1000. Beim Vergleich von Beschleunigungssensoren verschiedener Hersteller doppelt prüfen.
- **√Hz gegen √h.** Faktor 60. Manche Hersteller geben ARW in °/√h an, andere die Rauschdichte in °/s/√Hz, und Vergleichstabellen mischen beides gern.
- **Typisch gegen maximal.** Die meisten MEMS-Datenblätter nennen typische Werte. Brauchen Sie für einen Sicherheitsnachweis einen garantierten Wert, fragen Sie nach einem Maximalwert.
- **1σ gegen Spitze.** Rauschwerte sind meist 1σ RMS. Spitze-Spitze ist grob sechsmal größer.

## Kurze Checkliste vor dem Kauf

1. Liegt der Messbereich, inklusive Stößen, sicher über Ihrer ungünstigsten Bewegung?
2. Reicht die Bias-Instabilität für die Zeit, die Sie ohne externe Referenz überbrücken müssen?
3. Wie groß ist der Bias über den gesamten Temperaturbereich, und wird jedes Gerät einzeln kompensiert?
4. Welches RMS-Rauschen sehen Sie bei der Filtereinstellung, die Sie tatsächlich verwenden?
5. Reichen Bandbreite und ODR für Ihre Regelschleife, und gibt es Δθ- / ΔV-Ausgaben?
6. Passen Rauschdichte und ARW grob zusammen (innerhalb von etwa 20 bis 30 %)?
7. Sind die Bedingungen hinter jeder Zahl angegeben: Temperatur, Filtereinstellung, Aufwärmzeit?

Kann ein Datenblatt die meisten dieser Fragen nicht beantworten, ist der Sensor nicht unbedingt schlecht, aber die Charakterisierung bleibt an Ihnen hängen. Unsere Produktdatenblätter, Firmware-Schnittstellendokumente und Entwicklungskit-Handbücher finden Sie auf der [Download-Seite](/de/resources), und unsere Ingenieure gehen jede dieser Zahlen gern mit Ihnen für Ihren Anwendungsfall durch.

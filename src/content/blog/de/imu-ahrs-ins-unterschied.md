---
title: "IMU, AHRS oder INS: Was ist der Unterschied und was brauchen Sie?"
seoTitle: "IMU vs. AHRS vs. INS: Unterschiede erklärt und die richtige Wahl"
description: "IMU, VRU, AHRS und INS verständlich erklärt: Was jedes System ausgibt, wo es driftet und wie Sie den passenden Sensor für Drohne, Roboter oder Fahrzeug wählen."
lang: de
key: imu-ahrs-ins
draft: true
seoSlug: imu-ahrs-ins-unterschied
category: fundamentals
date: 2026-11-18
tags: [IMU, AHRS, INS, GNSS-INS, VRU, Sensorfusion]
cover: ../../../assets/blog/cover-imu-ahrs-ins.jpg
coverAlt: "Eine robuste OPUS-IMU, ein SMD-AHRS-Modul und ein GNSS/INS-Modul nebeneinander, beschriftet mit IMU, AHRS und INS"
links:
  - { title: "Type-P SMD-IMU / AHRS", href: "/inertial-sensing/type-p" }
  - { title: "OPUS-Inertial-R-L robuste IMU / VRU", href: "/inertial-sensing/type-r/opus-inertial-r-l" }
  - { title: "Type-G GNSS-INS", href: "/inertial-sensing/type-g" }
  - { title: "Produktauswahl", href: "/inertial-sensing/product-selector" }
faq:
  - q: "Ist ein AHRS dasselbe wie eine IMU?"
    a: "Nein. Eine IMU misst Drehrate und Beschleunigung (oft auch das Magnetfeld). Ein AHRS verarbeitet diese Messungen in einem Fusionsfilter und gibt Roll, Pitch und Heading aus. Jedes AHRS enthält eine IMU, aber eine IMU allein liefert keine Lage."
  - q: "Funktioniert ein INS ohne GPS?"
    a: "Ja, für begrenzte Zeit. Fällt GNSS aus, rechnet das INS Position und Geschwindigkeit aus den IMU-Daten weiter, der Fehler wächst aber ungefähr mit dem Quadrat der Zeit. Mit MEMS-Sensoren sind das Sekunden bis etwa eine Minute brauchbarer Koppelnavigation, keine Stunden."
  - q: "Was ist eine VRU?"
    a: "Eine Vertical Reference Unit gibt nur Roll und Pitch aus und nutzt dafür die Schwerkraft als Referenz. Sie verwendet kein Magnetometer, liefert also kein absolutes Heading und ist dafür unempfindlich gegenüber magnetischen Störungen."
  - q: "Brauche ich für das Heading ein Magnetometer?"
    a: "Für ein absolutes Heading ohne GNSS in der Regel ja. In der Nähe von Motoren, Stahlstrukturen oder hohen Strömen wird das Magnetometer gestört. Viele Plattformen wechseln deshalb auf ein GNSS-basiertes Heading, sobald sich das Fahrzeug bewegt."
---

Irgendeine Version dieser Frage hören wir fast jede Woche: *„Brauchen wir eine IMU, ein AHRS oder ein INS?“* In Produktlisten werden die Begriffe locker verwendet, und zwei Sensoren mit demselben Etikett können sehr unterschiedliche Aufgaben erfüllen. Hier also die Erklärung, die wir auch unseren Kunden geben, mit den Zahlen, die die Entscheidung tatsächlich bestimmen.

Die Kurzfassung: **Eine IMU misst Bewegung, ein AHRS macht daraus eine Lage, ein INS macht daraus Position und Geschwindigkeit.** Jeder Schritt bringt mehr Rechenaufwand und eine neue Driftquelle mit.

## Was eine IMU tatsächlich misst

Eine inertiale Messeinheit (IMU) enthält ein 3-Achsen-Gyroskop und einen 3-Achsen-Beschleunigungssensor. Viele haben zusätzlich ein 3-Achsen-Magnetometer; dann spricht man von 9-Achsen- oder 9-DOF-IMUs. Manche bringen noch ein Barometer mit.

Ausgegeben wird reine Physik: Drehrate in °/s und spezifische Kraft in g (oder m/s²), mit fester Abtastrate. Eine gute IMU schickt aber keine rohen ADC-Werte. Sie wendet eine Werkskalibrierung für Bias, Skalenfaktor, Achsfehlstellung und Temperatur an und lässt Sie in der Regel Tiefpassfilter einstellen. Unsere R-L zum Beispiel tastet beide Sensoren intern mit 2 kHz ab und gibt kalibrierte Daten mit bis zu 1 kHz aus.

Was eine IMU Ihnen **nicht** sagt: wo oben ist und wo Sie sich befinden. Integrieren Sie das Gyroskop selbst zu Winkeln, wird jeder Bias zu einem Winkelfehler, der linear mit der Zeit wächst. Eine Bias-Stabilität von 3 °/h ist für ein MEMS-Gyroskop sehr gut, unkorrigiert läuft es trotzdem um einige Grad pro Stunde weg.

Eine reine IMU ist die richtige Wahl, wenn Sie bereits ein eigenes Fusionsfilter betreiben (Flight Controller, SLAM-Pipeline, eigener EKF) und dafür saubere, zeitlich synchronisierte Daten mit hoher Rate brauchen.

## VRU: Roll und Pitch, kein Heading

Eine Vertical Reference Unit liegt zwischen IMU und AHRS. Sie fusioniert Gyroskop und Beschleunigungssensor zu Roll und Pitch, wobei die Schwerkraft als langfristige Referenz verhindert, dass das Gyroskop wegdriftet.

Über die Drehung um die Hochachse sagt die Schwerkraft nichts aus, deshalb liefert eine VRU kein absolutes Heading. Dafür braucht sie überhaupt kein Magnetometer, und das ist auf Plattformen voller Motoren und Stahl ein echter Vorteil. Kamera-Gimbals, Antennenstabilisierung und Seegangsmessung auf Schiffen sind typische VRU-Aufgaben.

Der Haken ist lineare Beschleunigung. Ein Fahrzeug, das hart bremst, sieht für einen Beschleunigungssensor ähnlich aus wie eine Neigung. Ein gutes VRU-Filter erkennt solche Phasen und stützt sich bis dahin auf das Gyroskop. Beschleunigt Ihre Plattform lange am Stück, etwa ein Rennwagen in einer langen Kurve, sollten Sie das berücksichtigen.

## AHRS: die vollständige Lage

Ein Attitude and Heading Reference System ergänzt das Magnetometer und ein Fusionsfilter (meist eine Form des Kalman-Filters) und liefert Roll, Pitch **und** Heading. Ausgegeben wird als Euler-Winkel, Quaternion oder Rotationsmatrix.

Für unser P28-EH stehen im Datenblatt 0,4° Pitch/Roll statisch, 0,6° dynamisch und 1° magnetisches Heading, mit bis zu 1 kHz. Das sind typische Werte für ein gut kalibriertes MEMS-AHRS. Das Heading ist fast immer der schwächste der drei Werte, weil es vom Magnetfeld rund um den Sensor abhängt, und das ist selten so sauber wie auf dem Prüftisch.

Ob das Heading eines AHRS in Ihrem Produkt brauchbar ist, entscheiden drei praktische Punkte:

1. **Der Einbauort.** Abstand zu Motormagneten, Stromkabeln und Stahl halten. Schon ein paar Zentimeter machen einen Unterschied.
2. **Kalibrierung im eingebauten Zustand.** Hard-Iron- und Soft-Iron-Kalibrierung gehören in die fertige Baugruppe, nicht auf den Schreibtisch.
3. **Störungsunterdrückung im Filter.** Gute Firmware erlaubt es, die Magnetometerstützung abzuschalten oder schwächer zu gewichten, wenn das Feld nicht plausibel ist.

## INS: Position und Geschwindigkeit

Ein Inertialnavigationssystem integriert die Beschleunigung einmal zur Geschwindigkeit und ein zweites Mal zur Position. Mithilfe der Lagelösung wird dabei alles in ein Navigationssystem gedreht, meist Nord-Ost-Unten (NED).

Genau diese doppelte Integration ist der Grund, warum MEMS-Inertialnavigation Unterstützung braucht. Ein konstanter Beschleunigungsfehler *b* erzeugt einen Positionsfehler von ½·b·t². Ein Restfehler von 1 mg ist schnell erreicht, sobald ein kleiner Neigungsfehler Schwerkraft in die horizontalen Achsen einkoppelt:

| Zeit ohne Stützung | Positionsfehler durch 1 mg |
| --- | --- |
| 10 s | ≈ 0,5 m |
| 30 s | ≈ 4,4 m |
| 60 s | ≈ 17,7 m |
| 120 s | ≈ 71 m |

Deshalb ist praktisch jedes MEMS-basierte INS in Wirklichkeit ein **GNSS/INS**: Der GNSS-Empfänger liefert absolute Position und Geschwindigkeit, der inertiale Teil füllt die Lücken zwischen den Fixes, glättet die Ausgabe und überbrückt kurze Ausfälle. Jeder Sensor deckt die Schwäche des anderen ab. GNSS ist langfristig genau, aber langsam und verrauscht; die Inertialsensorik ist schnell und glatt, driftet aber.

Der Ratenunterschied ist erheblich. Ein typischer GNSS-Empfänger liefert 5 bis 10 Positionen pro Sekunde. Unser Type-G gibt eine integrierte Navigationslösung mit bis zu 250 Hz aus, Lage- und IMU-Daten mit bis zu 500 Hz. Bei einem schnellen Multikopter oder einer gelenkten Plattform zeigt sich das direkt in der Regelgüte.

Ein Detail, das bei GNSS/INS-Aufbauten oft übersehen wird, ist der **Hebelarm**: der Versatz zwischen GNSS-Antenne und Inertialsensor. Sitzt die Antenne 28 cm hinter dem Sensor und das Filter weiß davon nichts, entsteht in jeder Kurve ein Geschwindigkeitswiderspruch, den das Filter irgendwie erklären muss, meist auf Kosten des Headings. Beim Type-G ist das ein einziger Befehl (in diesem Beispiel `$SETLEVERARM,-280,0,0`), und der gehört an den ersten Tag.

## Im direkten Vergleich

| | IMU | VRU | AHRS | INS / GNSS-INS |
| --- | --- | --- | --- | --- |
| Hauptausgaben | Drehrate, Beschleunigung (+ Magnetfeld) | Roll, Pitch | Roll, Pitch, Heading | Lage, Geschwindigkeit, Position |
| Magnetometer nötig | Nein | Nein | Ja, für Heading | Optional (GNSS-Heading in Bewegung) |
| GNSS nötig | Nein | Nein | Nein | Ja, für Langzeitgenauigkeit |
| Was driftet | Alles, was Sie selbst integrieren | Langfristig nichts bei Roll/Pitch | Heading in gestörten Feldern | Position bei GNSS-Ausfall |
| Typischer Einsatz | Eigene Fusion, Flight Controller, SLAM | Gimbals, Stabilisierung, Seegang | Roboter, Handgeräte, AGVs | UAV-Navigation, Lenkung, Fahrzeuge |

## Welches System passt also?

Ein paar Fragen klären die Sache meist schnell:

- **Betreiben Sie bereits ein eigenes Filter?** Dann kaufen Sie die beste IMU, die das Budget hergibt, und stecken die Arbeit in Timing und Kalibrierung. Für ein AHRS zu zahlen, dessen Ausgabe Sie ignorieren, ergibt wenig Sinn.
- **Müssen Sie nur wissen, wo unten ist?** VRU oder ein AHRS mit abgeschaltetem Magnetometer. Damit umgehen Sie eine ganze Klasse von Heading-Problemen.
- **Brauchen Sie Heading und sind meist stationär oder langsam?** AHRS, aber planen Sie den mechanischen Aufbau um das Magnetometer herum.
- **Brauchen Sie Position oder Heading auf einem fahrenden Fahrzeug?** GNSS/INS. Achten Sie auf die Ausgaberate, den Umgang mit Ausfällen und das Protokoll. Natives MAVLink spart bei Autopiloten echte Integrationszeit.
- **Sieht die Plattform hohe Drehraten oder Stöße?** Prüfen Sie die Messbereiche. Ein ±2000-°/s-Gyroskop kann bei harten Flips kleiner Racing-Drohnen und bei allem, was rotiert, in die Begrenzung gehen. Deshalb reichen unsere EH-Varianten bis ±4000 °/s und ±50 g.

Größe und Leistungsaufnahme spielen eine größere Rolle als gedacht. Ein 10 × 10 mm großes SMD-Bauteil mit 50 mW (P20) und eine 17 g leichte GNSS/INS-Box aus Aluminium mit 250 mW (Type-G) können ähnliche Sensorqualität haben und landen trotzdem in völlig unterschiedlichen Produkten.

Wenn Sie noch unsicher sind, schicken Sie uns eine kurze Beschreibung Ihrer Plattform, der Bewegungen, die sie erfährt, und wohin die Ausgabe geht. Wir sagen Ihnen ehrlich, welche Klasse passt, auch wenn es die günstigere ist.

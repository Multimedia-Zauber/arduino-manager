# Arduino Manager

Eigenständige Offline-Webanwendung von Multimedia Zauber für Elektronikkomponenten, Lagerboxen, Projekte und Stücklisten. Für Arduino, Teensy, Raspberry Pi, Sensoren, Widerstände, Kabel und alle weiteren Laborbauteile geeignet. Eigenes, durchsuchbares Inventar ohne Konto oder Cloud.

## Starten / Getting started

1. Lade das Repository oder den Release als ZIP herunter und entpacke ihn.
2. Öffne `index.html` in einem modernen Browser. `core.js`, `app.js` und `styles.css` müssen im selben Verzeichnis bleiben.
3. Lege bei Bedarf zuerst Lagerboxen an, dann Komponenten und Projekte.
4. Sichere regelmässig den Bestand unter **Datensicherung → Sicherung herunterladen**.

Ein lokaler Webserver ist ebenfalls möglich: `python3 -m http.server 8000` im Projektverzeichnis ausführen und `http://localhost:8000` öffnen. Das ist sinnvoll, wenn der Browser lokale Dateispeicherung bei `file://` einschränkt. Für kontinuierliche Speicherung immer dieselbe Browseradresse verwenden.

## Funktionen / Features

| Bereich | Funktionen |
|---|---|
| Übersicht | Arten und Mengen im Bestand, Mindestbestand, offene Projekte, Alerts |
| Komponenten | Name, Kategorie, Teilenummer, Stückbestand, Mindestbestand, Box, Notiz; Suche, Kategorie- und Boxfilter |
| Lagerboxen | Name, Standort/Fach, Notiz, Inhalt; druckbare Etiketten mit Komponentenliste |
| Projekte | Stücklisten, Soll-/Ist-Mengen, Fehlbestand, einmalige Materialentnahme, CSV-Export |
| Verlauf | letzte 2'000 Bestandsänderungen inklusive Datum, delta, neuem Bestand und Grund |
| Datensicherung | vollständiger JSON-Export/-Import; Komponenten-CSV hinzufügen/exportieren; CSV-Vorlage |
| Oberfläche | responsives Design, DE/EN, Hell-/Dunkelmodus |

### Bestand und Projekte

- Mengen sind ganze Stückzahlen zwischen 0 und 1'000'000'000 pro Komponente. Der Mindestbestand ist optional (0 deaktiviert die Warnung).
- **± Bestand:** positive Mengen als Eingang, negative Mengen als Entnahme mit einem Grund erfassen.
- Eine Stückliste reserviert kein Material. Mehrere offene Projekte können deshalb dieselben verfügbaren Teile anzeigen. Erst **Material entnehmen** prüft alle Mengen und bucht sie gemeinsam ab. Eine unvollständige oder schon entnommene Stückliste kann nicht nochmals ausgebucht werden.
- Entnommene Projekte sind schreibgeschützt. Löschen eines Projekts bucht kein Material zurück, sondern lässt den Verlauf bestehen. Eine Rückgabe wird ausdrücklich als neue Bestandsänderung eingetragen.
- Eine Box mit Komponenten oder eine Komponente mit einer Projektverknüpfung kann nicht gelöscht werden, bevor die Verknüpfung entfernt wurde.
- Achtung: Die lokale Verlaufsliste umfasst maximal 2'000 Einträge und ist kein revisionssicheres Audit-System.

### CSV-Import aus Excel / LibreOffice

Als **CSV UTF-8** exportieren. Die Kopfzeile kann englisch oder deutsch sein, beispielsweise:

```csv
name;category;partNumber;quantity;minimum;box;notes
Arduino Nano Every;Boards;ABX00028;1;0;Box A;Beispiel
LED rot;LED;;20;5;Box B;5 mm
```

Alternativ: `Bezeichnung;Kategorie;Teilenummer;Menge;Mindestbestand;Lagerbox;Notizen`.

- Name und Menge sind Pflicht. Andere Spalten sind optional.
- Import fügt neue Komponenten hinzu und erstellt unbekannte Lagerboxen. Er führt keine automatische Zusammenführung nach Namen durch, damit unterschiedliche Bauteile nicht unbemerkt überschrieben werden.
- Ein ungültiger Datensatz bricht den gesamten CSV-Import ab. Kommata, Semikolons und korrekt zitierte Felder werden verarbeitet.
- CSV-Export schützt vor Spreadsheet-Formelauswertung, indem potenzielle Formelinhalte mit einem Apostroph versehen werden. CSV ist kein vollständiges Backup; für exakte Daten inklusive Projekten und Verlauf JSON verwenden.
- Die CSV-Vorlage in der App herunterladen und persönliche Daten nur lokal eintragen. Es werden keine persönlichen Bestandsdaten im Repository mitgeliefert.

## Datenschutz und Grenzen / Privacy and limitations

- Keine externen Laufzeitbibliotheken, keine API, keine Netzwerkzugriffe auf Inventardaten.
- Daten liegen lokal im Browserprofil (localStorage), sind dort aber nicht zusätzlich verschlüsselt. Andere Personen mit dem gleichen Browserprofil können auf den Bestand zugreifen. Verwende dein eigenes Betriebssystemkonto.
- Nur eine Instanz gleichzeitig bearbeiten. Erkannte Änderungen aus einem anderen Tab blockieren weitere Speicherung, bis die Seite neu geladen wurde.
- Browserprofil, Privatmodus, Speicherlimit, Dateipfad und Löschung von Browserdaten können den Zugriff beeinflussen. Bei Speicherfehlern warnt die Anwendung und hält Änderungen nur im Arbeitsspeicher; sofort JSON exportieren.
- JSON-Wiederherstellung ersetzt den vollständigen Bestand nach Bestätigung. CSV-Import ergänzt ihn. Dateiobergrenzen: JSON 25 MiB, CSV 5 MiB; je 10'000 Komponenten, Boxen und Projekte als logisches Maximum, praktisches Browser-Speicherlimit kann deutlich niedriger sein.
- Gedruckte Boxetiketten verwenden den normalen Browserdruckdialog. Papierformat und Skalierung sind dort einstellbar.
- Die Anwendung flasht keine Mikrocontroller und verwaltet keine Arduino-Firmware; sie ist ein Inventar- und Projektmaterialmanager.
- Offline garantiert bei lokal entpackter App; eine gehostete Website braucht Internet für den ersten Aufruf.

## Tests

Keine npm-Abhängigkeiten erforderlich. Node.js 20 oder neuer:

```sh
npm run check
npm test
```

Optionaler Browsertest mit Python 3.12:

```sh
python -m pip install playwright==1.52.0
python -m playwright install chromium
python tests/ui_test.py
```

GitHub Actions testet die Logik und die Browser-Oberfläche auf Ubuntu 24.04.

## Version

1.0.0 – erste eigenständige Veröffentlichung.

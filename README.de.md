# Balcony Solar Card Overengineered

[English](README.md) | **Deutsch**

Eine Dashboard-Karte für Home Assistant, die den aktuellen Energiefluss eines Balkonkraftwerks zeigt: Solarmodule, Akkus, Wechselrichter, Netz und Haus. Sie entstand für einen EcoFlow PowerStream, einen Delta 2 Max und zwei Growatt Noah 2000 und funktioniert auch mit einem Zendure SolarFlow, einem APsystems EZ1-M, einem EcoFlow Stream und vielen anderen.

**Auch ungewöhnliche und komplexe Anlagen sind möglich:** Module oder ein Akku an jedem Solareingang, ein zweiter Akku am Batterieanschluss, bis zu vier Akkupacks, ein Akku mit eingebautem Wechselrichter und bis zu 15 Verbraucher. Du legst fest, wie alles verbunden ist, und die Karte zeichnet es.

![Die Karte im hellen und dunklen Design, mit Beispieldaten und allen optionalen Teilen](images/screenshot-de.png)

**Eine übliche Anlage: PowerStream mit einem Delta 2 Max und 2+2 Modulen.** An jedem Solareingang des PowerStream hängt ein Modul, zwei Module hängen am Delta 2 Max:

```text
1 Modul  ─────────────────► PowerStream (Solareingang 1)    ─┐
1 Modul  ─────────────────► PowerStream (Solareingang 2)    ─┼─► Haus
2 Module ─► Delta 2 Max ◄─► PowerStream (Batterieanschluss) ─┘
```

```yaml
type: custom:balcony-solar-card-overengineered
solar_2_source: panels # ein Modul statt eines Akkus an Solareingang 2
show_pictures: true
show_totals: false # entferne diese Zeile, sobald du Energiesensoren einträgst, z. B. einer smarten Steckdose
inverter_solar_1: sensor.power_stream_solar_1_watts
inverter_solar_2: sensor.power_stream_solar_2_watts
inverter_battery: sensor.power_stream_battery_input_watts
inverter_output: sensor.power_stream_inverter_output_watts
port_level: sensor.delta_2_max_battery_level
port_solar_1: sensor.delta_2_max_solar_1_in_power
port_solar_2: sensor.delta_2_max_solar_2_in_power
port_in: sensor.delta_2_max_total_in_power
port_out: sensor.delta_2_max_total_out_power
grid_power: sensor.DEIN_STROMZAEHLER_LEISTUNG
```

![Die übliche Anlage am Tag und in der Nacht, mit Beispieldaten](images/screenshot-regular-de.png)

Die Entitäten heißen mit der EcoFlow-Integration meist so; deine können abweichen. Teilen sich zwei Module einen Eingang, setze `solar_1_panels: 2`. Weitere Sensoren stehen unter [Konfiguration](#konfiguration).

So ist die Anlage standardmäßig verkabelt (du kannst [Module und Solareingänge ändern](#solarmodule-und-solareingänge)):

```text
1 Modul  ─────────────────► PowerStream (Solareingang 1)    ─┐
3 Module ─► 2x Noah 2000 ─► PowerStream (Solareingang 2)    ─┼─► Haus (smarte Steckdose)
2 Module ─► Delta 2 Max ◄─► PowerStream (Batterieanschluss) ─┘
```

Die Karte zeigt:

- die Leistung jeder Modulgruppe und die Richtung jedes Energieflusses
- den Akku des Delta 2 Max: Ladestand gesamt, Hauptgerät, Zusatzakku, Temperatur und Restzeit, mit einer Markierung an der Entladegrenze
- die Noah-Akkus: Ladestand gesamt, jeder einzelne Akku, Temperatur und Lade- oder Entladeleistung (sobald du die Noah-Entitäten eingetragen hast)
- die von einer smarten Steckdose (z. B. Shelly Plug) gemessene Energie von heute, diesem Monat und diesem Jahr
- die Leistung, die du aus dem Netz beziehst oder einspeist; beim Einspeisen läuft die Linie vom Haus zum Netz, in einer eigenen Farbe
- den aktuellen Hausverbrauch, berechnet aus Netzleistung plus Ausgangsleistung des PowerStream oder aus deinem eigenen Sensor (`home_power`)
- die am PowerStream eingestellte Leistung (auf Wunsch mit Regler)
- die aktuelle Leistung aller Module zusammen (optional)
- die Solarenergie aller Module von heute (optional)
- die in allen Akkus gespeicherte Energie (optional)
- eine Auswahl der Versorgungspriorität (optional)
- eine Warnung, wenn ein Gerät offline ist oder ein Akku seine Entladegrenze erreicht
- den Anteil des heutigen Hausverbrauchs, der nicht aus dem Netz kam (optional)
- die Energie, die du heute aus dem Netz bezogen und eingespeist hast, und ein Diagramm von heute (optional)
- die letzten 7 Tage als Balken mit Solarenergie, Netzbezug und Einspeisung (optional)
- den Gesundheitszustand oder die Ladezyklen der Akkus (sobald du ihre Sensoren eingetragen hast)

Ein Klick auf ein Feld öffnet den Verlauf der Entität. Der Hausverbrauch braucht dafür einen eigenen Sensor, siehe [Hausverbrauch](#hausverbrauch).

## Installation

### HACS

HACS installiert von GitHub. Die Dateien müssen deshalb in einem öffentlichen GitHub-Repository mit einer Beschreibung liegen.

[![Öffne deine Home-Assistant-Instanz und füge dieses Repository zu HACS hinzu](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=stefan6682&repository=ha-balcony-solar-card-overengineered&category=plugin)

Der Button öffnet HACS in deinem Home Assistant mit diesem Repository, bereit zum Herunterladen. Sonst füge es von Hand hinzu:

1. Öffne in HACS das Drei-Punkte-Menü und wähle **Benutzerdefinierte Repositories**.
2. Gib die Adresse des Repositorys ein, wähle den Typ **Dashboard** und füge es hinzu.
3. Suche in HACS nach **Balcony Solar Card Overengineered** und lade die Karte herunter.
4. Lade den Browser neu.

Wenn du deine Dashboards im YAML-Modus verwaltest, trage die Ressource selbst ein:

```yaml
lovelace:
  resources:
    - url: /hacsfiles/ha-balcony-solar-card-overengineered/balcony-solar-card-overengineered.js
      type: module
```

### Manuell

1. Kopiere `balcony-solar-card-overengineered.js` nach `/config/www/`. Wenn du den Ordner `www` neu anlegen musstest, starte Home Assistant neu.
2. Öffne **Einstellungen → Dashboards → Drei-Punkte-Menü → Ressourcen**. Falls „Ressourcen“ fehlt, schalte in deinem Benutzerprofil den erweiterten Modus ein.
3. Füge `/local/balcony-solar-card-overengineered.js?v=1` als **JavaScript-Modul** hinzu.
4. Lade den Browser neu. Wenn du die Datei später ersetzt, erhöhe die Zahl hinter `v=`.

## Konfiguration

Bearbeite das Dashboard, wähle **Karte hinzufügen** und suche nach **Balcony Solar Card**. Alles lässt sich im visuellen Editor einstellen.

Der Editor hat drei Reiter: **Geräte** (die Verschaltung, die Sensoren und die Verbraucher), **Anzeige** (Darstellung, Summen, Diagramme, Farben und Bilder) und **Verhalten** (Bedienelemente, Aktionen beim Tippen, Warnungen und bewegte Punkte). Oben unter **Geräte** zeigt er, wie mit den aktuellen Einstellungen alles verbunden ist, zum Beispiel „3 Module → 2× Noah 2000“.

Alle Entitäten sind anfangs leer. Für den PowerStream und den Delta 2 Max mit der EcoFlow-Integration heißen sie meist so (ersetze die Namen in Großbuchstaben durch deine):

```yaml
type: custom:balcony-solar-card-overengineered
inverter_status: sensor.power_stream_status
inverter_solar_1: sensor.power_stream_solar_1_watts
inverter_solar_2: sensor.power_stream_solar_2_watts
inverter_battery: sensor.power_stream_battery_input_watts
inverter_output: sensor.power_stream_inverter_output_watts
inverter_load: number.power_stream_custom_load_power_settings
inverter_mode: select.power_stream_power_supply_mode
inverter_min_level: number.power_stream_min_discharge_level
port_status: sensor.delta_2_max_status
port_level: sensor.delta_2_max_battery_level
port_main_level: sensor.delta_2_max_main_battery_level
port_extra_level: sensor.delta_2_max_slave_1_battery_level
port_temperature: sensor.delta_2_max_battery_temperature
port_solar_1: sensor.delta_2_max_solar_1_in_power
port_solar_2: sensor.delta_2_max_solar_2_in_power
port_in: sensor.delta_2_max_total_in_power
port_out: sensor.delta_2_max_total_out_power
port_charge_time: sensor.delta_2_max_charge_remaining_time
port_discharge_time: sensor.delta_2_max_discharge_remaining_time
energy_today: sensor.DEIN_SHELLY_ENERGIE_HEUTE
energy_month: sensor.DEIN_SHELLY_ENERGIE_MONAT
energy_year: sensor.DEIN_SHELLY_ENERGIE_JAHR
grid_power: sensor.DEIN_STROMZAEHLER_LEISTUNG
```

Dazu die Noah-Entitäten und die aktuelle Leistung der Steckdose (ersetze `SERIAL` durch die Seriennummer deines Noah in Kleinbuchstaben und den Shelly-Namen durch deinen):

```yaml
type: custom:balcony-solar-card-overengineered
battery_solar: sensor.SERIAL_solar_power
battery_energy_today: sensor.SERIAL_generation_today
battery_level: sensor.SERIAL_soc
battery_level_1: sensor.SERIAL_bat0_soc
battery_level_2: sensor.SERIAL_bat1_soc
battery_min_level: number.SERIAL_discharge_limit
battery_temperature: sensor.SERIAL_bat0_temperature
battery_charge: sensor.SERIAL_charging_power
battery_discharge: sensor.SERIAL_discharge_power
battery_status: binary_sensor.SERIAL_connectivity
plug_power: sensor.DEINE_SHELLY_LEISTUNG
```

### Beispielkonfigurationen

![Die kurze Ansicht mit einem Zendure SolarFlow 2000 und einem APsystems EZ1-M sowie mit einem EcoFlow Stream 5000 mit eingebautem Wechselrichter, mit Beispieldaten](images/screenshot-short-de.png)

**EcoFlow PowerStream mit Delta 2 Max und Noah 2000** (die Standard-Verschaltung): beide Blöcke oben zusammen.

**Zendure SolarFlow 2000 mit 4 Akkupacks und ein APsystems EZ1-M** (links im Bild): Die Module hängen am SolarFlow, der SolarFlow speist Solareingang 1 des Wechselrichters, und eine smarte Steckdose (z. B. Shelly Plug) misst, was ins Haus geht.

```yaml
type: custom:balcony-solar-card-overengineered
title: SolarFlow
short_view: true
consumers_right: true
show_pictures: true
show_solar_total: true
show_solar_energy: true
show_capacity: true
inverter: ez1
solar_1_source: battery
solar_2_source: none
port_model: none
inverter_solar_1: sensor.solarflow_output_home_power
battery_model: zendure
battery_panels: 4
battery_solar: sensor.solarflow_solar_input_power
battery_level: sensor.solarflow_electric_level
battery_level_1: sensor.solarflow_batterie_1_soclevel
battery_level_2: sensor.solarflow_batterie_2_soclevel
battery_level_3: sensor.solarflow_batterie_3_soclevel
battery_level_4: sensor.solarflow_batterie_4_soclevel
battery_temperature: sensor.solarflow_batterie_1_maxtemp
battery_charge: sensor.solarflow_pack_input_power
battery_discharge: sensor.solarflow_output_pack_power
plug_power: sensor.DEINE_SHELLY_LEISTUNG
energy_today: sensor.DEIN_SHELLY_ENERGIE_HEUTE
energy_month: sensor.DEIN_SHELLY_ENERGIE_MONAT
energy_year: sensor.DEIN_SHELLY_ENERGIE_JAHR
grid_power: sensor.DEIN_STROMZAEHLER_LEISTUNG
```

Jeder Pack zählt mit 2 kWh (`battery_size`). Für andere Packs trage `battery_capacity_1` bis `battery_capacity_4` ein.

**Ein Akku mit eingebautem Wechselrichter**, etwa der EcoFlow Stream 5000 oder der Zendure SolarFlow 2400 Pro (rechts im Bild): Es gibt kein eigenes Wechselrichter-Feld und keinen Batterieanschluss.

```yaml
type: custom:balcony-solar-card-overengineered
title: Stream 5000
short_view: true
show_pictures: true
show_solar_total: true
show_solar_energy: true
show_self_sufficiency: true
inverter: integrated
solar_2_source: none
battery_model: stream_5000
battery_panels: 4
battery_capacity_1: 5
battery_solar: sensor.DEINE_SOLARLEISTUNG
battery_level: sensor.DEIN_LADESTAND
battery_charge: sensor.DEINE_LADELEISTUNG
battery_discharge: sensor.DEINE_ENTLADELEISTUNG
plug_power: sensor.DEINE_AUSGANGSLEISTUNG
energy_today: sensor.DEINE_AUSGANGSENERGIE_HEUTE
grid_power: sensor.DEIN_STROMZAEHLER_LEISTUNG
```

Für den SolarFlow 2400 Pro nimm `battery_model: zendure_2400`.

### Sprache

Die Karte und ihr visueller Editor sind auf Deutsch, Englisch, Französisch, Niederländisch und Italienisch verfügbar. Sie verwenden die Sprache deines Home-Assistant-Profils; bei allen anderen Sprachen erscheint Englisch. Namen, die du selbst einträgst, werden nicht übersetzt.

Zahlen erscheinen im **Zahlenformat**, das in deinem Home-Assistant-Profil eingestellt ist.

### Optionen

| Option | Standard | Bedeutung |
| --- | --- | --- |
| `title` | `Solar` | Titel der Karte. Ist er leer, steht oben nur der Status |
| `show_diagram` | `true` | `false` blendet das Energiefluss-Diagramm aus; die Karte zeigt nur die Diagramme, die Summen und die Regler |
| `widescreen` | `false` | Layout von links nach rechts für einen doppelt breiten Abschnitt |
| `short_view` | `false` | Kurze Ansicht mit weniger Höhe: kleine Bilder (bei Modulen links neben dem Wert), Akkubalken neben dem Akku, wenn am Batterieanschluss nichts ist, sonst zu zweit in einer Reihe, kürzere Linien und alle Summen in einer Reihe (bei schmalen Karten in zwei). Nicht mit `widescreen` |
| `short_view_below` | `0` | Wechselt in die kurze Ansicht, solange die Karte schmaler als so viele Pixel ist, zum Beispiel `450` für Handys. `0` schaltet es aus. Nicht mit `widescreen` auf breiten Bildschirmen |
| `totals_rows` | `auto` | Summen in `one` (einer) oder `two` (zwei) Reihen; `auto` nimmt eine Reihe in der kurzen Ansicht und im Breitbild, sonst zwei |
| `show_pictures` | `false` | Zeichnungen der Solarmodule, Geräte, des Netzes und des Hauses anzeigen |
| `show_power_slider` | `false` | Regler für die Leistung ins Haus anzeigen; eine Automation, die denselben Wert setzt, überschreibt ihn |
| `show_priority` | `false` | Auswahl der Priorität anzeigen |
| `show_solar_total` | `false` | Aktuelle Leistung aller Module zusammen anzeigen; für die Module am Akku ist `battery_solar` nötig |
| `show_solar_energy` | `false` | Solarenergie aller Module von heute in kWh anzeigen |
| `show_capacity` | `false` | In allen Akkus gespeicherte Energie anzeigen |
| `show_self_sufficiency` | `false` | Anteil des heutigen Hausverbrauchs anzeigen, der nicht aus dem Netz kam; siehe [Autarkie](#autarkie) |
| `show_grid_energy` | `false` | Heute aus dem Netz bezogene Energie anzeigen |
| `show_feed_in` | `false` | Heute eingespeiste Energie anzeigen |
| `show_totals` | `true` | `false` blendet die Summen unten aus, dann zeigt die Karte nur Diagramm, Diagramme und Bedienelemente |
| `show_runtime` | `false` | Anzeigen, wann die Akkus voll sind oder ihre Entladegrenze erreichen; siehe [Akkus](#akkus) |
| `solar_tap_action`, `battery_tap_action`, `port_tap_action`, `inverter_tap_action`, `home_tap_action`, `grid_tap_action` | leer | Was ein Tippen auf eine Box tut; siehe [Aktionen beim Tippen](#aktionen-beim-tippen) |
| `show_chart` | `false` | Ein Diagramm von heute anzeigen; siehe [Diagramm](#diagramm) |
| `chart_battery` | `false` | Auch die Leistung der Akkus im Diagramm anzeigen |
| `chart_collapsed` | `false` | Das Tagesdiagramm beginnt eingeklappt; ein Klick auf seinen Titel öffnet es |
| `show_week` | `false` | Die letzten 7 Tage anzeigen; siehe [Wochenansicht](#wochenansicht) |
| `week_days` | `7` | `7` oder `30` Tage oder `12` Monate im Balkendiagramm zu Beginn; die Knöpfe darüber schalten um |
| `week_collapsed` | `false` | Das Balkendiagramm beginnt eingeklappt; ein Klick auf seinen Titel öffnet es |
| `charts_foldable` | `true` | `false` schaltet das Einklappen der Diagramme per Klick auf den Titel aus; in der Diagramm-Karte ist der Standard `false` |
| `charts_foldable` | `true` | `false` schaltet das Einklappen der Diagramme per Klick auf den Titel aus; in der Diagramm-Karte ist der Standard `false` |
| `week_output` | `false` | Auch den Ausgang des Wechselrichters im Balkendiagramm zeigen, aus der täglichen oder monatlichen Änderung von `energy_year` |
| `compact_header` | `false` | Titel, aktuelle Solarleistung und Status in einer Zeile, mit kleinerem Titel |
| `show_warnings` | `true` | Geräte, die Aufmerksamkeit brauchen, rot umranden; siehe [Warnungen](#warnungen) |
| `stale_minutes` | `0` | Auch warnen, wenn kein Sensor eines Geräts so viele Minuten lang etwas gemeldet hat; `0` schaltet das aus |
| `battery_size` | `2` | Kapazität je Akku in kWh, für alle Akkus ohne eigene Kapazität |
| `battery_capacity_1` … `_4` | leer | Kapazität jedes Akkus an den Solareingängen in kWh |
| `port_capacity_main`, `port_capacity_extra` | leer | Kapazität des Hauptgeräts und des Zusatzakkus am Batterieanschluss in kWh |
| `min_flow` | `5` | Leistungen unter diesem Wert in Watt gelten als Standby |
| `animation` | `normal` | Geschwindigkeit der bewegten Punkte: `slow`, `normal`, `fast` oder `off` (die Punkte stehen still) |
| `animation_full_power` | `1000` | Leistung in Watt, ab der die Punkte am schnellsten laufen; kleinere Leistungen laufen langsamer |

Die Gesamtkapazität gewichtet jeden Ladestand mit der Kapazität des Akkus. Hat ein Akku nur einen Gesamt-Ladestand, zählt die Kapazität aller seiner Einheiten, zum Beispiel `battery_capacity_1` und `battery_capacity_2` bei 2× Noah.

Bis Version 1.24.0 begannen die Optionen des Akkus an den Solareingängen mit `noah_` (`noah_battery` heißt jetzt `battery_model`, `picture_noah` heißt `picture_battery`, und der Eingangswert `noah` heißt `battery`). Bis Version 1.25.0 begannen die Optionen des Akkus am Batterieanschluss mit `delta_` (`delta_battery` heißt jetzt `port_model`, `picture_delta` heißt `picture_port`). Die alten Namen funktionieren weiter; der Editor speichert die neuen. Bis Version 2.16.1 begannen die Optionen des Wechselrichters mit `ps_` (`picture_powerstream` heißt jetzt `picture_inverter`). Diese alten Namen funktionieren nicht mehr: Benenne sie in deinem YAML in `inverter_…` um oder trage die Sensoren im Editor neu ein. Bis Version 2.19.0 hieß `plug_power` noch `shelly_power`; benenne es ebenfalls um, denn der alte Name funktioniert nicht mehr.

### Solarmodule und Solareingänge

Lege fest, wie viele Module du hast und was an den beiden Solareingängen des PowerStream angeschlossen ist:

| Option | Standard | Bedeutung |
| --- | --- | --- |
| `solar_1_source` | `panels` | Angeschlossen an Solareingang 1: `panels` (Module), `battery` (Akku) oder `none` (nichts) |
| `solar_1_panels` | `1` | Anzahl der Module an Solareingang 1, nur bei `panels` |
| `solar_2_source` | `battery` | Angeschlossen an Solareingang 2: `panels`, `battery` oder `none` |
| `solar_2_panels` | `1` | Anzahl der Module an Solareingang 2, nur bei `panels` |
| `battery_panels` | `3` | Anzahl der Module am Akku an den Solareingängen; `0` blendet sie aus |
| `port_panels` | `2` | Anzahl der Module am Delta 2 Max; `0` blendet sie aus |

Beide Eingänge können am selben Akku angeschlossen sein. Die Karte zeichnet dann zwei Linien, jede mit ihrer eigenen Leistung:

```yaml
solar_1_source: battery
solar_2_source: battery
battery_panels: 4
```

Steht kein Eingang auf `battery`, wird der Akku an den Solareingängen ausgeblendet und in keiner Summe mitgezählt. Der Delta 2 Max ist immer am Batterieanschluss; `port_model: none` entfernt ihn samt seinen Modulen.

Zeige auf eine Box mit Modulen, um Spannung, Strom und Temperatur ihrer Solareingänge zu sehen, zum Beispiel **Solareingang 1: 312 W · 38,2 V · 8,17 A · 31 °C**. Trage die Sensoren ein, die du hast; jeder davon darf fehlen, und ein Strom in mA wird in A angezeigt:

```yaml
inverter_solar_1_volts: sensor.power_stream_solar_1_op_potential
inverter_solar_1_amps: sensor.power_stream_solar_1_current
inverter_solar_1_temperature: sensor.power_stream_solar_1_temperature
port_solar_1_volts: sensor.delta_2_max_solar_1_in_volts
port_solar_1_amps: sensor.delta_2_max_solar_1_in_amps
```

Für `inverter_solar_2_…` und `port_solar_2_…` gilt dasselbe. Die Eingänge des PowerStream zeigen sie nur, solange Module daran hängen, kein Akku.

### Wechselrichter

Wähle einen anderen Wechselrichter, wenn du keinen PowerStream hast:

| `inverter` | Wechselrichter |
| --- | --- |
| `powerstream` | EcoFlow PowerStream (Standard) |
| `ez1` | APsystems EZ1-M |
| `hoymiles` | Hoymiles HMS-800W-2T |
| `deye` | Deye SUN-M80G4 |
| `growatt_neo` | Growatt NEO 800M-X |
| `tsun` | TSUN TSOL-MS800 |
| `generic_inverter` | Anderer Wechselrichter |
| `integrated` | Im Akku eingebaut: kein eigenes Wechselrichter-Feld, die Linie geht vom Akku direkt zum Haus. Alle Module hängen am Akku (`battery_panels`), am Batterieanschluss ist nichts. Die Leistung ins Haus kommt aus `inverter_output` oder `plug_power` |

Mit `inverter_name` gibst du ihm einen eigenen Namen. Bei allen Wechselrichtern außer dem PowerStream sind die Sensoren `inverter_…` leer. Trage die ein, die du hast:

```yaml
inverter: ez1
port_model: none # der EZ1-M hat keinen Batterieanschluss
inverter_solar_1: sensor.DEINE_LEISTUNG_EINGANG_1
inverter_solar_2: sensor.DEINE_LEISTUNG_EINGANG_2
inverter_output: sensor.DEINE_GESAMTLEISTUNG
inverter_load: number.DEINE_MAXIMALE_LEISTUNG # optional
```

Der Regler braucht `inverter_load`, die Auswahl der Priorität braucht `inverter_mode`.

### Akkus

Wähle für jeden Akku Bild und Name:

```yaml
battery_model: generic # Akku an den Solareingängen
battery_name: Mein Akku # optional
port_model: delta # Akku am Batterieanschluss
```

| `battery_model`, `port_model` | Akku |
| --- | --- |
| `noah_1` | 1× Growatt Noah 2000 |
| `noah` | 2× Growatt Noah 2000 (Standard für `battery_model`) |
| `noah_3` | 3× Growatt Noah 2000 |
| `delta` | EcoFlow Delta 2 Max (Standard für `port_model`) |
| `zendure` | Zendure SolarFlow 2000 |
| `anker` | Anker SOLIX Solarbank |
| `b2500` | Marstek B2500 |
| `venus` | Marstek Venus |
| `stream` | EcoFlow Stream Ultra |
| `stream_5000` | EcoFlow Stream 5000 (Wechselrichter eingebaut) |
| `zendure_2400` | Zendure SolarFlow 2400 Pro (Wechselrichter eingebaut) |
| `delta_pro` | EcoFlow Delta Pro |
| `rack` | Rack-Akku (LiFePO4) |
| `generic` | Anderer Akku |
| `none` | Kein Akku am Batterieanschluss (nur für `port_model`) |

Die Auswahl ändert nur Bild und Name. Trage für einen anderen Akku auch seine Sensoren in den Optionen `battery_…` oder `port_…` ein. Das Bild erscheint nur mit `show_pictures: true`.

`show_runtime: true` zeigt, wie lange ein Akku braucht, bis er voll ist oder seine Entladegrenze erreicht, zum Beispiel **730 W · Voll in 1 h 25 min** oder **300 W · 3 h 20 min übrig**. Ein Akku, der diese Zeit selbst meldet, wie die Delta 2 Max mit `port_charge_time` und `port_discharge_time`, behält seine eigene Zeit. Für die anderen berechnet die Karte sie aus Ladestand, Kapazität (`battery_capacity_…`, `port_capacity_…` oder `battery_size`), Entladegrenze und Lade- oder Entladeleistung. Der Akku an den Solareingängen braucht dafür `battery_charge` und `battery_discharge`, der am Batterieanschluss `port_in` und `port_out`.

Manche Akkus, etwa der Growatt Noah 2000, heizen sich bei Kälte selbst. Trage für `battery_heating` (oder `port_heating`) den Binärsensor ein, der an ist, solange er heizt, zum Beispiel `binary_sensor.SERIAL_heating`. Solange er heizt, steht unter dem Ladestand **Heizt** statt Laden oder Entladen, und über dem Bild des Akkus steigen Wärmewellen auf.

### Breitbild

![Das Breitbild-Layout, mit Beispieldaten](images/screenshot-wide-de.png)

1. Bearbeite das Dashboard, dann den Abschnitt, und stelle seine Breite auf 2 Spalten.
2. Schalte in der Karte **Breitbild-Layout** ein oder setze `widescreen: true`.
3. Falls du die Größe der Karte schon einmal geändert hast, stelle sie im Reiter **Layout** der Karte auf volle Breite.

Für dieses Layout braucht die Karte mindestens 640 Pixel. Auf Handys und in normalen Abschnitten erscheint das normale Layout, ebenso in der kleinen Vorschau des Karteneditors.

### Verbraucher

Du kannst bis zu 15 Verbraucher hinzufügen, zum Beispiel ein Elektroauto oder einen Kühlschrank. Sie werden mit einer Linie vom Haus dargestellt. Ein Verbraucher wird verwendet, sobald du seinen Leistungssensor auswählst:

```yaml
consumer_power: sensor.DEINE_WALLBOX_LEISTUNG
consumer_picture: car
consumer_name: Mein Auto # optional
consumer_2_power: sensor.DEINE_WAERMEPUMPE_LEISTUNG
consumer_2_picture: heat_pump
```

Die weiteren folgen demselben Muster, von `consumer_3_…` bis `consumer_15_…`.

Die Karte zeigt die gemeinsame Leistung aller Verbraucher und die drei, die gerade am meisten verbrauchen. Ein Klick auf einen Verbraucher öffnet seinen Verlauf. Zeigst du mit der Maus auf das Feld, erscheint die Liste aller Verbraucher. Verbraucher ohne Wert werden in der Summe nicht mitgezählt.

![Alle Bilder der Verbraucher im hellen und dunklen Design](images/consumers.png)

| `consumer_picture` | Bild |
| --- | --- |
| `car` | Elektroauto |
| `wallbox` | Wallbox |
| `e_bike` | E-Bike |
| `heating` | Heizung |
| `heat_pump` | Wärmepumpe |
| `boiler` | Warmwasser |
| `air_conditioner` | Klimaanlage |
| `washing_machine` | Waschmaschine |
| `dryer` | Trockner |
| `dishwasher` | Geschirrspüler |
| `oven` | Backofen |
| `coffee_machine` | Kaffeemaschine |
| `freezer` | Gefriertruhe |
| `fridge` | Kühlschrank |
| `sauna` | Sauna |
| `pool_pump` | Poolpumpe |
| `aquarium` | Aquarium |
| `tv` | Fernseher |
| `printer_3d` | 3D-Drucker, offener Rahmen |
| `prusa_core_one` | Prusa CORE One+, 3D-Drucker mit Gehäuse |
| `network_switch` | Netzwerk-Switch |
| `router` | Router |
| `pc` | PC |
| `server` | Server oder NAS |
| `light` | Glühbirne |
| `lamp` | Stehlampe |
| `other` | Stecker, für alles andere (Standard) |

Das Bild erscheint nur mit `show_pictures: true`. Verbraucher gelten als Teil des Hausverbrauchs, ihre Leistung wird also nicht dazugezählt.

Im normalen Layout stehen die Verbraucher mit dem höchsten Verbrauch unter dem Hausverbrauch, drei in einer Reihe. `top_consumers` legt fest, wie viele es sind, von 1 bis 9 (Standard 3). Mit `consumers_right: true` stehen stattdessen die drei höchsten als Liste rechts daneben. Das passt am besten, wenn am Batterieanschluss nichts angeschlossen ist. Im Breitbild-Layout stehen sie über dem Hausverbrauch, und `top_consumers` gilt dort auch, bis 6: die ersten drei in einer Spalte, der vierte bis sechste in einer zweiten Spalte rechts daneben.

Die Verbraucher sind nach ihrer Leistung sortiert, der größte zuerst. `consumers_fixed_order: true` lässt sie in der Reihenfolge, in der du sie eingerichtet hast, damit sie nicht umherspringen. `consumers_idle_below: 10` blendet Verbraucher unter 10 W aus, sodass die aktiven nachrücken und die Box kleiner wird; in der Summe und in der Liste beim Zeigen auf die Box zählen sie weiter. Ein Verbraucher bleibt immer, und ein Sensor ohne Wert bleibt sichtbar.

`show_consumer_share: true` fügt unter jedem Verbraucher einen dünnen Balken mit seinem Anteil am Hausverbrauch hinzu; die Liste, die beim Zeigen auf das Feld erscheint, nennt die Prozente.

#### Nicht erfasster Verbrauch

`show_untracked: true` fügt einen weiteren Verbraucher hinzu für alles, was deine Verbraucher nicht abdecken. Er zeigt den Hausverbrauch minus die Leistung aller Verbraucher. Die Summe unter **Verbraucher** entfällt dann, weil sie dem Hausverbrauch entspräche. Den Namen änderst du mit `untracked_name`.

`untracked_in_header: true` zeigt den nicht erfassten Verbrauch oben bei **Verbraucher**, wo sonst ihre Summe stünde, als Haus mit Fragezeichen und Wert statt als Verbraucher in der Liste. Zeigst du auf die Box, erscheint sein Name. Im Breitbild wird die Box dafür etwas breiter. Mit `consumers_right: true` hat die schmale Liste dafür keinen Platz, dort bleibt er in der Liste.

Dafür ist mindestens ein Verbraucher nötig. Einen Verlauf gibt es nicht, weil die Karte den Wert selbst berechnet.

### Bilder

`show_pictures: true` zeigt einfache Zeichnungen der Solarmodule, der Geräte, des Netzes und deines Hauses. Die Zeichnungen sind Teil der Karte, du musst also keine Dateien kopieren.

Wenn du für ein Gerät lieber ein eigenes Bild verwendest, kopiere es nach `/config/www/` und trage seine Adresse ein. Jedes Bild ist optional:

```yaml
picture_battery: /local/noah.png
picture_port: /local/delta.png
picture_inverter: /local/powerstream.png
```

Am besten sehen PNG-Dateien mit transparentem Hintergrund aus. Ein Bild, das sich nicht laden lässt, wird weggelassen.

### Farben

Die Karte verwendet die Farben deines Designs und Hellgrün für das Haus. Eigene Farben wählst du im Editor unter **Anzeige → Farben**, oder du trägst eine CSS-Farbe oder `[Rot, Grün, Blau]` ein:

```yaml
solar_color: "#ffb300"
battery_color: [77, 182, 172]
home_color: dodgerblue
```

| Option | Verwendet für | Farbe des Designs ohne sie |
| --- | --- | --- |
| `solar_color` | Linien von den Modulen | `--energy-solar-color` |
| `battery_color` | Linien von den Akkus und die Akku-Balken | `--energy-battery-out-color` |
| `home_color` | Linien zum Haus und zu den Verbrauchern, der Regler | Hellgrün `#7cb342` |
| `grid_color` | Linie vom Netz | `--energy-grid-consumption-color` |
| `export_color` | Linie zum Netz beim Einspeisen | `--energy-grid-return-color` |
| `warning_color` | Warnungen und Akkus an der Entladegrenze | `--error-color` |

### Warnungen

Der Status oben nennt jedes Gerät, das Aufmerksamkeit braucht, zum Beispiel „Delta 2 Max leer“, und sein Feld bekommt einen roten Rand:

| Status | Wann |
| --- | --- |
| offline | Seine Status-Entität (`inverter_status`, `port_status` oder `battery_status`) ist nicht online |
| leer | Einer seiner Ladestände ist an oder unter der Entladegrenze: `inverter_min_level` für den Akku am Batterieanschluss, `battery_min_level` für den Akku an den Solareingängen |
| keine neuen Daten | Nur mit `stale_minutes`: Keiner seiner Sensoren hat so lange etwas gemeldet. Der Stromzähler zählt auch als Gerät |

`show_warnings: false` schaltet die roten Ränder, „leer“ und „keine neuen Daten“ aus; Geräte, die offline sind, werden weiter genannt.

Die Karte sieht eine neue Meldung nur, wenn sich ein Wert ändert. Ein Solareingang, der die ganze Nacht bei 0 W bleibt, wirkt deshalb, als hätte er nichts gesendet. Wähle `stale_minutes` also länger, als deine Sensoren denselben Wert behalten.

### Autarkie

`show_self_sufficiency: true` zeigt den Anteil des heutigen Hausverbrauchs, der nicht aus dem Netz kam. Dafür braucht die Karte `grid_power` und die Ausgangsleistung des Wechselrichters (`plug_power`, sonst `inverter_output`). Wie die Solarenergie wird sie aus den 5-Minuten-Mittelwerten seit Mitternacht berechnet:

- Hausverbrauch = Ausgangsleistung des Wechselrichters + Netzbezug − Einspeisung, oder der Sensor `home_power`
- Autarkie = (Ausgangsleistung des Wechselrichters − Einspeisung) ÷ Hausverbrauch

`show_grid_energy: true` und `show_feed_in: true` zeigen die heute aus dem Netz bezogene und eingespeiste Energie, aus denselben Mittelwerten von `grid_power`.

Zählt dein Stromzähler die Energie auch selbst, trage `grid_energy_in` (Netzbezug, zum Beispiel `sensor.power_total_in`) und `grid_energy_out` (Einspeisung, zum Beispiel `sensor.power_total_out`) ein. Das sind Zähler in kWh mit `state_class: total_increasing`. Die Karte nimmt die heutige Energie dann von ihnen, den Zählerstand jetzt minus den um Mitternacht, statt `grid_power` aufzusummieren, und das ist genauer. Autarkie und die Balken der Wochenansicht nutzen sie auch. Bis ein Zähler einen Stand von Mitternacht hat, springt der berechnete Wert ein.

Bei vier Summen stehen sie im normalen Layout in zwei Reihen zu je zwei, in der kurzen Ansicht in einer eigenen Reihe. Bei fünf oder sechs stehen sie in Reihen zu je drei. Das Breitbild zeigt bis zu 8 Werte in einer Reihe, zusammen mit heute, diesem Monat und diesem Jahr; bei sechs Summen bekommen sie eine eigene Reihe.

### Diagramm

`show_chart: true` zeigt die Leistung seit Mitternacht: Solar (alle Module zusammen), den Ausgang des Wechselrichters (gestrichelt, aus `plug_power`, sonst `inverter_output`), Hausverbrauch und Netz, unter null beim Einspeisen. Es verwendet die 5-Minuten-Mittelwerte, die Home Assistant aufzeichnet, braucht also Leistungssensoren mit `state_class` und wird alle 5 Minuten aktualisiert. Eine Linie, deren Sensoren fehlen, wird weggelassen.

Ein Klick auf den Titel, zum Beispiel **Leistung heute**, klappt das Diagramm ein, ein weiterer öffnet es wieder. Zeige auf das Diagramm oder tippe am Handy darauf, um die Werte zu dieser Uhrzeit zu sehen. Unter dem Diagramm steht bei jedem Namen die Leistung im Moment. Klicke auf einen Namen, um seine Linie auszublenden, und noch einmal, um sie wieder zu zeigen. Mit ‹ und › neben dem Titel gehst du tageweise zurück und vor; ein vergangener Tag zeigt über dem Diagramm seine Solarenergie, den Wechselrichter, den Hausverbrauch, den Netzbezug und die Einspeisung. Home Assistant hebt die 5-Minuten-Werte standardmäßig 10 Tage auf; ältere Tage werden aus den Stundenwerten gezeichnet. Mit `grid_energy_in`, `grid_energy_out` oder `energy_year` kommen diese Summen eines vergangenen Tages von den Zählern, das ist genauer; der Hausverbrauch ist dann die Energie des Wechselrichters plus Netzbezug minus Einspeisung. `charts_foldable: false` schaltet das Einklappen für beide Diagramme aus, sie bleiben dann immer offen.

`chart_battery: true` fügt eine Linie für die Akkus hinzu: über null, während sie Strom liefern, unter null, während sie laden. Sie zählt `battery_discharge` minus `battery_charge` und `inverter_battery` zusammen, soweit eingetragen.

### Wochenansicht

`show_week: true` zeigt für jeden der letzten 7 Tage Balken: Solarenergie, Netzbezug und Einspeisung. Zeige auf einen Tag, um seine Werte zu sehen. Sie verwendet die stündlichen Langzeitstatistiken der Modul-Sensoren und von `grid_power`, deshalb wächst der Balken von heute einmal pro Stunde.

`week_output: true` fügt einen grünen Balken für die Energie hinzu, die der Wechselrichter geliefert hat, aus der täglichen oder monatlichen Änderung von `energy_year`, zum Beispiel der Jahresenergie der smarten Steckdose.

Ein Klick auf den Titel klappt die Balken ein, ein weiterer öffnet sie wieder. Die Knöpfe **7 Tage**, **30 Tage** und **12 Monate** über den Balken wechseln zwischen der letzten Woche, dem letzten Monat und dem letzten Jahr mit einem Balken je Monat; `week_days: 30` oder `12` beginnt damit. Die Monate werden einmal am Tag geladen. Klicke auf einen Namen unter den Balken, um sie auszublenden, und noch einmal, um sie wieder zu zeigen. Mit `show_chart: true` zeigt ein Klick auf einen Tag dessen Leistung im Tagesdiagramm; ein Klick auf denselben Tag, auf heute oder auf **Zurück zu heute** führt zurück. Monate lassen sich nicht im Tagesdiagramm öffnen.

### Diagramm-Karte

![Die Diagramm-Karte im hellen und dunklen Design, mit Beispieldaten: das Tagesdiagramm mit der Akku-Linie, die letzten 7 Tage und die letzten 12 Monate mit den Balken des Wechselrichters, und die Summen](images/screenshot-charts-de.png)

Dieselbe Datei fügt der Kartenauswahl eine zweite Karte hinzu: **Balcony Solar Charts Overengineered**. Sie zeigt nur das Tages- und das Balkendiagramm, ohne Energiefluss-Diagramm und ohne Summen. Ihre Diagramme lassen sich nur mit `charts_foldable: true` einklappen.

Sie versteht dieselben Optionen wie die Hauptkarte, ihr Editor zeigt aber nur, was Diagramme und Summen brauchen: die Optionen der Diagramme und Summen, die Verschaltung und die Sensoren, aus denen sie berechnet werden. Sie teilt ihre Einstellungen nicht mit der Hauptkarte, trage die Sensoren also auch in ihr ein. Für die Standard-Verschaltung (PowerStream, Delta 2 Max und Noah 2000):

```yaml
type: custom:balcony-solar-charts-overengineered
title: ''
chart_battery: true # die Akku-Linie im Tagesdiagramm
week_output: true # die Balken des Wechselrichters, aus energy_year
inverter_solar_1: sensor.power_stream_solar_1_watts
inverter_solar_2: sensor.power_stream_solar_2_watts
inverter_battery: sensor.power_stream_battery_input_watts
inverter_output: sensor.power_stream_inverter_output_watts
plug_power: sensor.DEINE_SHELLY_LEISTUNG # optional; statt inverter_output
energy_year: sensor.DEIN_SHELLY_ENERGIE_JAHR
grid_power: sensor.DEIN_STROMZAEHLER_LEISTUNG
grid_energy_in: sensor.DEIN_STROMZAEHLER_BEZUG # optional; genauere Netzenergie
grid_energy_out: sensor.DEIN_STROMZAEHLER_EINSPEISUNG
battery_solar: sensor.SERIAL_solar_power
battery_charge: sensor.SERIAL_charging_power
battery_discharge: sensor.SERIAL_discharge_power
port_solar_1: sensor.delta_2_max_solar_1_in_power
port_solar_2: sensor.delta_2_max_solar_2_in_power
```

Die Solar-Linie und -Balken addieren die Solareingänge; an Eingang 2 hängt der Noah, seine Module kommen deshalb aus `battery_solar`. Die Akku-Linie nimmt `inverter_battery` für den Delta 2 Max und `battery_charge` und `battery_discharge` für den Noah. Für die Summen unter den Diagrammen, wie rechts im Bild:

```yaml
show_totals: true
show_solar_total: true
show_solar_energy: true
show_capacity: true
energy_today: sensor.DEIN_SHELLY_ENERGIE_HEUTE
energy_month: sensor.DEIN_SHELLY_ENERGIE_MONAT
battery_level_1: sensor.SERIAL_bat0_soc
battery_level_2: sensor.SERIAL_bat1_soc
port_main_level: sensor.delta_2_max_main_battery_level
port_extra_level: sensor.delta_2_max_slave_1_battery_level
```

### Aktionen beim Tippen

Ein Tippen auf eine Box zeigt den Verlauf ihres Sensors. Soll es etwas anderes tun, gib der Box eine Aktion beim Tippen, wie bei jeder Dashboard-Karte:

```yaml
home_tap_action:
  action: navigate
  navigation_path: /energy
grid_tap_action:
  action: more-info
  entity: sensor.grid_energy_today
battery_tap_action:
  action: none
```

Die Optionen sind `solar_tap_action` (die Solarmodule), `battery_tap_action` und `port_tap_action` (die Akkus), `inverter_tap_action`, `home_tap_action` und `grid_tap_action`. Die Aktionen sind `more-info` (mit `entity` für einen anderen Sensor), `navigate`, `url`, `perform-action`, `toggle`, `assist` und `none`. Ein Tippen auf **Hausverbrauch** tut nur mit `home_power` oder `home_tap_action` etwas. Im Editor stehen sie unter **Aktionen beim Tippen**.

### Bewegte Punkte

Die Punkte auf den Linien laufen umso schneller, je mehr Leistung fließt, in 8 Stufen bis `animation_full_power`. Trage etwa die größte Leistung ein, die du üblicherweise siehst, zum Beispiel `800` für einen einzelnen Mikro-Wechselrichter oder `2400` für einen Stream oder SolarFlow 2400 Pro. `animation: slow` oder `fast` ändert die Geschwindigkeit aller Linien, `animation: off` lässt die Punkte stehen. Ist dein Gerät auf reduzierte Bewegung eingestellt, werden die Linien ohne Punkte gezeichnet.

### Entitäten

Der visuelle Editor prüft die Sensoren, die das Diagramm braucht: die genutzten Solareingänge, den Akku-Anschluss, wenn dort ein Akku ist, die Ausgangsleistung des Wechselrichters (oder `plug_power`) und `grid_power`. Er listet jeden, der nicht gesetzt ist, nicht existiert, nicht in W oder kW misst oder keine `state_class` hat, während ein Diagramm oder eine Summe seine Statistik braucht.

| Option | Standard |
| --- | --- |
| `inverter_status` | keine; der Status des Wechselrichters wird nicht geprüft |
| `inverter_solar_1`, `inverter_solar_2` | keine; die Module an den Solareingängen zeigen „–“ |
| `inverter_battery` | keine; die Linie zum Batterieanschluss zeigt keine Leistung |
| `inverter_output` | keine; die Leistung ins Haus zeigt „–“, außer `plug_power` ist eingetragen |
| `inverter_load` | keine; kein Schieberegler |
| `inverter_mode` | keine; keine Priorität-Auswahl |
| `inverter_min_level` | keine; keine Markierung an der Entladegrenze des Akkus am Batterieanschluss |
| `port_status` | keine; seine Verbindung wird nicht geprüft |
| `port_level`, `port_main_level`, `port_extra_level` | keine; der Ladestand zeigt „–“, die Balken sind ausgeblendet |
| `port_temperature` | keine |
| `port_heating` | keine; ein Binärsensor, der an ist, solange der Akku sich selbst heizt |
| `port_solar_1`, `port_solar_2` | keine; seine Module zeigen „–“ |
| `inverter_solar_1_volts`, `inverter_solar_1_amps`, `inverter_solar_1_temperature` (auch `inverter_solar_2_…`), `port_solar_1_volts`, `port_solar_1_amps` (auch `port_solar_2_…`) | keine; beim Zeigen auf die Module erscheint nur ihre Leistung |
| `port_in`, `port_out` | keine; Laden oder Entladen wird nicht angezeigt |
| `port_charge_time`, `port_discharge_time` | keine; keine Restzeit |
| `solar_power` | keine; **Solar jetzt** ist die Summe der Solareingänge. Mit ihr zeigt **Solar jetzt** diesen Sensor und öffnet bei einem Klick seinen Verlauf; ohne sie öffnet ein Klick den Sensor des einzigen Solareingangs, falls es nur einen gibt |
| `energy_today`, `energy_month`, `energy_year` | keine; diese Summen zeigen „–“ |
| `grid_power` | keine; Netz und Hausverbrauch zeigen „–“ |
| `home_power` | keine; der Hausverbrauch ist `grid_power` plus die Ausgangsleistung des Wechselrichters, und ein Tippen darauf öffnet keinen Verlauf |
| `grid_energy_in`, `grid_energy_out` | die Netzenergie von heute und in der Wochenansicht wird aus `grid_power` aufsummiert |
| `battery_solar` | keine; die Module am Akku zeigen „–“ |
| `battery_energy_today` | keine; wird aus `battery_solar` berechnet, falls eingetragen |
| `battery_level` | keine; das Akku-Feld zeigt seine Ausgangsleistung |
| `battery_level_1` … `battery_level_4` | keine; die Balken der einzelnen Akkus sind ausgeblendet |
| `battery_min_level` | keine; keine Markierung an der Entladegrenze |
| `battery_temperature` | keine |
| `battery_heating` | keine; ein Binärsensor, der an ist, solange der Akku sich selbst heizt, etwa `binary_sensor.SERIAL_heating` des Noah |
| `battery_charge`, `battery_discharge` | keine |
| `battery_status` | keine; die Verbindung des Akkus wird nicht geprüft |
| `battery_health`, `port_health` | keine; Gesundheitszustand in %, erscheint hinter der Tätigkeit im Akku-Feld |
| `battery_cycles`, `port_cycles` | keine; Ladezyklen, erscheinen, wenn kein Gesundheitszustand eingetragen ist |
| `plug_power` | keine; die Ausgangsleistung des PowerStream kommt von `inverter_output` |

`inverter_battery` muss positiv sein, wenn der Delta 2 Max den PowerStream speist, und negativ, wenn er geladen wird.

`grid_power` muss positiv sein, wenn du Strom aus dem Netz beziehst, und negativ, wenn du einspeist. Beim Einspeisen läuft die Linie zwischen Haus und Netz in der Farbe der Einspeisung zum Netz.

### Hausverbrauch

Ohne Sensor addiert die Karte `grid_power` und die Ausgangsleistung des Wechselrichters. Ein berechneter Wert hat in Home Assistant keinen Verlauf, es gibt also nichts zu öffnen. Trage bei `home_power` einen Leistungssensor deines Hausverbrauchs ein (W oder kW), dann zeigt das Feld diesen Sensor und öffnet seinen Verlauf. **Nicht erfasst**, die Anteile der Verbraucher, die Autarkie und das Tagesdiagramm nutzen ihn auch. Für die Zeit, bevor es den Sensor gab, zeigt das Diagramm den berechneten Wert.

Hast du keinen solchen Sensor, berechnet dieser in der `configuration.yaml` denselben Wert wie die Karte und zeichnet ihn auf:

```yaml
template:
  - sensor:
      - name: Hausverbrauch
        unique_id: balcony_home_consumption
        unit_of_measurement: W
        device_class: power
        state_class: measurement
        state: "{{ states('sensor.DEIN_STROMZAEHLER_LEISTUNG') | float + states('sensor.DEINE_SHELLY_LEISTUNG') | float | abs }}"
        availability: "{{ has_value('sensor.DEIN_STROMZAEHLER_LEISTUNG') and has_value('sensor.DEINE_SHELLY_LEISTUNG') }}"
```

Ohne smarte Steckdose nimmst du statt `sensor.DEINE_SHELLY_LEISTUNG` den Sensor von `inverter_output`. Beide Sensoren müssen in W messen.

### So wird die Solarenergie von heute berechnet

Die Karte addiert die 5-Minuten-Mittelwerte der Leistung, die Home Assistant seit Mitternacht aufgezeichnet hat. Du brauchst also keine zusätzlichen Helfer. Der Wert wird alle 5 Minuten aktualisiert.

Das funktioniert mit Leistungssensoren, die eine `state_class` haben und nicht vom Recorder ausgeschlossen sind. Hat einer der Sensoren keine, zeigt die Karte einen Strich (–).

## Version

Was sich in jeder Version geändert hat, steht in [CHANGELOG.md](CHANGELOG.md).

Die Version steht unten im visuellen Editor der Karte und in der Browserkonsole.

Um eine neue Version zu veröffentlichen, ändere `VERSION` in `balcony-solar-card-overengineered.js`, lade die Datei hoch und erstelle auf GitHub ein Release mit derselben Nummer, zum Beispiel `v2.0.0`. HACS bietet es dann als Update an.

## Lizenz

[MIT](LICENSE)

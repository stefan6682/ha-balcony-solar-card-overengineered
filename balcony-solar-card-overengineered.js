/*
 * Balcony Solar Card Overengineered for Home Assistant (no dependencies)
 *
 * Default wiring; the panels and both solar inputs can be configured:
 *
 *   1 panel  ───────────────► PowerStream (solar 1)
 *   3 panels ► 2x Noah 2000 ► PowerStream (solar 2) ──► home (smart plug)
 *   2 panels ► Delta 2 Max ◄► PowerStream (battery port)
 */

// Keep this the same as the release tag on GitHub, which has a "v" in front
const VERSION = "2.22.0";

// Up to version 1.30.0 the card was called EcoFlow PowerStream Card (custom:ecoflow-powerstream-card);
// that type still works.
const NAME = "Balcony Solar Card Overengineered";
const CARD = "balcony-solar-card-overengineered";
// The same card with only the charts, a card of its own in the card picker
const CHART_NAME = "Balcony Solar Charts Overengineered";
const CHART_CARD = "balcony-solar-charts-overengineered";
const CHART_DEFAULTS = { show_diagram: false, show_chart: true, show_week: true, show_totals: false, charts_foldable: false };

// Up to 15 power consumers: consumer, consumer_2, ... consumer_15.
// Each has the options <slot>_power, <slot>_name and <slot>_picture.
const CONSUMER_SLOTS = Array.from({ length: 15 }, (_, i) => (i ? `consumer_${i + 1}` : "consumer"));

const DEFAULTS = {
  title: "Solar",
  show_power_slider: false,
  show_priority: false,
  show_solar_total: false,
  show_solar_energy: false,
  show_capacity: false,
  show_self_sufficiency: false, // share of today's home consumption that did not come from the grid
  show_grid_energy: false, // energy drawn from the grid today
  show_feed_in: false, // energy fed into the grid today
  show_totals: true, // false hides the totals at the bottom, solar and energy alike
  show_runtime: false, // when the batteries are full or reach their discharge limit, calculated from level, capacity and power
  // What a tap on a box does; empty shows the history of its sensor (Home consumption then does nothing)
  solar_tap_action: "",
  noah_tap_action: "",
  delta_tap_action: "",
  inverter_tap_action: "",
  home_tap_action: "",
  grid_tap_action: "",
  show_chart: false, // chart of solar, home and grid power since midnight
  chart_battery: false, // also the power of the batteries in the chart
  chart_collapsed: false, // the day chart starts folded; a click on its title opens it
  show_week: false, // solar, from the grid and feed-in of the last 7 days
  week_days: "7", // 7 or 30 days or 12 months ("12") in the bar chart at first; buttons above it switch
  week_output: false, // also the inverter output in the bar chart, from the change of energy_year
  week_collapsed: false, // the bar chart starts folded
  charts_foldable: true, // a click on the title of a chart folds it; false keeps both charts open
  compact_header: false, // title, solar power and status in one line
  show_consumer_share: false, // a bar under each consumer with its share of the home consumption
  show_warnings: true, // red box and status for devices that are offline and batteries at their discharge limit
  stale_minutes: 0, // also warn when no sensor of a device has reported for this long; 0 = off
  battery_size: 2, // kWh of each battery without a capacity of its own
  // Capacity of single batteries in kWh; empty means battery_size
  noah_capacity_1: "",
  noah_capacity_2: "",
  noah_capacity_3: "",
  noah_capacity_4: "",
  delta_capacity_main: "",
  delta_capacity_extra: "",
  min_flow: 5, // W; anything below is treated as standby and not animated
  animation: "normal", // speed of the moving dots: slow, normal, fast or off (dots stand still)
  animation_full_power: 1000, // W at which the dots move fastest

  // What is connected to each solar input of the PowerStream: "panels", "noah" or "none".
  // Both inputs can be connected to the same Noah.
  solar_1_source: "panels",
  solar_1_panels: 1, // only used for "panels"
  solar_2_source: "noah",
  solar_2_panels: 1,
  noah_panels: 3,
  delta_panels: 2, // 0 hides the panels

  // Picture and name of the inverter; a key of INVERTERS. For any other than the PowerStream,
  // the ps_* sensors below are empty by default.
  inverter: "powerstream",
  inverter_name: "",

  // Picture and name of both batteries; a key of BATTERIES, or "none" for delta_battery. An empty name means the name from there.
  noah_battery: "noah",
  noah_name: "",
  delta_battery: "delta",
  delta_name: "",

  ps_status: "",
  ps_solar_1: "",
  ps_solar_2: "",
  // Optional details of each solar input, shown when pointing at its panels
  ps_solar_1_volts: "",
  ps_solar_1_amps: "", // A or mA
  ps_solar_1_temperature: "",
  ps_solar_2_volts: "",
  ps_solar_2_amps: "",
  ps_solar_2_temperature: "",
  ps_battery: "", // + = Delta feeds PowerStream, - = Delta is charged
  ps_output: "",
  ps_load: "",
  ps_mode: "",
  ps_min_level: "",

  delta_status: "",
  delta_level: "",
  delta_main_level: "",
  delta_extra_level: "",
  delta_temperature: "",
  delta_heating: "", // binary sensor, on while the battery heats itself
  delta_solar_1: "",
  delta_solar_2: "",
  delta_solar_1_volts: "",
  delta_solar_1_amps: "",
  delta_solar_2_volts: "",
  delta_solar_2_amps: "",
  delta_in: "",
  delta_out: "",
  delta_charge_time: "",
  delta_discharge_time: "",
  delta_health: "", // state of health in %
  delta_cycles: "", // charge cycles

  solar_power: "", // total solar power now; without it, the sum of the solar inputs

  energy_today: "",
  energy_month: "",
  energy_year: "",

  // All entities are empty by default.
  // Utility meter: + = drawn from the grid, - = exported. Home consumption = grid + PowerStream output.
  grid_power: "",
  home_power: "", // optional sensor of the home consumption; replaces the calculated value and opens its history
  // Optional energy meters of the grid (kWh, total_increasing). With them the energy drawn from and fed into
  // the grid comes from the meter instead of being added up from grid_power, which is more precise.
  grid_energy_in: "",
  grid_energy_out: "",

  show_diagram: true, // false hides the energy flow diagram; the charts and totals stay
  widescreen: false, // left-to-right layout where the card is wide enough
  short_view: false, // normal layout with less height: small pictures, closer rows, totals in one row
  short_view_below: 0, // px; the short view also turns on while the card is narrower than this (0: off)
  totals_rows: "auto", // auto (one row in the short view and widescreen), one or two
  show_pictures: false, // built-in drawings
  // Optional addresses of your own pictures, e.g. /local/noah.png
  picture_noah: "",
  picture_delta: "",
  picture_powerstream: "",

  // Optional colours: a CSS colour or [r, g, b]; empty means the colour of your theme
  solar_color: "",
  battery_color: "",
  home_color: "",
  grid_color: "",
  export_color: "",
  warning_color: "",

  // Optional power consumers next to Home, each used once its power is set.
  // An empty name means the name of the picture, which is a key of CONSUMERS.
  ...Object.fromEntries(
    CONSUMER_SLOTS.flatMap((slot) => [
      [`${slot}_power`, ""],
      [`${slot}_name`, ""],
      [`${slot}_picture`, "other"],
    ])
  ),

  // Optional extra consumer: home consumption that none of the consumers above accounts for
  show_untracked: false,
  untracked_in_header: false, // the untracked consumption in the head of the consumers, where their total is
  consumers_right: false, // normal layout: consumers to the right of Home instead of below it
  consumers_fixed_order: false, // keep the consumers in the order they are set up instead of sorting them by power
  consumers_idle_below: 0, // W; consumers using less are not shown (still in the total and the list); 0 shows all
  top_consumers: 3, // consumers shown below Home (1 to 9, 3 per row) and in widescreen (1 to 6, 3 per column)
  untracked_name: "", // empty: "Untracked"

  // Entities of the battery at the solar inputs
  noah_status: "", // connectivity
  noah_solar: "", // power of the panels on the Noah
  noah_energy_today: "", // solar energy today; without it, calculated from noah_solar
  noah_level: "", // total battery level
  noah_level_1: "", // battery level of each unit
  noah_level_2: "",
  noah_level_3: "",
  noah_level_4: "",
  noah_min_level: "", // discharge limit
  noah_temperature: "",
  noah_heating: "", // binary sensor, on while the battery heats itself (e.g. Growatt Noah)
  noah_charge: "", // charging power
  noah_discharge: "", // discharging power
  noah_health: "", // state of health in %
  noah_cycles: "", // charge cycles
  plug_power: "", // live power of the smart plug at the inverter (e.g. Shelly Plug); replaces ps_output as the PowerStream output
};

// Below this card width (px) the widescreen layout would be too small to read
const WIDE_MIN = 640;

// Number of consumers shown one by one
const TOP_CONSUMERS = 3; // to the right of Home and in widescreen
const MAX_TOP_CONSUMERS = 9; // below Home
const MAX_WIDE_CONSUMERS = 6; // in widescreen, in two columns
// Boxes of the diagram and the option of their tap action
const TAP_AREAS = { "n-pv1": "solar", "n-pvn": "solar", "n-pvd": "solar", "n-noah": "noah", "n-delta": "delta", "n-ps": "inverter", "n-home": "home", "n-grid": "grid" };
// Place of consumer i in widescreen: three in the left column, the next three in the right one
const WIDE_ITEM = (i) => [6 + 132 * Math.floor(i / 3), 24 + 30 * (i % 3)];

const SOURCES = { panels: "Solar panels", noah: "Battery only", none: "Nothing" };

const WIRING = ["solar_1_source", "solar_1_panels", "solar_2_source", "solar_2_panels", "noah_panels", "delta_panels"];

const CAPACITIES = ["noah_capacity_1", "noah_capacity_2", "noah_capacity_3", "noah_capacity_4", "delta_capacity_main", "delta_capacity_extra"];

// Colour options and the CSS variables they set
const COLORS = { solar_color: "--solar", battery_color: "--battery", home_color: "--home", grid_color: "--grid", export_color: "--export", warning_color: "--warn" };

const NOT_ENTITIES = [...WIRING, ...Object.keys(COLORS), "show_self_sufficiency", "show_grid_energy", "show_feed_in", "show_totals", "show_runtime", "solar_tap_action", "noah_tap_action", "delta_tap_action", "inverter_tap_action", "home_tap_action", "grid_tap_action", "show_chart", "chart_battery", "show_diagram", "show_week", "week_days", "week_output", "chart_collapsed", "week_collapsed", "charts_foldable", "compact_header", "show_consumer_share", "show_warnings", "stale_minutes", "short_view", "short_view_below", "totals_rows", "consumers_right", "consumers_fixed_order", "consumers_idle_below", "top_consumers", ...CAPACITIES, "inverter", "inverter_name", "show_untracked", "untracked_in_header", "untracked_name", "noah_battery", "noah_name", "delta_battery", "delta_name", "title", "show_power_slider", "show_priority", "show_solar_total", "show_solar_energy", "show_capacity", "battery_size", "min_flow", "animation", "animation_full_power", "show_pictures", "widescreen",
  ...CONSUMER_SLOTS.flatMap((slot) => [`${slot}_name`, `${slot}_picture`]),
  "picture_noah", "picture_delta", "picture_powerstream"];

const PICTURES = ["picture_noah", "picture_delta", "picture_powerstream"];

// The batteries were called noah_… (at the solar inputs) and delta_… (at the battery port) in the
// configuration; inside the card they still are. The configuration uses battery_… and port_…,
// and the old names still work. The inverter options are inverter_… in the configuration and ps_… inside;
// the old names ps_…, picture_powerstream and shelly_power (now plug_power) are not read any more.
const RENAMED = Object.fromEntries([
  ...Object.keys(DEFAULTS).filter((key) => key.startsWith("ps_")).map((key) => [key, `inverter_${key.slice(3)}`]),
  ["picture_powerstream", "picture_inverter"],
  ...Object.keys(DEFAULTS).filter((key) => key.startsWith("noah_")).map((key) => [key, key === "noah_battery" ? "battery_model" : `battery_${key.slice(5)}`]),
  ...Object.keys(DEFAULTS).filter((key) => key.startsWith("delta_")).map((key) => [key, key === "delta_battery" ? "port_model" : `port_${key.slice(6)}`]),
  ["picture_noah", "picture_battery"],
  ["picture_delta", "picture_port"],
]);

const toInternal = (config) => {
  const c = { ...config };
  for (const key of Object.keys(c)) if (key.startsWith("ps_") || ["picture_powerstream", "shelly_power"].includes(key)) delete c[key];
  for (const [old, now] of Object.entries(RENAMED)) {
    if (now in c) {
      c[old] = c[now];
      delete c[now];
    }
  }
  for (const n of [1, 2]) if (c[`solar_${n}_source`] === "battery") c[`solar_${n}_source`] = "noah";
  return c;
};

const toPublic = (config) => {
  const c = { ...config };
  for (const [old, now] of Object.entries(RENAMED)) {
    if (old in c) {
      c[now] = c[old];
      delete c[old];
    }
  }
  for (const n of [1, 2]) if (c[`solar_${n}_source`] === "noah") c[`solar_${n}_source`] = "battery";
  return c;
};

const INVERTERS = {
  powerstream: { name: "PowerStream", label: "EcoFlow PowerStream" },
  ez1: { name: "EZ1-M", label: "APsystems EZ1-M" },
  hoymiles: { name: "HMS-800", label: "Hoymiles HMS-800W-2T" },
  deye: { name: "SUN-M80", label: "Deye SUN-M80G4" },
  growatt_neo: { name: "NEO 800", label: "Growatt NEO 800M-X" },
  tsun: { name: "TSUN MS800", label: "TSUN TSOL-MS800" },
  generic_inverter: { name: "Inverter", label: "Other inverter" },
  // The battery feeds home itself: no inverter box, no battery port
  integrated: { name: "Inverter", label: "Integrated in the battery (e.g. Stream 5000, SolarFlow 2400 Pro)" },
};

const isPowerStream = (config) => !(config.inverter in INVERTERS) || config.inverter === "powerstream";

const NO_POWERSTREAM = Object.fromEntries(Object.keys(DEFAULTS).filter((k) => k.startsWith("ps_")).map((k) => [k, ""]));

const defaultsFor = (config) => (isPowerStream(config) ? DEFAULTS : { ...DEFAULTS, ...NO_POWERSTREAM });

// ---------- translation ----------

// The English text is the key; a text without a translation stays English.
// A number at the end ("Battery 1") is kept.
const GERMAN = {
  "Solar, inverter, home and grid power of today and the past days as charts": "Solar-, Wechselrichter-, Haus- und Netzleistung von heute und den vergangenen Tagen als Diagramme",
  // Card
  Online: "Online",
  offline: "offline",
  panel: "Modul",
  panels: "Module",
  on: "an",
  without: "ohne",
  Battery: "Akku",
  Main: "Haupt",
  Extra: "Zusatz",
  output: "Ausgabe",
  Idle: "Standby",
  Charging: "Lädt",
  Discharging: "Entlädt",
  Using: "Entlädt",
  "Full in": "Voll in",
  left: "übrig",
  "set to": "Soll",
  "to home": "ins Haus",
  Grid: "Netz",
  "From grid": "Netzbezug",
  "To grid": "Einspeisung",
  "Home consumption": "Hausverbrauch",
  Consumers: "Verbraucher",
  Untracked: "Nicht erfasst",
  "Solar now": "Solar jetzt",
  "Solar today": "Solar heute",
  Batteries: "Akkus",
  Today: "Heute",
  "This month": "Dieser Monat",
  "This year": "Dieses Jahr",
  "Power to home": "Leistung ins Haus",
  Priority: "Priorität",
  "Power supply": "Stromversorgung",
  "Power storage": "Stromspeicherung",
  "Self-sufficiency": "Autarkie",
  "From grid today": "Netzbezug heute",
  "Feed-in today": "Einspeisung heute",
  "Power today": "Leistung heute",
  "Power on": "Leistung am",
  "Back to today": "Zurück zu heute",
  "Check these sensors": "Bitte diese Sensoren prüfen",
  "not set": "nicht gesetzt",
  "not found": "nicht gefunden",
  "not in W or kW": "nicht in W oder kW",
  "no statistics (state_class), needed for the charts and totals": "keine Statistik (state_class), nötig für Diagramme und Summen",
  "No data yet": "Noch keine Daten",
  "up to": "bis",
  "Last 7 days": "Letzte 7 Tage",
  "Last 30 days": "Letzte 30 Tage",
  "7 days": "7 Tage",
  "30 days": "30 Tage",
  "Previous day": "Vorheriger Tag",
  "Next day": "Nächster Tag",
  "Bar chart at first": "Zeitraum des Balkendiagramms zu Beginn",
  "Show the inverter output in the bar chart (from Energy this year)": "Ausgang des Wechselrichters im Balkendiagramm anzeigen (aus Energie dieses Jahr)",
  "12 months": "12 Monate",
  "Last 12 months": "Letzte 12 Monate",
  "Show the totals at the bottom": "Summen unten anzeigen",
  "Show when the batteries are full or empty (calculated if they do not report it)": "Anzeigen, wann die Akkus voll oder leer sind (berechnet, wenn sie es nicht melden)",
  "Tap on the panels": "Tippen auf die Solarmodule",
  "Tap on the battery at the solar inputs": "Tippen auf den Akku an den Solareingängen",
  "Tap on the battery at the battery port": "Tippen auf den Akku am Batterieanschluss",
  "Tap on the inverter": "Tippen auf den Wechselrichter",
  "Tap on Home consumption": "Tippen auf den Hausverbrauch",
  "Tap on the grid": "Tippen auf das Netz",
  "Tap actions (empty: show the history)": "Aktionen beim Tippen (leer: Verlauf anzeigen)",
  "Day chart starts folded (click its title to open)": "Tagesdiagramm zu Beginn eingeklappt (Klick auf den Titel öffnet es)",
  "Bar chart starts folded (click its title to open)": "Balkendiagramm zu Beginn eingeklappt (Klick auf den Titel öffnet es)",
  "Fold a chart by clicking its title": "Diagramm mit einem Klick auf seinen Titel einklappen",
  SoH: "SoH",
  cycles: "Zyklen",
  "Share of today's home consumption that did not come from the grid": "Anteil des heutigen Hausverbrauchs, der nicht aus dem Netz kam",
  empty: "leer",
  "no new data": "keine neuen Daten",
  // Consumers
  "Electric car": "Elektroauto",
  Heating: "Heizung",
  "Heat pump": "Wärmepumpe",
  "Water heater": "Warmwasser",
  "Air conditioner": "Klimaanlage",
  "Washing machine": "Waschmaschine",
  Dryer: "Trockner",
  Fridge: "Kühlschrank",
  "3D printer": "3D-Drucker",
  "Network switch": "Netzwerk-Switch",
  Wallbox: "Wallbox",
  "E-bike": "E-Bike",
  Dishwasher: "Geschirrspüler",
  Oven: "Backofen",
  "Coffee machine": "Kaffeemaschine",
  Freezer: "Gefriertruhe",
  Sauna: "Sauna",
  "Pool pump": "Poolpumpe",
  Aquarium: "Aquarium",
  TV: "Fernseher",
  "Server / NAS": "Server / NAS",
  Light: "Licht",
  Lamp: "Lampe",
  Consumer: "Verbraucher",

  // Editor
  "Energy flow of balcony solar systems with batteries": "Energiefluss von Balkonkraftwerken mit Akkus",
  Title: "Titel",
  "Show power slider": "Leistungsregler anzeigen",
  "Show priority selector": "Auswahl der Priorität anzeigen",
  "Show total solar power": "Gesamte Solarleistung anzeigen",
  "Show solar energy today": "Solarenergie von heute anzeigen",
  "Show total battery capacity": "Gesamte Akkukapazität anzeigen",
  "Show self-sufficiency today": "Autarkie von heute anzeigen",
  "Energy meter drawn from the grid (kWh, optional, more precise)": "Energiezähler Netzbezug (kWh, optional, genauer)",
  "Energy meter fed into the grid (kWh, optional, more precise)": "Energiezähler Einspeisung (kWh, optional, genauer)",
  "Show energy from the grid today": "Netzbezug von heute anzeigen",
  "Show feed-in today": "Einspeisung von heute anzeigen",
  "Show chart of today": "Diagramm von heute anzeigen",
  "Show the batteries in the chart": "Akkus im Diagramm anzeigen",
  "Show the last 7 days": "Letzte 7 Tage anzeigen",
  "Compact header (title, solar power and status in one line)": "Kompakte Kopfzeile (Titel, Solarleistung und Status in einer Zeile)",
  "Show each consumer's share of the home consumption": "Anteil jedes Verbrauchers am Hausverbrauch anzeigen",
  "State of health (%)": "Gesundheitszustand (%)",
  "Charge cycles": "Ladezyklen",
  Wiring: "Verschaltung",
  Devices: "Geräte",
  Display: "Anzeige",
  Behaviour: "Verhalten",
  "Solar input": "Solareingang",
  "battery port": "Batterieanschluss",
  "Show warnings (offline, empty battery)": "Warnungen anzeigen (offline, Akku leer)",
  "Warn when a device sends no new data for (0: off)": "Warnen, wenn ein Gerät so lange keine neuen Daten sendet (0: aus)",
  "Colours (empty: colours of your theme)": "Farben (leer: Farben deines Designs)",
  Solar: "Solar",
  Home: "Haus",
  "Grid (drawn from it)": "Netz (Bezug)",
  "Feed-in": "Einspeisung",
  Warnings: "Warnungen",
  "Capacity of battery": "Kapazität von Akku",
  "Capacity of the main unit": "Kapazität des Hauptgeräts",
  "Capacity of the extra battery": "Kapazität des Zusatzakkus",
  "Capacity of each battery": "Kapazität je Akku",
  "Ignore flows below": "Leistungen ignorieren unter",
  Layout: "Darstellung",
  "Show the energy flow diagram (off: only the charts and totals)": "Energiefluss-Diagramm anzeigen (aus: nur Diagramme und Summen)",
  "Short view on narrow cards below (0: off)": "Kurze Ansicht bei schmalen Karten unter (0: aus)",
  "Totals at the bottom": "Summen unten",
  Charts: "Diagramme",
  Controls: "Bedienelemente",
  "Lines and moving dots": "Linien und bewegte Punkte",
  "Moving dots": "Bewegte Punkte",
  "Fastest dots from": "Schnellste Punkte ab",
  Slow: "Langsam",
  Normal: "Normal",
  Fast: "Schnell",
  "Off (dots stand still)": "Aus (Punkte stehen still)",
  "Widescreen layout (for a double-width section)": "Breitbild-Layout (für einen doppelt breiten Abschnitt)",
  "Show pictures": "Bilder anzeigen",
  "Panels and solar inputs": "Solarmodule und Solareingänge",
  "Solar power now (optional; without it, the sum of the solar inputs)": "Solarleistung jetzt (optional; ohne sie die Summe der Solareingänge)",
  "Connected to solar input": "Angeschlossen an Solareingang",
  "Panels on solar input 1 (if panels are connected)": "Module an Solareingang 1 (falls Module angeschlossen sind)",
  "Panels on solar input 2 (if panels are connected)": "Module an Solareingang 2 (falls Module angeschlossen sind)",
  "Panels on the battery at the solar inputs": "Module am Akku an den Solareingängen",
  "Panels on the battery at the battery port": "Module am Akku am Batterieanschluss",
  "Solar panels": "Solarmodule",
  "Battery only": "Nur Akku",
  Nothing: "Nichts",
  "Battery at the solar inputs": "Akku an den Solareingängen",
  "Battery at the battery port": "Akku am Batterieanschluss",
  "Its name (empty: name of the battery)": "Name dazu (leer: Name des Akkus)",
  "Other battery": "Anderer Akku",
  "Rack battery": "Rack-Akku",
  "Rack battery (LiFePO4)": "Rack-Akku (LiFePO4)",
  "Your own pictures (optional)": "Eigene Bilder (optional)",
  "Battery at the solar inputs (address, e.g. /local/noah.png)": "Akku an den Solareingängen (Adresse, z. B. /local/noah.png)",
  "Battery at the battery port (address)": "Akku am Batterieanschluss (Adresse)",
  Inverter: "Wechselrichter",
  "Other inverter": "Anderer Wechselrichter",
  "Its name (empty: name of the inverter)": "Name dazu (leer: Name des Wechselrichters)",
  "Inverter (address)": "Wechselrichter (Adresse)",
  "Battery at the solar inputs (optional)": "Akku an den Solareingängen (optional)",
  "Power consumers (optional)": "Verbraucher (optional)",
  "Totals": "Summen",
  "Integrated in the battery (e.g. Stream 5000, SolarFlow 2400 Pro)": "Im Akku eingebaut (z. B. Stream 5000, SolarFlow 2400 Pro)",
  "EcoFlow Stream 5000 (inverter built in)": "EcoFlow Stream 5000 (Wechselrichter eingebaut)",
  "Zendure SolarFlow 2400 Pro (inverter built in)": "Zendure SolarFlow 2400 Pro (Wechselrichter eingebaut)",
  "Automatic (one row in the short view and widescreen)": "Automatisch (eine Reihe in der kurzen Ansicht und im Breitbild)",
  "One row": "Eine Reihe",
  "Two rows": "Zwei Reihen",
  "Short view (less height; not with widescreen)": "Kurze Ansicht (weniger Höhe; nicht mit Breitbild)",
  "Consumers shown (below Home up to 9, in widescreen up to 6)": "Angezeigte Verbraucher (unter dem Hausverbrauch bis 9, im Breitbild bis 6)",
  "Show consumers to the right of Home (normal layout)": "Verbraucher rechts neben dem Hausverbrauch anzeigen (normales Layout)",
  "Keep the consumers in their order instead of sorting them by power": "Verbraucher in ihrer Reihenfolge lassen, statt nach Leistung zu sortieren",
  "Hide consumers using less than this (0: show all)": "Verbraucher unter dieser Leistung ausblenden (0: alle zeigen)",
  "Show untracked consumption": "Nicht erfassten Verbrauch anzeigen",
  "Show the untracked consumption in the head of the consumers, instead of their total": "Nicht erfassten Verbrauch oben bei den Verbrauchern anzeigen, statt ihrer Summe",
  "Name of the untracked consumption (empty: Untracked)": "Name des nicht erfassten Verbrauchs (leer: Nicht erfasst)",
  "Power sensor (adds the consumer)": "Leistungssensor (fügt den Verbraucher hinzu)",
  "Name (empty: name of the picture)": "Name (leer: Name des Bildes)",
  Picture: "Bild",
  "Smart plug (e.g. Shelly Plug)": "Smarte Steckdose (z. B. Shelly Plug)",
  Status: "Status",
  "Solar input 1 power": "Leistung Solareingang 1",
  "Solar input 2 power": "Leistung Solareingang 2",
  "Solar input 1 voltage": "Spannung Solareingang 1",
  "Solar input 1 current": "Strom Solareingang 1",
  "Solar input 1 temperature": "Temperatur Solareingang 1",
  "Solar input 2 voltage": "Spannung Solareingang 2",
  "Solar input 2 current": "Strom Solareingang 2",
  "Solar input 2 temperature": "Temperatur Solareingang 2",
  "Battery port power (from the battery)": "Leistung am Batterieanschluss (vom Akku)",
  "Inverter output power": "Ausgangsleistung des Wechselrichters",
  "Custom load power": "Eingestellte Leistung",
  "Power supply mode": "Versorgungsmodus",
  "Minimum discharge level": "Entladegrenze",
  "Battery level, total": "Ladestand gesamt",
  "Battery level, main unit": "Ladestand Hauptgerät",
  "Battery level, extra battery": "Ladestand Zusatzakku",
  "Battery level, battery": "Ladestand Akku",
  "Battery temperature": "Akkutemperatur",
  "Battery heating (on while it heats)": "Akkuheizung (an, solange er heizt)",
  heating: "heizt",
  "Total input power": "Eingangsleistung gesamt",
  "Total output power": "Ausgangsleistung gesamt",
  "Charge remaining time": "Restzeit bis voll",
  "Discharge remaining time": "Restzeit bis leer",
  "Solar input power": "Solarleistung",
  "Solar energy today": "Solarenergie heute",
  "Discharge limit": "Entladegrenze",
  "Charging power": "Ladeleistung",
  "Discharge power": "Entladeleistung",
  Connectivity: "Verbindung",
  "Energy today": "Energie heute",
  "Energy this month": "Energie diesen Monat",
  "Energy this year": "Energie dieses Jahr",
  "Live power": "Aktuelle Leistung",
  "Grid meter power (negative when exporting)": "Leistung des Stromzählers (negativ beim Einspeisen)",
  "Home consumption power (optional; without it, inverter output plus grid)": "Leistung des Hausverbrauchs (optional; ohne sie Wechselrichter plus Netz)",
};

const FRENCH = {
  "Solar, inverter, home and grid power of today and the past days as charts": "Puissance solaire, de l'onduleur, de la maison et du réseau d'aujourd'hui et des jours passés en graphiques",
  // Card
  Online: "En ligne",
  offline: "hors ligne",
  panel: "panneau",
  panels: "panneaux",
  on: "sur",
  without: "sans",
  Battery: "Batterie",
  Main: "Principale",
  Extra: "Extra",
  output: "sortie",
  Idle: "En veille",
  Charging: "En charge",
  Discharging: "En décharge",
  Using: "En décharge",
  "Full in": "Pleine dans",
  left: "restant",
  "set to": "consigne",
  "to home": "vers la maison",
  Grid: "Réseau",
  "From grid": "Du réseau",
  "To grid": "Vers le réseau",
  "Home consumption": "Consommation maison",
  Consumers: "Consommateurs",
  Untracked: "Non mesuré",
  "Solar now": "Solaire actuel",
  "Solar today": "Solaire aujourd'hui",
  Batteries: "Batteries",
  Today: "Aujourd'hui",
  "This month": "Ce mois-ci",
  "This year": "Cette année",
  "Power to home": "Puissance vers la maison",
  Priority: "Priorité",
  "Power supply": "Alimentation",
  "Power storage": "Stockage",
  "Self-sufficiency": "Autonomie",
  "From grid today": "Du réseau aujourd'hui",
  "Feed-in today": "Injection aujourd'hui",
  "Power today": "Puissance aujourd'hui",
  "Power on": "Puissance le",
  "Back to today": "Retour à aujourd'hui",
  "Check these sensors": "Vérifiez ces capteurs",
  "not set": "non défini",
  "not found": "introuvable",
  "not in W or kW": "pas en W ou kW",
  "no statistics (state_class), needed for the charts and totals": "pas de statistiques (state_class), nécessaires aux graphiques et totaux",
  "No data yet": "Pas encore de données",
  "up to": "jusqu'à",
  "Last 7 days": "7 derniers jours",
  "Last 30 days": "30 derniers jours",
  "7 days": "7 jours",
  "30 days": "30 jours",
  "Previous day": "Jour précédent",
  "Next day": "Jour suivant",
  "Bar chart at first": "Graphique à barres au départ",
  "Show the inverter output in the bar chart (from Energy this year)": "Afficher la sortie de l'onduleur dans le graphique à barres (depuis Énergie cette année)",
  "12 months": "12 mois",
  "Last 12 months": "12 derniers mois",
  "Show the totals at the bottom": "Afficher les totaux en bas",
  "Show when the batteries are full or empty (calculated if they do not report it)": "Afficher quand les batteries seront pleines ou vides (calculé si elles ne le signalent pas)",
  "Tap on the panels": "Appui sur les panneaux",
  "Tap on the battery at the solar inputs": "Appui sur la batterie aux entrées solaires",
  "Tap on the battery at the battery port": "Appui sur la batterie au port batterie",
  "Tap on the inverter": "Appui sur l'onduleur",
  "Tap on Home consumption": "Appui sur la consommation maison",
  "Tap on the grid": "Appui sur le réseau",
  "Tap actions (empty: show the history)": "Actions à l'appui (vide : afficher l'historique)",
  "Day chart starts folded (click its title to open)": "Graphique du jour replié au départ (cliquez sur son titre pour l'ouvrir)",
  "Bar chart starts folded (click its title to open)": "Graphique à barres replié au départ (cliquez sur son titre pour l'ouvrir)",
  "Fold a chart by clicking its title": "Replier un graphique en cliquant sur son titre",
  SoH: "SoH",
  cycles: "cycles",
  "Share of today's home consumption that did not come from the grid": "Part de la consommation de la maison aujourd'hui qui ne venait pas du réseau",
  empty: "vide",
  "no new data": "pas de nouvelles données",
  // Consumers
  "Electric car": "Voiture électrique",
  Heating: "Chauffage",
  "Heat pump": "Pompe à chaleur",
  "Water heater": "Chauffe-eau",
  "Air conditioner": "Climatisation",
  "Washing machine": "Lave-linge",
  Dryer: "Sèche-linge",
  Fridge: "Réfrigérateur",
  "3D printer": "Imprimante 3D",
  "Network switch": "Switch réseau",
  Wallbox: "Borne de recharge",
  "E-bike": "Vélo électrique",
  Dishwasher: "Lave-vaisselle",
  Oven: "Four",
  "Coffee machine": "Machine à café",
  Freezer: "Congélateur",
  Sauna: "Sauna",
  "Pool pump": "Pompe de piscine",
  Aquarium: "Aquarium",
  TV: "Téléviseur",
  "Server / NAS": "Serveur / NAS",
  Light: "Éclairage",
  Lamp: "Lampe",
  Consumer: "Consommateur",

  // Editor
  "Energy flow of balcony solar systems with batteries": "Flux d'énergie des centrales solaires de balcon avec batteries",
  Title: "Titre",
  "Show power slider": "Afficher le curseur de puissance",
  "Show priority selector": "Afficher le choix de la priorité",
  "Show total solar power": "Afficher la puissance solaire totale",
  "Show solar energy today": "Afficher l'énergie solaire d'aujourd'hui",
  "Show total battery capacity": "Afficher la capacité totale des batteries",
  "Show self-sufficiency today": "Afficher l'autonomie d'aujourd'hui",
  "Energy meter drawn from the grid (kWh, optional, more precise)": "Compteur d'énergie soutirée du réseau (kWh, facultatif, plus précis)",
  "Energy meter fed into the grid (kWh, optional, more precise)": "Compteur d'énergie injectée dans le réseau (kWh, facultatif, plus précis)",
  "Show energy from the grid today": "Afficher l'énergie du réseau d'aujourd'hui",
  "Show feed-in today": "Afficher l'injection d'aujourd'hui",
  "Show chart of today": "Afficher le graphique d'aujourd'hui",
  "Show the batteries in the chart": "Afficher les batteries dans le graphique",
  "Show the last 7 days": "Afficher les 7 derniers jours",
  "Compact header (title, solar power and status in one line)": "En-tête compact (titre, puissance solaire et état sur une ligne)",
  "Show each consumer's share of the home consumption": "Afficher la part de chaque consommateur dans la consommation de la maison",
  "State of health (%)": "État de santé (%)",
  "Charge cycles": "Cycles de charge",
  Wiring: "Câblage",
  Devices: "Appareils",
  Display: "Affichage",
  Behaviour: "Comportement",
  "Solar input": "Entrée solaire",
  "battery port": "port batterie",
  "Show warnings (offline, empty battery)": "Afficher les avertissements (hors ligne, batterie vide)",
  "Warn when a device sends no new data for (0: off)": "Avertir si un appareil n'envoie pas de nouvelles données pendant (0 : désactivé)",
  "Colours (empty: colours of your theme)": "Couleurs (vide : couleurs de votre thème)",
  Solar: "Solaire",
  Home: "Maison",
  "Grid (drawn from it)": "Réseau (consommé)",
  "Feed-in": "Injection",
  Warnings: "Avertissements",
  "Capacity of battery": "Capacité de la batterie",
  "Capacity of the main unit": "Capacité de l'unité principale",
  "Capacity of the extra battery": "Capacité de la batterie supplémentaire",
  "Capacity of each battery": "Capacité de chaque batterie",
  "Ignore flows below": "Ignorer les flux inférieurs à",
  Layout: "Disposition",
  "Show the energy flow diagram (off: only the charts and totals)": "Afficher le schéma des flux d'énergie (désactivé : seulement les graphiques et les totaux)",
  "Short view on narrow cards below (0: off)": "Vue courte pour les cartes plus étroites que (0 : désactivé)",
  "Totals at the bottom": "Totaux en bas",
  Charts: "Graphiques",
  Controls: "Commandes",
  "Lines and moving dots": "Lignes et points animés",
  "Moving dots": "Points animés",
  "Fastest dots from": "Points les plus rapides à partir de",
  Slow: "Lent",
  Normal: "Normal",
  Fast: "Rapide",
  "Off (dots stand still)": "Désactivé (points immobiles)",
  "Widescreen layout (for a double-width section)": "Disposition large (pour une section double largeur)",
  "Show pictures": "Afficher les images",
  "Panels and solar inputs": "Panneaux et entrées solaires",
  "Solar power now (optional; without it, the sum of the solar inputs)": "Puissance solaire actuelle (facultatif ; sinon la somme des entrées solaires)",
  "Connected to solar input": "Raccordé à l'entrée solaire",
  "Panels on solar input 1 (if panels are connected)": "Panneaux sur l'entrée solaire 1 (si des panneaux sont raccordés)",
  "Panels on solar input 2 (if panels are connected)": "Panneaux sur l'entrée solaire 2 (si des panneaux sont raccordés)",
  "Panels on the battery at the solar inputs": "Panneaux sur la batterie aux entrées solaires",
  "Panels on the battery at the battery port": "Panneaux sur la batterie au port batterie",
  "Solar panels": "Panneaux solaires",
  "Battery only": "Batterie seule",
  Nothing: "Rien",
  "Battery at the solar inputs": "Batterie aux entrées solaires",
  "Battery at the battery port": "Batterie au port batterie",
  "Its name (empty: name of the battery)": "Son nom (vide : nom de la batterie)",
  "Other battery": "Autre batterie",
  "Rack battery": "Batterie en rack",
  "Rack battery (LiFePO4)": "Batterie en rack (LiFePO4)",
  "Your own pictures (optional)": "Vos propres images (facultatif)",
  "Battery at the solar inputs (address, e.g. /local/noah.png)": "Batterie aux entrées solaires (adresse, p. ex. /local/noah.png)",
  "Battery at the battery port (address)": "Batterie au port batterie (adresse)",
  Inverter: "Onduleur",
  "Other inverter": "Autre onduleur",
  "Its name (empty: name of the inverter)": "Son nom (vide : nom de l'onduleur)",
  "Inverter (address)": "Onduleur (adresse)",
  "Battery at the solar inputs (optional)": "Batterie aux entrées solaires (facultatif)",
  "Power consumers (optional)": "Consommateurs (facultatif)",
  Totals: "Totaux",
  "Integrated in the battery (e.g. Stream 5000, SolarFlow 2400 Pro)": "Intégré à la batterie (p. ex. Stream 5000, SolarFlow 2400 Pro)",
  "EcoFlow Stream 5000 (inverter built in)": "EcoFlow Stream 5000 (onduleur intégré)",
  "Zendure SolarFlow 2400 Pro (inverter built in)": "Zendure SolarFlow 2400 Pro (onduleur intégré)",
  "Automatic (one row in the short view and widescreen)": "Automatique (une ligne en vue courte et en disposition large)",
  "One row": "Une ligne",
  "Two rows": "Deux lignes",
  "Short view (less height; not with widescreen)": "Vue courte (moins haute ; pas avec la disposition large)",
  "Consumers shown (below Home up to 9, in widescreen up to 6)": "Consommateurs affichés (jusqu'à 9 sous la maison, jusqu'à 6 en écran large)",
  "Show consumers to the right of Home (normal layout)": "Afficher les consommateurs à droite de la maison (disposition normale)",
  "Keep the consumers in their order instead of sorting them by power": "Garder les consommateurs dans leur ordre au lieu de les trier par puissance",
  "Hide consumers using less than this (0: show all)": "Masquer les consommateurs en dessous de cette puissance (0 : tout afficher)",
  "Show untracked consumption": "Afficher la consommation non mesurée",
  "Show the untracked consumption in the head of the consumers, instead of their total": "Afficher la consommation non mesurée en haut des consommateurs, à la place de leur total",
  "Name of the untracked consumption (empty: Untracked)": "Nom de la consommation non mesurée (vide : Non mesuré)",
  "Power sensor (adds the consumer)": "Capteur de puissance (ajoute le consommateur)",
  "Name (empty: name of the picture)": "Nom (vide : nom de l'image)",
  Picture: "Image",
  "Smart plug (e.g. Shelly Plug)": "Prise connectée (p. ex. Shelly Plug)",
  Status: "État",
  "Solar input 1 power": "Puissance de l'entrée solaire 1",
  "Solar input 2 power": "Puissance de l'entrée solaire 2",
  "Solar input 1 voltage": "Tension de l'entrée solaire 1",
  "Solar input 1 current": "Courant de l'entrée solaire 1",
  "Solar input 1 temperature": "Température de l'entrée solaire 1",
  "Solar input 2 voltage": "Tension de l'entrée solaire 2",
  "Solar input 2 current": "Courant de l'entrée solaire 2",
  "Solar input 2 temperature": "Température de l'entrée solaire 2",
  "Battery port power (from the battery)": "Puissance du port batterie (de la batterie)",
  "Inverter output power": "Puissance de sortie de l'onduleur",
  "Custom load power": "Puissance réglée",
  "Power supply mode": "Mode d'alimentation",
  "Minimum discharge level": "Niveau de décharge minimal",
  "Battery level, total": "Charge totale",
  "Battery level, main unit": "Charge de l'unité principale",
  "Battery level, extra battery": "Charge de la batterie supplémentaire",
  "Battery level, battery": "Charge de la batterie",
  "Battery temperature": "Température de la batterie",
  "Battery heating (on while it heats)": "Chauffage de la batterie (activé pendant le chauffage)",
  heating: "chauffe",
  "Total input power": "Puissance d'entrée totale",
  "Total output power": "Puissance de sortie totale",
  "Charge remaining time": "Temps restant jusqu'à pleine charge",
  "Discharge remaining time": "Temps restant jusqu'à vide",
  "Solar input power": "Puissance solaire",
  "Solar energy today": "Énergie solaire aujourd'hui",
  "Discharge limit": "Limite de décharge",
  "Charging power": "Puissance de charge",
  "Discharge power": "Puissance de décharge",
  Connectivity: "Connexion",
  "Energy today": "Énergie aujourd'hui",
  "Energy this month": "Énergie ce mois-ci",
  "Energy this year": "Énergie cette année",
  "Live power": "Puissance actuelle",
  "Grid meter power (negative when exporting)": "Puissance du compteur (négative en injection)",
  "Home consumption power (optional; without it, inverter output plus grid)": "Puissance de la consommation maison (facultatif ; sinon onduleur plus réseau)",
};

const DUTCH = {
  "Solar, inverter, home and grid power of today and the past days as charts": "Zonne-, omvormer-, huis- en netvermogen van vandaag en de afgelopen dagen als grafieken",
  // Card
  Online: "Online",
  offline: "offline",
  panel: "paneel",
  panels: "panelen",
  on: "op",
  without: "zonder",
  Battery: "Batterij",
  Main: "Hoofd",
  Extra: "Extra",
  output: "uitgang",
  Idle: "Stand-by",
  Charging: "Laadt",
  Discharging: "Ontlaadt",
  Using: "Ontlaadt",
  "Full in": "Vol over",
  left: "over",
  "set to": "doel",
  "to home": "naar huis",
  Grid: "Net",
  "From grid": "Van het net",
  "To grid": "Naar het net",
  "Home consumption": "Huisverbruik",
  Consumers: "Verbruikers",
  Untracked: "Niet gemeten",
  "Solar now": "Zon nu",
  "Solar today": "Zon vandaag",
  Batteries: "Batterijen",
  Today: "Vandaag",
  "This month": "Deze maand",
  "This year": "Dit jaar",
  "Power to home": "Vermogen naar huis",
  Priority: "Prioriteit",
  "Power supply": "Stroomvoorziening",
  "Power storage": "Opslag",
  "Self-sufficiency": "Zelfvoorziening",
  "From grid today": "Van het net vandaag",
  "Feed-in today": "Geleverd vandaag",
  "Power today": "Vermogen vandaag",
  "Power on": "Vermogen op",
  "Back to today": "Terug naar vandaag",
  "Check these sensors": "Controleer deze sensoren",
  "not set": "niet ingesteld",
  "not found": "niet gevonden",
  "not in W or kW": "niet in W of kW",
  "no statistics (state_class), needed for the charts and totals": "geen statistieken (state_class), nodig voor grafieken en totalen",
  "No data yet": "Nog geen gegevens",
  "up to": "tot",
  "Last 7 days": "Laatste 7 dagen",
  "Last 30 days": "Laatste 30 dagen",
  "7 days": "7 dagen",
  "30 days": "30 dagen",
  "Previous day": "Vorige dag",
  "Next day": "Volgende dag",
  "Bar chart at first": "Staafdiagram bij het begin",
  "Show the inverter output in the bar chart (from Energy this year)": "Uitvoer van de omvormer in het staafdiagram tonen (uit Energie dit jaar)",
  "12 months": "12 maanden",
  "Last 12 months": "Laatste 12 maanden",
  "Show the totals at the bottom": "Totalen onderaan tonen",
  "Show when the batteries are full or empty (calculated if they do not report it)": "Tonen wanneer de batterijen vol of leeg zijn (berekend als ze het niet melden)",
  "Tap on the panels": "Tikken op de panelen",
  "Tap on the battery at the solar inputs": "Tikken op de batterij aan de zonne-ingangen",
  "Tap on the battery at the battery port": "Tikken op de batterij aan de batterijaansluiting",
  "Tap on the inverter": "Tikken op de omvormer",
  "Tap on Home consumption": "Tikken op het huisverbruik",
  "Tap on the grid": "Tikken op het net",
  "Tap actions (empty: show the history)": "Acties bij tikken (leeg: geschiedenis tonen)",
  "Day chart starts folded (click its title to open)": "Dagdiagram start ingeklapt (klik op de titel om het te openen)",
  "Bar chart starts folded (click its title to open)": "Staafdiagram start ingeklapt (klik op de titel om het te openen)",
  "Fold a chart by clicking its title": "Diagram inklappen door op de titel te klikken",
  SoH: "SoH",
  cycles: "cycli",
  "Share of today's home consumption that did not come from the grid": "Deel van het huisverbruik van vandaag dat niet van het net kwam",
  empty: "leeg",
  "no new data": "geen nieuwe gegevens",
  // Consumers
  "Electric car": "Elektrische auto",
  Heating: "Verwarming",
  "Heat pump": "Warmtepomp",
  "Water heater": "Boiler",
  "Air conditioner": "Airco",
  "Washing machine": "Wasmachine",
  Dryer: "Droger",
  Fridge: "Koelkast",
  "3D printer": "3D-printer",
  "Network switch": "Netwerkswitch",
  Wallbox: "Laadpaal",
  "E-bike": "E-bike",
  Dishwasher: "Vaatwasser",
  Oven: "Oven",
  "Coffee machine": "Koffiemachine",
  Freezer: "Vriezer",
  Sauna: "Sauna",
  "Pool pump": "Zwembadpomp",
  Aquarium: "Aquarium",
  TV: "Tv",
  "Server / NAS": "Server / NAS",
  Light: "Licht",
  Lamp: "Lamp",
  Consumer: "Verbruiker",

  // Editor
  "Energy flow of balcony solar systems with batteries": "Energiestroom van balkoncentrales met batterijen",
  Title: "Titel",
  "Show power slider": "Vermogensschuif tonen",
  "Show priority selector": "Keuze van de prioriteit tonen",
  "Show total solar power": "Totaal zonnevermogen tonen",
  "Show solar energy today": "Zonne-energie van vandaag tonen",
  "Show total battery capacity": "Totale batterijcapaciteit tonen",
  "Show self-sufficiency today": "Zelfvoorziening van vandaag tonen",
  "Energy meter drawn from the grid (kWh, optional, more precise)": "Energiemeter afname van het net (kWh, optioneel, nauwkeuriger)",
  "Energy meter fed into the grid (kWh, optional, more precise)": "Energiemeter teruglevering aan het net (kWh, optioneel, nauwkeuriger)",
  "Show energy from the grid today": "Energie van het net van vandaag tonen",
  "Show feed-in today": "Teruglevering van vandaag tonen",
  "Show chart of today": "Grafiek van vandaag tonen",
  "Show the batteries in the chart": "Batterijen in de grafiek tonen",
  "Show the last 7 days": "Laatste 7 dagen tonen",
  "Compact header (title, solar power and status in one line)": "Compacte kop (titel, zonnevermogen en status op één regel)",
  "Show each consumer's share of the home consumption": "Aandeel van elke verbruiker in het huisverbruik tonen",
  "State of health (%)": "Gezondheid (%)",
  "Charge cycles": "Laadcycli",
  Wiring: "Bedrading",
  Devices: "Apparaten",
  Display: "Weergave",
  Behaviour: "Gedrag",
  "Solar input": "Zonne-ingang",
  "battery port": "batterijaansluiting",
  "Show warnings (offline, empty battery)": "Waarschuwingen tonen (offline, lege batterij)",
  "Warn when a device sends no new data for (0: off)": "Waarschuwen als een apparaat zo lang geen nieuwe gegevens stuurt (0: uit)",
  "Colours (empty: colours of your theme)": "Kleuren (leeg: kleuren van je thema)",
  Solar: "Zon",
  Home: "Huis",
  "Grid (drawn from it)": "Net (afgenomen)",
  "Feed-in": "Teruglevering",
  Warnings: "Waarschuwingen",
  "Capacity of battery": "Capaciteit van batterij",
  "Capacity of the main unit": "Capaciteit van het hoofdapparaat",
  "Capacity of the extra battery": "Capaciteit van de extra batterij",
  "Capacity of each battery": "Capaciteit per batterij",
  "Ignore flows below": "Stromen negeren onder",
  Layout: "Weergave",
  "Show the energy flow diagram (off: only the charts and totals)": "Energiestroomschema tonen (uit: alleen grafieken en totalen)",
  "Short view on narrow cards below (0: off)": "Korte weergave bij kaarten smaller dan (0: uit)",
  "Totals at the bottom": "Totalen onderaan",
  Charts: "Grafieken",
  Controls: "Bediening",
  "Lines and moving dots": "Lijnen en bewegende punten",
  "Moving dots": "Bewegende punten",
  "Fastest dots from": "Snelste punten vanaf",
  Slow: "Langzaam",
  Normal: "Normaal",
  Fast: "Snel",
  "Off (dots stand still)": "Uit (punten staan stil)",
  "Widescreen layout (for a double-width section)": "Breedbeeld (voor een sectie van dubbele breedte)",
  "Show pictures": "Afbeeldingen tonen",
  "Panels and solar inputs": "Panelen en zonne-ingangen",
  "Solar power now (optional; without it, the sum of the solar inputs)": "Zonnevermogen nu (optioneel; zonder: de som van de zonne-ingangen)",
  "Connected to solar input": "Aangesloten op zonne-ingang",
  "Panels on solar input 1 (if panels are connected)": "Panelen op zonne-ingang 1 (als er panelen zijn aangesloten)",
  "Panels on solar input 2 (if panels are connected)": "Panelen op zonne-ingang 2 (als er panelen zijn aangesloten)",
  "Panels on the battery at the solar inputs": "Panelen op de batterij aan de zonne-ingangen",
  "Panels on the battery at the battery port": "Panelen op de batterij aan de batterijaansluiting",
  "Solar panels": "Zonnepanelen",
  "Battery only": "Alleen batterij",
  Nothing: "Niets",
  "Battery at the solar inputs": "Batterij aan de zonne-ingangen",
  "Battery at the battery port": "Batterij aan de batterijaansluiting",
  "Its name (empty: name of the battery)": "Naam (leeg: naam van de batterij)",
  "Other battery": "Andere batterij",
  "Rack battery": "Rackbatterij",
  "Rack battery (LiFePO4)": "Rackbatterij (LiFePO4)",
  "Your own pictures (optional)": "Eigen afbeeldingen (optioneel)",
  "Battery at the solar inputs (address, e.g. /local/noah.png)": "Batterij aan de zonne-ingangen (adres, bijv. /local/noah.png)",
  "Battery at the battery port (address)": "Batterij aan de batterijaansluiting (adres)",
  Inverter: "Omvormer",
  "Other inverter": "Andere omvormer",
  "Its name (empty: name of the inverter)": "Naam (leeg: naam van de omvormer)",
  "Inverter (address)": "Omvormer (adres)",
  "Battery at the solar inputs (optional)": "Batterij aan de zonne-ingangen (optioneel)",
  "Power consumers (optional)": "Verbruikers (optioneel)",
  Totals: "Totalen",
  "Integrated in the battery (e.g. Stream 5000, SolarFlow 2400 Pro)": "Ingebouwd in de batterij (bijv. Stream 5000, SolarFlow 2400 Pro)",
  "EcoFlow Stream 5000 (inverter built in)": "EcoFlow Stream 5000 (omvormer ingebouwd)",
  "Zendure SolarFlow 2400 Pro (inverter built in)": "Zendure SolarFlow 2400 Pro (omvormer ingebouwd)",
  "Automatic (one row in the short view and widescreen)": "Automatisch (één rij in de korte weergave en breedbeeld)",
  "One row": "Eén rij",
  "Two rows": "Twee rijen",
  "Short view (less height; not with widescreen)": "Korte weergave (minder hoog; niet met breedbeeld)",
  "Consumers shown (below Home up to 9, in widescreen up to 6)": "Getoonde verbruikers (onder het huis tot 9, in breedbeeld tot 6)",
  "Show consumers to the right of Home (normal layout)": "Verbruikers rechts van het huis tonen (normale weergave)",
  "Keep the consumers in their order instead of sorting them by power": "Verbruikers in hun volgorde laten in plaats van op vermogen te sorteren",
  "Hide consumers using less than this (0: show all)": "Verbruikers onder dit vermogen verbergen (0: alle tonen)",
  "Show untracked consumption": "Niet gemeten verbruik tonen",
  "Show the untracked consumption in the head of the consumers, instead of their total": "Niet gemeten verbruik bovenaan bij de verbruikers tonen, in plaats van hun totaal",
  "Name of the untracked consumption (empty: Untracked)": "Naam van het niet gemeten verbruik (leeg: Niet gemeten)",
  "Power sensor (adds the consumer)": "Vermogenssensor (voegt de verbruiker toe)",
  "Name (empty: name of the picture)": "Naam (leeg: naam van de afbeelding)",
  Picture: "Afbeelding",
  "Smart plug (e.g. Shelly Plug)": "Slimme stekker (bijv. Shelly Plug)",
  Status: "Status",
  "Solar input 1 power": "Vermogen zonne-ingang 1",
  "Solar input 2 power": "Vermogen zonne-ingang 2",
  "Solar input 1 voltage": "Spanning zonne-ingang 1",
  "Solar input 1 current": "Stroom zonne-ingang 1",
  "Solar input 1 temperature": "Temperatuur zonne-ingang 1",
  "Solar input 2 voltage": "Spanning zonne-ingang 2",
  "Solar input 2 current": "Stroom zonne-ingang 2",
  "Solar input 2 temperature": "Temperatuur zonne-ingang 2",
  "Battery port power (from the battery)": "Vermogen batterijaansluiting (uit de batterij)",
  "Inverter output power": "Uitgangsvermogen van de omvormer",
  "Custom load power": "Ingesteld vermogen",
  "Power supply mode": "Voedingsmodus",
  "Minimum discharge level": "Minimaal ontlaadniveau",
  "Battery level, total": "Laadniveau totaal",
  "Battery level, main unit": "Laadniveau hoofdapparaat",
  "Battery level, extra battery": "Laadniveau extra batterij",
  "Battery level, battery": "Laadniveau batterij",
  "Battery temperature": "Batterijtemperatuur",
  "Battery heating (on while it heats)": "Batterijverwarming (aan zolang hij verwarmt)",
  heating: "verwarmt",
  "Total input power": "Totaal ingangsvermogen",
  "Total output power": "Totaal uitgangsvermogen",
  "Charge remaining time": "Resterende tijd tot vol",
  "Discharge remaining time": "Resterende tijd tot leeg",
  "Solar input power": "Zonnevermogen",
  "Solar energy today": "Zonne-energie vandaag",
  "Discharge limit": "Ontlaadgrens",
  "Charging power": "Laadvermogen",
  "Discharge power": "Ontlaadvermogen",
  Connectivity: "Verbinding",
  "Energy today": "Energie vandaag",
  "Energy this month": "Energie deze maand",
  "Energy this year": "Energie dit jaar",
  "Live power": "Huidig vermogen",
  "Grid meter power (negative when exporting)": "Vermogen van de meter (negatief bij teruglevering)",
  "Home consumption power (optional; without it, inverter output plus grid)": "Vermogen van het huisverbruik (optioneel; anders omvormer plus net)",
};

const ITALIAN = {
  "Solar, inverter, home and grid power of today and the past days as charts": "Potenza solare, dell'inverter, della casa e della rete di oggi e dei giorni passati come grafici",
  // Card
  Online: "Online",
  offline: "offline",
  panel: "pannello",
  panels: "pannelli",
  on: "su",
  without: "senza",
  Battery: "Batteria",
  Main: "Principale",
  Extra: "Extra",
  output: "uscita",
  Idle: "Standby",
  Charging: "In carica",
  Discharging: "In scarica",
  Using: "In scarica",
  "Full in": "Piena tra",
  left: "rimanenti",
  "set to": "imp.",
  "to home": "verso casa",
  Grid: "Rete",
  "From grid": "Dalla rete",
  "To grid": "Verso la rete",
  "Home consumption": "Consumo casa",
  Consumers: "Utenze",
  Untracked: "Non misurato",
  "Solar now": "Solare ora",
  "Solar today": "Solare oggi",
  Batteries: "Batterie",
  Today: "Oggi",
  "This month": "Questo mese",
  "This year": "Quest'anno",
  "Power to home": "Potenza verso casa",
  Priority: "Priorità",
  "Power supply": "Alimentazione",
  "Power storage": "Accumulo",
  "Self-sufficiency": "Autosufficienza",
  "From grid today": "Dalla rete oggi",
  "Feed-in today": "Immissione oggi",
  "Power today": "Potenza oggi",
  "Power on": "Potenza del",
  "Back to today": "Torna a oggi",
  "Check these sensors": "Controlla questi sensori",
  "not set": "non impostato",
  "not found": "non trovato",
  "not in W or kW": "non in W o kW",
  "no statistics (state_class), needed for the charts and totals": "nessuna statistica (state_class), necessaria per grafici e totali",
  "No data yet": "Ancora nessun dato",
  "up to": "fino a",
  "Last 7 days": "Ultimi 7 giorni",
  "Last 30 days": "Ultimi 30 giorni",
  "7 days": "7 giorni",
  "30 days": "30 giorni",
  "Previous day": "Giorno precedente",
  "Next day": "Giorno successivo",
  "Bar chart at first": "Grafico a barre all'inizio",
  "Show the inverter output in the bar chart (from Energy this year)": "Mostra l'uscita dell'inverter nel grafico a barre (da Energia quest'anno)",
  "12 months": "12 mesi",
  "Last 12 months": "Ultimi 12 mesi",
  "Show the totals at the bottom": "Mostra i totali in basso",
  "Show when the batteries are full or empty (calculated if they do not report it)": "Mostra quando le batterie saranno piene o vuote (calcolato se non lo segnalano)",
  "Tap on the panels": "Tocco sui pannelli",
  "Tap on the battery at the solar inputs": "Tocco sulla batteria agli ingressi solari",
  "Tap on the battery at the battery port": "Tocco sulla batteria alla porta batteria",
  "Tap on the inverter": "Tocco sull'inverter",
  "Tap on Home consumption": "Tocco sul consumo casa",
  "Tap on the grid": "Tocco sulla rete",
  "Tap actions (empty: show the history)": "Azioni al tocco (vuoto: mostra la cronologia)",
  "Day chart starts folded (click its title to open)": "Grafico del giorno chiuso all'inizio (clic sul titolo per aprirlo)",
  "Bar chart starts folded (click its title to open)": "Grafico a barre chiuso all'inizio (clic sul titolo per aprirlo)",
  "Fold a chart by clicking its title": "Chiudi un grafico con un clic sul titolo",
  SoH: "SoH",
  cycles: "cicli",
  "Share of today's home consumption that did not come from the grid": "Quota del consumo di casa di oggi che non è venuta dalla rete",
  empty: "scarica",
  "no new data": "nessun dato nuovo",
  // Consumers
  "Electric car": "Auto elettrica",
  Heating: "Riscaldamento",
  "Heat pump": "Pompa di calore",
  "Water heater": "Scaldabagno",
  "Air conditioner": "Condizionatore",
  "Washing machine": "Lavatrice",
  Dryer: "Asciugatrice",
  Fridge: "Frigorifero",
  "3D printer": "Stampante 3D",
  "Network switch": "Switch di rete",
  Wallbox: "Wallbox",
  "E-bike": "E-bike",
  Dishwasher: "Lavastoviglie",
  Oven: "Forno",
  "Coffee machine": "Macchina da caffè",
  Freezer: "Congelatore",
  Sauna: "Sauna",
  "Pool pump": "Pompa della piscina",
  Aquarium: "Acquario",
  TV: "TV",
  "Server / NAS": "Server / NAS",
  Light: "Luce",
  Lamp: "Lampada",
  Consumer: "Utenza",

  // Editor
  "Energy flow of balcony solar systems with batteries": "Flusso di energia degli impianti solari da balcone con batterie",
  Title: "Titolo",
  "Show power slider": "Mostra il cursore della potenza",
  "Show priority selector": "Mostra la scelta della priorità",
  "Show total solar power": "Mostra la potenza solare totale",
  "Show solar energy today": "Mostra l'energia solare di oggi",
  "Show total battery capacity": "Mostra la capacità totale delle batterie",
  "Show self-sufficiency today": "Mostra l'autosufficienza di oggi",
  "Energy meter drawn from the grid (kWh, optional, more precise)": "Contatore energia prelevata dalla rete (kWh, facoltativo, più preciso)",
  "Energy meter fed into the grid (kWh, optional, more precise)": "Contatore energia immessa in rete (kWh, facoltativo, più preciso)",
  "Show energy from the grid today": "Mostra l'energia dalla rete di oggi",
  "Show feed-in today": "Mostra l'immissione di oggi",
  "Show chart of today": "Mostra il grafico di oggi",
  "Show the batteries in the chart": "Mostra le batterie nel grafico",
  "Show the last 7 days": "Mostra gli ultimi 7 giorni",
  "Compact header (title, solar power and status in one line)": "Intestazione compatta (titolo, potenza solare e stato su una riga)",
  "Show each consumer's share of the home consumption": "Mostra la quota di ogni utenza nel consumo di casa",
  "State of health (%)": "Stato di salute (%)",
  "Charge cycles": "Cicli di carica",
  Wiring: "Collegamenti",
  Devices: "Dispositivi",
  Display: "Aspetto",
  Behaviour: "Comportamento",
  "Solar input": "Ingresso solare",
  "battery port": "porta batteria",
  "Show warnings (offline, empty battery)": "Mostra gli avvisi (offline, batteria scarica)",
  "Warn when a device sends no new data for (0: off)": "Avvisa se un dispositivo non invia nuovi dati per (0: disattivato)",
  "Colours (empty: colours of your theme)": "Colori (vuoto: colori del tuo tema)",
  Solar: "Solare",
  Home: "Casa",
  "Grid (drawn from it)": "Rete (prelievo)",
  "Feed-in": "Immissione",
  Warnings: "Avvisi",
  "Capacity of battery": "Capacità della batteria",
  "Capacity of the main unit": "Capacità dell'unità principale",
  "Capacity of the extra battery": "Capacità della batteria aggiuntiva",
  "Capacity of each battery": "Capacità di ogni batteria",
  "Ignore flows below": "Ignora i flussi sotto",
  Layout: "Aspetto",
  "Show the energy flow diagram (off: only the charts and totals)": "Mostra lo schema dei flussi di energia (spento: solo grafici e totali)",
  "Short view on narrow cards below (0: off)": "Vista corta per schede più strette di (0: disattivato)",
  "Totals at the bottom": "Totali in basso",
  Charts: "Grafici",
  Controls: "Comandi",
  "Lines and moving dots": "Linee e punti in movimento",
  "Moving dots": "Punti in movimento",
  "Fastest dots from": "Punti più veloci da",
  Slow: "Lento",
  Normal: "Normale",
  Fast: "Veloce",
  "Off (dots stand still)": "Disattivato (punti fermi)",
  "Widescreen layout (for a double-width section)": "Layout panoramico (per una sezione a doppia larghezza)",
  "Show pictures": "Mostra le immagini",
  "Panels and solar inputs": "Pannelli e ingressi solari",
  "Solar power now (optional; without it, the sum of the solar inputs)": "Potenza solare attuale (facoltativo; altrimenti la somma degli ingressi solari)",
  "Connected to solar input": "Collegato all'ingresso solare",
  "Panels on solar input 1 (if panels are connected)": "Pannelli sull'ingresso solare 1 (se sono collegati pannelli)",
  "Panels on solar input 2 (if panels are connected)": "Pannelli sull'ingresso solare 2 (se sono collegati pannelli)",
  "Panels on the battery at the solar inputs": "Pannelli sulla batteria agli ingressi solari",
  "Panels on the battery at the battery port": "Pannelli sulla batteria alla porta batteria",
  "Solar panels": "Pannelli solari",
  "Battery only": "Solo batteria",
  Nothing: "Niente",
  "Battery at the solar inputs": "Batteria agli ingressi solari",
  "Battery at the battery port": "Batteria alla porta batteria",
  "Its name (empty: name of the battery)": "Nome (vuoto: nome della batteria)",
  "Other battery": "Altra batteria",
  "Rack battery": "Batteria rack",
  "Rack battery (LiFePO4)": "Batteria rack (LiFePO4)",
  "Your own pictures (optional)": "Immagini proprie (facoltativo)",
  "Battery at the solar inputs (address, e.g. /local/noah.png)": "Batteria agli ingressi solari (indirizzo, ad es. /local/noah.png)",
  "Battery at the battery port (address)": "Batteria alla porta batteria (indirizzo)",
  Inverter: "Inverter",
  "Other inverter": "Altro inverter",
  "Its name (empty: name of the inverter)": "Nome (vuoto: nome dell'inverter)",
  "Inverter (address)": "Inverter (indirizzo)",
  "Battery at the solar inputs (optional)": "Batteria agli ingressi solari (facoltativo)",
  "Power consumers (optional)": "Utenze (facoltativo)",
  Totals: "Totali",
  "Integrated in the battery (e.g. Stream 5000, SolarFlow 2400 Pro)": "Integrato nella batteria (ad es. Stream 5000, SolarFlow 2400 Pro)",
  "EcoFlow Stream 5000 (inverter built in)": "EcoFlow Stream 5000 (inverter integrato)",
  "Zendure SolarFlow 2400 Pro (inverter built in)": "Zendure SolarFlow 2400 Pro (inverter integrato)",
  "Automatic (one row in the short view and widescreen)": "Automatico (una riga nella vista corta e nel layout panoramico)",
  "One row": "Una riga",
  "Two rows": "Due righe",
  "Short view (less height; not with widescreen)": "Vista corta (meno alta; non con il layout panoramico)",
  "Consumers shown (below Home up to 9, in widescreen up to 6)": "Utenze mostrate (sotto la casa fino a 9, su schermo largo fino a 6)",
  "Show consumers to the right of Home (normal layout)": "Mostra le utenze a destra della casa (layout normale)",
  "Keep the consumers in their order instead of sorting them by power": "Mantieni le utenze nel loro ordine invece di ordinarle per potenza",
  "Hide consumers using less than this (0: show all)": "Nascondi le utenze sotto questa potenza (0: mostra tutte)",
  "Show untracked consumption": "Mostra il consumo non misurato",
  "Show the untracked consumption in the head of the consumers, instead of their total": "Mostra il consumo non misurato in cima alle utenze, al posto del loro totale",
  "Name of the untracked consumption (empty: Untracked)": "Nome del consumo non misurato (vuoto: Non misurato)",
  "Power sensor (adds the consumer)": "Sensore di potenza (aggiunge l'utenza)",
  "Name (empty: name of the picture)": "Nome (vuoto: nome dell'immagine)",
  Picture: "Immagine",
  "Smart plug (e.g. Shelly Plug)": "Presa smart (ad es. Shelly Plug)",
  Status: "Stato",
  "Solar input 1 power": "Potenza ingresso solare 1",
  "Solar input 2 power": "Potenza ingresso solare 2",
  "Solar input 1 voltage": "Tensione ingresso solare 1",
  "Solar input 1 current": "Corrente ingresso solare 1",
  "Solar input 1 temperature": "Temperatura ingresso solare 1",
  "Solar input 2 voltage": "Tensione ingresso solare 2",
  "Solar input 2 current": "Corrente ingresso solare 2",
  "Solar input 2 temperature": "Temperatura ingresso solare 2",
  "Battery port power (from the battery)": "Potenza porta batteria (dalla batteria)",
  "Inverter output power": "Potenza in uscita dell'inverter",
  "Custom load power": "Potenza impostata",
  "Power supply mode": "Modalità di alimentazione",
  "Minimum discharge level": "Livello minimo di scarica",
  "Battery level, total": "Livello di carica totale",
  "Battery level, main unit": "Livello di carica unità principale",
  "Battery level, extra battery": "Livello di carica batteria aggiuntiva",
  "Battery level, battery": "Livello di carica batteria",
  "Battery temperature": "Temperatura della batteria",
  "Battery heating (on while it heats)": "Riscaldamento della batteria (acceso mentre riscalda)",
  heating: "in riscaldamento",
  "Total input power": "Potenza in ingresso totale",
  "Total output power": "Potenza in uscita totale",
  "Charge remaining time": "Tempo alla carica completa",
  "Discharge remaining time": "Tempo alla scarica completa",
  "Solar input power": "Potenza solare",
  "Solar energy today": "Energia solare oggi",
  "Discharge limit": "Limite di scarica",
  "Charging power": "Potenza di carica",
  "Discharge power": "Potenza di scarica",
  Connectivity: "Connessione",
  "Energy today": "Energia oggi",
  "Energy this month": "Energia questo mese",
  "Energy this year": "Energia quest'anno",
  "Live power": "Potenza attuale",
  "Grid meter power (negative when exporting)": "Potenza del contatore (negativa in immissione)",
  "Home consumption power (optional; without it, inverter output plus grid)": "Potenza del consumo casa (opzionale; altrimenti inverter più rete)",
};

const languageOf = (hass) => hass?.locale?.language ?? hass?.language ?? "en";

// Number format from the user profile in Home Assistant; "language" follows the language
const NUMBER_LOCALES = {
  comma_decimal: "en-US", // 1,234.5
  decimal_comma: "de", // 1.234,5
  space_comma: "fr", // 1 234,5
  quote_decimal: "de-CH", // 1'234.5
  none: "en-US", // 1234.5
  system: undefined, // set by the browser
};

const formatNumber = (n, digits, hass) => {
  const format = hass?.locale?.number_format;
  const locale = format in NUMBER_LOCALES ? NUMBER_LOCALES[format] : languageOf(hass);
  return n.toLocaleString(locale, { maximumFractionDigits: digits, useGrouping: format !== "none" });
};

// Languages by their two-letter code; any other language stays English
const LANGUAGES = { de: GERMAN, fr: FRENCH, nl: DUTCH, it: ITALIAN };

const translate = (text, language) => {
  const words = LANGUAGES[String(language).slice(0, 2).toLowerCase()];
  if (!words || typeof text !== "string") return text;
  const [, base, number] = text.match(/^(.*?)( \d+)?$/);
  return words[text] ?? (words[base] ? words[base] + (number ?? "") : text);
};

// ---------- built-in drawings ----------

const gradient = (id, from, to) =>
  `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;

const drawing = (width, height, body) =>
  "data:image/svg+xml," +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}">${body}</svg>`);

const noahUnit = (y) => `
  <rect x="2" y="${y}" width="116" height="60" rx="10" fill="url(#body)" stroke="#8d949b" stroke-width="1.5"/>
  <path d="M14 ${y + 9} H106" stroke="#24272a" stroke-width="4" stroke-linecap="round"/>
  <rect x="12" y="${y + 17}" width="96" height="36" rx="5" fill="#4d5358" stroke="#70777e"/>
  <circle cx="60" cy="${y + 35}" r="13" fill="#17191b"/>
  <path d="M52.5 ${y + 39.5} A9 9 0 1 1 67.5 ${y + 39.5}" fill="none" stroke="#5fd068" stroke-width="3" stroke-linecap="round"/>`;

const solarPanel = (x, y) => `
  <g transform="translate(${x} ${y}) skewX(-8)">
    <rect x="2" y="2" width="36" height="52" rx="2.5" fill="url(#cells)" stroke="#a9b2ba" stroke-width="2.5"/>
    <path d="M14 3 V53 M26 3 V53 M3 12.4 H37 M3 22.8 H37 M3 33.2 H37 M3 43.6 H37" stroke="#8fb4dc" stroke-opacity=".7"/>
    <path d="M4 30 L22 3.500 H31 L4 43 Z" fill="#fff" fill-opacity=".14"/>
  </g>`;

// One drawing with the given number of panels; more than 4 are drawn in two rows, and at most 12
const panelDrawing = (number) => {
  const count = Math.min(12, number);
  const columns = count > 4 ? Math.ceil(count / 2) : count;
  return drawing(columns * 43 + 6, count > 4 ? 114 : 56, `<defs>${gradient("cells", "#3b74b5", "#173a68")}</defs>
    ${Array.from({ length: count }, (_, i) => solarPanel((i % columns) * 43 + 7, Math.floor(i / columns) * 58)).join("")}`);
};

const GRID_DRAWING = drawing(110, 90, `
  <path d="M2 27 Q12 33 22 30 M88 30 Q98 33 108 27 M2 47 Q9 53 16 50 M94 50 Q101 53 108 47" fill="none" stroke="#6f9fc8" stroke-width="2"/>
  <g fill="none" stroke="#858d95" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round">
    <path d="M36 87 L50 22 L55 4 L60 22 L74 87"/>
    <path d="M22 24 H88 M16 44 H94 M22 24 L50 16 M88 24 L60 16 M16 44 L48 34 M94 44 L62 34"/>
    <path d="M50 24 L64 44 L42 62 L74 87 M60 24 L46 44 L68 62 L36 87" stroke-width="2.500"/>
  </g>
  <g fill="#4f9bd8"><circle cx="22" cy="29" r="3.500"/><circle cx="88" cy="29" r="3.500"/>
    <circle cx="16" cy="49" r="3.500"/><circle cx="94" cy="49" r="3.500"/></g>`);

const HOME_DRAWING = drawing(110, 90, `
  <defs>${gradient("wall", "#f4ead9", "#dccbb0")}${gradient("roof", "#cf6a4d", "#a3472f")}</defs>
  <rect x="76" y="10" width="11" height="24" fill="#8c5a48"/>
  <path d="M19 42 L55 12 L91 42 V86 Q91 88 89 88 H21 Q19 88 19 86 Z" fill="url(#wall)" stroke="#a89678" stroke-width="1.500"/>
  <path d="M8 46 L55 7 L102 46" fill="none" stroke="url(#roof)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="62" y="54" width="17" height="34" rx="2" fill="#7a5340"/><circle cx="75" cy="72" r="1.800" fill="#f0c96a"/>
  <rect x="29" y="54" width="22" height="19" rx="2" fill="#ffd873" stroke="#8c7355" stroke-width="2"/>
  <path d="M40 54 V73 M29 63.500 H51" stroke="#8c7355" stroke-width="2"/>`);

// A house with a question mark: consumption in the house that no sensor measures
const UNTRACKED_DRAWING = drawing(100, 100, `
  <defs>${gradient("wall", "#f4ead9", "#dccbb0")}${gradient("roof", "#cf6a4d", "#a3472f")}</defs>
  <rect x="68" y="16" width="10" height="22" fill="#8c5a48"/>
  <path d="M18 50 L50 22 L82 50 V90 Q82 92 80 92 H20 Q18 92 18 90 Z" fill="url(#wall)" stroke="#a89678" stroke-width="1.500"/>
  <path d="M8 54 L50 17 L92 54" fill="none" stroke="url(#roof)" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M39.500 57 Q39.500 46 50 46 Q61 46 61 55.500 Q61 62 54.500 65 Q50 67 50 73" fill="none" stroke="#7a5340" stroke-width="7" stroke-linecap="round"/>
  <circle cx="50" cy="83.500" r="4.500" fill="#7a5340"/>`);

const CONSUMERS = {
  car: {
    name: "Electric car",
    picture: drawing(150, 80, `
      <defs>${gradient("body", "#4fb3bf", "#23727d")}</defs>
      <path d="M6 58 V46 Q6 38 16 36 L34 32 L52 14 Q56 10 63 10 H92 Q99 10 104 15 L121 32 L135 36 Q144 39 144 48 V58 Q144 62 140 62 H10 Q6 62 6 58 Z"
            fill="url(#body)" stroke="#9fd6dc" stroke-width="1.500"/>
      <path d="M45 32 L57 19 Q59 17 63 17 H74 V32 Z M80 17 H91 Q95 17 98 20 L109 32 H80 Z" fill="#d8eef2"/>
      <path d="M79 37 L69 49 H76 L73 59 L85 45 H78 Z" fill="#ffd95e"/>
      <path d="M137 43 H143 M7 43 H13" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/>
      <g fill="#24282b" stroke="#8d949b" stroke-width="2"><circle cx="37" cy="62" r="13"/><circle cx="113" cy="62" r="13"/></g>
      <g fill="#c3c8cd"><circle cx="37" cy="62" r="5.500"/><circle cx="113" cy="62" r="5.500"/></g>`),
  },
  wallbox: {
    name: "Wallbox",
    picture: drawing(90, 110, `
      <defs>${gradient("body", "#f6f8f9", "#b9c1c8")}</defs>
      <path d="M45 78 V88 Q45 104 61 104 Q79 104 79 86 V56" fill="none" stroke="#7f868d" stroke-width="6" stroke-linecap="round"/>
      <rect x="8" y="4" width="58" height="78" rx="12" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M18 14 H56" stroke="#45c16c" stroke-width="5" stroke-linecap="round"/>
      <path d="M41 24 L23 49 H35 L31 69 L52 41 H39 Z" fill="#ffc52e" stroke="#d99a1c" stroke-width="1.500" stroke-linejoin="round"/>
      <path d="M74 28 V38 M84 28 V38" stroke="#8d949b" stroke-width="4" stroke-linecap="round"/>
      <path d="M69 37 H89 V48 Q89 58 79 58 Q69 58 69 48 Z" fill="#5c646b" stroke="#8d949b" stroke-width="1.500"/>`),
  },
  e_bike: {
    name: "E-bike",
    picture: drawing(140, 92, `
      <g fill="none" stroke="#7f868d" stroke-width="5"><circle cx="29" cy="62" r="24"/><circle cx="111" cy="62" r="24"/></g>
      <g fill="none" stroke="#2f9aa8" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M29 62 L49 29 H93 L66 62 Z M66 62 L45 20"/><path d="M111 62 L91 14"/></g>
      <path d="M36 18 H55" stroke="#5c646b" stroke-width="7" stroke-linecap="round"/><path d="M91 14 L80 10 M91 14 H101" stroke="#5c646b" stroke-width="5" stroke-linecap="round"/>
      <path d="M86 32 L68 54" stroke="#3a3f44" stroke-width="13" stroke-linecap="round"/><path d="M86 32 L68 54" stroke="#45c16c" stroke-width="5" stroke-linecap="round"/>
      <circle cx="66" cy="62" r="8" fill="#5c646b" stroke="#a9b2ba" stroke-width="2"/>
      <circle cx="29" cy="62" r="4.500" fill="#a9b2ba"/><circle cx="111" cy="62" r="4.500" fill="#a9b2ba"/>`),
  },
  heating: {
    name: "Heating",
    picture: drawing(110, 90, `
      <defs>${gradient("body", "#f3f5f7", "#b9c0c7")}</defs>
      <path d="M33 24 Q27 18 33 12 T33 1 M55 24 Q49 18 55 12 T55 1 M77 24 Q71 18 77 12 T77 1"
            fill="none" stroke="#e8663d" stroke-width="3.500" stroke-linecap="round"/>
      <path d="M8 40 H102 M8 74 H102" stroke="#8d949b" stroke-width="5" stroke-linecap="round"/>
      <g fill="url(#body)" stroke="#8d949b" stroke-width="1.500">${[15, 32, 49, 66, 83]
        .map((x) => `<rect x="${x - 1}" y="30" width="14" height="55" rx="6"/>`)
        .join("")}</g>`),
  },
  heat_pump: {
    name: "Heat pump",
    picture: drawing(120, 90, `
      <defs>${gradient("body", "#eef1f3", "#aeb6bd")}</defs>
      <rect x="18" y="80" width="20" height="8" rx="2" fill="#5c646b"/><rect x="82" y="80" width="20" height="8" rx="2" fill="#5c646b"/>
      <rect x="4" y="6" width="112" height="76" rx="8" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <circle cx="46" cy="44" r="30" fill="#3a3f44" stroke="#7f868d" stroke-width="2"/>
      <g fill="#9fb4c4">${[0, 120, 240]
        .map((a) => `<path d="M46 44 Q34 32 44 18 Q60 22 46 44 Z" transform="rotate(${a} 46 44)"/>`)
        .join("")}</g>
      <circle cx="46" cy="44" r="5" fill="#eef1f3"/>
      <path d="M88 22 H106 M88 31 H106 M88 40 H106 M88 49 H106" stroke="#7f868d" stroke-width="3" stroke-linecap="round"/>
      <circle cx="103" cy="68" r="4" fill="#45c16c"/>`),
  },
  boiler: {
    name: "Water heater",
    picture: drawing(80, 100, `
      <defs>${gradient("body", "#f3f5f7", "#b4bcc4")}</defs>
      <path d="M27 84 V98" stroke="#4f9bd8" stroke-width="6"/><path d="M53 84 V98" stroke="#e8663d" stroke-width="6"/>
      <rect x="10" y="3" width="60" height="84" rx="16" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M40 17 Q55 36 55 45 A15 15 0 0 1 25 45 Q25 36 40 17 Z" fill="#4f9bd8"/>
      <path d="M33 45 A7 7 0 0 0 39 52" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
      <rect x="27" y="68" width="26" height="10" rx="3" fill="#2b2f33"/><circle cx="46" cy="73" r="2.500" fill="#e8663d"/>`),
  },
  air_conditioner: {
    name: "Air conditioner",
    picture: drawing(130, 80, `
      <defs>${gradient("body", "#f6f8f9", "#c0c7cd")}</defs>
      <rect x="4" y="4" width="122" height="42" rx="9" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M14 36 H116" stroke="#5c646b" stroke-width="4.500" stroke-linecap="round"/><circle cx="112" cy="17" r="3.500" fill="#45c16c"/>
      <path d="M32 54 Q26 60 32 66 T32 77 M65 54 Q59 60 65 66 T65 77 M98 54 Q92 60 98 66 T98 77"
            fill="none" stroke="#56aee0" stroke-width="4" stroke-linecap="round"/>`),
  },
  washing_machine: {
    name: "Washing machine",
    picture: drawing(90, 100, `
      <defs>${gradient("body", "#f6f8f9", "#bcc4cb")}</defs>
      <rect x="5" y="4" width="80" height="92" rx="8" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M5 25 H85" stroke="#8d949b" stroke-width="1.500"/>
      <rect x="13" y="11" width="24" height="7" rx="2" fill="#8d949b"/><circle cx="57" cy="14.500" r="4.500" fill="#5c646b"/><circle cx="73" cy="14.500" r="3" fill="#45c16c"/>
      <circle cx="45" cy="60" r="27" fill="#5c646b"/><circle cx="45" cy="60" r="20" fill="#cfe8f5"/>
      <path d="M25 61 Q32 54 39 61 T53 61 T65 60 A20 20 0 0 1 25 61 Z" fill="#4f9bd8"/>`),
  },
  dryer: {
    name: "Dryer",
    picture: drawing(90, 100, `
      <defs>${gradient("body", "#f6f8f9", "#bcc4cb")}</defs>
      <rect x="5" y="4" width="80" height="92" rx="8" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M5 25 H85" stroke="#8d949b" stroke-width="1.500"/>
      <circle cx="20" cy="14.500" r="5" fill="#5c646b"/><rect x="47" y="10" width="30" height="9" rx="2" fill="#2b2f33"/>
      <circle cx="45" cy="60" r="27" fill="#5c646b"/><circle cx="45" cy="60" r="20" fill="#fbe3c8"/>
      <path d="M35 72 Q29 66 35 60 T35 48 M45 72 Q39 66 45 60 T45 48 M55 72 Q49 66 55 60 T55 48"
            fill="none" stroke="#e8663d" stroke-width="3.500" stroke-linecap="round"/>`),
  },
  dishwasher: {
    name: "Dishwasher",
    picture: drawing(90, 100, `
      <defs>${gradient("body", "#f6f8f9", "#bcc4cb")}</defs>
      <rect x="5" y="4" width="80" height="92" rx="8" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M5 25 H85" stroke="#8d949b" stroke-width="1.500"/>
      <path d="M14 14.500 H36" stroke="#5c646b" stroke-width="5" stroke-linecap="round"/><circle cx="62" cy="14.500" r="3" fill="#8d949b"/><circle cx="74" cy="14.500" r="3" fill="#45c16c"/>
      <rect x="13" y="32" width="64" height="56" rx="5" fill="#3f4c56"/>
      <g fill="#f3f5f7" stroke="#4f9bd8" stroke-width="2.500"><circle cx="31" cy="64" r="14"/><circle cx="45" cy="64" r="14"/><circle cx="59" cy="64" r="14"/></g><circle cx="59" cy="64" r="7.500" fill="#cfe8f5"/>
      <path d="M17 81 H73" stroke="#c3c8cd" stroke-width="4" stroke-linecap="round"/>
      <path d="M27 38 V44 M45 37 V43 M63 38 V44" stroke="#6fc3f2" stroke-width="4" stroke-linecap="round"/>`),
  },
  oven: {
    name: "Oven",
    picture: drawing(96, 100, `
      <defs>${gradient("body", "#eef1f3", "#a9b2ba")}${gradient("glow", "#5a2a18", "#e8663d")}</defs>
      <path d="M16 7 H40 M56 7 H80" stroke="#e8663d" stroke-width="5" stroke-linecap="round"/>
      <rect x="5" y="11" width="86" height="85" rx="7" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <g fill="#3a3f44"><circle cx="18" cy="23" r="5"/><circle cx="33" cy="23" r="5"/><circle cx="63" cy="23" r="5"/><circle cx="78" cy="23" r="5"/></g>
      <path d="M16 38 H80" stroke="#5c646b" stroke-width="5" stroke-linecap="round"/>
      <rect x="14" y="47" width="68" height="41" rx="5" fill="url(#glow)" stroke="#3a3f44" stroke-width="3"/>
      <path d="M18 76 H78" stroke="#ffd95e" stroke-width="2.500"/>
      <path d="M31 75 Q29 60 48 59 Q67 60 65 75 Z" fill="#f0b45c" stroke="#a86a1e" stroke-width="1.500"/>`),
  },
  coffee_machine: {
    name: "Coffee machine",
    picture: drawing(96, 104, `
      <defs>${gradient("body", "#6d757c", "#363b40")}</defs>
      <path d="M8 12 Q8 4 16 4 H80 Q88 4 88 12 V34 H36 V84 H84 Q90 84 90 90 V98 H8 Z" fill="url(#body)" stroke="#a9b2ba" stroke-width="1.500" stroke-linejoin="round"/>
      <circle cx="21" cy="19" r="5" fill="#e8663d"/><path d="M36 19 H76" stroke="#c3c8cd" stroke-width="5" stroke-linecap="round"/>
      <path d="M51 34 H71 L67 43 H55 Z" fill="#c3c8cd"/><path d="M61 43 V56" stroke="#7a4a2b" stroke-width="4"/>
      <path d="M75 60 H79 Q87 60 87 67 Q87 74 74 74" fill="none" stroke="#a9b2ba" stroke-width="4"/>
      <path d="M46 55 H76 V70 Q76 82 64 82 H58 Q46 82 46 70 Z" fill="#fff" stroke="#8d949b" stroke-width="1.500"/><path d="M48 59 H74" stroke="#7a4a2b" stroke-width="5"/>`),
  },
  freezer: {
    name: "Freezer",
    picture: drawing(120, 92, `
      <defs>${gradient("body", "#eef1f3", "#a9b2ba")}</defs>
      <rect x="16" y="82" width="14" height="7" fill="#5c646b"/><rect x="90" y="82" width="14" height="7" fill="#5c646b"/>
      <rect x="7" y="22" width="106" height="62" rx="6" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <rect x="3" y="6" width="114" height="19" rx="7" fill="#f6f8f9" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M47 25 H73" stroke="#5c646b" stroke-width="6" stroke-linecap="round"/>
      <path d="M60 36 V76 M42.700 46 L77.300 66 M77.300 46 L42.700 66" stroke="#4f9bd8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="100" cy="74" r="3.500" fill="#45c16c"/>`),
  },
  fridge: {
    name: "Fridge",
    picture: drawing(80, 110, `
      <defs>${gradient("body", "#eef1f3", "#a9b2ba")}</defs>
      <rect x="18" y="102" width="10" height="6" fill="#5c646b"/><rect x="52" y="102" width="10" height="6" fill="#5c646b"/>
      <rect x="9" y="3" width="62" height="100" rx="8" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <path d="M9 40 H71" stroke="#5c646b" stroke-width="2.500"/>
      <path d="M19 18 V32 M19 49 V72" stroke="#5c646b" stroke-width="4.500" stroke-linecap="round"/>
      <path d="M50 11 V33 M40.500 16.500 L59.500 27.500 M59.500 16.500 L40.500 27.500" stroke="#4f9bd8" stroke-width="3" stroke-linecap="round"/>`),
  },
  sauna: {
    name: "Sauna",
    picture: drawing(110, 104, `
      <defs>${gradient("wood", "#e0ab6c", "#b5773a")}</defs>
      <rect x="4" y="4" width="102" height="96" rx="7" fill="url(#wood)" stroke="#8a5626" stroke-width="2"/>
      <path d="M5 23 H105 M5 42 H105 M5 61 H105 M5 80 H105" stroke="#8a5626" stroke-opacity=".6" stroke-width="2"/>
      <path d="M31 48 Q23 39 31 30 T31 12 M55 48 Q47 39 55 30 T55 12 M79 48 Q71 39 79 30 T79 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
      <g fill="#7f868d" stroke="#4a5056" stroke-width="1.500"><circle cx="33" cy="62" r="9"/><circle cx="77" cy="62" r="9"/><circle cx="48" cy="60" r="10"/><circle cx="63" cy="60" r="10"/></g>
      <path d="M21 66 H89 L84 94 H26 Z" fill="#3a3f44" stroke="#24282b" stroke-width="1.500" stroke-linejoin="round"/>
      <path d="M35 76 H75 M37 85 H73" stroke="#e8663d" stroke-width="4" stroke-linecap="round"/>`),
  },
  pool_pump: {
    name: "Pool pump",
    picture: drawing(130, 100, `
      <defs>${gradient("body", "#5d656c", "#2e3337")}${gradient("water", "#6fc3f2", "#2f7fbd")}</defs>
      <path d="M30 34 V7 M8 40 H20" stroke="#4f9bd8" stroke-width="13"/><path d="M20 8 H40" stroke="#8d949b" stroke-width="6" stroke-linecap="round"/>
      <rect x="54" y="60" width="62" height="10" rx="2" fill="#8d949b"/>
      <rect x="50" y="19" width="68" height="44" rx="8" fill="url(#body)" stroke="#8d949b" stroke-width="1.500"/>
      <path d="M66 29 H106 M66 41 H106 M66 53 H106" stroke="#a9b2ba" stroke-width="4" stroke-linecap="round"/>
      <circle cx="35" cy="42" r="23" fill="url(#body)" stroke="#8d949b" stroke-width="1.500"/><circle cx="35" cy="42" r="14" fill="url(#water)"/>
      <path d="M5 82 Q15 74 25 82 T45 82 T65 82 T85 82 T105 82 T125 82 M5 94 Q15 86 25 94 T45 94 T65 94 T85 94 T105 94 T125 94" fill="none" stroke="#4f9bd8" stroke-width="5" stroke-linecap="round"/>`),
  },
  aquarium: {
    name: "Aquarium",
    picture: drawing(130, 92, `
      <defs>${gradient("water", "#8fd6f5", "#3a8fca")}</defs>
      <rect x="6" y="12" width="118" height="74" rx="5" fill="#d8eef7"/><path d="M6 25 H124 V81 Q124 86 119 86 H11 Q6 86 6 81 Z" fill="url(#water)"/>
      <path d="M6 76 Q35 69 65 76 T124 74 V81 Q124 86 119 86 H11 Q6 86 6 81 Z" fill="#e3c07a"/>
      <path d="M22 76 Q14 64 22 54 T22 36 M33 76 Q40 66 33 57 T34 47" fill="none" stroke="#2f9e55" stroke-width="5" stroke-linecap="round"/>
      <path d="M58 52 Q70 36 90 45 L104 36 V66 L90 58 Q70 67 58 52 Z" fill="#f98b3c" stroke="#c85a12" stroke-width="1.500" stroke-linejoin="round"/>
      <path d="M79 42 Q84 51 79 61" fill="none" stroke="#fff" stroke-width="4"/><circle cx="68" cy="50" r="2.800" fill="#24282b"/>
      <g fill="none" stroke="#fff" stroke-width="2"><circle cx="50" cy="42" r="3.500"/><circle cx="46" cy="32" r="2.500"/></g>
      <rect x="6" y="12" width="118" height="74" rx="5" fill="none" stroke="#7f868d" stroke-width="2.500"/>
      <rect x="3" y="4" width="124" height="11" rx="4" fill="#3a3f44" stroke="#8d949b" stroke-width="1.500"/>`),
  },
  tv: {
    name: "TV",
    picture: drawing(130, 92, `
      <defs>${gradient("screen", "#7a5bd0", "#2a7fc0")}</defs>
      <path d="M36 74 L28 87 M94 74 L102 87" stroke="#8d949b" stroke-width="6" stroke-linecap="round"/>
      <rect x="3" y="5" width="124" height="72" rx="6" fill="#24282b" stroke="#8d949b" stroke-width="1.500"/>
      <rect x="9" y="11" width="112" height="60" rx="2" fill="url(#screen)"/>
      <path d="M9 71 L38 42 L58 60 L82 34 L121 68 V71 Z" fill="#1d2f52" fill-opacity=".55"/><circle cx="96" cy="26" r="8" fill="#ffd95e"/>
      <circle cx="58" cy="41" r="16" fill="#fff" fill-opacity=".92"/><path d="M53 32 L68 41 L53 50 Z" fill="#24282b"/>`),
  },
  printer_3d: {
    name: "3D printer",
    picture: drawing(120, 110, `
      <defs>${gradient("body", "#f98b3c", "#d95f14")}</defs>
      <path d="M22 92 V16 H98 V92" fill="none" stroke="#3a3f44" stroke-width="9" stroke-linejoin="round"/>
      <path d="M22 92 V16 H98 V92" fill="none" stroke="#7b838a" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 44 H98" stroke="#b9c0c7" stroke-width="5"/>
      <g fill="url(#body)"><rect x="13" y="35" width="18" height="18" rx="3"/><rect x="89" y="35" width="18" height="18" rx="3"/>
        <rect x="46" y="31" width="28" height="25" rx="4"/><rect x="14" y="9" width="16" height="13" rx="3"/><rect x="90" y="9" width="16" height="13" rx="3"/></g>
      <circle cx="60" cy="43" r="7.500" fill="#2b2f33"/><path d="M55 56 H65 L61 64 H59 Z" fill="#c3c8cd"/>
      <path d="M46 82 V73 H52 V66 H68 V73 H74 V82 Z" fill="#4fb3bf"/>
      <rect x="26" y="82" width="68" height="6" rx="2" fill="#8d949b"/>
      <rect x="6" y="90" width="108" height="15" rx="4" fill="#2b2f33" stroke="#7b838a" stroke-width="1.500"/>
      <rect x="71" y="93.500" width="25" height="8" rx="1.500" fill="#5fb7e5"/><circle cx="104" cy="97.500" r="3.500" fill="#f98b3c"/>`),
  },
  prusa_core_one: {
    name: "Prusa CORE One+",
    picture: drawing(100, 116, `
      <defs>${gradient("body", "#4a5056", "#24282b")}${gradient("glass", "#8fa6b5", "#4d5f6b")}${gradient("orange", "#f98b3c", "#d95f14")}</defs>
      <rect x="12" y="108" width="14" height="6" rx="2" fill="#5c646b"/><rect x="74" y="108" width="14" height="6" rx="2" fill="#5c646b"/>
      <rect x="4" y="3" width="92" height="106" rx="7" fill="url(#body)" stroke="#8d949b" stroke-width="1.500"/>
      <rect x="13" y="13" width="74" height="70" rx="4" fill="url(#glass)" stroke="#16191b" stroke-width="2"/>
      <path d="M15 29 H85" stroke="#dfe5ea" stroke-width="4"/>
      <rect x="38" y="20" width="24" height="22" rx="3" fill="url(#orange)"/><circle cx="50" cy="30" r="6" fill="#24282b"/>
      <path d="M45 42 H55 L52 49 H48 Z" fill="#e4e7ea"/>
      <path d="M37 72 V63 H43 V56 H57 V63 H63 V72 Z" fill="#f98b3c"/>
      <rect x="21" y="72" width="58" height="5" rx="1.500" fill="#24282b"/>
      <path d="M17 58 L48 15 H60 L17 75 Z" fill="#fff" fill-opacity=".13"/>
      <path d="M82 42 V56" stroke="url(#orange)" stroke-width="5" stroke-linecap="round"/><rect x="79.500" y="41" width="5" height="16" rx="2.500" fill="#f98b3c"/>
      <rect x="13" y="89" width="32" height="14" rx="2" fill="#5fb7e5"/><circle cx="57" cy="96" r="5.500" fill="#f98b3c"/>
      <path d="M69 92 H86 M69 99 H86" stroke="#8d949b" stroke-width="2.500" stroke-linecap="round"/>`),
  },
  network_switch: {
    name: "Network switch",
    picture: drawing(130, 62, `
      <defs>${gradient("body", "#6d757c", "#363b40")}</defs>
      <rect x="14" y="52" width="16" height="6" rx="2" fill="#24282b"/><rect x="100" y="52" width="16" height="6" rx="2" fill="#24282b"/>
      <rect x="3" y="8" width="124" height="46" rx="6" fill="url(#body)" stroke="#a9b2ba" stroke-width="1.500"/>
      <circle cx="13" cy="20" r="3.500" fill="#4fd0e0"/>
      ${[22, 42, 62, 82, 102]
        .map((x, i) => `<path d="M${x} 46 V30 H${x + 4} V26 H${x + 12} V30 H${x + 16} V46 Z" fill="#15181a" stroke="#c3c8cd" stroke-width="1.200"/>
          <circle cx="${x + 4}" cy="18" r="2.800" fill="${i === 3 ? "#8d949b" : "#5fd068"}"/><circle cx="${x + 12}" cy="18" r="2.800" fill="${i % 2 ? "#8d949b" : "#ffc94d"}"/>`)
        .join("")}`),
  },
  router: {
    name: "Router",
    picture: drawing(120, 100, `
      <defs>${gradient("body", "#f3f5f7", "#b4bcc4")}</defs>
      <path d="M24 62 V24 M96 62 V24" stroke="#5c646b" stroke-width="6" stroke-linecap="round"/>
      <path d="M38 27 Q60 7 82 27 M46 38 Q60 25 74 38" fill="none" stroke="#4f9bd8" stroke-width="5" stroke-linecap="round"/>
      <circle cx="60" cy="48" r="4.500" fill="#4f9bd8"/>
      <rect x="18" y="90" width="16" height="6" rx="2" fill="#5c646b"/><rect x="86" y="90" width="16" height="6" rx="2" fill="#5c646b"/>
      <rect x="5" y="60" width="110" height="32" rx="9" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
      <g fill="#45c16c"><circle cx="22" cy="76" r="4"/><circle cx="36" cy="76" r="4"/><circle cx="50" cy="76" r="4"/></g>
      <path d="M72 76 H101" stroke="#7f868d" stroke-width="4" stroke-linecap="round"/>`),
  },
  pc: {
    name: "PC",
    picture: drawing(130, 96, `
      <defs>${gradient("screen", "#4aa3dc", "#1f5c94")}${gradient("case", "#5d656c", "#2e3337")}</defs>
      <path d="M36 66 H54 L57 84 H33 Z" fill="#8d949b"/><rect x="22" y="82" width="46" height="6" rx="3" fill="#a9b2ba"/>
      <rect x="3" y="8" width="84" height="60" rx="6" fill="#33383c" stroke="#8d949b" stroke-width="1.500"/>
      <rect x="9" y="14" width="72" height="48" rx="2" fill="url(#screen)"/>
      <path d="M18 25 H44 M18 34 H58 M18 43 H36" stroke="#fff" stroke-opacity=".8" stroke-width="3.500" stroke-linecap="round"/>
      <rect x="94" y="8" width="33" height="80" rx="5" fill="url(#case)" stroke="#8d949b" stroke-width="1.500"/>
      <path d="M101 19 H120 M101 27 H120" stroke="#a9b2ba" stroke-width="3" stroke-linecap="round"/>
      <circle cx="110.500" cy="64" r="10" fill="#1d2023" stroke="#4fd0e0" stroke-width="2.500"/><circle cx="110.500" cy="42" r="3.500" fill="#45c16c"/>`),
  },
  server: {
    name: "Server / NAS",
    picture: drawing(96, 100, `
      <defs>${gradient("body", "#5d656c", "#2e3337")}</defs>
      <rect x="14" y="91" width="14" height="6" rx="2" fill="#5c646b"/><rect x="68" y="91" width="14" height="6" rx="2" fill="#5c646b"/>
      <rect x="4" y="4" width="88" height="88" rx="8" fill="url(#body)" stroke="#a9b2ba" stroke-width="1.500"/>
      ${[12, 38, 64]
        .map((y, i) => `<rect x="12" y="${y}" width="72" height="21" rx="4" fill="#1d2023" stroke="#8d949b" stroke-width="1.500"/>
          <path d="M21 ${y + 10.5} H51" stroke="#a9b2ba" stroke-width="5" stroke-linecap="round"/>
          <circle cx="63" cy="${y + 10.5}" r="3.500" fill="${i === 1 ? "#ffc94d" : "#4fd0e0"}"/><circle cx="75" cy="${y + 10.5}" r="3.500" fill="#45c16c"/>`)
        .join("")}`),
  },
  light: {
    name: "Light",
    picture: drawing(100, 110, `
      <defs>${gradient("glass", "#fff0a8", "#ffc52e")}${gradient("base", "#c3c8cd", "#7f868d")}</defs>
      <path d="M50 3 V12 M17 16 L23 22 M83 16 L77 22 M3 49 H12 M88 49 H97" stroke="#f5a623" stroke-width="5" stroke-linecap="round"/>
      <path d="M50 20 A29 29 0 0 0 31 71 Q37 76 38 84 H62 Q63 76 69 71 A29 29 0 0 0 50 20 Z" fill="url(#glass)" stroke="#d99a1c" stroke-width="2"/>
      <path d="M40 52 L46 60 L50 52 L54 60 L60 52 M46 60 V83 M54 60 V83" fill="none" stroke="#c77d0a" stroke-width="2.500" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 47 A19 19 0 0 1 41 33" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/>
      <rect x="37" y="84" width="26" height="15" rx="3" fill="url(#base)" stroke="#5c646b" stroke-width="1.500"/>
      <path d="M37 89 H63 M37 94 H63" stroke="#5c646b" stroke-width="2"/><path d="M43 99 H57 L54 105 H46 Z" fill="#5c646b"/>`),
  },
  lamp: {
    name: "Lamp",
    picture: drawing(90, 116, `
      <defs>${gradient("shade", "#ffe9a0", "#f3b13c")}</defs>
      <path d="M17 44 H73 L86 82 H4 Z" fill="#ffd95e" fill-opacity=".28"/>
      <path d="M45 44 V104" stroke="#7f868d" stroke-width="5"/>
      <path d="M60 44 V60" stroke="#8d949b" stroke-width="2"/><circle cx="60" cy="63" r="3.500" fill="#8d949b"/>
      <path d="M31 5 H59 L75 45 H15 Z" fill="url(#shade)" stroke="#c98a1f" stroke-width="2" stroke-linejoin="round"/>
      <path d="M34 11 L23 39" stroke="#fff" stroke-opacity=".7" stroke-width="4" stroke-linecap="round"/>
      <path d="M22 110 Q22 101 34 101 H56 Q68 101 68 110 Z" fill="#5c646b" stroke="#8d949b" stroke-width="1.500"/>`),
  },
  other: {
    name: "Consumer",
    picture: drawing(90, 90, `
      <defs>${gradient("body", "#8f979e", "#5a6269")}</defs>
      <path d="M45 66 V76 Q45 86 56 86 H84" fill="none" stroke="#7f868d" stroke-width="5" stroke-linecap="round"/>
      <path d="M31 5 V25 M59 5 V25" stroke="#c3c8cd" stroke-width="7" stroke-linecap="round"/>
      <path d="M17 24 H73 V40 Q73 68 45 68 Q17 68 17 40 Z" fill="url(#body)" stroke="#a9b2ba" stroke-width="1.500" stroke-linejoin="round"/>
      <path d="M49 29 L35 47 H44 L41 61 L56 42 H47 Z" fill="#ffd95e"/>`),
  },
};

// A micro inverter: the cables at the bottom, the housing and what is on its front
const microInverter = (from, to, stroke, front) =>
  drawing(120, 104, `
    <defs>${gradient("body", from, to)}</defs>
    <g fill="none" stroke="#3a3f44" stroke-width="5" stroke-linecap="round"><path d="M20 76 V99 M36 76 V99 M84 76 V99 M100 76 V99"/><path d="M60 76 V101" stroke-width="7"/></g>
    <g fill="#8d949b" stroke="#6d757c"><rect x="14" y="5" width="20" height="12" rx="2"/><rect x="86" y="5" width="20" height="12" rx="2"/></g>
    <rect x="4" y="11" width="112" height="67" rx="8" fill="url(#body)" stroke="${stroke}" stroke-width="1.500"/>${front}`);

const DRAWINGS = {
  noah_1: drawing(120, 74, `
    <defs>${gradient("body", "#767d84", "#3b4045")}</defs>
    <rect x="18" y="63" width="14" height="8" rx="2" fill="#33373b"/><rect x="88" y="63" width="14" height="8" rx="2" fill="#33373b"/>
    ${noahUnit(4)}`),

  noah_3: drawing(120, 197, `
    <defs>${gradient("body", "#767d84", "#3b4045")}</defs>
    <rect x="18" y="189" width="14" height="7" rx="2" fill="#33373b"/><rect x="88" y="189" width="14" height="7" rx="2" fill="#33373b"/>
    ${noahUnit(4)}${noahUnit(67)}${noahUnit(130)}`),

  anker: drawing(130, 92, `
    <defs>${gradient("body", "#dfe3e6", "#9aa2a9")}</defs>
    <rect x="18" y="82" width="16" height="7" rx="2" fill="#4a5056"/><rect x="96" y="82" width="16" height="7" rx="2" fill="#4a5056"/>
    <rect x="3" y="4" width="124" height="80" rx="13" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
    <path d="M4 25 H126" stroke="#7f868d" stroke-width="1.500"/><path d="M42 15 H88" stroke="#5c646b" stroke-width="5" stroke-linecap="round"/>
    <path d="M26 72 H104" stroke="#4fb3f0" stroke-width="4" stroke-linecap="round"/>
    <rect x="46" y="36" width="38" height="23" rx="5" fill="#2b2f33"/>
    <g fill="#5fb7e5"><rect x="51" y="42" width="6" height="11" rx="1.500"/><rect x="60" y="42" width="6" height="11" rx="1.500"/><rect x="69" y="42" width="6" height="11" rx="1.500"/></g>`),

  b2500: drawing(130, 92, `
    <defs>${gradient("body", "#4a5056", "#1f2326")}</defs>
    <rect x="20" y="82" width="16" height="7" rx="2" fill="#5c646b"/><rect x="94" y="82" width="16" height="7" rx="2" fill="#5c646b"/>
    <rect x="4" y="10" width="122" height="74" rx="9" fill="url(#body)" stroke="#8d949b" stroke-width="1.500"/>
    <path d="M44 10 V4 H86 V10" fill="none" stroke="#8d949b" stroke-width="4" stroke-linejoin="round"/>
    <path d="M16 23 H58 M16 32 H58 M16 41 H58 M16 50 H58 M16 59 H58 M16 68 H58" stroke="#6d757c" stroke-width="3" stroke-linecap="round"/>
    <rect x="70" y="22" width="44" height="46" rx="5" fill="#14171a" stroke="#6d757c"/>
    <g fill="#f98b3c"><circle cx="80" cy="33" r="3.500"/><circle cx="92" cy="33" r="3.500"/><circle cx="104" cy="33" r="3.500"/></g><circle cx="92" cy="53" r="7" fill="none" stroke="#c3c8cd" stroke-width="2.500"/>`),

  venus: drawing(96, 124, `
    <defs>${gradient("body", "#fafbfc", "#bcc4cb")}</defs>
    <rect x="14" y="114" width="14" height="7" rx="2" fill="#4a5056"/><rect x="68" y="114" width="14" height="7" rx="2" fill="#4a5056"/>
    <rect x="4" y="3" width="88" height="113" rx="11" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
    <rect x="37" y="4" width="22" height="111" fill="#33383c"/>
    <path d="M48 24 V66" stroke="#45c16c" stroke-width="6" stroke-linecap="round"/><path d="M48 72 V92" stroke="#5c646b" stroke-width="6" stroke-linecap="round"/>
    <circle cx="48" cy="105" r="3.500" fill="#4fd0e0"/>`),

  stream: drawing(96, 124, `
    <defs>${gradient("body", "#8b939a", "#454b51")}</defs>
    <rect x="6" y="3" width="84" height="116" rx="18" fill="url(#body)" stroke="#a9b2ba" stroke-width="1.500"/>
    <rect x="15" y="12" width="66" height="98" rx="11" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.500"/>
    <circle cx="48" cy="46" r="18" fill="#1d2023" stroke="#33383c" stroke-width="5"/>
    <path d="M48 28 A18 18 0 1 1 30 46" fill="none" stroke="#4fd0e0" stroke-width="5" stroke-linecap="round"/>
    <path d="M50 36 L41 48 H47 L45 57 L55 44 H49 Z" fill="#fff"/><path d="M34 94 H62" stroke="#c3c8cd" stroke-width="4" stroke-linecap="round"/>`),

  // Socket at the bottom: the inverter is built in
  stream_5000: drawing(104, 132, `
    <defs>${gradient("body", "#8b939a", "#454b51")}</defs>
    <rect x="6" y="3" width="92" height="124" rx="18" fill="url(#body)" stroke="#a9b2ba" stroke-width="1.500"/>
    <rect x="15" y="12" width="74" height="106" rx="11" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.500"/>
    <circle cx="52" cy="44" r="18" fill="#1d2023" stroke="#33383c" stroke-width="5"/>
    <path d="M52 26 A18 18 0 1 1 34 44" fill="none" stroke="#4fd0e0" stroke-width="5" stroke-linecap="round"/>
    <path d="M54 34 L45 46 H51 L49 55 L59 42 H53 Z" fill="#fff"/>
    <circle cx="52" cy="94" r="12" fill="#2b2f33" stroke="#c3c8cd" stroke-width="2"/>
    <circle cx="47" cy="94" r="2.200" fill="#c3c8cd"/><circle cx="57" cy="94" r="2.200" fill="#c3c8cd"/>`),

  delta_pro: drawing(140, 118, `
    <defs>${gradient("body", "#5a6167", "#25282b")}${gradient("side", "#c3c8cd", "#868d94")}</defs>
    <path d="M24 24 V8 Q24 4 29 4 H111 Q116 4 116 8 V24" fill="none" stroke="#a9b2ba" stroke-width="7"/>
    <rect x="5" y="20" width="130" height="80" rx="11" fill="url(#body)" stroke="#8d949b" stroke-width="1.500"/>
    <path d="M16 20 H28 V100 H16 Q5 100 5 89 V31 Q5 20 16 20 Z M112 20 H124 Q135 20 135 31 V89 Q135 100 124 100 H112 Z" fill="url(#side)"/>
    <rect x="43" y="31" width="54" height="29" rx="5" fill="#101214" stroke="#767d84"/><circle cx="70" cy="45.500" r="8.500" fill="none" stroke="#4fd0e0" stroke-width="3"/>
    <g fill="#14171a" stroke="#767d84"><rect x="40" y="71" width="16" height="16" rx="3"/><rect x="62" y="71" width="16" height="16" rx="3"/><rect x="84" y="71" width="16" height="16" rx="3"/></g>
    <g fill="#24282b" stroke="#8d949b" stroke-width="3"><circle cx="27" cy="103" r="11"/><circle cx="113" cy="103" r="11"/></g>`),

  rack: drawing(120, 124, `
    <defs>${gradient("body", "#5d656c", "#2e3337")}</defs>
    <rect x="3" y="3" width="114" height="114" rx="5" fill="#1d2023" stroke="#8d949b" stroke-width="2.500"/>
    ${[10, 45, 80]
      .map((y) => `<rect x="10" y="${y}" width="100" height="30" rx="3" fill="url(#body)" stroke="#8d949b"/>
        <path d="M19 ${y + 8} V${y + 22} M101 ${y + 8} V${y + 22}" stroke="#c3c8cd" stroke-width="4" stroke-linecap="round"/>
        <rect x="29" y="${y + 8}" width="24" height="14" rx="2" fill="#5fb7e5"/>
        <g fill="#45c16c"><circle cx="64" cy="${y + 15}" r="3"/><circle cx="73" cy="${y + 15}" r="3"/><circle cx="82" cy="${y + 15}" r="3"/></g><circle cx="91" cy="${y + 15}" r="3" fill="#3f464c" stroke="#8d949b"/>`)
      .join("")}`),

  hoymiles: microInverter("#5d656c", "#2b2f33", "#8d949b", `
    <path d="M16 20 V69 M27 20 V69 M93 20 V69 M104 20 V69" stroke="#8d949b" stroke-width="3.500" stroke-linecap="round"/>
    <rect x="37" y="27" width="46" height="34" rx="4" fill="#e4e7ea"/><path d="M44 37 H70 M44 46 H64" stroke="#5c646b" stroke-width="3" stroke-linecap="round"/>
    <circle cx="75" cy="53" r="3.500" fill="#45c16c"/>`),

  deye: microInverter("#eef1f3", "#a3abb2", "#7f868d", `
    <path d="M108 12 V2" stroke="#24282b" stroke-width="6" stroke-linecap="round"/>
    <rect x="14" y="22" width="92" height="44" rx="5" fill="none" stroke="#8d949b" stroke-width="2"/>
    <path d="M25 36 H62" stroke="#2f7fc1" stroke-width="7" stroke-linecap="round"/><path d="M25 52 H52" stroke="#8d949b" stroke-width="3.500" stroke-linecap="round"/>
    <g fill="#45c16c"><circle cx="80" cy="44" r="4"/><circle cx="94" cy="44" r="4"/></g>`),

  growatt_neo: microInverter("#8b939a", "#4d5358", "#a9b2ba", `
    <path d="M4 58 H116" stroke="#45c16c" stroke-width="5"/>
    <rect x="20" y="21" width="80" height="27" rx="13" fill="#2b2f33"/><circle cx="35" cy="34.500" r="6" fill="#5fd068"/>
    <path d="M50 34.500 H86" stroke="#c3c8cd" stroke-width="4" stroke-linecap="round"/>`),

  tsun: microInverter("#c9ced3", "#7f868d", "#5c646b", `
    <path d="M14 21 H106 M14 30 H106 M14 59 H106 M14 68 H106" stroke="#5c646b" stroke-width="2.500" stroke-linecap="round"/>
    <rect x="28" y="36" width="64" height="17" rx="3" fill="#f98b3c"/><path d="M36 44.500 H66" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="82" cy="44.500" r="4" fill="#fff"/>`),

  noah: drawing(120, 134, `
    <defs>${gradient("body", "#767d84", "#3b4045")}</defs>
    <rect x="18" y="126" width="14" height="7" rx="2" fill="#33373b"/><rect x="88" y="126" width="14" height="7" rx="2" fill="#33373b"/>
    ${noahUnit(4)}${noahUnit(67)}`),

  delta: drawing(140, 118, `
    <defs>${gradient("lid", "#c3c8cd", "#868d94")}${gradient("body", "#44494e", "#25282b")}</defs>
    <rect x="22" y="108" width="20" height="8" rx="3" fill="#1b1d1f"/><rect x="98" y="108" width="20" height="8" rx="3" fill="#1b1d1f"/>
    <rect x="11" y="18" width="118" height="93" rx="11" fill="url(#body)" stroke="#8d949b" stroke-width="1.5"/>
    <path d="M10 4 H130 Q138 4 138 12 V24 Q138 30 131 30 H129 V38 H11 V30 H9 Q2 30 2 24 V12 Q2 4 10 4 Z" fill="url(#lid)"/>
    <path d="M24 13 H60 M24 19 H60 M24 25 H60 M24 31 H60 M80 13 H116 M80 19 H116 M80 25 H116 M80 31 H116"
          stroke="#555c63" stroke-width="2.5" stroke-linecap="round"/>
    <rect x="40" y="46" width="60" height="28" rx="5" fill="#101214" stroke="#666d74"/>
    <circle cx="70" cy="60" r="8.5" fill="none" stroke="#2f5960" stroke-width="3"/>
    <path d="M70 51.500 A8.500 8.500 0 1 1 61.500 60" fill="none" stroke="#4fd0e0" stroke-width="3" stroke-linecap="round"/>
    <path d="M47 56 H54 M47 63 H54 M86 56 H93 M86 63 H93" stroke="#dfe5ea" stroke-width="2.500" stroke-linecap="round"/>
    <g fill="#14171a" stroke="#767d84"><rect x="30" y="83" width="14" height="7" rx="2"/><rect x="50" y="83" width="14" height="7" rx="2"/>
      <rect x="76" y="83" width="14" height="7" rx="2"/><rect x="96" y="83" width="14" height="7" rx="2"/></g>
    <circle cx="70" cy="99" r="4.500" fill="#f0a63a"/>`),

  generic: drawing(90, 124, `
    <defs>${gradient("body", "#6d757c", "#363b40")}${gradient("level", "#6fd87a", "#35a552")}</defs>
    <rect x="30" y="3" width="30" height="14" rx="4" fill="#a9b2ba"/>
    <rect x="8" y="13" width="74" height="108" rx="12" fill="url(#body)" stroke="#a9b2ba" stroke-width="1.500"/>
    <rect x="17" y="22" width="56" height="90" rx="6" fill="#1d2023"/>
    <g fill="url(#level)"><rect x="22" y="90" width="46" height="17" rx="3"/><rect x="22" y="69" width="46" height="17" rx="3"/>
      <rect x="22" y="48" width="46" height="17" rx="3"/></g><rect x="22" y="27" width="46" height="17" rx="3" fill="#3f464c"/>
    <path d="M49 42 L30 72 H43 L39 95 L61 62 H47 Z" fill="#fff" stroke="#1d2023" stroke-width="2.500" stroke-linejoin="round"/>`),

  zendure: drawing(120, 134, `
    <defs>${gradient("hub", "#c9ced3", "#858d95")}${gradient("body", "#5a6167", "#2b2f33")}</defs>
    <rect x="18" y="126" width="14" height="7" rx="2" fill="#33373b"/><rect x="88" y="126" width="14" height="7" rx="2" fill="#33373b"/>
    <rect x="5" y="3" width="110" height="29" rx="8" fill="url(#hub)" stroke="#8d949b" stroke-width="1.500"/>
    <path d="M16 23 H70" stroke="#45c16c" stroke-width="3.500" stroke-linecap="round"/><circle cx="102" cy="17" r="5" fill="#3a3f44"/>
    <g fill="url(#body)" stroke="#8d949b" stroke-width="1.500"><rect x="2" y="35" width="116" height="44" rx="7"/><rect x="2" y="82" width="116" height="44" rx="7"/></g>
    ${[35, 82]
      .map((y) => `<path d="${[14, 23, 32, 41, 50, 59, 68, 77].map((x) => `M${x} ${y + 9} V${y + 35}`).join(" ")}" stroke="#757d84" stroke-width="3" stroke-linecap="round"/>
        <path d="M92 ${y + 22} H106" stroke="#45c16c" stroke-width="3.500" stroke-linecap="round"/>`)
      .join("")}`),

  zendure_2400: drawing(120, 98, `
    <defs>${gradient("hub", "#c9ced3", "#858d95")}${gradient("body", "#5a6167", "#2b2f33")}</defs>
    <rect x="18" y="90" width="14" height="7" rx="2" fill="#33373b"/><rect x="88" y="90" width="14" height="7" rx="2" fill="#33373b"/>
    <rect x="5" y="3" width="110" height="38" rx="8" fill="url(#hub)" stroke="#8d949b" stroke-width="1.500"/>
    <path d="M16 31 H62" stroke="#45c16c" stroke-width="3.500" stroke-linecap="round"/>
    <circle cx="96" cy="22" r="11" fill="#3a3f44" stroke="#6d757c" stroke-width="1.500"/>
    <circle cx="92" cy="22" r="2" fill="#c3c8cd"/><circle cx="100" cy="22" r="2" fill="#c3c8cd"/>
    <rect x="2" y="44" width="116" height="46" rx="7" fill="url(#body)" stroke="#8d949b" stroke-width="1.500"/>
    <path d="${[14, 23, 32, 41, 50, 59, 68, 77].map((x) => `M${x} 54 V80`).join(" ")}" stroke="#757d84" stroke-width="3" stroke-linecap="round"/>
    <path d="M92 67 H106" stroke="#45c16c" stroke-width="3.500" stroke-linecap="round"/>`),

  ez1: drawing(120, 104, `
    <defs>${gradient("body", "#d3d8dc", "#8b939a")}</defs>
    <path d="M44 12 V3 H76 V12" fill="#8d949b" stroke="#6d757c" stroke-width="1.500"/><circle cx="60" cy="8" r="2.500" fill="#4a5056"/>
    <g fill="none" stroke="#3a3f44" stroke-width="5" stroke-linecap="round"><path d="M22 76 V99 M38 76 V99 M82 76 V99 M98 76 V99"/><path d="M60 76 V101" stroke-width="7"/></g>
    <rect x="4" y="11" width="112" height="66" rx="9" fill="url(#body)" stroke="#6d757c" stroke-width="1.500"/>
    <path d="M14 22 H106 M14 66 H106" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <rect x="18" y="30" width="60" height="28" rx="4" fill="#f3f5f7" stroke="#aeb6bd"/>
    <path d="M25 39 H58 M25 48 H48" stroke="#8d949b" stroke-width="3" stroke-linecap="round"/><path d="M66 36 V52" stroke="#d9534a" stroke-width="5" stroke-linecap="round"/>
    <circle cx="97" cy="44" r="6" fill="#45c16c" stroke="#5c646b" stroke-width="2"/>`),

  generic_inverter: drawing(120, 104, `
    <defs>${gradient("body", "#f3f5f7", "#b4bcc4")}</defs>
    <path d="M32 84 V100 M60 84 V100 M88 84 V100" stroke="#5c646b" stroke-width="6" stroke-linecap="round"/>
    <rect x="12" y="3" width="96" height="83" rx="10" fill="url(#body)" stroke="#7f868d" stroke-width="1.500"/>
    <rect x="23" y="14" width="74" height="50" rx="5" fill="#2b2f33"/>
    <path d="M28 59 L92 19" stroke="#8d949b" stroke-width="2"/>
    <path d="M30 25 H50 M30 32 H50" stroke="#ffc94d" stroke-width="3.500" stroke-linecap="round"/>
    <path d="M66 50 Q72 38 78 50 T90 50" fill="none" stroke="#5fb7e5" stroke-width="3.500" stroke-linecap="round"/>
    <circle cx="30" cy="75" r="4" fill="#45c16c"/><path d="M62 75 H92" stroke="#8d949b" stroke-width="3" stroke-linecap="round"/>`),

  powerstream: drawing(120, 104, `
    <defs>${gradient("body", "#e4e7ea", "#9da4ab")}</defs>
    <g fill="#3a3f44" stroke="#767d84"><rect x="20" y="70" width="18" height="20" rx="3"/><rect x="51" y="70" width="18" height="20" rx="3"/>
      <rect x="82" y="70" width="18" height="20" rx="3"/></g>
    <path d="M29 90 V102 M60 90 V102 M91 90 V102" stroke="#767d84" stroke-width="5"/>
    <rect x="3" y="3" width="114" height="72" rx="13" fill="url(#body)" stroke="#7f868d" stroke-width="1.5"/>
    <rect x="12" y="12" width="96" height="54" rx="7" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.5"/>
    <path d="M64 22 L49 42 H58 L55 57 L71 36 H61 Z" fill="#5c646b"/>
    <circle cx="99" cy="21" r="3" fill="#45c16c"/>`),
};

// units: number of batteries that the total level of the battery at the solar inputs stands for
const BATTERIES = {
  noah_1: { name: "Noah 2000", label: "1× Growatt Noah 2000" },
  noah: { name: "2× Noah 2000", label: "2× Growatt Noah 2000", units: 2 },
  noah_3: { name: "3× Noah 2000", label: "3× Growatt Noah 2000", units: 3 },
  delta: { name: "Delta 2 Max", label: "EcoFlow Delta 2 Max" },
  zendure: { name: "SolarFlow", label: "Zendure SolarFlow 2000", units: 2 },
  anker: { name: "Solarbank", label: "Anker SOLIX Solarbank" },
  b2500: { name: "B2500", label: "Marstek B2500" },
  venus: { name: "Venus", label: "Marstek Venus" },
  stream: { name: "Stream Ultra", label: "EcoFlow Stream Ultra" },
  stream_5000: { name: "Stream 5000", label: "EcoFlow Stream 5000 (inverter built in)" },
  zendure_2400: { name: "SolarFlow 2400", label: "Zendure SolarFlow 2400 Pro (inverter built in)" },
  delta_pro: { name: "Delta Pro", label: "EcoFlow Delta Pro" },
  rack: { name: "Rack battery", label: "Rack battery (LiFePO4)" },
  generic: { name: "Battery", label: "Other battery", units: 2 },
};

const STYLE = `
  :host { display: block; }
  ha-card {
    --solar: var(--energy-solar-color, #ff9800);
    --battery: var(--energy-battery-out-color, #4db6ac);
    --home: #7cb342;
    --grid: var(--energy-grid-consumption-color, #488fc2);
    --text: var(--primary-text-color, #212121);
    --muted: var(--secondary-text-color, #727272);
    --line: var(--divider-color, #e0e0e0);
    --warn: var(--error-color, #db4437);
    --export: var(--energy-grid-return-color, #8353d1);
    display: block; padding: 16px; color: var(--text);
  }
  header { display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px; }
  header[hidden] { display: none; }
  header.compact { justify-content: flex-end; margin: -6px 0 6px; }
  header.compact h2 { display: none; }
  .hit { fill: transparent; stroke: transparent; }
  .node:hover .hit, .node:focus-visible .hit { stroke: var(--home); }
  svg .watts { font-size: 13.5px; font-weight: 500; }
  h2 { margin: 0; font-size: 18px; font-weight: 500; }
  .status { font-size: 13px; color: var(--muted); text-align: right; }
  .status.bad { color: var(--warn); font-weight: 500; }
  svg { display: block; width: 100%; margin: 0 auto; }
  svg text { fill: var(--text); font-family: inherit; text-anchor: middle; }
  .box { fill: var(--card-background-color, #fff); stroke: var(--line); stroke-width: 1.5; }
  .node { cursor: pointer; outline: none; }
  .node:hover .box, .node:focus-visible .box { stroke: var(--home); }
  .name { font-size: 12px; }
  .value { font-size: 17px; font-weight: 500; }
  .big { font-size: 26px; font-weight: 500; }
  svg .small { font-size: 11.5px; fill: var(--muted); }
  svg .state { font-size: 12px; fill: var(--muted); }
  svg .state.bad { fill: var(--warn); font-weight: 500; }
  svg .left { text-anchor: start; }
  svg .right { text-anchor: end; }
  .track { fill: var(--line); }
  .fill { fill: var(--battery); }
  .fill.low { fill: var(--warn); }
  .limit { stroke: var(--text); stroke-width: 1.5; }
  .wire { fill: none; stroke: var(--line); stroke-width: 2.5; }
  .flow { fill: none; stroke-width: 3.5; stroke-linecap: round; stroke-dasharray: 1 13; opacity: 0;
          animation: move 1s linear infinite paused; }
  .flow.on { opacity: 1; animation-play-state: running; }
  .flow.reverse { animation-direction: reverse; }
  .flow.solar { stroke: var(--solar); }
  .flow.battery { stroke: var(--battery); }
  .flow.home { stroke: var(--home); }
  .flow.grid { stroke: var(--grid); }
  .flow.grid.export { stroke: var(--export); }
  .node.warn .box { stroke: var(--warn); stroke-width: 2.5; }
  .no-animation .flow { animation: none; }
  @keyframes move { from { stroke-dashoffset: 14; } to { stroke-dashoffset: 0; } }
  /* A battery that heats itself: waves rising over its picture */
  .heat { display: none; pointer-events: none; }
  .heat.on { display: inline; }
  .heat path { fill: none; stroke: #ff7043; stroke-width: 2.4; stroke-linecap: round; opacity: 0; animation: heat 1.8s ease-in-out infinite; }
  .heat path:nth-child(2) { animation-delay: 0.6s; }
  .heat path:nth-child(3) { animation-delay: 1.2s; }
  @keyframes heat { 0% { transform: translateY(8px); opacity: 0; } 35% { opacity: 0.95; } 100% { transform: translateY(-10px); opacity: 0; } }
  .no-animation .heat path { animation: none; opacity: 0.9; }
  @media (prefers-reduced-motion: reduce) { .heat path { animation: none; opacity: 0.9; } }
  @media (prefers-reduced-motion: reduce) { .flow { animation: none; stroke-dasharray: none; } }
  .energy { display: grid; grid-auto-flow: column; grid-auto-columns: 1fr; align-items: end; text-align: center; margin-top: 16px; padding-top: 12px;
            border-top: 1px solid var(--line); }
  .energy + .energy { margin-top: 12px; }
  .energy.many { grid-auto-flow: row; grid-template-columns: repeat(var(--columns), 1fr); row-gap: 12px; }
  .wide .energy.many { grid-auto-flow: column; grid-template-columns: none; }
  .chart { margin-top: 16px; padding-top: 12px; border-top: 1px solid var(--line); }
  .chart[hidden] { display: none; }
  .chart-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 4px 8px; font-size: 13px; color: var(--muted); }
  .chart-plot { position: relative; height: 110px; margin-top: 6px; }
  .short .chart-plot { height: 76px; }
  .chart-plot svg { height: 100%; overflow: visible; }
  .chart path { fill: none; stroke-width: 1.5; stroke-linejoin: round; vector-effect: non-scaling-stroke; }
  .chart path.solar { stroke: var(--solar); }
  .chart path.home { stroke: var(--home); }
  /* The inverter output: green like the home it supplies, but dashed to tell it from Home consumption */
  .chart path.output { stroke: var(--home); stroke-dasharray: 5 3; }
  .chart path.grid { stroke: var(--grid); }
  .chart svg path.area { stroke: none; opacity: 0.2; }
  .chart path.area.solar { fill: var(--solar); }
  .chart path.area.home { fill: var(--home); }
  .chart path.area.grid { fill: var(--grid); }
  .chart path.area.battery { fill: var(--battery); }
  .chart .gridline { stroke: var(--line); stroke-width: 1; vector-effect: non-scaling-stroke; opacity: 0.6; }
  .chart .zero { stroke: var(--line); stroke-width: 1; vector-effect: non-scaling-stroke; }
  .chart-empty { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; font-size: 13px; color: var(--muted); }
  .chart-empty[hidden], .chart-legend [hidden] { display: none; }
  .chart-axis { display: flex; justify-content: space-between; font-size: 11.5px; color: var(--muted); margin-top: 2px; }
  .chart-legend { display: flex; flex-wrap: wrap; gap: 4px 14px; justify-content: center; font-size: 12px; color: var(--muted); margin-top: 6px; }
  .chart-legend > span::before { content: ""; display: inline-block; width: 10px; height: 10px; border-radius: 50%; margin-right: 5px; vertical-align: middle; }
  .chart-legend [role="button"] { cursor: pointer; user-select: none; border-radius: 4px; }
  .chart-legend [role="button"]:focus-visible { outline: 2px solid var(--home); outline-offset: 2px; }
  .chart-legend .off { opacity: 0.5; }
  .chart-legend .off > span { text-decoration: line-through; }
  .chart-legend .solar::before { background: var(--solar); }
  .chart-legend .home::before { background: var(--home); }
  .chart-legend .output::before { background: none; box-shadow: inset 0 0 0 2px var(--home); }
  .chart-legend .grid::before { background: var(--grid); }
  .chart path.battery { stroke: var(--battery); }
  .chart-legend .battery::before { background: var(--battery); }
  .chart-legend .export::before { background: var(--export); }
  .chart-legend .off::before { background: none; box-shadow: inset 0 0 0 2px var(--muted); }
  .chart .cursor { stroke: var(--muted); stroke-width: 1; stroke-dasharray: 4 3; vector-effect: non-scaling-stroke; display: none; }
  .day-frame { display: grid; grid-template-columns: 30px 1fr; column-gap: 6px; margin-top: 28px; }
  .day-frame .chart-plot { height: 140px; margin-top: 0; }
  .short .day-frame .chart-plot { height: 96px; }
  .day-y { position: relative; font-size: 11px; color: var(--muted); }
  .day-y span { position: absolute; right: 0; transform: translateY(-50%); white-space: nowrap; }
  .day-y .unit { top: -22px; transform: none; }
  .day-x { grid-column: 2; position: relative; height: 18px; font-size: 11.5px; color: var(--muted); }
  .day-x span { position: absolute; top: 3px; transform: translateX(-50%); white-space: nowrap; }
  .day-x span:first-child { transform: none; }
  .day-x span:last-child { transform: translateX(-100%); }
  .short .day-x span:nth-child(even) { display: none; }
  #chart-dots span { position: absolute; width: 8px; height: 8px; border-radius: 50%; transform: translate(-50%, -50%); border: 2px solid var(--card-background-color, #fff); pointer-events: none; }
  .chart-legend > span > span { color: var(--text); }
  .chart-legend small { margin-left: 5px; font-size: 12px; }
  .chart-tip.day-tip { top: 6px; transform: none; padding: 6px 10px; line-height: 1.6; }
  .day-tip b { display: block; text-align: center; font-weight: 600; }
  .day-tip i { display: inline-block; width: 8px; height: 8px; border-radius: 50%; margin-right: 6px; }
  .chart-plot { touch-action: pan-y; }
  .chart-tip { position: absolute; top: -6px; transform: translate(-50%, -100%); background: var(--card-background-color, #fff); color: var(--text);
               border: 1px solid var(--line); border-radius: 6px; padding: 3px 8px; font-size: 12px; white-space: nowrap; pointer-events: none;
               display: none; z-index: 1; box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25); }
  .week rect.solar { fill: var(--solar); }
  .week rect.grid { fill: var(--grid); }
  .week rect.home { fill: var(--home); }
  .week rect.export { fill: var(--export); }
  .week-axis span { flex: 1; text-align: center; }
  .week rect.dim { opacity: 0.35; }
  .week-axis span.picked { color: var(--text); font-weight: 600; }
  .week-plot-pick { cursor: pointer; }
  .chart-back { all: unset; cursor: pointer; font-size: 13px; color: var(--home); }
  .chart-back:focus-visible { outline: 2px solid var(--home); outline-offset: 2px; border-radius: 4px; }
  .chart-back[hidden] { display: none; }
  .day-nav { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
  .chart-step { all: unset; cursor: pointer; width: 22px; height: 22px; line-height: 20px; text-align: center; border-radius: 50%; font-size: 18px; color: var(--text); }
  .chart-step:hover { background: var(--line); }
  .chart-step:focus-visible, .range:focus-visible { outline: 2px solid var(--home); outline-offset: 1px; }
  .chart-step.gone { visibility: hidden; }
  .chart-sum { font-size: 12px; color: var(--muted); margin-top: 4px; }
  .chart-sum[hidden] { display: none; }
  /* The first block under the header needs no line above it */
  .no-diagram #flow + .chart:not([hidden]), .no-diagram #flow + .chart[hidden] + .chart:not([hidden]),
  .no-diagram #flow + .chart[hidden] + .chart[hidden] + .row > .energy:first-child { margin-top: 0; padding-top: 0; border-top: none; }
  .chart-fold { all: unset; cursor: pointer; border-radius: 4px; white-space: nowrap; }
  .chart-fold::after { content: "▾"; display: inline-block; margin-left: 5px; transition: transform 0.2s; }
  .chart-fold:focus-visible { outline: 2px solid var(--home); outline-offset: 2px; }
  .chart.collapsed .chart-fold::after { transform: rotate(-90deg); }
  .chart-fold.fixed { cursor: default; }
  .chart-fold.fixed::after { content: none; }
  .chart.collapsed > :not(.chart-head), .chart.collapsed .chart-step, .chart.collapsed .range, .chart.collapsed .chart-back, .chart.collapsed #week-max { display: none; }
  .chart-sum b { color: var(--text); font-weight: 500; }
  .range { all: unset; cursor: pointer; white-space: nowrap; font-size: 12px; padding: 1px 7px; border: 1px solid var(--line); border-radius: 10px; }
  .range.on { background: var(--home); border-color: var(--home); color: #fff; }
  .share { fill: var(--home); opacity: 0.7; }
  .header-solar { display: none; font-size: 14px; font-weight: 500; white-space: nowrap; }
  .compact-header header { margin-bottom: 6px; }
  .compact-header header.compact { justify-content: space-between; margin-top: -6px; }
  .compact-header .header-solar { display: block; }
  .compact-header h2 { font-size: 16px; }
  .energy[hidden], .energy [hidden] { display: none; }
  .energy button { all: unset; cursor: pointer; border-radius: 6px; }
  .energy button:focus-visible { outline: 2px solid var(--home); }
  .energy button.static { cursor: default; }
  .energy span { display: block; font-size: 13px; color: var(--muted); }
  .energy b { font-size: 17px; font-weight: 500; white-space: nowrap; }
  .control { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 12px; font-size: 14px;
             margin-top: 12px; padding-top: 16px; border-top: 1px solid var(--line); }
  .control input { grid-column: 1 / -1; width: 100%; margin: 0; height: 28px; accent-color: var(--home); }
  .control b { font-weight: 500; }
  .control[hidden], .row[hidden] { display: none; }
  #totals-row[hidden] { display: none !important; } /* the layouts below set its display */
  .short { container-type: inline-size; }
  .short .row { display: flex; }
  .short .row > * { flex: 1 1 auto; min-width: 0; }
  .short .energy { grid-auto-columns: auto; justify-content: space-around; column-gap: 6px; margin-top: 10px; padding-top: 8px; }
  .short .row > .energy + .energy { padding-left: 10px; }
  .short .energy + .energy { margin-top: 10px; }
  .short .energy span { font-size: 11.5px; white-space: nowrap; }
  .short .energy b { font-size: 13.5px; }
  .short .control + .control { padding-left: 16px; }
  @container (max-width: 400px) { .short .row { display: block; } .short .energy + .energy { margin-top: 6px; } .short .row > .energy + .energy { padding-left: 0; } .short .energy b { font-size: 15px; } }
  svg .short-label { display: none; }
  .short svg .short-label { display: inline; }
  .short svg .long-label { display: none; }
  .short #noah-bars.side .long-label { display: inline; }
  .short #noah-bars.side .short-label { display: none; }
  .one-row #totals-row { display: flex; }
  .one-row #totals-row > * { flex: 1 1 auto; min-width: 0; }
  .one-row:not(.wide) #totals-row .energy { grid-auto-columns: auto; justify-content: space-around; column-gap: 6px; }
  .one-row:not(.wide) #totals-row > .energy + .energy { padding-left: 10px; margin-top: 16px; }
  .one-row:not(.wide) #totals-row .energy span { font-size: 11.5px; white-space: nowrap; }
  .one-row:not(.wide) #totals-row .energy b { font-size: 13.5px; }
  .short.one-row #totals-row > .energy + .energy { margin-top: 10px; }
  .two-rows #totals-row { display: block; }
  .two-rows #totals-row > .energy + .energy { padding-left: 0; }
  .wide.two-rows .energy + .energy { margin-top: 12px; }
  .short #totals-row.has-many, .wide #totals-row.has-more { display: block; }
  .short #totals-row.has-many > .energy + .energy, .wide #totals-row.has-more > .energy + .energy { padding-left: 0; }
  /* In widescreen every value gets the same width */
  .wide #totals-row > #totals { flex-grow: var(--cells); }
  .wide #totals-row > .energy:last-child { flex-grow: 3; }
  .wide .row { display: flex; }
  .wide .row > * { flex: 1 1 0; min-width: 0; }
  .wide .energy + .energy { margin-top: 16px; }
  .wide .control + .control { padding-left: 24px; }
  select { font: inherit; color: var(--text); background: var(--card-background-color, #fff);
           border: 1px solid var(--line); border-radius: 8px; padding: 8px; max-width: 100%; min-width: 0; }
`;

const wire = (id, kind, d) =>
  `<path class="wire" d="${d}"/><path class="flow ${kind}" id="${id}" d="${d}"/>`;

const node = (id, entity, x, y, w, h, body) =>
  `<g class="node" id="${id}" data-entity="${entity}" role="button" tabindex="0">
     <rect class="box" x="${x}" y="${y}" width="${w}" height="${h}" rx="12"/>${body}</g>`;

const bar = (id, label, x, y, short) => `<g id="${id}-bar">
  <text class="small left long-label" x="${x}" y="${y}" data-t="${label}"></text>
  <text class="small left short-label" x="${x}" y="${y}">${short}</text>
  <text class="small right" x="${x + 104}" y="${y}" id="${id}-text"></text>
  <rect class="track" x="${x}" y="${y + 4}" width="104" height="5" rx="2.5"/>
  <rect class="fill" id="${id}-fill" x="${x}" y="${y + 4}" width="0" height="5" rx="2.5"/>
  <line class="limit" id="${id}-limit" y1="${y + 2}" y2="${y + 11}"/></g>`;

const TEMPLATE = `
  <style>${STYLE}</style>
  <ha-card>
    <header id="header"><h2 id="title"></h2><div class="header-solar" id="header-solar"></div><div class="status" id="status"></div></header>
    <svg id="flow" viewBox="0 0 420 452">
      ${wire("f-pv1", "solar", "M62 58 V302 Q62 318 78 318 H135")}
      ${wire("f-pvn", "solar", "M210 58 V106")}
      ${wire("f-pvd", "solar", "M352 58 V106")}
      ${wire("f-noah", "battery", "M210 188 V292")}
      ${wire("f-noah-2", "battery", "M230 188 V292")}
      ${wire("f-delta", "battery", "M352 242 V302 Q352 318 336 318 H285")}

      ${node("n-pv1", "ps_solar_1", 10, 6, 104, 52, `<title id="pv1-info"></title>
        <image class="panels" x="16" y="-32" width="92" height="38" id="pv1-picture"/>
        <text class="name" x="62" y="26" id="pv1-name"></text><text class="value" x="62" y="47" id="pv1"></text>`)}
      ${node("n-pvn", "noah_solar", 158, 6, 104, 52, `<title id="pvn-info"></title>
        <image class="panels" x="164" y="-32" width="92" height="38" id="pvn-picture"/>
        <text class="name" x="210" y="26" id="pvn-name"></text><text class="value" x="210" y="47" id="pvn"></text>`)}
      ${node("n-pvd", "delta_solar_1", 300, 6, 104, 52, `<title id="pvd-info"></title>
        <image class="panels" x="306" y="-32" width="92" height="38" id="pvd-picture"/>
        <text class="name" x="352" y="26" id="pvd-name"></text><text class="value" x="352" y="47" id="pvd"></text>`)}

      ${node("n-noah", "ps_solar_2", 150, 106, 120, 82, `
        <image id="picture_noah" x="158" y="114" width="104" height="60"/><g class="heat" id="noah-heat" aria-hidden="true"><path d="M-9 0 c-4 -5 4 -9 0 -14 c-4 -5 4 -9 0 -14"/><path d="M0 -3 c-4 -5 4 -9 0 -14 c-4 -5 4 -9 0 -14"/><path d="M9 0 c-4 -5 4 -9 0 -14 c-4 -5 4 -9 0 -14"/></g>
        <g id="noah-body"><text class="name" x="210" y="126" id="noah-name"></text>
        <text class="big" x="210" y="153" id="noah"></text>
        <text class="small" x="210" y="171" id="noah-sub"></text>
        <g id="noah-bars">${bar("noah1", "Battery 1", 158, 192, 1)}${bar("noah2", "Battery 2", 158, 218, 2)}${bar("noah3", "Battery 3", 158, 244, 3)}${bar("noah4", "Battery 4", 158, 270, 4)}</g></g>`)}

      ${node("n-delta", "delta_level", 288, 106, 128, 136, `
        <image id="picture_delta" x="300" y="114" width="104" height="60"/><g class="heat" id="delta-heat" aria-hidden="true"><path d="M-9 0 c-4 -5 4 -9 0 -14 c-4 -5 4 -9 0 -14"/><path d="M0 -3 c-4 -5 4 -9 0 -14 c-4 -5 4 -9 0 -14"/><path d="M9 0 c-4 -5 4 -9 0 -14 c-4 -5 4 -9 0 -14"/></g>
        <g id="delta-body"><text class="name" x="352" y="126" id="delta-name"></text>
        <text class="big" x="352" y="153" id="delta"></text>
        <text class="small" x="352" y="171" id="delta-sub"></text>
        ${bar("main", "Main", 300, 192, 1)}${bar("extra", "Extra", 300, 218, 2)}</g>`)}

      <g id="lower">
      ${wire("f-home", "home", "M210 344 V392")}
      ${wire("f-grid", "grid", "M106 419 H145")}
      <text class="small" x="314" y="308" id="delta-flow"></text>
      <text class="small left" x="220" y="271" id="noah-flow"></text>
      <text class="small left" x="238" y="271" id="noah-flow-2"></text>

      ${node("n-ps", "ps_output", 135, 292, 150, 52, `
        <image id="picture_powerstream" x="142" y="297" width="50" height="42"/>
        <g id="ps-body"><text class="name" x="210" y="313" id="ps-name"></text><text class="small" x="210" y="332" id="ps-sub"></text></g>`)}
      <text class="small left" x="220" y="372" id="output"></text>

      ${node("n-grid", "grid_power", 10, 392, 96, 54, `
        <image class="scene" x="14" y="397" width="88" height="42" href="${GRID_DRAWING}"/>
        <g class="scene-text"><text class="name" x="58" y="412" id="grid-name"></text><text class="value" x="58" y="434" id="grid"></text></g>`)}
      <g id="n-home" role="img" data-entity="home_power">
        <rect class="box" x="145" y="392" width="130" height="54" rx="12"/>
        <image class="scene" x="166" y="397" width="88" height="42" href="${HOME_DRAWING}"/>
        <g class="scene-text"><text class="name" x="210" y="412" data-t="Home consumption"></text><text class="value" x="210" y="434" id="home"></text></g>
      </g>
      <g id="consumers">
        <title id="consumer-list"></title>
        ${wire("f-consumer", "home", "M210 446 V468")}
        <rect class="box" id="consumer-box" rx="12"/>
        <text class="name left" id="consumer-head" data-t="Consumers"></text>
        <text class="watts right" id="consumer-total"></text>
        <image id="untracked-icon" width="18" height="18" href="${UNTRACKED_DRAWING}"/>
        <text class="watts right" id="untracked-total"></text>
        ${Array.from({ length: MAX_TOP_CONSUMERS }, (_, i) => `
          <g class="node" id="item-${i}" data-entity="" role="button" tabindex="0">
            <rect class="hit" width="126" height="30" rx="6"/>
            <image class="item-picture" x="6" y="4" width="26" height="22"/>
            <g class="item-text"><text class="small left" x="39" y="12"></text><text class="watts left" x="39" y="26"></text><rect class="share" x="39" y="29" height="2.5" rx="1.25" width="0"/></g>
          </g>`).join("")}
      </g>
      <text class="state" id="state"></text>
      </g>
    </svg>

    <div class="chart" id="chart">
      <div class="chart-head"><span class="day-nav"><button class="chart-step" id="chart-prev">‹</button><button class="chart-fold" id="chart-fold" aria-expanded="true"><span id="chart-title"></span></button><button class="chart-step" id="chart-next">›</button></span><button class="chart-back" id="chart-today" data-t="Back to today" hidden></button></div>
      <div class="chart-sum" id="chart-sum" hidden></div>
      <div class="day-frame">
        <div class="day-y" id="chart-y"></div>
        <div class="chart-plot" id="chart-plot">
          <svg viewBox="0 0 1000 100" preserveAspectRatio="none">
            <g id="chart-lines-grid"></g>
            <path class="area solar" id="chart-area-solar"/>
            <path class="area grid" id="chart-area-grid"/>
            <path class="area battery" id="chart-area-battery"/>
            <path class="area home" id="chart-area-home"/>
            <path class="area" id="chart-area-output"/>
            <line class="zero" id="chart-zero" x1="0" x2="1000"/>
            <path class="line grid" id="chart-grid"/>
            <path class="line battery" id="chart-battery"/>
            <path class="line home" id="chart-home"/>
            <path class="line output" id="chart-output"/>
            <path class="line solar" id="chart-solar"/>
            <line class="cursor" id="chart-cursor" y1="0" y2="100"/>
          </svg>
          <div id="chart-dots"></div>
          <span class="chart-empty" id="chart-empty" data-t="No data yet"></span>
          <div class="chart-tip day-tip" id="chart-tip"></div>
        </div>
        <div class="day-x"><span style="left: 0%">0:00</span><span style="left: 16.667%">4:00</span><span style="left: 33.333%">8:00</span><span style="left: 50%">12:00</span><span style="left: 66.667%">16:00</span><span style="left: 83.333%">20:00</span><span style="left: 100%">24:00</span></div>
      </div>
      <div class="chart-legend">
        <span class="solar" id="legend-solar" role="button" tabindex="0" aria-pressed="true"><span data-t="Solar"></span><small id="now-solar"></small></span><span class="home" id="legend-home" role="button" tabindex="0" aria-pressed="true"><span data-t="Home consumption"></span><small id="now-home"></small></span><span class="output" id="legend-output" role="button" tabindex="0" aria-pressed="true"><span data-t="Inverter"></span><small id="now-output"></small></span><span class="battery" id="legend-battery" role="button" tabindex="0" aria-pressed="true"><span data-t="Battery"></span><small id="now-battery"></small></span><span class="grid" id="legend-grid" role="button" tabindex="0" aria-pressed="true"><span data-t="Grid"></span><small id="now-grid"></small></span>
      </div>
    </div>

    <div class="chart week" id="week">
      <div class="chart-head"><span class="day-nav"><button class="chart-fold" id="week-fold" aria-expanded="true"><span id="week-title"></span></button><button class="range" id="week-7" data-t="7 days"></button><button class="range" id="week-30" data-t="30 days"></button><button class="range" id="week-12" data-t="12 months"></button></span><span id="week-max"></span></div>
      <div class="chart-plot" id="week-plot">
        <svg viewBox="0 0 700 100" preserveAspectRatio="none" id="week-bars"></svg>
        <span class="chart-empty" id="week-empty" data-t="No data yet"></span>
        <div class="chart-tip" id="week-tip"></div>
      </div>
      <div class="chart-axis week-axis" id="week-axis"></div>
      <div class="chart-legend">
        <span class="solar" id="wlegend-solar" role="button" tabindex="0" aria-pressed="true"><span data-t="Solar"></span></span><span class="home" id="wlegend-output" role="button" tabindex="0" aria-pressed="true"><span data-t="Inverter"></span></span><span class="grid" id="wlegend-grid" role="button" tabindex="0" aria-pressed="true"><span data-t="From grid"></span></span><span class="export" id="wlegend-feed" role="button" tabindex="0" aria-pressed="true"><span data-t="Feed-in"></span></span>
      </div>
    </div>

    <div class="row" id="totals-row">
    <div class="energy" id="totals">
      <button id="solar" data-entity="solar_power"><span id="solar-name"></span><b id="solar-total"></b></button>
      <div id="solar-energy"><span id="solar-energy-name"></span><b id="solar-today"></b></div>
      <div id="storage"><span id="stored-name"></span><b id="stored"></b></div>
      <div id="self-cell" title=""><span data-t="Self-sufficiency"></span><b id="self-sufficiency"></b></div>
      <div id="grid-cell"><span data-t="From grid today"></span><b id="grid-today"></b></div>
      <div id="feed-cell"><span data-t="Feed-in today"></span><b id="feed-today"></b></div>
    </div>

    <div class="energy">
      <button data-entity="energy_today"><span data-t="Today"></span><b id="today"></b></button>
      <button data-entity="energy_month"><span data-t="This month"></span><b id="month"></b></button>
      <button data-entity="energy_year"><span data-t="This year"></span><b id="year"></b></button>
    </div>
    </div>

    <div class="row">
    <div class="control">
      <label for="load" data-t="Power to home"></label><b id="load-text"></b>
      <input id="load" type="range">
    </div>
    <div class="control">
      <label for="mode" data-t="Priority"></label><select id="mode"></select>
    </div>
    </div>
  </ha-card>`;

class BalconySolarCard extends HTMLElement {
  static editor = `${CARD}-editor`;
  static defaults = {}; // laid over the defaults of the options

  static getStubConfig() {
    return {};
  }

  static async getConfigElement() {
    // Home Assistant loads its form element on demand; opening a built-in card editor triggers that.
    if (!customElements.get("ha-form")) {
      const helpers = await window.loadCardHelpers?.();
      const card = await helpers?.createCardElement({ type: "entities", entities: [] });
      await card?.constructor.getConfigElement?.();
    }
    return document.createElement(this.editor);
  }
  setConfig(config) {
    this._raw = config; // applied again when the language changes; toInternal must not run twice
    config = toInternal(config);
    this._config = { ...defaultsFor(config), ...this.constructor.defaults, ...config };
    this._entities = Object.keys(DEFAULTS)
      .filter((k) => !NOT_ENTITIES.includes(k))
      .map((k) => this._config[k])
      .filter(Boolean);
    this._pending = {};
    if (!this.shadowRoot) this._build();
    this.shadowRoot.querySelectorAll("[data-t]").forEach((el) => (el.textContent = this._t(el.dataset.t)));
    this._$("title").textContent = this._config.title ?? "";
    this._$("mode").parentElement.hidden = !this._config.show_priority || !this._config.ps_mode;
    this._$("load").parentElement.hidden = !this._config.show_power_slider || !this._config.ps_load;
    const { show_solar_total, show_solar_energy, show_capacity, show_self_sufficiency, show_grid_energy, show_feed_in } = this._config;
    const count = [show_solar_total, show_solar_energy, show_capacity, show_self_sufficiency, show_grid_energy, show_feed_in].filter(Boolean).length;
    this._$("totals").hidden = !count;
    // Folded charts show only their title; a click on it opens them again
    const foldable = this._config.charts_foldable !== false;
    this._folded = { chart: foldable && !!this._config.chart_collapsed, week: foldable && !!this._config.week_collapsed };
    this._applyFolded();
    this._$("self-cell").hidden = !show_self_sufficiency;
    this._$("grid-cell").hidden = !show_grid_energy;
    this._$("feed-cell").hidden = !show_feed_in;
    this._$("totals-row").hidden = this._config.show_totals === false;
    // Without a sensor of its own, Home consumption is only a button with a tap action
    const homeTap = Boolean(this._config.home_power || this._tapAction("n-home"));
    this._$("n-home").classList.toggle("node", homeTap);
    this._$("n-home").setAttribute("role", homeTap ? "button" : "img");
    if (homeTap) this._$("n-home").setAttribute("tabindex", "0");
    else this._$("n-home").removeAttribute("tabindex");
    this._$("chart").hidden = !this._config.show_chart;
    this._$("week").hidden = !this._config.show_week;
    // Without the diagram only the header, the charts, the totals and the controls are left
    this._$("flow").style.display = this._config.show_diagram === false ? "none" : "";
    this.shadowRoot.querySelector("ha-card").classList.toggle("no-diagram", this._config.show_diagram === false);
    this.shadowRoot.querySelector("ha-card").classList.toggle("no-animation", this._config.animation === "off");
    this.shadowRoot.querySelector("ha-card").classList.toggle("compact-header", Boolean(this._config.compact_header));
    this.shadowRoot.querySelectorAll(".share").forEach((el) => (el.style.display = this._config.show_consumer_share ? "" : "none"));
    // More than three totals do not fit in one row of a normal card: four stand in two rows
    // of two (in the short view in one row of their own), five or six in rows of three.
    const many = count > 3;
    this._$("totals").classList.toggle("many", many);
    this._totalsCount = count;
    this._setColumns();
    this._$("totals-row").classList.toggle("has-many", many);
    // Widescreen: up to 8 values in one row, together with today, this month and this year
    this._$("totals-row").classList.toggle("has-more", count > 5);
    this._$("totals").style.setProperty("--cells", count || 1);
    this._$("self-cell").title = this._t("Share of today's home consumption that did not come from the grid");
    const card = this.shadowRoot.querySelector("ha-card");
    for (const [key, variable] of Object.entries(COLORS)) {
      const value = this._config[key];
      const color = Array.isArray(value) ? `rgb(${value.join(", ")})` : value;
      if (color) card.style.setProperty(variable, color);
      else card.style.removeProperty(variable);
    }
    this._$("solar").hidden = !this._config.show_solar_total;
    this._$("solar-energy").hidden = !this._config.show_solar_energy;
    this._solar = null;
    this._$("storage").hidden = !this._config.show_capacity;
    this._consumers = CONSUMER_SLOTS.filter((slot) => this._config[`${slot}_power`]).map((slot) => {
      const { name, picture } = CONSUMERS[this._config[`${slot}_picture`]] ?? CONSUMERS.other;
      return { key: `${slot}_power`, name: this._config[`${slot}_name`] || this._t(name), picture };
    });
    // Without any other consumer it would only repeat the home consumption
    if (this._config.show_untracked && this._consumers.length) {
      this._consumers.push({ key: "", name: this._config.untracked_name || this._t("Untracked"), picture: UNTRACKED_DRAWING });
    }
    this._$("consumers").style.display = this._consumers.length ? "" : "none";
    this._active = undefined; // consumers above consumers_idle_below, counted at the first render
    const battery = (key) => (this._config[`${key}_battery`] in BATTERIES ? this._config[`${key}_battery`] : key);
    const name = (key) => this._config[`${key}_name`] || this._t(BATTERIES[battery(key)].name);
    const inverter = isPowerStream(this._config) ? "powerstream" : this._config.inverter;
    this._names = { noah: name("noah"), delta: name("delta"), inverter: this._config.inverter_name || this._t(INVERTERS[inverter].name) };
    this._noahUnits = BATTERIES[battery("noah")].units ?? 1;
    const bars = { noah1: "noah_level_1", noah2: "noah_level_2", noah3: "noah_level_3", noah4: "noah_level_4", main: "delta_main_level", extra: "delta_extra_level" };
    for (const [id, key] of Object.entries(bars)) this._$(`${id}-bar`).style.display = this._config[key] ? "" : "none";
    this._integrated = this._config.inverter === "integrated";
    // Not every inverter has a battery port; one built into the battery has none
    this._hasDelta = this._config.delta_battery !== "none" && !this._integrated;
    const drawings = { picture_noah: battery("noah"), picture_delta: battery("delta"), picture_powerstream: inverter };
    for (const key of PICTURES) {
      const el = this._$(key);
      const url = this._config[key] || (this._config.show_pictures ? DRAWINGS[drawings[key]] : "");
      el.dataset.shown = url ? "1" : "";
      if (url) el.setAttribute("href", url);
      else el.removeAttribute("href");
    }
    this._setWiring();
    this._wide = Boolean(this._config.widescreen) && this.offsetWidth >= WIDE_MIN;
    this._layout();
    if (this._hass) this._render();
  }

  // Four totals stand in two rows of two, in the short view in one row
  _setColumns() {
    const count = this._totalsCount ?? 0;
    this._$("totals").style.setProperty("--columns", count === 4 ? (this._isShort() ? 4 : 2) : 3);
  }

  // The short view: turned on, or automatically while the card is narrower than short_view_below
  _isShort() {
    if (this._wide) return false;
    if (this._config.short_view) return true;
    const below = Number(this._config.short_view_below) || 0;
    return below > 0 && this.offsetWidth > 0 && this.offsetWidth < below;
  }

  // Noah takes the middle column. Panels connected directly to the PowerStream take the
  // left column, and the middle one too if both inputs have panels and there is no Noah.
  _setWiring() {
    const c = this._config;
    const inputs = (wanted) =>
      [1, 2].filter((n) => {
        const source = c[`solar_${n}_source`];
        return (source in SOURCES ? source : DEFAULTS[`solar_${n}_source`]) === wanted;
      });
    const count = (key) => Math.max(0, Math.round(Number(c[key])) || 0);
    // With the inverter built into the battery, all panels are on the battery
    this._direct = this._integrated ? [] : inputs("panels");
    this._noahInputs = this._integrated ? [1] : inputs("noah");
    const noah = this._noahInputs.length > 0;

    const direct = (n) => (n ? { entity: `ps_solar_${n}`, input: n, count: Math.max(1, count(`solar_${n}_panels`)) } : { count: 0 });
    this._panels = {
      pv1: direct(this._direct[0]),
      pvn: noah ? { entity: "noah_solar", count: count("noah_panels"), on: ` ${this._t("on")} ${this._names.noah}` } : direct(this._direct[1]),
      pvd: { entity: "delta_solar_1", count: this._hasDelta ? count("delta_panels") : 0, on: ` ${this._t("on")} ${this._names.delta}` },
    };
    for (const [id, panels] of Object.entries(this._panels)) {
      this._show([`n-${id}`, `f-${id}`], panels.count > 0);
      if (!panels.count) continue;
      panels.name = `${panels.count} ${this._t(panels.count === 1 ? "panel" : "panels")}`;
      this._$(`n-${id}`).dataset.entity = panels.entity;
      this._$(`${id}-picture`).setAttribute("href", panelDrawing(panels.count));
      this._text(`${id}-name`, panels.name);
    }
    this._show(["n-noah", "f-noah", "noah-flow"], noah);
    this._show(["n-delta", "f-delta", "delta-flow"], this._hasDelta);
    this._show(["f-noah-2", "noah-flow-2"], this._noahInputs.length === 2);
    // The line from the battery runs straight to home
    this._show(["n-ps"], !this._integrated);
    this._show(["f-noah", "noah-flow"], noah && !this._integrated);
    if (noah) this._show(["n-noah"], true);
    if (noah) this._$("n-noah").dataset.entity = c.noah_level || this._integrated ? "noah_level" : `ps_solar_${this._noahInputs[0]}`;
  }

  // A flow also has a wire, which stands before it
  _show(ids, on) {
    for (const id of ids) {
      const el = this._$(id);
      for (const x of id.startsWith("f-") ? [el, el.previousElementSibling] : [el]) x.style.display = on ? "" : "none";
    }
  }

  set hass(hass) {
    const old = this._hass;
    this._hass = hass;
    if (!this._config) return;
    if (languageOf(old) !== languageOf(hass)) {
      this.setConfig(this._raw); // names and labels are set there
      return;
    }
    const changed =
      !old || old.locale !== hass.locale || this._entities.some((e) => old.states[e] !== hass.states[e]);
    if (changed) this._render();
  }

  getCardSize() {
    return 10;
  }

  getGridOptions() {
    return { columns: this._config?.widescreen ? "full" : 12, min_columns: 6, rows: "auto" };
  }

  connectedCallback() {
    this._observer ??= new ResizeObserver(() => this._checkWidth());
    this._observer.observe(this);
  }

  // Phones and normal sections get the normal layout, even if widescreen is on;
  // narrow cards can switch to the short view
  _checkWidth() {
    if (!this._config) return;
    this._wide = Boolean(this._config.widescreen) && this.offsetWidth >= WIDE_MIN;
    if (this._wide === this._shownWide && this._isShort() === this._short) return;
    this._layout();
    this._setColumns();
    if (this._hass) this._render();
  }

  disconnectedCallback() {
    this._observer?.disconnect();
    Object.values(this._pending ?? {}).forEach((p) => clearTimeout(p.timer));
    this._pending = {};
  }

  // ---------- setup ----------

  _t(text) {
    return translate(text, languageOf(this._hass));
  }

  _$(id) {
    return this.shadowRoot.getElementById(id);
  }

  // Pictures and the single Noah batteries make the boxes taller and move everything below.
  _layout() {
    const shown = (key) => Boolean(this._$(key).dataset.shown);
    for (const key of PICTURES) this._$(key).style.display = shown(key) ? "" : "none";
    const noah = this._noahInputs.length > 0;
    const noahPicture = noah && shown("picture_noah");
    const deltaPicture = this._hasDelta && shown("picture_delta");
    // Next to the picture is room for about 14 characters
    const room = shown("picture_powerstream") ? 14 : 22;
    const inverter = this._names.inverter;
    this._text("ps-name", inverter.length > room ? `${inverter.slice(0, room - 1)}…` : inverter);
    const bars = noah && [1, 2, 3, 4].some((n) => this._config[`noah_level_${n}`]);
    // Batteries 3 and 4 make the box taller; battery 4 moves up if there is no battery 3
    const more = noah ? [3, 4].filter((n) => this._config[`noah_level_${n}`]).length : 0;
    this._thirdBar = 26 * more;
    this._$("noah-bars").style.display = bars ? "" : "none";
    // The short view has narrower bars, two in a row
    const short = this._isShort();
    this._shownWide = this._wide;
    const noahBars = [1, 2, 3, 4].filter((n) => this._config[`noah_level_${n}`]).map((n) => [`noah${n}`, 166 + 26 * n]);
    // Without a battery at the battery port, the short view puts the levels beside the battery
    const beside = short && noah && !this._hasDelta && noahBars.length > 0;
    this._sideBars = beside;
    this._sideHeight = Math.max(82 + (noahPicture ? 44 : 0), 26 * noahBars.length + 24);
    this._$("noah-bars").classList.toggle("side", beside);
    this._barWidth = short && !beside ? 50 : 104;
    const deltaBars = [["main", 192, "delta_main_level"], ["extra", 218, "delta_extra_level"]].filter(([, , key]) => this._config[key]);
    for (const [id, x] of [["noah1", 158], ["noah2", 158], ["noah3", 158], ["noah4", 158], ["main", 300], ["extra", 300]]) {
      this._$(`${id}-bar`).querySelector(".track").setAttribute("width", this._barWidth);
      this._$(`${id}-text`).setAttribute("x", x + this._barWidth);
      this._move(`${id}-bar`, 0, 0);
    }
    if (beside) {
      // The bars move with the text, which a picture pushes down
      const first = 106 + (this._sideHeight - (26 * (noahBars.length - 1) + 18)) / 2 + 9 - (noahPicture ? 44 : 0);
      noahBars.forEach(([id, y], k) => this._move(`${id}-bar`, 290 - 158, first + 26 * k - y));
    } else if (short) {
      noahBars.forEach(([id, y], k) => this._move(`${id}-bar`, (k % 2) * 54, 192 + 26 * Math.floor(k / 2) - y));
      deltaBars.forEach(([id, y], k) => this._move(`${id}-bar`, k * 54, 192 - y));
    } else {
      this._move("noah4-bar", 0, this._config.noah_level_3 ? 0 : -26);
    }
    this._noahRows = Math.ceil(noahBars.length / 2);
    this._deltaRows = deltaBars.length ? 1 : 0;

    // The panel boxes grow upwards and the grid and home boxes downwards,
    // so nothing between them has to move
    // In the short view the panel pictures stand to the left of the values and grid and home get smaller pictures
    const pictures = Boolean(this._config.show_pictures);
    this._short = short;
    const up = pictures && !short ? 44 : 0;
    const scene = pictures ? (short ? 26 : 44) : 0;
    this._sceneUp = scene;
    this.shadowRoot.querySelectorAll(".panels, .scene").forEach((el) => (el.style.display = pictures ? "" : "none"));
    const side = short && pictures;
    for (const [key, center] of [["pv1", 62], ["pvn", 210], ["pvd", 352]]) {
      const box = this._$(`n-${key}`).querySelector(".box");
      box.setAttribute("y", 6 - up);
      box.setAttribute("height", 52 + up);
      box.setAttribute("x", center - (side ? 60 : 52));
      box.setAttribute("width", side ? 120 : 104);
      const picture = this._$(`${key}-picture`);
      for (const [name, value] of Object.entries(side ? { x: center - 56, y: 10, width: 42, height: 44 } : { x: center - 46, y: -32, width: 92, height: 38 })) picture.setAttribute(name, value);
      for (const id of [`${key}-name`, key]) this._$(id).setAttribute("x", side ? center + 22 : center);
    }
    this.shadowRoot.querySelectorAll(".scene").forEach((el) => el.setAttribute("height", short ? 24 : 42));

    for (const id of ["n-grid", "n-home"]) this._$(id).querySelector(".box").setAttribute("height", 54 + scene);
    const items = Boolean(this._config.show_pictures);
    this.shadowRoot.querySelectorAll(".item-picture").forEach((el) => (el.style.display = items ? "" : "none"));
    this.shadowRoot.querySelectorAll(".item-text").forEach((el) => el.setAttribute("transform", `translate(${items ? 0 : -33} 0)`));
    this.shadowRoot.querySelectorAll(".scene-text").forEach((el) => el.setAttribute("transform", `translate(0 ${scene})`));

    // Widescreen has free space at the top for the status, so it needs no line of its own
    const header = this._$("header");
    header.hidden = !this._config.title && this._wide && !this._config.compact_header;
    header.classList.toggle("compact", !this._config.title);
    this._move("ps-body", shown("picture_powerstream") ? 26 : 0, 0);
    this._$("title").closest("ha-card").classList.toggle("wide", this._wide);
    this._$("title").closest("ha-card").classList.toggle("short", short);
    const rows = this._config.totals_rows;
    this._$("title").closest("ha-card").classList.toggle("one-row", rows === "one");
    this._$("title").closest("ha-card").classList.toggle("two-rows", rows === "two");
    // The untracked consumption can stand in the head of the consumers, but the narrow list to the right of Home has no room for it
    this._beside = Boolean(this._config.untracked_in_header && this._consumers.some(({ key }) => !key) && (this._wide || !this._config.consumers_right));
    for (const id of ["untracked-total", "untracked-icon"]) this._$(id).style.display = this._beside ? "" : "none";
    this._$("consumer-total").style.display = this._beside ? "none" : "";
    if (this._wide) this._layoutWide(up, bars, noahPicture, deltaPicture);
    else if (short) this._layoutShort(noahPicture, deltaPicture);
    else this._layoutNormal(up, bars, noahPicture, deltaPicture);
  }

  // Top to bottom, at the coordinates used in the template
  _layoutNormal(up, bars, noahPicture, deltaPicture) {
    const noah = noahPicture ? 64 : 0;
    const delta = deltaPicture ? 64 : 0;
    const down = Math.max(noah + this._thirdBar, delta);
    const noahHeight = (bars ? 136 : 82) + this._thirdBar + noah;

    for (const id of ["n-pv1", "n-pvn", "n-pvd", "n-noah", "n-delta", "n-ps", "n-home", "n-grid"]) this._move(id, 0, 0);
    // Without an inverter box, Home moves up to 50 below the battery
    const low = this._integrated ? 106 + noahHeight + 50 - 392 : down;
    this._move("lower", 0, low);
    this._battery("noah", 120, noahHeight, 114, 60, 0, noah);
    this._battery("delta", 128, 136 + delta, 114, 60, 0, delta);
    // With both inputs on the Noah, two lines run side by side
    const both = this._noahInputs.length === 2;
    if (both) this._label("noah-flow", 182, 271, "end");
    else this._label("noah-flow", 220, 271, "start");
    this._label("noah-flow-2", 238, 271, "start");
    this._label("delta-flow", 314, 308, "middle");
    this._label("output", 220, 372, "start");
    this._wires({
      "f-pv1": `M62 58 V${302 + down} Q62 ${318 + down} 78 ${318 + down} H135`,
      "f-pvn": `M210 58 V${this._noahInputs.length ? 106 : 292 + down}`,
      "f-pvd": "M352 58 V106",
      "f-noah": `M${both ? 190 : 210} ${106 + noahHeight} V${292 + down}`,
      "f-noah-2": `M230 ${106 + noahHeight} V${292 + down}`,
      "f-delta": `M352 ${242 + delta} V${302 + down} Q352 ${318 + down} 336 ${318 + down} H285`,
      "f-home": this._integrated ? "M210 342 V392" : "M210 344 V392",
      "f-grid": `M106 ${419 + up / 2} H145`,
      "f-consumer": `M210 ${446 + up} V${468 + up}`,
    });
    // The consumers get a row of their own, below Home
    const right = this._config.consumers_right && this._consumers.length > 0;
    const top = Math.min(MAX_TOP_CONSUMERS, Math.max(1, Math.round(Number(this._config.top_consumers) || 3)));
    this._shown = Math.min(right ? TOP_CONSUMERS : top, this._listed());
    const consumers = this._shown;
    if (right) {
      // As a list to the right of Home, starting at its top
      this._nameLength = 14;
      const height = 28 + 30 * consumers;
      this._placeConsumers(281, 392, 137, height, (i) => [2, 24 + 30 * i], 133, 9);
      this._wires({ "f-consumer": `M275 ${419 + up / 2} H281` });
      this._canvas(-up, 420, Math.max(452 + up, 398 + height) + low + up, 520);
    } else {
      // Three in a row; a row with fewer is centred
      this._nameLength = 16;
      const rows = Math.ceil(consumers / 3);
      this._placeConsumers(10, 468 + up, 400, 32 + 30 * rows, (i) => {
        const row = Math.floor(i / 3), inRow = Math.max(1, Math.min(3, consumers - 3 * row)), col = i % 3;
        return [inRow === 3 ? 4 + 128 * col : (col + 0.5) * (400 / inRow) - 63, 26 + 30 * row];
      }, 126);
      this._canvas(-up, 420, 452 + low + 2 * up + (consumers ? 54 + 30 * rows : 0), 520);
    }
  }

  // Like the normal layout, but with small battery pictures, bars two in a row and shorter lines
  _layoutShort(noahPicture, deltaPicture) {
    const c = this._config;
    const hasNoah = this._noahInputs.length > 0;
    const noahHeight = this._sideBars ? this._sideHeight : 82 + (this._noahRows ? 26 * this._noahRows + 2 : 0) + (noahPicture ? 44 : 0);
    const deltaHeight = 82 + (this._deltaRows ? 28 : 0) + (deltaPicture ? 44 : 0);
    const lift = 26; // the batteries move closer to the panels
    const gap = 26; // Home and the grid move closer to the inverter
    const scene = this._sceneUp; // pictures make grid and home taller
    const heights = [...(hasNoah ? [noahHeight] : []), ...(this._hasDelta ? [deltaHeight] : [])];
    const bottom = 106 - lift + Math.max(82, ...heights); // lowest edge of the batteries
    // The lower part moves by this; without an inverter box, Home stands 40 below the battery
    const shift = this._integrated ? bottom + 40 - (392 - gap) : bottom + 26 - 292;
    for (const id of ["n-pv1", "n-pvn", "n-pvd", "n-ps"]) this._move(id, 0, 0);
    this._move("n-noah", 0, -lift);
    this._move("n-delta", 0, -lift);
    this._move("n-home", 0, -gap);
    this._move("n-grid", 0, -gap);
    this._move("lower", 0, shift);
    this._battery("noah", this._sideBars ? 262 : 120, noahHeight, 112, 40, 0, noahPicture ? 44 : 0);
    this._battery("delta", 128, deltaHeight, 112, 40, 0, deltaPicture ? 44 : 0);
    const both = this._noahInputs.length === 2;
    if (both) this._label("noah-flow", 182, 283, "end");
    else this._label("noah-flow", 220, 283, "start");
    this._label("noah-flow-2", 238, 283, "start");
    this._label("delta-flow", 314, 308, "middle");
    this._label("output", 220, this._integrated ? 392 - gap - 16 : 359, "start");
    this._wires({
      "f-pv1": `M62 58 V${302 + shift} Q62 ${318 + shift} 78 ${318 + shift} H135`,
      "f-pvn": `M210 58 V${hasNoah ? 106 - lift : 292 + shift}`,
      "f-pvd": `M352 58 V${106 - lift}`,
      "f-noah": `M${both ? 190 : 210} ${106 - lift + noahHeight} V${292 + shift}`,
      "f-noah-2": `M230 ${106 - lift + noahHeight} V${292 + shift}`,
      "f-delta": `M352 ${106 - lift + deltaHeight} V${302 + shift} Q352 ${318 + shift} 336 ${318 + shift} H285`,
      "f-home": this._integrated ? `M210 ${bottom - shift} V${392 - gap}` : `M210 344 V${392 - gap}`,
      "f-grid": `M106 ${419 - gap + scene / 2} H145`,
      "f-consumer": `M210 ${446 - gap + scene} V${468 - gap + scene}`,
    });
    const right = c.consumers_right && this._consumers.length > 0;
    const top = Math.min(MAX_TOP_CONSUMERS, Math.max(1, Math.round(Number(c.top_consumers) || 3)));
    this._shown = Math.min(right ? TOP_CONSUMERS : top, this._listed());
    const consumers = this._shown;
    if (right) {
      // Without a battery at the battery port, the list starts next to the inverter
      this._nameLength = 13;
      const height = 28 + 30 * consumers;
      // Ends with the bottom of Home, but starts no higher than the inverter
      const y = this._hasDelta ? 392 - gap : Math.max(this._integrated ? bottom - shift + 8 : 296, 446 - gap + scene - height);
      // Not lower than Home if it can be helped
      const lowest = Math.max(446 - gap + scene, y + height);
      const x = this._hasDelta ? 281 : 289;
      this._placeConsumers(x, y, 418 - x, height, (i) => [2, 24 + 30 * i], 416 - x - 4, 8);
      this._wires({ "f-consumer": `M275 ${419 - gap + scene / 2} H${x}` });
      this._canvas(0, 420, lowest + shift + 4, 520);
    } else {
      this._nameLength = 16;
      const rows = Math.ceil(consumers / 3);
      this._placeConsumers(10, 468 - gap + scene, 400, 32 + 30 * rows, (i) => {
        const row = Math.floor(i / 3), inRow = Math.max(1, Math.min(3, consumers - 3 * row)), col = i % 3;
        return [inRow === 3 ? 4 + 128 * col : (col + 0.5) * (400 / inRow) - 63, 26 + 30 * row];
      }, 126);
      this._canvas(0, 420, 452 - gap + scene + shift + (consumers ? 54 + 30 * rows : 0), 520);
    }
  }

  // Left to right: Noah in the top row, panels without a battery in the middle, Delta in the bottom row
  _layoutWide(up, bars, noahPicture, deltaPicture) {
    if (this._integrated) return this._layoutWideIntegrated(up, bars, noahPicture);
    const panel = 52 + up;
    const home = 54 + up;
    const third = this._thirdBar;
    const top = 72 + third / 2; // middle of the top row
    const mid = top + third / 2 + 68 + 16 + panel / 2;
    const bottom = mid + panel / 2 + 16 + 68;

    const width = noahPicture || deltaPicture ? 240 : 128;
    const right = 150 + width; // right edge of the batteries
    const ps = right + 64;
    // Without an inverter box, the line from the battery turns down and goes straight to Home
    const psMid = this._integrated ? right + 40 : ps + 75;
    const homeX = this._integrated ? psMid + 100 : ps + 150 + 76;
    const gridTop = bottom + 68 - home;

    // Each node moves from its place in the template
    this._move("n-pv1", 4 - 10, mid - panel / 2 - (6 - up));
    this._move("n-pvn", 4 - 158, top - panel / 2 - (6 - up));
    this._move("n-pvd", 4 - 300, bottom - panel / 2 - (6 - up));
    const noahHeight = bars || noahPicture ? 136 + third : 82;
    this._move("n-noah", 0, top - noahHeight / 2 - 106);
    this._move("n-delta", 150 - 288, bottom - 68 - 106);
    this._move("lower", 0, 0);
    this._move("n-ps", ps - 135, mid - 26 - 292);
    this._move("n-home", homeX - 145, mid - home / 2 - 392);
    this._move("n-grid", homeX + 17 - 10, gridTop - 392);
    // The consumers stand above Home, as a list
    this._shown = this._wideShown();
    this._nameLength = 16;
    const consumers = this._shown;
    const consumersHeight = 28 + 30 * Math.min(3, consumers);
    // With the untracked consumption in its head, the box grows to the left
    const extra = this._beside ? 34 : 0;
    // The fourth to sixth consumer get a second column, and the box is then centred over Home
    const boxWidth = consumers > 3 ? 274 : 138 + extra;
    const boxX = consumers > 3 ? homeX + 65 - boxWidth / 2 : homeX + 130 - boxWidth;
    this._placeConsumers(boxX, 4, boxWidth, consumersHeight, WIDE_ITEM, 130);

    // Pictures stand to the left of the values
    this._battery("noah", width, noahHeight, 122 + third / 2, 104, (noahPicture ? 174 : width / 2) - 60, noahHeight === 136 && !bars ? 27 : 0);
    this._battery("delta", width, 136, 122, 104, (deltaPicture ? 174 : width / 2) - 64, 0);

    // With both inputs on the Noah, two lines run side by side, d above and below the middle
    const d = this._noahInputs.length === 2 ? 10 : 0;
    const toPowerStream = (from, y, x) => `M${from} ${y} H${x - 16} Q${x} ${y} ${x} ${y + 16} V${mid - 26}`;
    this._label("noah-flow", (right + psMid) / 2, top - d - 8, "middle");
    this._label("noah-flow-2", (right + psMid) / 2 - d, top + d + 18, "middle");
    this._label("delta-flow", (right + psMid) / 2, bottom - 8, "middle");
    this._label("output", this._integrated ? (psMid + homeX) / 2 : ps + 150 + 38, mid - 8, "middle");
    this._wires({
      "f-pv1": `M108 ${mid} H${ps}`,
      "f-pvn": this._noahInputs.length ? `M108 ${top} H150` : toPowerStream(108, top, psMid),
      "f-pvd": `M108 ${bottom} H150`,
      "f-noah": toPowerStream(right, top - d, psMid + d),
      "f-noah-2": toPowerStream(right, top + d, psMid - d),
      "f-delta": `M${right} ${bottom} H${psMid - 16} Q${psMid} ${bottom} ${psMid} ${bottom - 16} V${mid + 26}`,
      "f-home": this._integrated
        ? `M${right} ${top} H${psMid - 16} Q${psMid} ${top} ${psMid} ${top + 16} V${mid - 16} Q${psMid} ${mid} ${psMid + 16} ${mid} H${homeX}`
        : `M${ps + 150} ${mid} H${homeX}`,
      "f-grid": `M${homeX + 65} ${gridTop} V${mid + home / 2}`,
      "f-consumer": `M${homeX + 65} ${mid - home / 2} V${4 + consumersHeight}`,
    });
    this._statePlace = { x: (psMid + (consumers ? boxX : homeX)) / 2, y: 14 };
    const total = Math.max(homeX + 130, boxX + boxWidth) + 4;
    this._canvas(0, total, bottom + 72, total * 1.3);
  }

  // Inverter built into the battery: panels, battery, Home and grid in one row, the consumers above Home
  _layoutWideIntegrated(up, bars, noahPicture) {
    const panel = 52 + up;
    const home = 54 + up;
    const third = this._thirdBar;
    const width = noahPicture ? 240 : 128;
    const right = 150 + width; // right edge of the battery
    const homeX = right + 90;
    const gridX = homeX + 130 + 36;
    const noahHeight = bars || noahPicture ? 136 + third : 82;

    this._shown = this._wideShown();
    this._nameLength = 16;
    const consumers = this._shown;
    const consumersHeight = consumers ? 28 + 30 * Math.min(3, consumers) : 0;
    // A second column for the fourth to sixth consumer, or the untracked consumption in the head, makes the box grow to the right
    const boxWidth = consumers > 3 ? 274 : 138 + (this._beside ? 34 : 0);
    // The row is as low as the consumers above Home need, and as high as the battery allows
    const mid = Math.max(consumers ? 4 + consumersHeight + 22 + home / 2 : 4 + home / 2, 4 + noahHeight / 2, 4 + panel / 2);

    this._move("n-pvn", 4 - 158, mid - panel / 2 - (6 - up));
    this._move("n-noah", 0, mid - noahHeight / 2 - 106);
    this._move("lower", 0, 0);
    this._move("n-home", homeX - 145, mid - home / 2 - 392);
    this._move("n-grid", gridX - 10, mid - home / 2 - 392);
    // With the untracked consumption in its head, the box grows to the right, above the grid
    this._placeConsumers(homeX - 15, 4, boxWidth, consumersHeight, WIDE_ITEM, 130);
    this._battery("noah", width, noahHeight, 122 + third / 2, 104, (noahPicture ? 174 : width / 2) - 60, noahHeight === 136 && !bars ? 27 : 0);

    this._label("output", (right + homeX) / 2, mid - 8, "middle");
    this._wires({
      "f-pvn": `M108 ${mid} H150`,
      "f-home": `M${right} ${mid} H${homeX}`,
      "f-grid": `M${gridX} ${mid} H${homeX + 130}`,
      "f-consumer": `M${homeX + 65} ${mid - home / 2} V${4 + consumersHeight}`,
    });
    this._statePlace = { x: (right + homeX) / 2, y: 14 };
    const total = Math.max(gridX + 96, homeX - 15 + boxWidth) + 4;
    this._canvas(0, total, mid + Math.max(noahHeight, home, panel) / 2 + 4, total * 1.3);
  }

  _move(id, x, y) {
    this._$(id).setAttribute("transform", `translate(${x} ${y})`);
  }

  // itemAt(i) gives the position of item i inside the box
  _placeConsumers(x, y, width, height, itemAt, itemWidth, margin = 12) {
    const box = this._$("consumer-box");
    for (const [name, value] of Object.entries({ x, y, width, height })) box.setAttribute(name, value);
    for (const [id, left] of [["consumer-head", x + margin], ["consumer-total", x + width - margin], ["untracked-total", x + width - margin]]) {
      this._$(id).setAttribute("x", left);
      this._$(id).setAttribute("y", y + 18);
    }
    this._itemWidth = itemWidth;
    this._headRight = x + width - margin;
    this._$("untracked-icon").setAttribute("y", y + 4);
    this._placeUntrackedIcon();
    for (let i = 0; i < MAX_TOP_CONSUMERS; i++) {
      const item = this._$(`item-${i}`);
      item.style.display = i < this._shown ? "" : "none";
      item.querySelector(".hit").setAttribute("width", itemWidth);
      const [left, top] = itemAt(i);
      this._move(`item-${i}`, x + left, y + top);
    }
  }

  // The icon of the untracked consumption stands to the left of its value, at the right of the head
  _placeUntrackedIcon() {
    if (!this._beside || this._headRight === undefined) return;
    const value = this._$("untracked-total");
    const width = (value.textContent && value.getComputedTextLength()) || value.textContent.length * 7.5;
    this._$("untracked-icon").setAttribute("x", this._headRight - width - 22);
  }

  // Text cut with "…" until it is no wider than room; without a measure (card hidden) to max letters
  _shorten(el, text, max, room) {
    const key = `${text}|${room}`;
    if (el.dataset.fit === key && el.getComputedTextLength() > 0) return;
    el.textContent = text.length > max ? `${text.slice(0, max - 1)}…` : text;
    const measured = el.getComputedTextLength() > 0;
    for (let n = Math.min(text.length, max - 1); measured && n > 1 && el.getComputedTextLength() > room; n--) {
      el.textContent = `${text.slice(0, n).trimEnd()}…`;
    }
    el.dataset.fit = measured ? key : "";
  }

  // Consumers in the list; the untracked consumption leaves it when it stands in the head
  _listed() {
    return this._active ?? this._consumers.length - (this._beside ? 1 : 0);
  }

  // Consumers shown in widescreen: as many as set, up to 6
  _wideShown() {
    const top = Math.min(MAX_WIDE_CONSUMERS, Math.max(1, Math.round(Number(this._config.top_consumers) || 3)));
    return Math.min(top, this._listed());
  }

  _battery(name, width, height, pictureY, pictureHeight, bodyX, bodyY) {
    const box = this._$(`n-${name}`).querySelector(".box");
    box.setAttribute("width", width);
    box.setAttribute("height", height);
    this._$(`picture_${name}`).setAttribute("y", pictureY);
    this._$(`picture_${name}`).setAttribute("height", pictureHeight);
    this._move(`${name}-body`, bodyX, bodyY);
    this._bodyX = { ...this._bodyX, [name]: bodyX };
    if (this._hass) this._renderHeating(name); // the waves follow the picture
  }

  _label(id, x, y, anchor) {
    const el = this._$(id);
    el.setAttribute("x", x);
    el.setAttribute("y", y);
    el.style.textAnchor = anchor;
  }

  _wires(paths) {
    for (const [id, d] of Object.entries(paths)) {
      const flow = this._$(id);
      for (const el of [flow, flow.previousElementSibling]) el.setAttribute("d", d);
    }
  }

  // The tap action of a box of the diagram, if one is set; "more-info" without an entity of its own counts as none set
  _tapAction(id) {
    const area = TAP_AREAS[id];
    const action = area && this._config[`${area}_tap_action`];
    if (!action || typeof action !== "object" || !action.action) return null;
    return action.action === "more-info" && !action.entity ? null : action;
  }

  // The actions of Home Assistant dashboards
  _runAction(action, entityId) {
    const fire = (type, detail) => this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
    switch (action.action) {
      case "more-info":
        if (action.entity || entityId) fire("hass-more-info", { entityId: action.entity || entityId });
        break;
      case "toggle":
        if (action.entity || entityId) this._hass.callService("homeassistant", "toggle", { entity_id: action.entity || entityId });
        break;
      case "navigate":
        if (action.navigation_path) {
          history[action.navigation_replace ? "replaceState" : "pushState"](null, "", action.navigation_path);
          window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: !!action.navigation_replace } }));
        }
        break;
      case "url":
        if (action.url_path) window.open(action.url_path, "_blank");
        break;
      case "perform-action":
      case "call-service": {
        const [domain, service] = String(action.perform_action || action.service || "").split(".");
        if (domain && service) this._hass.callService(domain, service, action.data ?? action.service_data ?? {}, action.target);
        break;
      }
      case "assist":
        fire("show-dialog", { dialogTag: "ha-voice-command-dialog", dialogImport: () => {}, dialogParams: { pipeline_id: action.pipeline_id ?? "last_used" } });
        break;
      default:
        break; // "none"
    }
  }

  _canvas(top, width, height, maxWidth) {
    const svg = this._$("flow");
    svg.setAttribute("viewBox", `0 ${top} ${width} ${height}`);
    svg.style.maxWidth = `${maxWidth}px`;
  }
  _build() {
    this.attachShadow({ mode: "open" }).innerHTML = TEMPLATE;

    const open = (el) => {
      let key = el.dataset.entity;
      if (key === "ps_output" && this._config.plug_power) key = "plug_power";
      // Without its own sensor, Solar now opens the only solar input there is
      if (key === "solar_power" && !this._config.solar_power) key = this._solarNowKey();
      const entityId = key && this._config[key];
      const action = this._tapAction(el.id);
      if (action) return this._runAction(action, entityId);
      if (!entityId) return;
      this.dispatchEvent(
        new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true })
      );
    };
    this.shadowRoot.querySelectorAll("[data-entity]").forEach((el) => {
      el.addEventListener("click", () => open(el));
      // Boxes of the diagram are no buttons of their own, so they answer Enter and space here
      if (el.tagName !== "BUTTON") {
        el.addEventListener("keydown", (ev) => {
          if ((ev.key !== "Enter" && ev.key !== " ") || !el.classList.contains("node")) return;
          ev.preventDefault();
          open(el);
        });
      }
    });

    // A picture that cannot be loaded takes no space
    for (const key of PICTURES) {
      this._$(key).addEventListener("error", () => {
        this._$(key).dataset.shown = "";
        this._layout();
      });
    }

    const load = this._$("load");
    load.addEventListener("input", () => {
      this._dragging = true;
      this._text("load-text", this._watts(Number(load.value)));
    });
    load.addEventListener("change", () => {
      this._dragging = false;
      this._set("ps_load", "number", "set_value", "value", Number(load.value));
    });
    // The names below the charts switch their line or bars on and off
    this._chartOff = new Set();
    this._weekOff = new Set();
    const toggles = [
      ...["solar", "home", "output", "battery", "grid"].map((key) => [`legend-${key}`, this._chartOff, key, () => this._renderChart()]),
      ...[["solar", "solar"], ["output", "home"], ["grid", "grid"], ["feed", "export"]].map(([id, key]) => [`wlegend-${id}`, this._weekOff, key, () => this._renderWeek()]),
    ];
    for (const [id, off, key, redraw] of toggles) {
      const legend = this._$(id);
      const toggle = () => {
        if (!off.delete(key)) off.add(key);
        redraw();
      };
      legend.addEventListener("click", toggle);
      legend.addEventListener("keydown", (ev) => {
        if (ev.key !== "Enter" && ev.key !== " ") return;
        ev.preventDefault();
        toggle();
      });
    }
    // A day in the week chart shows that day in the day chart; today or the same day again goes back
    this._chartDay = null;
    this._$("week-plot").addEventListener("click", (ev) => {
      const bars = this._weekData?.bars;
      if (!this._config.show_chart || !bars?.length || this._weekData.months) return;
      const rect = this._$("week-plot").getBoundingClientRect();
      const start = bars[Math.min(bars.length - 1, Math.max(0, Math.floor(((ev.clientX - rect.left) / rect.width) * bars.length)))].start;
      this._showDay(start === bars[bars.length - 1].start || start === this._chartDay ? null : start);
    });
    this._$("chart-today").addEventListener("click", () => this._showDay(null));
    for (const id of ["chart", "week"]) {
      this._$(`${id}-fold`).addEventListener("click", () => {
        if (this._config.charts_foldable === false) return;
        this._folded[id] = !this._folded[id];
        this._applyFolded();
      });
    }
    // ‹ and › go back and forward one day at a time
    const step = (days) => {
      const date = new Date(this._chartDay ?? new Date().setHours(0, 0, 0, 0));
      date.setDate(date.getDate() + days);
      this._showDay(date.getTime() >= new Date().setHours(0, 0, 0, 0) ? null : date.getTime());
    };
    this._$("chart-prev").addEventListener("click", () => step(-1));
    this._$("chart-next").addEventListener("click", () => step(1));
    // 7 or 30 days in the bar chart
    for (const n of [7, 30, 12]) {
      this._$(`week-${n}`).addEventListener("click", () => {
        this._weekDays = n;
        this._renderWeek();
      });
    }
    for (const [plot, point] of [["chart-plot", (ev) => this._pointChart(ev)], ["week-plot", (ev) => this._pointWeek(ev)]]) {
      this._$(plot).addEventListener("pointermove", point);
      this._$(plot).addEventListener("pointerdown", point);
      this._$(plot).addEventListener("pointerleave", () => point(null));
    }
    const mode = this._$("mode");
    mode.addEventListener("change", () => this._set("ps_mode", "select", "select_option", "option", mode.value));
  }

  // Keep showing the chosen value until the device confirms it (max. 15 s).
  _set(key, domain, service, field, value) {
    clearTimeout(this._pending[key]?.timer);
    const entry = { value };
    const clear = () => {
      if (this._pending[key] !== entry) return;
      clearTimeout(entry.timer);
      delete this._pending[key];
      this._render();
    };
    entry.timer = setTimeout(clear, 15000);
    this._pending[key] = entry;
    this._hass
      .callService(domain, service, { [field]: value }, { entity_id: this._config[key] })
      .catch(clear);
    this._render();
  }

  // ---------- reading states ----------

  _state(key) {
    const s = this._hass.states[this._config[key]];
    return s && s.state !== "unavailable" && s.state !== "unknown" ? s : null;
  }

  _number(key) {
    const s = this._state(key);
    const n = s ? parseFloat(s.state) : NaN;
    return Number.isFinite(n) ? n : null;
  }

  _power(key) {
    const n = this._number(key);
    return n !== null && this._state(key).attributes.unit_of_measurement === "kW" ? n * 1000 : n;
  }

  _format(n, digits = 0) {
    return formatNumber(n, digits, this._hass);
  }

  _watts(n) {
    return n === null ? "–" : `${this._format(Math.round(n))} W`;
  }

  _percent(n) {
    return n === null ? "–" : `${this._format(n)} %`;
  }

  _energy(key) {
    const n = this._number(key);
    if (n === null) return "–";
    const unit = this._state(key).attributes.unit_of_measurement ?? "kWh";
    return `${this._format(n, Math.abs(n) < 10 ? 2 : Math.abs(n) < 100 ? 1 : 0)} ${unit}`;
  }

  _duration(key) {
    const n = this._number(key);
    if (!n || n < 0) return "";
    const unit = this._state(key).attributes.unit_of_measurement;
    return this._minutes(Math.round(unit === "h" ? n * 60 : unit === "s" ? n / 60 : n));
  }

  // Time until full (watts above 0) or until the discharge limit (below 0); "" if it cannot be told
  _runtime(level, capacity, limit, watts) {
    if (level === null || !capacity || !watts) return "";
    const kwh = watts > 0 ? (capacity * (100 - level)) / 100 : (capacity * Math.max(0, level - (limit ?? 0))) / 100;
    const minutes = Math.round((kwh / (Math.abs(watts) / 1000)) * 60);
    // Beyond a week it says nothing useful
    return minutes > 0 && minutes < 10080 ? this._minutes(minutes) : "";
  }

  _minutes(minutes) {
    const d = Math.floor(minutes / 1440);
    const h = Math.floor((minutes % 1440) / 60);
    if (d) return `${d} d ${h} h`;
    return h ? `${h} h ${minutes % 60} min` : `${minutes} min`;
  }

  // ---------- drawing ----------

  _fit(id, max) {
    const el = this._$(id);
    el.removeAttribute("textLength");
    el.removeAttribute("lengthAdjust");
    if (max && el.getComputedTextLength() > max) {
      el.setAttribute("textLength", max);
      el.setAttribute("lengthAdjust", "spacingAndGlyphs");
    }
  }

  _text(id, text) {
    const el = this._$(id);
    if (el.textContent !== text) el.textContent = text;
  }

  _flow(id, watts) {
    const el = this._$(id);
    const on = watts !== null && Math.abs(watts) >= this._config.min_flow;
    el.classList.toggle("on", on);
    el.classList.toggle("reverse", on && watts < 0);
    // Faster with more power, in 8 coarse steps so that small changes do not make the animation jump.
    // The square root lets small flows already move noticeably faster than standby.
    const share = Math.min(1, Math.abs(watts ?? 0) / Math.max(1, Number(this._config.animation_full_power) || 1000));
    const step = Math.round(Math.sqrt(share) * 7);
    const factor = { slow: 1.7, fast: 0.6 }[this._config.animation] ?? 1;
    el.style.animationDuration = `${((1.6 - step * 0.17) * factor).toFixed(2)}s`;
  }

  _bar(id, left, level, limit) {
    this._text(`${id}-text`, this._percent(level));
    const fill = this._$(`${id}-fill`);
    const width = this._barWidth || 104;
    fill.setAttribute("width", (width * Math.min(100, Math.max(0, level ?? 0))) / 100);
    fill.classList.toggle("low", level !== null && limit !== null && level <= limit);
    const mark = this._$(`${id}-limit`);
    const x = left + (width * (limit ?? 0)) / 100;
    mark.setAttribute("x1", x);
    mark.setAttribute("x2", x);
    mark.style.display = limit ? "" : "none";
  }

  _render() {
    const c = this._config;
    const lines = this._renderWarnings();
    this._text("status", lines.length ? lines.join(", ") : this._t("Online"));
    this._$("status").classList.toggle("bad", lines.length > 0);
    this._renderState(lines);

    // Panels
    const [pv1, pvn] = ["pv1", "pvn"].map((id) => {
      const { count, entity } = this._panels[id];
      return count ? this._power(entity) : null;
    });
    const d1 = this._power("delta_solar_1");
    const d2 = this._power("delta_solar_2");
    this._text("pv1", this._watts(pv1));
    this._text("pvn", this._watts(pvn));
    this._text("pvd", d1 === null || d2 === null ? this._watts(d1 ?? d2) : `${this._format(d1)} + ${this._format(d2)} W`);
    // Next to a picture, long values are squeezed to fit the box
    for (const id of ["pv1", "pv1-name", "pvn", "pvn-name", "pvd", "pvd-name"]) this._fit(id, this._short && this._config.show_pictures ? 72 : 0);
    this._flow("f-pv1", pv1);
    this._flow("f-pvn", pvn);
    this._flow("f-pvd", d1 === null && d2 === null ? null : (d1 ?? 0) + (d2 ?? 0));
    // Pointing at panels shows the voltage, current and temperature of their solar inputs, where set
    for (const id of ["pv1", "pvn"]) {
      const { input } = this._panels[id];
      this._text(`${id}-info`, input ? this._inputInfo("ps_solar_", input) : "");
    }
    this._text("pvd-info", [1, 2].map((n) => this._inputInfo("delta_solar_", n)).filter(Boolean).join("\n"));

    // Total of all panels; one missing value would make the sum wrong
    const panels = this._solarKeys(c.noah_solar).map((key) => this._power(key));
    // Its own sensor, if set, or the sum of all panels
    const solarNow = c.solar_power ? this._power("solar_power") : this._sum(panels);
    this._text("solar-name", c.solar_power ? this._t("Solar now") : this._solarName("Solar now", c.noah_solar));
    this._$("solar").classList.toggle("static", !c.solar_power && !this._solarNowKey());
    this._text("solar-total", this._watts(solarNow));
    if (c.compact_header) this._text("header-solar", `${this._t("Solar")} ${this._watts(solarNow)}`);

    // Noah
    const noahFlows = this._noahInputs.map((n) => this._power(`ps_solar_${n}`));
    const noahOut = this._sum(noahFlows);
    this._text("noah", c.noah_level ? this._percent(this._number("noah_level")) : this._watts(noahOut));
    let noahActivity = this._t("output");
    if (c.noah_level) {
      const charge = this._power("noah_charge");
      const discharge = this._power("noah_discharge");
      // With show_runtime the time stands next to the power, like the battery at the battery port shows it
      const level = this._number("noah_level");
      const time = (watts) => (c.show_runtime ? this._runtime(level, this._capacity("noah"), this._number("noah_min_level"), watts) : "");
      if (charge === null && discharge === null) noahActivity = "–";
      else if (charge >= c.min_flow && time(charge)) noahActivity = `${this._watts(charge)} · ${this._t("Full in")} ${time(charge)}`;
      else if (charge >= c.min_flow) noahActivity = `${this._t("Charging")} ${this._watts(charge)}`;
      else if (discharge >= c.min_flow && time(-discharge)) noahActivity = `${this._watts(discharge)} · ${time(-discharge)} ${this._t("left")}`;
      else if (discharge >= c.min_flow) noahActivity = `${this._t("Using")} ${this._watts(discharge)}`;
      else noahActivity = this._t("Idle");
    }
    if (this._heating("noah")) noahActivity = this._heatingText();
    this._text("noah-sub", this._withHealth("noah", noahActivity));
    this._fitSub("noah", 210, 150);
    // A single output is already shown in the box if the level is not known
    const both = noahFlows.length === 2;
    this._text("noah-flow", c.noah_level || both ? this._watts(noahFlows[0] ?? null) : "");
    this._text("noah-flow-2", both ? this._watts(noahFlows[1]) : "");
    const noahTemp = this._number("noah_temperature");
    this._text("noah-name", this._batteryName("noah", noahTemp));
    this._renderHeating("noah");
    const noahLimit = this._number("noah_min_level");
    this._bar("noah1", 158, this._number("noah_level_1"), noahLimit);
    this._bar("noah2", 158, this._number("noah_level_2"), noahLimit);
    this._bar("noah3", 158, this._number("noah_level_3"), noahLimit);
    this._bar("noah4", 158, this._number("noah_level_4"), noahLimit);
    this._flow("f-noah", noahFlows[0] ?? null);
    this._flow("f-noah-2", noahFlows[1] ?? null);

    // Delta 2 Max
    const limit = this._number("ps_min_level");
    this._text("delta", this._percent(this._number("delta_level")));
    this._bar("main", 300, this._number("delta_main_level"), limit);
    this._bar("extra", 300, this._number("delta_extra_level"), limit);
    const totalIn = this._power("delta_in");
    const totalOut = this._power("delta_out");
    const net = totalIn === null || totalOut === null ? null : totalIn - totalOut;
    const temp = this._number("delta_temperature");
    let activity = this._t("Idle");
    if (net === null) activity = "–";
    else if (net >= c.min_flow) {
      // The time the battery reports, or with show_runtime one calculated from level, capacity and power
      const own = (watts) => (c.show_runtime ? this._runtime(this._number("delta_level"), this._capacity("delta"), limit, watts) : "");
      const time = this._duration("delta_charge_time") || own(net);
      activity = time ? `${this._t("Full in")} ${time}` : this._t("Charging");
    } else if (net <= -c.min_flow) {
      const time = this._duration("delta_discharge_time") || (c.show_runtime ? this._runtime(this._number("delta_level"), this._capacity("delta"), limit, net) : "");
      activity = time ? `${time} ${this._t("left")}` : this._t("Discharging");
    }
    this._text("delta-name", this._batteryName("delta", temp));
    this._renderHeating("delta");
    if (this._heating("delta")) activity = this._heatingText();
    this._text("delta-sub", this._withHealth("delta", activity));
    this._fitSub("delta", 352, 288);

    const outputId = c.plug_power || c.ps_output;
    const statistics = [
      ...(c.show_solar_energy ? this._solarStatistics() : []),
      ...(c.show_self_sufficiency ? [outputId, c.grid_power, c.home_power] : []),
      ...(c.show_grid_energy || c.show_feed_in ? [c.grid_power] : []),
      ...(c.show_chart ? [...this._chartSolar(), ...this._chartBattery().map(([id]) => id), outputId, c.grid_power, c.home_power] : []),
    ].filter(Boolean);
    if (statistics.length) this._loadToday([...new Set(statistics)]);
    const meters = [c.grid_energy_in, c.grid_energy_out].filter(Boolean);
    if (meters.length && (c.show_self_sufficiency || c.show_grid_energy || c.show_feed_in)) this._loadMeters(meters);
    if (c.show_solar_energy) this._renderSolarEnergy();
    if (c.show_capacity) this._renderCapacity();
    if (c.show_self_sufficiency) this._renderSelfSufficiency();
    if (c.show_grid_energy || c.show_feed_in) this._renderGridEnergy();
    if (c.show_chart) this._renderChart();
    if (c.show_week) this._renderWeek();

    const battery = this._power("ps_battery");
    const arrow = battery === null || Math.abs(battery) < c.min_flow ? "" : battery > 0 !== this._wide ? "← " : "→ ";
    this._text("delta-flow", battery === null ? "" : arrow + this._watts(Math.abs(battery)));
    this._flow("f-delta", battery);

    // PowerStream and home
    const load = this._pendingValue("ps_load", this._number("ps_load"));
    const rawOutput = this._power(c.plug_power ? "plug_power" : "ps_output");
    // A plug may report feed-in as negative; the direction here is always towards home
    const output = rawOutput === null ? null : Math.abs(rawOutput);
    const grid = this._power("grid_power");
    this._text("ps-sub", load === null ? "" : `${this._t("set to")} ${this._watts(load)}`);
    this._text("output", this._watts(output));
    this._flow("f-home", output);
    if (this._integrated && !c.noah_level) this._text("noah", this._watts(output));
    this._text("grid-name", this._t(grid === null ? "Grid" : grid < 0 ? "To grid" : "From grid"));
    this._text("grid", this._watts(grid === null ? null : Math.abs(grid)));
    this._flow("f-grid", grid);
    // Feed-in runs from Home to the grid, in its own colour
    this._$("f-grid").classList.toggle("export", grid !== null && grid <= -c.min_flow);
    const home = this._homeNow(grid, output);
    this._text("home", this._watts(home));

    if (this._consumers.length) this._renderConsumers(home);

    this._text("today", this._energy("energy_today"));
    this._text("month", this._energy("energy_month"));
    this._text("year", this._energy("energy_year"));

    this._renderSlider(load);
    this._renderPriority();

    for (const [id, label] of [
      ...Object.entries(this._panels).map(([id, { name, on }]) => [`n-${id}`, `${name}${on ?? ""}: ${this._$(id).textContent}`]),
      ["n-noah", `${this._$("noah-name").textContent}: ${this._$("noah").textContent}, ${this._$("noah-sub").textContent}`],
      ["n-delta", `${this._$("delta-name").textContent}: ${this._$("delta").textContent}, ${this._$("delta-sub").textContent}`],
      ["n-ps", `${this._names.inverter}: ${this._$("output").textContent} ${this._t("to home")}, ${this._$("ps-sub").textContent}`],
      ["n-grid", `${this._$("grid-name").textContent}: ${this._$("grid").textContent}`],
      ["n-home", `${this._t("Home consumption")}: ${this._$("home").textContent}`],
    ]) {
      this._$(id).setAttribute("aria-label", label);
    }
  }

  // "Solar input 1: 312 W · 38.2 V · 8.17 A · 31 °C" from the optional sensors of a solar input; "" without any
  _inputInfo(prefix, n) {
    const key = `${prefix}${n}`;
    const read = (suffix) => (this._config[`${key}_${suffix}`] ? this._number(`${key}_${suffix}`) : null);
    const volts = read("volts");
    let amps = read("amps");
    if (amps !== null && this._state(`${key}_amps`).attributes.unit_of_measurement === "mA") amps /= 1000;
    const temperature = read("temperature");
    const parts = [
      volts === null ? "" : `${this._format(volts, 1)} V`,
      amps === null ? "" : `${this._format(amps, 2)} A`,
      temperature === null ? "" : `${this._format(temperature, 0)} °C`,
    ].filter(Boolean);
    return parts.length ? `${this._t("Solar input")} ${n}: ${[this._watts(this._power(key)), ...parts].join(" · ")}` : "";
  }

  // State of health, otherwise the charge cycles, after the activity
  _withHealth(key, activity) {
    const health = this._number(`${key}_health`);
    const cycles = this._number(`${key}_cycles`);
    const text = health !== null ? `${this._t("SoH")} ${this._format(health)} %` : cycles !== null ? `${this._format(cycles)} ${this._t("cycles")}` : "";
    return text ? `${activity} · ${text}` : activity;
  }

  // Squeezes the activity line of a battery to the width of its box
  _fitSub(key, center, left) {
    const width = Number(this._$(`n-${key}`).querySelector(".box").getAttribute("width")) || 0;
    const middle = center + (this._bodyX?.[key] ?? 0);
    this._fit(`${key}-sub`, Math.max(40, 2 * Math.min(middle - left, left + width - middle) - 10));
  }

  // The box has room for about 13 characters and the temperature
  // True while the battery heats itself
  _heating(key) {
    return this._state(`${key}_heating`)?.state === "on";
  }

  // "Heating", in place of the activity of a battery while it heats itself
  _heatingText() {
    const text = this._t("heating");
    return text.charAt(0).toUpperCase() + text.slice(1);
  }

  // Heat waves over the picture of a battery while it heats itself
  _renderHeating(key) {
    const picture = this._$(`picture_${key}`);
    const shown = this._heating(key) && Boolean(picture.dataset.shown) && picture.style.display !== "none";
    const heat = this._$(`${key}-heat`);
    heat.classList.toggle("on", shown);
    if (shown) {
      // In the middle of the picture, rising from its lower part, as large as the picture
      const [x, y, width, height] = ["x", "y", "width", "height"].map((a) => Number(picture.getAttribute(a)));
      heat.setAttribute("transform", `translate(${x + width / 2} ${y + height * 0.8}) scale(${height / 60})`);
    }
  }

  _batteryName(key, temperature) {
    const name = this._names[key];
    const room = temperature === null ? 18 : 13;
    const short = name.length > room ? `${name.slice(0, room - 1)}…` : name;
    return temperature === null ? short : `${short} · ${this._format(temperature)} °C`;
  }

  // Power sensors of all panels that are connected
  _solarKeys(withNoah) {
    const keys = this._direct.map((n) => `ps_solar_${n}`);
    if (withNoah && this._panels.pvn.entity === "noah_solar" && this._panels.pvn.count) keys.push("noah_solar");
    if (this._panels.pvd.count) keys.push("delta_solar_1", "delta_solar_2");
    return keys;
  }

  // The solar input that Solar now opens when there is no sensor for it and only one input
  _solarNowKey() {
    const keys = this._solarKeys(true);
    return keys.length === 1 && this._config[keys[0]] ? keys[0] : null;
  }

  _solarName(name, noahKnown) {
    const missing = this._noahInputs.length && this._panels.pvn.count && !noahKnown;
    const text = this._t(name);
    return missing ? `${text} (${this._t("without")} ${this._names.noah.replace(/^\d× /, "")})` : text;
  }

  // Unknown if there is nothing to add or a value is missing
  _sum(values) {
    return !values.length || values.includes(null) ? null : values.reduce((a, b) => a + b, 0);
  }

  _pendingValue(key, actual) {
    const entry = this._pending[key];
    if (!entry) return actual;
    if (entry.value !== actual) return entry.value;
    clearTimeout(entry.timer);
    delete this._pending[key];
    return actual;
  }

  // Total of all consumers and the ones that use the most; pointing at the box lists all of them.
  // Consumers without a value are left out of the total.
  _renderConsumers(home) {
    const powers = this._consumers.map(({ key }) => {
      const power = key ? this._power(key) : null;
      return power === null ? null : Math.abs(power);
    });
    const tracked = powers.reduce((sum, power) => sum + (power ?? 0), 0);
    // Sensors update at different times, so the rest can be negative for a moment
    const untracked = home === null ? null : Math.max(0, home - tracked);
    const list = this._consumers
      .map((consumer, i) => ({ ...consumer, power: consumer.key ? powers[i] : untracked }))
      .filter(({ key }) => key || !this._beside)
      .sort((a, b) => (this._config.consumers_fixed_order ? 0 : (b.power ?? -1) - (a.power ?? -1)));
    const known = list.filter((x) => x.power !== null);
    const total = known.length ? known.reduce((sum, x) => sum + x.power, 0) : null;
    // With the untracked consumption the total would only repeat the home consumption
    const withUntracked = !this._beside && this._consumers.some(({ key }) => !key);
    this._text("consumer-total", withUntracked ? "" : this._watts(total));
    const share = (power) => (this._config.show_consumer_share && home > 0 && power !== null ? Math.min(1, power / home) : null);
    const percent = (power) => (share(power) === null ? "" : ` (${this._format(Math.round(share(power) * 100))} %)`);
    const lines = list.map((x) => `${x.name}: ${this._watts(x.power)}${percent(x.power)}`);
    if (this._beside) lines.push(`${this._consumers.find(({ key }) => !key).name}: ${this._watts(untracked)}${percent(untracked)}`);
    this._text("consumer-list", lines.join("\n"));
    if (this._beside) {
      this._text("untracked-total", this._watts(untracked));
      this._placeUntrackedIcon();
    }
    // The line to the consumers carries all of it, the untracked consumption in the head included
    this._flow("f-consumer", this._beside && untracked !== null ? (total ?? 0) + untracked : total);

    // Idle consumers make room; one stays so the box is not empty. A sensor without a value stays visible.
    const idle = Number(this._config.consumers_idle_below) || 0;
    let visible = idle > 0 ? list.filter((x) => x.power === null || x.power >= idle) : list;
    if (!visible.length) visible = list.slice(0, 1);
    // Fewer or more of them change the size of the box
    if (visible.length !== this._active) {
      this._active = visible.length;
      this._layout();
    }
    visible.slice(0, this._shown).forEach(({ key, name, picture, power }, i) => {
      const item = this._$(`item-${i}`);
      item.dataset.entity = key; // opened on click; untracked consumption has no entity
      item.style.pointerEvents = key ? "" : "none";
      item.setAttribute("tabindex", key ? 0 : -1);
      item.setAttribute("role", key ? "button" : "img");
      item.setAttribute("aria-label", `${name}: ${this._watts(power)}`);
      const image = item.querySelector("image");
      if (image.getAttribute("href") !== picture) image.setAttribute("href", picture);
      const [label, value] = item.querySelectorAll("text");
      // Shortened to the room next to the picture, or to a number of letters while the card is hidden
      const room = (this._itemWidth || 126) - (this._config.show_pictures ? 39 : 6);
      this._shorten(label, name, this._nameLength || 16, room);
      value.textContent = this._watts(power);
      item.querySelector(".share").setAttribute("width", ((this._itemWidth || 126) - 45) * (share(power) ?? 0));
      item.setAttribute("aria-label", `${name}: ${this._watts(power)}${percent(power)}`);
    });
  }

  // Widescreen without a title has no header; the status then stands at the top of the
  // diagram, one line per offline device.
  _renderState(offline) {
    const shown = !this._config.title && this._wide && !this._config.compact_header;
    const lines = !shown ? [] : offline.length ? offline : [this._t("Online")];
    const el = this._$("state");
    el.classList.toggle("bad", offline.length > 0);
    el.replaceChildren(
      ...lines.map((line, i) => {
        const span = document.createElementNS("http://www.w3.org/2000/svg", "tspan");
        span.setAttribute("x", this._statePlace.x);
        span.setAttribute("y", this._statePlace.y + i * 15);
        span.textContent = line;
        return span;
      })
    );
  }

  // One line for each device that needs attention, e.g. "Delta 2 Max offline"; its box turns red.
  // Without warnings only devices that are offline are listed.
  _renderWarnings() {
    const c = this._config;
    const show = c.show_warnings !== false;
    const minutes = Number(c.stale_minutes) || 0;
    const levels = (keys) => keys.map((key) => this._number(key)).filter((n) => n !== null);
    const devices = [
      { id: "n-ps", name: this._names.inverter, status: "ps_status", used: true,
        sensors: ["ps_solar_1", "ps_solar_2", "ps_battery", "ps_output", "plug_power"] },
      { id: "n-delta", name: this._names.delta, status: "delta_status", used: this._hasDelta,
        levels: levels(["delta_level", "delta_main_level", "delta_extra_level"]), limit: this._number("ps_min_level"),
        sensors: ["delta_level", "delta_in", "delta_out", "delta_solar_1", "delta_solar_2"] },
      { id: "n-noah", name: this._names.noah.replace(/^\d× /, ""), status: "noah_status", used: this._noahInputs.length > 0,
        levels: levels(["noah_level", "noah_level_1", "noah_level_2", "noah_level_3", "noah_level_4"]), limit: this._number("noah_min_level"),
        sensors: ["noah_level", "noah_solar", "noah_charge", "noah_discharge"] },
      { id: "n-grid", name: this._t("Grid"), used: true, sensors: ["grid_power"] },
    ];
    const lines = [];
    for (const d of devices) {
      let reason = "";
      if (d.used && d.status && c[d.status] && !["online", "on"].includes(this._state(d.status)?.state)) reason = "offline";
      else if (d.used && show && d.limit && d.levels.some((level) => level <= d.limit)) reason = "empty";
      else if (d.used && show && minutes > 0) {
        // Newest report of any of its sensors; a sensor that is unavailable is not counted
        const times = d.sensors.map((key) => this._state(key)).filter(Boolean).map((s) => Date.parse(s.last_reported ?? s.last_updated));
        const newest = Math.max(...times.filter(Number.isFinite));
        if (Number.isFinite(newest) && Date.now() - newest > minutes * 60000) reason = "no new data";
      }
      if (reason) lines.push(`${d.name} ${this._t(reason)}`);
      this._$(d.id).classList.toggle("warn", show && reason !== "");
    }
    return lines;
  }

  // Readings of the energy meters at midnight, from the hourly statistics of the hour before
  async _loadMeters(ids) {
    const midnight = new Date().setHours(0, 0, 0, 0);
    const key = ids.join(",");
    const same = this._meters?.midnight === midnight && this._meters.key === key;
    // A reading that is missing is asked for again after 5 minutes
    if (same && (ids.every((id) => id in this._meters.start) || Date.now() - this._meters.loaded < 300000)) return;
    const meters = { midnight, key, loaded: Date.now(), start: same ? this._meters.start : {} };
    this._meters = meters;
    try {
      const result = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(midnight - 3600000).toISOString(),
        end_time: new Date(midnight).toISOString(),
        statistic_ids: ids,
        period: "hour",
        types: ["state"],
        units: { energy: "kWh" },
      });
      for (const [id, rows] of Object.entries(result)) {
        const state = rows.at(-1)?.state;
        if (typeof state === "number") meters.start[id] = state;
      }
    } catch (err) {
      console.warn(`${CARD}: could not load the energy meters`, err);
    }
    if (this._meters === meters) this._render();
  }

  // Energy in kWh since midnight of a grid energy meter (grid_energy_in or grid_energy_out); null if unknown
  _meterToday(key) {
    const id = this._config[key];
    const start = id && this._meters?.midnight === new Date().setHours(0, 0, 0, 0) ? this._meters.start[id] : undefined;
    const now = this._number(key);
    if (start === undefined || now === null) return null;
    const unit = this._state(key).attributes.unit_of_measurement;
    const kwh = now * ({ Wh: 0.001, MWh: 1000 }[unit] ?? 1) - start;
    // A meter that was reset since midnight cannot tell
    return kwh >= 0 ? kwh : null;
  }

  // Energy drawn from (pos) and fed into (neg) the grid today: the meters where set, else added up from grid_power
  _gridToday() {
    const c = this._config;
    const split = this._solar?.split;
    const known = split && c.grid_power && this._hass.states[c.grid_power]?.attributes.state_class;
    const calculated = known ? split[c.grid_power] ?? { pos: 0, neg: 0 } : null;
    // Until a meter has a reading from midnight, the calculated value stands in
    const pos = (c.grid_energy_in ? this._meterToday("grid_energy_in") : null) ?? calculated?.pos ?? null;
    const neg = (c.grid_energy_out ? this._meterToday("grid_energy_out") : null) ?? calculated?.neg ?? null;
    return { pos, neg };
  }

  // Home consumption right now: its own sensor, otherwise grid plus inverter output
  _homeNow(grid, output) {
    if (this._config.home_power) return this._power("home_power");
    return grid === null || output === null ? null : grid + Math.abs(output);
  }

  // Averages of the home consumption: its own sensor, and calculated where that has none
  // (for example before it was created); null without any
  _homeSeries(series) {
    const c = this._config;
    const grid = series[c.grid_power];
    const output = series[c.plug_power || c.ps_output];
    const home = new Map();
    if (grid && output) {
      const out = new Map(output);
      for (const [t, v] of grid) home.set(t, Math.abs(out.get(t) ?? 0) + v);
    }
    for (const [t, v] of series[c.home_power] ?? []) home.set(t, v);
    return home.size ? [...home].sort(([a], [b]) => a - b) : null;
  }

  // Share of today's home consumption that did not come from the grid.
  // Home consumption = its own sensor, otherwise inverter output + drawn from the grid - fed into the grid.
  _renderSelfSufficiency() {
    const c = this._config;
    const output = c.plug_power || c.ps_output;
    const split = this._solar?.split;
    let share = null;
    const grid = this._gridToday();
    if (c.home_power && this._solar?.series?.[c.home_power]?.length && grid.pos !== null) {
      // W in steps of 5 minutes -> kWh
      const home = this._homeSeries(this._solar.series).reduce((sum, [, v]) => sum + v, 0) / 12000;
      if (home > 0) share = Math.min(100, Math.max(0, ((home - grid.pos) / home) * 100));
    } else if (split && output && this._hass.states[output]?.attributes.state_class && grid.pos !== null && grid.neg !== null) {
      const out = split[output] ?? { pos: 0, neg: 0 };
      // A plug may count its output as negative
      const produced = out.pos + out.neg;
      const home = produced + grid.pos - grid.neg;
      if (home > 0) share = Math.min(100, Math.max(0, ((produced - grid.neg) / home) * 100));
    }
    this._text("self-sufficiency", this._percent(share === null ? null : Math.round(share)));
  }

  _kwh(n) {
    return n === null ? "–" : `${this._format(n, n < 10 ? 2 : 1)} kWh`;
  }

  // Energy drawn from and fed into the grid today, from the meters or the 5-minute averages of grid_power
  _renderGridEnergy() {
    const grid = this._gridToday();
    this._text("grid-today", this._kwh(grid.pos));
    this._text("feed-today", this._kwh(grid.neg));
  }

  // Power sensors of all panels for the chart
  _chartSolar() {
    return this._solarKeys(this._config.noah_solar).map((k) => this._config[k]).filter(Boolean);
  }

  // Sensors of the batteries for the chart: [id, sign]; + is power from the batteries
  _chartBattery() {
    const c = this._config;
    if (!c.chart_battery) return [];
    const ids = [];
    if (this._noahInputs.length) ids.push([c.noah_discharge, 1], [c.noah_charge, -1]);
    if (this._hasDelta) ids.push([c.ps_battery, 1]);
    return ids.filter(([id]) => id);
  }

  // Solar, home consumption, battery and grid power since midnight, from the 5-minute averages;
  // after a click in the week chart those of that day
  _renderChart() {
    const c = this._config;
    const output = c.plug_power || c.ps_output;
    const grid = c.grid_power;
    const day = this._chartDay;
    let series = this._solar?.series;
    // The averages belong to the middle of their 5 minutes, or of their hour for older days
    let half = 150000;
    if (day) {
      const ids = [...new Set([...this._chartSolar(), ...this._chartBattery().map(([id]) => id), output, grid, c.home_power])].filter(Boolean);
      this._loadDay(ids, day);
      series = this._day?.key === `${ids.join(",")}|${this._dayMeters().join(",")}|${day}` ? this._day.series : null;
      if (series) half = this._day.interval / 2;
    }
    const title = day
      ? `${this._t("Power on")} ${new Date(day).toLocaleDateString(languageOf(this._hass), { weekday: "short", day: "numeric", month: "short" })}`
      : this._t("Power today");
    this._text("chart-title", title);
    this._$("chart-today").hidden = !day;
    this._$("chart-next").classList.toggle("gone", !day);
    this._$("chart-prev").setAttribute("aria-label", this._t("Previous day"));
    this._$("chart-next").setAttribute("aria-label", this._t("Next day"));
    const solarIds = this._chartSolar().filter((id) => series?.[id]);
    const batteryIds = this._chartBattery().filter(([id]) => series?.[id]);
    const lines = {};
    let times = [];
    if (series) {
      const maps = Object.fromEntries(Object.entries(series).map(([id, rows]) => [id, new Map(rows)]));
      times = [...new Set([...solarIds, ...batteryIds.map(([id]) => id), output, grid, c.home_power].flatMap((id) => (series[id] ?? []).map(([t]) => t)))].sort((a, b) => a - b);
      if (solarIds.length) lines.solar = times.map((t) => [t, solarIds.reduce((sum, id) => sum + Math.abs(maps[id].get(t) ?? 0), 0)]);
      if (batteryIds.length) lines.battery = times.map((t) => [t, batteryIds.reduce((sum, [id, sign]) => sum + sign * Math.abs(maps[id].get(t) ?? 0), 0)]);
      if (series[grid]) {
        const at = times.filter((t) => maps[grid].has(t));
        lines.grid = at.map((t) => [t, maps[grid].get(t)]);
      }
      const homeLine = this._homeSeries(series);
      if (homeLine) lines.home = homeLine;
      // What the inverter delivers; a plug may count it as negative
      if (series[output]) lines.output = series[output].map(([t, v]) => [t, Math.abs(v)]);
    }
    // Lines switched off in the legend are left out, also from the scale
    const off = this._chartOff ?? new Set();
    const shown = Object.fromEntries(Object.entries(lines).filter(([key]) => !off.has(key)));
    const values = Object.values(shown).flat().map(([, v]) => v);
    const max = Math.max(0, ...values);
    const min = Math.min(0, ...values);
    // About four steps of 1, 2, 2.5 or 5 times a power of ten, at least 100 W
    const raw = Math.max(max - min, 400) / 4;
    const power = 10 ** Math.floor(Math.log10(raw));
    const step = [1, 2, 2.5, 5, 10].map((m) => m * power).find((s) => s >= raw);
    const lo = Math.floor(min / step) * step;
    const hi = Math.max(Math.ceil(max / step) * step, lo + step);
    const ticks = [];
    for (let v = lo; v <= hi + step / 2; v += step) ticks.push(Math.round(v));
    const midnight = day ?? new Date().setHours(0, 0, 0, 0);
    const x = (t) => (((t + half - midnight) / 864e5) * 1000).toFixed(1);
    const top = (v) => ((hi - v) / (hi - lo)) * 100;
    const y = (v) => top(v).toFixed(2);
    const digits = step % 1000 === 0 ? 0 : step % 100 === 0 ? 1 : 2;
    this._$("chart-y").replaceChildren(
      Object.assign(document.createElement("span"), { className: "unit", textContent: "kW" }),
      ...ticks.map((v) => Object.assign(document.createElement("span"), { textContent: this._format(v / 1000 || 0, digits), style: `top: ${top(v)}%` })),
    );
    this._$("chart-lines-grid").innerHTML = [
      ...ticks.map((v) => `<line class="gridline" x1="0" x2="1000" y1="${y(v)}" y2="${y(v)}"/>`),
      ...[1, 2, 3, 4, 5].map((h) => `<line class="gridline" x1="${(h * 1000) / 6}" x2="${(h * 1000) / 6}" y1="0" y2="100"/>`),
    ].join("");
    const live = this._chartNow();
    for (const key of ["solar", "home", "output", "battery", "grid"]) {
      const points = shown[key] ?? [];
      const path = points.map(([t, v]) => `${x(t)} ${y(v)}`).join(" L");
      this._$(`chart-${key}`).setAttribute("d", points.length ? `M${path}` : "");
      // The inverter output is only a line; its area would cover that of Home consumption
      this._$(`chart-area-${key}`).setAttribute("d", key !== "output" && points.length > 1
        ? `M${x(points[0][0])} ${y(0)} L${path} L${x(points[points.length - 1][0])} ${y(0)} Z` : "");
      const legend = this._$(`legend-${key}`);
      legend.hidden = !lines[key]?.length;
      legend.classList.toggle("off", off.has(key));
      legend.setAttribute("aria-pressed", String(!off.has(key)));
      this._text(`now-${key}`, day || live[key] === null ? "" : this._kw(live[key]));
    }
    const zero = this._$("chart-zero");
    zero.setAttribute("y1", y(0));
    zero.setAttribute("y2", y(0));
    this._$("chart-empty").hidden = Object.keys(lines).length > 0;
    // The energy of a past day, from the same averages
    const total = (key, sign) => {
      if (!lines[key]) return null;
      const watts = lines[key].reduce((s, [, v]) => s + (sign > 0 ? Math.max(0, v) : sign < 0 ? Math.max(0, -v) : Math.abs(v)), 0);
      return (watts * half * 2) / 3.6e9;
    };
    // The meters where they have a value for the day, else the averages
    const metered = day && series ? this._day.meters ?? {} : {};
    const meter = (key) => (c[key] && typeof metered[c[key]] === "number" ? Math.max(0, metered[c[key]]) : null);
    const inverter = meter("energy_year") ?? total("output");
    const drawn = meter("grid_energy_in") ?? total("grid", 1);
    const fed = meter("grid_energy_out") ?? total("grid", -1);
    const byMeter = ["energy_year", "grid_energy_in", "grid_energy_out"].some((key) => meter(key) !== null);
    // Home consumption is what the inverter delivered and what came from the grid, less what went into it,
    // unless it has a sensor of its own
    const home = !series?.[c.home_power]?.length && byMeter && inverter !== null && drawn !== null && fed !== null ? inverter + drawn - fed : total("home");
    const sums = [["Solar", total("solar")], ["Inverter", inverter], ["Home consumption", home], ["From grid", drawn], ["Feed-in", fed]]
      .filter(([, kwh]) => kwh !== null);
    const sum = this._$("chart-sum");
    sum.hidden = !day || !sums.length;
    sum.replaceChildren(...sums.flatMap(([label, kwh], i) =>
      [...(i ? [" · "] : []), `${this._t(label)} `, Object.assign(document.createElement("b"), { textContent: this._kwh(kwh) })]));
    this._chartData = { midnight, half, times, top, lines: Object.fromEntries(Object.entries(shown).map(([key, points]) => [key, new Map(points)])) };
  }

  // The power right now, for the legend of the chart; + is power from the batteries
  _chartNow() {
    const c = this._config;
    const total = (values) => (values.some((v) => v !== null) ? values.reduce((sum, v) => sum + (v ?? 0), 0) : null);
    const battery = [];
    if (c.chart_battery && this._noahInputs.length) {
      const discharge = this._power("noah_discharge");
      const charge = this._power("noah_charge");
      battery.push(discharge === null ? null : Math.abs(discharge), charge === null ? null : -Math.abs(charge));
    }
    if (c.chart_battery && this._hasDelta) battery.push(this._power("ps_battery"));
    const grid = this._power("grid_power");
    const output = this._power(c.plug_power ? "plug_power" : "ps_output");
    return {
      solar: c.solar_power ? this._power("solar_power") : total(this._solarKeys(c.noah_solar).map((key) => this._power(key)).map((v) => (v === null ? null : Math.abs(v)))),
      battery: total(battery),
      grid,
      home: this._homeNow(grid, output),
      output: output === null ? null : Math.abs(output),
    };
  }

  _applyFolded() {
    for (const id of ["chart", "week"]) {
      this._$(id).classList.toggle("collapsed", this._folded[id]);
      const fold = this._$(`${id}-fold`);
      const foldable = this._config.charts_foldable !== false;
      fold.classList.toggle("fixed", !foldable);
      // Without folding the title is no button any more
      fold.setAttribute("tabindex", foldable ? 0 : -1);
      if (foldable) fold.setAttribute("aria-expanded", String(!this._folded[id]));
      else fold.removeAttribute("aria-expanded");
    }
  }

  // Shows another day in the day chart, or today with null
  _showDay(start) {
    this._chartDay = start;
    this._pointChart(null);
    this._renderChart();
    if (this._config.show_week) this._renderWeek();
  }

  // The 5-minute averages of a past day; they do not change, so they are loaded once.
  // Home Assistant keeps them for 10 days by default; older days fall back to the hourly averages.
  // Energy meters for the totals of a past day: grid import and export, and the yearly energy of the inverter
  _dayMeters() {
    const c = this._config;
    return [c.grid_energy_in, c.grid_energy_out, c.energy_year].filter(Boolean);
  }

  async _loadDay(ids, start) {
    const key = `${ids.join(",")}|${this._dayMeters().join(",")}|${start}`;
    if (this._day?.key === key) return;
    const day = { key, series: null, interval: 300000 };
    this._day = day;
    const end = new Date(start);
    end.setDate(end.getDate() + 1);
    const load = (period) => this._hass.callWS({
      type: "recorder/statistics_during_period",
      start_time: new Date(start).toISOString(),
      end_time: end.toISOString(),
      statistic_ids: ids,
      period,
      types: ["mean"],
      units: { power: "W" },
    });
    try {
      let result = await load("5minute");
      if (!Object.values(result).some((rows) => rows.length)) {
        result = await load("hour");
        day.interval = 3600000;
      }
      day.series = Object.fromEntries(Object.entries(result).map(([id, rows]) =>
        [id, rows.map((r) => [typeof r.start === "number" ? r.start : Date.parse(r.start), r.mean ?? 0])]));
      // The energy meters give the totals of the day more precisely than the averages
      const meters = this._dayMeters();
      if (meters.length) {
        const changes = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: new Date(start).toISOString(),
          end_time: end.toISOString(),
          statistic_ids: meters,
          period: "day",
          types: ["change"],
          units: { energy: "kWh" },
        });
        day.meters = Object.fromEntries(Object.entries(changes)
          .map(([id, rows]) => [id, rows.reduce((sum, r) => (typeof r.change === "number" ? (sum ?? 0) + r.change : sum), null)])
          .filter(([, kwh]) => kwh !== null));
      }
    } catch (err) {
      console.warn(`${CARD}: could not load the statistics of the day`, err);
    }
    if (this._day === day && this._chartDay === start) this._renderChart();
  }

  _kw(watts) {
    return Math.abs(watts) >= 1000 ? `${this._format(watts / 1000, 1)} kW` : this._watts(watts);
  }

  // Places the tip above the plot, centred on x (0 to 1) but inside the plot
  _tip(plot, tip, x, text) {
    tip.textContent = text;
    tip.style.display = "block";
    const width = plot.clientWidth;
    const half = tip.offsetWidth / 2;
    tip.style.left = `${Math.min(width - half, Math.max(half, x * width))}px`;
  }

  // Pointing at the chart shows the values at that time
  _pointChart(ev) {
    const plot = this._$("chart-plot");
    const tip = this._$("chart-tip");
    const cursor = this._$("chart-cursor");
    const dots = this._$("chart-dots");
    const data = this._chartData;
    const hide = () => {
      tip.style.display = "none";
      cursor.style.display = "none";
      dots.replaceChildren();
    };
    if (!ev || !data?.times.length || !Object.keys(data.lines).length) return hide();
    const rect = plot.getBoundingClientRect();
    const at = data.midnight + Math.min(1, Math.max(0, (ev.clientX - rect.left) / rect.width)) * 864e5 - data.half;
    const time = data.times.reduce((best, t) => (Math.abs(t - at) < Math.abs(best - at) ? t : best), data.times[0]);
    if (Math.abs(time - at) > Math.max(900000, data.half * 3)) return hide();
    const x = (time + data.half - data.midnight) / 864e5;
    cursor.setAttribute("x1", x * 1000);
    cursor.setAttribute("x2", x * 1000);
    cursor.style.display = "inline";
    const clock = new Date(time + data.half).toLocaleTimeString(languageOf(this._hass), { hour: "2-digit", minute: "2-digit" });
    const shown = [["solar", "Solar"], ["output", "Inverter"], ["home", "Home consumption"], ["battery", "Battery"], ["grid", "Grid"]].filter(([key]) => data.lines[key]?.has(time));
    // The inverter output has the colour of the home
    const colour = (key) => `var(--${key === "output" ? "home" : key})`;
    dots.replaceChildren(...shown.map(([key]) => Object.assign(document.createElement("span"), {
      style: `left: ${x * 100}%; top: ${data.top(data.lines[key].get(time))}%; background: ${colour(key)}`,
    })));
    const row = ([key, label]) => {
      const div = document.createElement("div");
      div.append(Object.assign(document.createElement("i"), { style: `background: ${colour(key)}` }), `${this._t(label)}: ${this._kw(data.lines[key].get(time))}`);
      return div;
    };
    tip.replaceChildren(Object.assign(document.createElement("b"), { textContent: clock }), ...shown.map(row));
    tip.style.display = "block";
    // Beside the cursor, on the side with room
    const width = plot.clientWidth;
    const left = x * width + 14;
    tip.style.left = `${left + tip.offsetWidth <= width ? left : Math.max(0, x * width - 14 - tip.offsetWidth)}px`;
  }

  // Solar, from the grid and feed-in of the last 7 or 30 days or 12 months, from the hourly long-term statistics
  async _loadWeek(ids, count) {
    const now = new Date();
    // A year of hours is a lot of data, so the months load once a day
    const months = count === 12;
    const meterIds = this._weekMeters().join(",");
    const key = `${ids.join(",")}|${meterIds}|${count}|${now.toDateString()}${months ? "" : ` ${now.getHours()}`}`;
    if (this._week?.key === key) return;
    // Keep the old bars while the new ones load, unless the number of days changes
    const week = { key, days: this._week?.days?.length === count ? this._week.days : null };
    this._week = week;
    const first = new Date();
    first.setHours(0, 0, 0, 0);
    if (months) first.setMonth(first.getMonth() - 11, 1);
    else first.setDate(first.getDate() - count + 1);
    try {
      // Without power sensors only the energy meters are asked for
      const result = !ids.length ? {} : await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: first.toISOString(),
        statistic_ids: ids,
        period: "hour",
        types: ["mean"],
        units: { power: "W" },
      });
      const days = Array.from({ length: count }, (_, i) => {
        const day = new Date(first);
        if (months) day.setMonth(first.getMonth() + i, 1);
        else day.setDate(first.getDate() + i);
        return { start: day.getTime(), energy: {} };
      });
      for (const [id, rows] of Object.entries(result)) {
        for (const r of rows) {
          const start = typeof r.start === "number" ? r.start : Date.parse(r.start);
          const end = typeof r.end === "number" ? r.end : Date.parse(r.end);
          const day = days.findLast((d) => d.start <= start);
          if (!day) continue;
          const kwh = ((r.mean ?? 0) * (end - start)) / 3.6e9;
          const e = (day.energy[id] ??= { pos: 0, neg: 0 });
          if (kwh > 0) e.pos += kwh;
          else e.neg -= kwh;
        }
      }
      // The grid energy meters and the yearly energy of the inverter, where used, give their change per day or month
      const meters = this._weekMeters();
      if (meters.length) {
        const changes = await this._hass.callWS({
          type: "recorder/statistics_during_period",
          start_time: first.toISOString(),
          statistic_ids: meters,
          period: months ? "month" : "day",
          types: ["change"],
          units: { energy: "kWh" },
        });
        for (const [id, rows] of Object.entries(changes)) {
          for (const r of rows) {
            const start = typeof r.start === "number" ? r.start : Date.parse(r.start);
            const day = days.findLast((d) => d.start <= start);
            if (day && typeof r.change === "number") day.meter = { ...day.meter, [id]: (day.meter?.[id] ?? 0) + r.change };
          }
        }
      }
      week.days = days;
    } catch (err) {
      console.warn(`${CARD}: could not load the statistics of the week`, err);
    }
    if (this._week === week) this._render();
  }

  // Energy meters whose change per day or month the bar chart uses
  _weekMeters() {
    const c = this._config;
    return [c.grid_energy_in, c.grid_energy_out, c.week_output && c.energy_year].filter(Boolean);
  }

  _renderWeek() {
    const c = this._config;
    const solarIds = this._chartSolar();
    const grid = c.grid_power;
    const ids = [...solarIds, grid].filter(Boolean);
    // 7 or 30 days or 12 months: the buttons above the bars, at first the option week_days
    const wanted = this._weekDays ?? Number(c.week_days);
    const count = [7, 30, 12].includes(wanted) ? wanted : 7;
    const months = count === 12;
    if (ids.length || this._weekMeters().length) this._loadWeek(ids, count);
    this._text("week-title", this._t({ 7: "Last 7 days", 30: "Last 30 days", 12: "Last 12 months" }[count]));
    for (const n of [7, 30, 12]) {
      this._$(`week-${n}`).classList.toggle("on", n === count);
      this._$(`week-${n}`).setAttribute("aria-pressed", String(n === count));
    }
    const days = this._week?.days;
    const known = (id) => this._hass.states[id]?.attributes.state_class;
    const bars = (days ?? []).map((d) => ({
      start: d.start,
      solar: solarIds.some(known) ? solarIds.reduce((sum, id) => sum + (d.energy[id] ? d.energy[id].pos + d.energy[id].neg : 0), 0) : null,
      // The meters where set, else added up from grid_power
      grid: c.grid_energy_in ? d.meter?.[c.grid_energy_in] ?? 0 : grid && known(grid) ? d.energy[grid]?.pos ?? 0 : null,
      feed: c.grid_energy_out ? d.meter?.[c.grid_energy_out] ?? 0 : grid && known(grid) ? d.energy[grid]?.neg ?? 0 : null,
      // What the inverter delivered, from the yearly energy counter (the plug or the inverter itself)
      output: c.week_output && c.energy_year ? d.meter?.[c.energy_year] ?? 0 : null,
    }));
    const off = this._weekOff ?? new Set();
    // The bars of a day stand side by side in the middle of its column, 22 apart
    const available = [["solar", "solar"], ["home", "output"], ["grid", "grid"], ["export", "feed"]].filter(([, field]) => bars.some((b) => b[field] !== null));
    const first = (100 - (22 * available.length - 2)) / 2;
    const kinds = available.map(([kind, field], i) => [kind, field, first + 22 * i]).filter(([kind]) => !off.has(kind));
    const max = Math.max(0, ...bars.flatMap((b) => kinds.map(([, field]) => b[field])).filter((v) => v !== null));
    const svg = this._$("week-bars");
    // The day shown in the day chart stands out
    const picked = months ? null : this._chartDay;
    const rects = bars.flatMap((b, i) =>
      kinds
        .filter(([, field]) => b[field] !== null)
        .map(([kind, field, left]) => {
          const height = max ? (b[field] / max) * 96 : 0;
          const dim = picked && b.start !== picked ? " dim" : "";
          return `<rect class="${kind}${dim}" x="${i * 100 + left}" y="${100 - height}" width="20" height="${height}" rx="2"/>`;
        })
    );
    svg.setAttribute("viewBox", `0 0 ${(bars.length || 7) * 100} 100`);
    svg.innerHTML = rects.join("");
    const language = languageOf(this._hass);
    const last = bars.length - 1;
    // The tip names the day; below 30 bars only every fifth day, counted back from today, has a label
    const labels = bars.map((b, i) => (months ? new Date(b.start).toLocaleDateString(language, { month: "long", year: "numeric" })
      : i === last ? this._t("Today")
      : new Date(b.start).toLocaleDateString(language, count === 30 ? { weekday: "short", day: "numeric", month: "short" } : { weekday: "short" })));
    const axis = bars.map((b, i) => (months ? new Date(b.start).toLocaleDateString(language, { month: "short" }) : count !== 30 ? labels[i]
      : (last - i) % 5 ? "" : i === last ? labels[i]
      : new Date(b.start).toLocaleDateString(language, { day: "numeric", month: "numeric" })));
    this._$("week-axis").replaceChildren(...axis.map((label, i) =>
      Object.assign(document.createElement("span"), { textContent: label, className: picked && bars[i].start === picked ? "picked" : "" })));
    // Only a day can be shown in the day chart
    this._$("week-plot").classList.toggle("week-plot-pick", !!this._config.show_chart && !months);
    this._$("week-empty").hidden = bars.length > 0 && bars.some((b) => b.solar || b.grid || b.feed || b.output);
    this._$("wlegend-output").hidden = !bars.some((b) => b.output !== null);
    this._$("wlegend-solar").hidden = !bars.some((b) => b.solar !== null);
    this._$("wlegend-grid").hidden = this._$("wlegend-feed").hidden = !bars.some((b) => b.grid !== null);
    for (const [id, kind] of [["solar", "solar"], ["output", "home"], ["grid", "grid"], ["feed", "export"]]) {
      this._$(`wlegend-${id}`).classList.toggle("off", off.has(kind));
      this._$(`wlegend-${id}`).setAttribute("aria-pressed", String(!off.has(kind)));
    }
    this._text("week-max", max ? `${this._t("up to")} ${this._kwh(max)}` : "");
    this._weekData = { bars, labels, off, months };
  }

  _pointWeek(ev) {
    const plot = this._$("week-plot");
    const tip = this._$("week-tip");
    const data = this._weekData;
    if (!ev || !data?.bars.length) {
      tip.style.display = "none";
      return;
    }
    const rect = plot.getBoundingClientRect();
    const i = Math.min(data.bars.length - 1, Math.max(0, Math.floor(((ev.clientX - rect.left) / rect.width) * data.bars.length)));
    const b = data.bars[i];
    const parts = [["Solar", b.solar, "solar"], ["Inverter", b.output, "home"], ["From grid", b.grid, "grid"], ["Feed-in", b.feed, "export"]]
      .filter(([, v, kind]) => v !== null && !data.off.has(kind))
      .map(([label, v]) => `${this._t(label)} ${this._kwh(v)}`);
    this._tip(plot, tip, (i + 0.5) / data.bars.length, [data.labels[i], ...parts].join(" · "));
  }
  // Power sensors whose statistics give the solar energy today
  _solarStatistics() {
    const c = this._config;
    return this._solarKeys(c.noah_solar && !c.noah_energy_today).map((k) => c[k]);
  }

  _renderSolarEnergy() {
    const c = this._config;
    const ids = this._solarStatistics();

    // Sensors without a state class have no statistics, so their energy is unknown.
    // A sensor with one but without data today was off, which counts as 0.
    const parts = ids.map((id) =>
      this._hass.states[id]?.attributes.state_class && this._solar.energy ? this._solar.energy[id] ?? 0 : null
    );
    if (c.noah_energy_today && this._noahInputs.length && this._panels.pvn.count) {
      const n = this._number("noah_energy_today");
      const unit = this._state("noah_energy_today")?.attributes.unit_of_measurement;
      parts.push(n !== null && unit === "Wh" ? n / 1000 : n);
    }
    const sum = this._sum(parts);
    this._text("solar-energy-name", this._solarName("Solar today", c.noah_solar || c.noah_energy_today));
    this._text("solar-today", sum === null ? "–" : `${this._format(sum, sum < 10 ? 2 : 1)} kWh`);
  }

  // Adds up the 5-minute power averages since midnight. Home Assistant records them
  // every 5 minutes, so asking more often brings nothing new.
  // Energy in kWh of each sensor today; split counts what was positive and negative apart.
  async _loadToday(ids) {
    const midnight = new Date().setHours(0, 0, 0, 0);
    const key = ids.join(",");
    const same = this._solar?.midnight === midnight && this._solar.key === key;
    if (same && Date.now() - this._solar.loaded < 300000) return;
    const solar = { midnight, key, loaded: Date.now(), energy: same ? this._solar.energy : null, split: same ? this._solar.split : null, series: same ? this._solar.series : null };
    this._solar = solar;
    try {
      const result = await this._hass.callWS({
        type: "recorder/statistics_during_period",
        start_time: new Date(midnight).toISOString(),
        statistic_ids: ids.filter(Boolean),
        period: "5minute",
        types: ["mean"],
        units: { power: "W" },
      });
      const energy = {};
      const split = {};
      const series = {};
      for (const [id, rows] of Object.entries(result)) {
        // Older versions of Home Assistant give the times as text
        series[id] = rows.map((r) => [typeof r.start === "number" ? r.start : Date.parse(r.start), r.mean ?? 0]);
        let pos = 0;
        let neg = 0;
        for (const r of rows) {
          // W x ms -> kWh
          const kwh = ((r.mean ?? 0) * (r.end - r.start)) / 3.6e9;
          if (kwh > 0) pos += kwh;
          else neg -= kwh;
        }
        energy[id] = pos - neg;
        split[id] = { pos, neg };
      }
      solar.energy = energy;
      solar.split = split;
      solar.series = series;
    } catch (err) {
      console.warn(`${CARD}: could not load solar statistics`, err);
    }
    if (this._solar === solar) this._render();
  }

  // Capacity in kWh of one battery: its own, or battery_size
  _size(key) {
    const c = this._config;
    const own = c[key] === "" || c[key] === null || c[key] === undefined ? NaN : Number(c[key]);
    return Number.isFinite(own) && own >= 0 ? own : Number(c.battery_size) || 0;
  }

  // Capacity in kWh of all batteries at the solar inputs ("noah") or at the battery port ("delta")
  _capacity(side) {
    const c = this._config;
    if (side === "delta") return this._size("delta_capacity_main") + (c.delta_extra_level || c.delta_capacity_extra !== "" ? this._size("delta_capacity_extra") : 0);
    return Array.from({ length: this._noahUnits }, (_, i) => this._size(`noah_capacity_${i + 1}`)).reduce((a, b) => a + b, 0);
  }

  _renderCapacity() {
    const c = this._config;
    const noah = this._noahInputs.length > 0;
    const size = (key) => this._size(key);
    // Each battery as [level, capacity in kWh]
    const parts = [];
    const add = (level, capacity) => parts.push([level, capacity]);
    if (this._hasDelta) {
      if (c.delta_main_level || c.delta_extra_level) {
        if (c.delta_main_level) add("delta_main_level", size("delta_capacity_main"));
        if (c.delta_extra_level) add("delta_extra_level", size("delta_capacity_extra"));
      } else if (c.delta_level) {
        // Only the total level: the main unit, and the extra battery if it has a capacity of its own
        add("delta_level", size("delta_capacity_main") + (c.delta_capacity_extra === "" ? 0 : size("delta_capacity_extra")));
      }
    }
    if (noah) {
      const units = [1, 2, 3, 4].filter((n) => c[`noah_level_${n}`]);
      for (const n of units) add(`noah_level_${n}`, size(`noah_capacity_${n}`));
      // Only the total level: all units of the battery
      if (!units.length && c.noah_level) {
        add("noah_level", Array.from({ length: this._noahUnits }, (_, i) => size(`noah_capacity_${i + 1}`)).reduce((a, b) => a + b, 0));
      }
    }
    const capacity = parts.reduce((sum, [, kWh]) => sum + kWh, 0);
    const total = `${this._format(capacity, 1)} kWh`;
    // One missing level would make the sum wrong
    const levels = parts.map(([key]) => this._number(key));
    const known = parts.length > 0 && capacity > 0 && !levels.includes(null);
    const stored = known ? parts.reduce((sum, [, kWh], i) => sum + (levels[i] / 100) * kWh, 0) : 0;
    const percent = known ? (100 * stored) / capacity : 0;
    this._text("stored-name", known ? `${this._t("Batteries")} · ${this._percent(Math.round(percent))}` : this._t("Batteries"));
    this._text("stored", `${known ? this._format(stored, 1) : "–"} / ${total}`);
  }

  _renderSlider(load) {
    if (this._dragging) return;
    const slider = this._$("load");
    const a = this._state("ps_load")?.attributes ?? {};
    slider.disabled = load === null;
    slider.min = a.min ?? 0;
    slider.max = a.max ?? 800;
    slider.step = Math.max(10, a.step ?? 1);
    slider.value = load ?? 0;
    this._text("load-text", this._watts(load));
  }

  _renderPriority() {
    const select = this._$("mode");
    const s = this._state("ps_mode");
    const current = this._pendingValue("ps_mode", s?.state ?? null);
    const options = s ? s.attributes.options ?? [s.state] : [];
    const signature = JSON.stringify([languageOf(this._hass), options]);
    if (select.dataset.options !== signature) {
      select.dataset.options = signature;
      select.replaceChildren(...options.map((o) => new Option(this._t(o.replace(/^Prioritize /, "").replace(/^./, (x) => x.toUpperCase())), o)));
    }
    select.disabled = !s;
    if (current !== null) select.value = current;
  }
}

// ---------- visual editor ----------

const LABELS = {
  title: "Title",
  show_power_slider: "Show power slider",
  show_priority: "Show priority selector",
  show_solar_total: "Show total solar power",
  show_solar_energy: "Show solar energy today",
  show_capacity: "Show total battery capacity",
  show_self_sufficiency: "Show self-sufficiency today",
  show_grid_energy: "Show energy from the grid today",
  show_feed_in: "Show feed-in today",
  show_chart: "Show chart of today",
  chart_battery: "Show the batteries in the chart",
  show_week: "Show the last 7 days",
  week_days: "Bar chart at first",
  show_totals: "Show the totals at the bottom",
  week_output: "Show the inverter output in the bar chart (from Energy this year)",
  show_runtime: "Show when the batteries are full or empty (calculated if they do not report it)",
  solar_tap_action: "Tap on the panels",
  noah_tap_action: "Tap on the battery at the solar inputs",
  delta_tap_action: "Tap on the battery at the battery port",
  inverter_tap_action: "Tap on the inverter",
  home_tap_action: "Tap on Home consumption",
  grid_tap_action: "Tap on the grid",
  chart_collapsed: "Day chart starts folded (click its title to open)",
  week_collapsed: "Bar chart starts folded (click its title to open)",
  charts_foldable: "Fold a chart by clicking its title",
  compact_header: "Compact header (title, solar power and status in one line)",
  show_consumer_share: "Show each consumer's share of the home consumption",
  noah_health: "State of health (%)",
  noah_cycles: "Charge cycles",
  delta_health: "State of health (%)",
  delta_cycles: "Charge cycles",
  show_warnings: "Show warnings (offline, empty battery)",
  stale_minutes: "Warn when a device sends no new data for (0: off)",
  solar_color: "Solar",
  battery_color: "Battery",
  home_color: "Home",
  grid_color: "Grid (drawn from it)",
  export_color: "Feed-in",
  warning_color: "Warnings",
  battery_size: "Capacity of each battery",
  noah_capacity_1: "Capacity of battery 1",
  noah_capacity_2: "Capacity of battery 2",
  noah_capacity_3: "Capacity of battery 3",
  noah_capacity_4: "Capacity of battery 4",
  delta_capacity_main: "Capacity of the main unit",
  delta_capacity_extra: "Capacity of the extra battery",
  min_flow: "Ignore flows below",
  animation: "Moving dots",
  animation_full_power: "Fastest dots from",
  show_diagram: "Show the energy flow diagram (off: only the charts and totals)",
  widescreen: "Widescreen layout (for a double-width section)",
  short_view: "Short view (less height; not with widescreen)",
  short_view_below: "Short view on narrow cards below (0: off)",
  totals_rows: "Totals",
  show_pictures: "Show pictures",
  picture_noah: "Battery at the solar inputs (address, e.g. /local/noah.png)",
  picture_delta: "Battery at the battery port (address)",
  picture_powerstream: "Inverter (address)",
  solar_1_source: "Connected to solar input 1",
  solar_1_panels: "Panels on solar input 1 (if panels are connected)",
  solar_2_source: "Connected to solar input 2",
  solar_2_panels: "Panels on solar input 2 (if panels are connected)",
  inverter: "Inverter",
  inverter_name: "Its name (empty: name of the inverter)",
  consumers_right: "Show consumers to the right of Home (normal layout)",
  consumers_fixed_order: "Keep the consumers in their order instead of sorting them by power",
  consumers_idle_below: "Hide consumers using less than this (0: show all)",
  top_consumers: "Consumers shown (below Home up to 9, in widescreen up to 6)",
  show_untracked: "Show untracked consumption",
  untracked_in_header: "Show the untracked consumption in the head of the consumers, instead of their total",
  untracked_name: "Name of the untracked consumption (empty: Untracked)",
  noah_panels: "Panels on the battery at the solar inputs",
  delta_panels: "Panels on the battery at the battery port",
  noah_battery: "Battery at the solar inputs",
  noah_name: "Its name (empty: name of the battery)",
  delta_battery: "Battery at the battery port",
  delta_name: "Its name (empty: name of the battery)",
  ps_status: "Status",
  ps_solar_1: "Solar input 1 power",
  ps_solar_2: "Solar input 2 power",
  ps_solar_1_volts: "Solar input 1 voltage",
  ps_solar_1_amps: "Solar input 1 current",
  ps_solar_1_temperature: "Solar input 1 temperature",
  ps_solar_2_volts: "Solar input 2 voltage",
  ps_solar_2_amps: "Solar input 2 current",
  ps_solar_2_temperature: "Solar input 2 temperature",
  ps_battery: "Battery port power (from the battery)",
  ps_output: "Inverter output power",
  ps_load: "Custom load power",
  ps_mode: "Power supply mode",
  ps_min_level: "Minimum discharge level",
  delta_status: "Status",
  delta_level: "Battery level, total",
  delta_main_level: "Battery level, main unit",
  delta_extra_level: "Battery level, extra battery",
  delta_temperature: "Battery temperature",
  delta_heating: "Battery heating (on while it heats)",
  delta_solar_1: "Solar input 1 power",
  delta_solar_2: "Solar input 2 power",
  delta_solar_1_volts: "Solar input 1 voltage",
  delta_solar_1_amps: "Solar input 1 current",
  delta_solar_2_volts: "Solar input 2 voltage",
  delta_solar_2_amps: "Solar input 2 current",
  delta_in: "Total input power",
  delta_out: "Total output power",
  delta_charge_time: "Charge remaining time",
  delta_discharge_time: "Discharge remaining time",
  noah_solar: "Solar input power",
  noah_energy_today: "Solar energy today",
  noah_level: "Battery level, total",
  noah_level_1: "Battery level, battery 1",
  noah_level_2: "Battery level, battery 2",
  noah_level_3: "Battery level, battery 3",
  noah_level_4: "Battery level, battery 4",
  noah_min_level: "Discharge limit",
  noah_temperature: "Battery temperature",
  noah_heating: "Battery heating (on while it heats)",
  noah_charge: "Charging power",
  noah_discharge: "Discharge power",
  noah_status: "Connectivity",
  solar_power: "Solar power now (optional; without it, the sum of the solar inputs)",
  energy_today: "Energy today",
  energy_month: "Energy this month",
  energy_year: "Energy this year",
  plug_power: "Live power",
  grid_power: "Grid meter power (negative when exporting)",
  grid_energy_in: "Energy meter drawn from the grid (kWh, optional, more precise)",
  grid_energy_out: "Energy meter fed into the grid (kWh, optional, more precise)",
  home_power: "Home consumption power (optional; without it, inverter output plus grid)",
};

for (const slot of CONSUMER_SLOTS) {
  LABELS[`${slot}_power`] = "Power sensor (adds the consumer)";
  LABELS[`${slot}_name`] = "Name (empty: name of the picture)";
  LABELS[`${slot}_picture`] = "Picture";
}

// Domains of optional entities that are not sensors
const DOMAINS = { noah_status: "binary_sensor", noah_heating: "binary_sensor", delta_heating: "binary_sensor", noah_min_level: "number", ps_load: "number", ps_mode: "select", ps_min_level: "number" };

const entityFields = (prefix) =>
  Object.keys(LABELS)
    .filter((name) => name.startsWith(prefix) && !NOT_ENTITIES.includes(name))
    .map((name) => {
      const domain = DOMAINS[name] ?? (DEFAULTS[name] || "sensor.").split(".")[0];
      return { name, selector: { entity: { filter: { domain } } } };
    });

// Empty: the capacity of each battery
const capacityFields = (prefix) =>
  CAPACITIES.filter((name) => name.startsWith(prefix)).map((name) => ({
    name,
    selector: { number: { min: 0, max: 50, step: "any", mode: "box", unit_of_measurement: "kWh" } },
  }));

const section = (title, schema) => ({ type: "expandable", name: "", flatten: true, title, schema });

const SCHEMA = [
  { name: "title", selector: { text: {} } },
  section("Layout", [
    { name: "show_diagram", selector: { boolean: {} } },
    { name: "widescreen", selector: { boolean: {} } },
    { name: "short_view", selector: { boolean: {} } },
    { name: "short_view_below", selector: { number: { min: 0, max: 1200, step: 10, mode: "box", unit_of_measurement: "px" } } },
    { name: "compact_header", selector: { boolean: {} } },
    { name: "show_pictures", selector: { boolean: {} } },
  ]),
  section("Totals at the bottom", [
    { name: "show_totals", selector: { boolean: {} } },
    {
      name: "totals_rows",
      selector: { select: { mode: "dropdown", options: [
        { value: "auto", label: "Automatic (one row in the short view and widescreen)" },
        { value: "one", label: "One row" },
        { value: "two", label: "Two rows" },
      ] } },
    },
    { name: "show_solar_total", selector: { boolean: {} } },
    { name: "show_solar_energy", selector: { boolean: {} } },
    { name: "show_capacity", selector: { boolean: {} } },
    { name: "show_runtime", selector: { boolean: {} } },
    { name: "show_self_sufficiency", selector: { boolean: {} } },
    { name: "show_grid_energy", selector: { boolean: {} } },
    { name: "show_feed_in", selector: { boolean: {} } },
  ]),
  section("Charts", [
    { name: "show_chart", selector: { boolean: {} } },
    { name: "chart_battery", selector: { boolean: {} } },
    { name: "charts_foldable", selector: { boolean: {} } },
    { name: "chart_collapsed", selector: { boolean: {} } },
    { name: "show_week", selector: { boolean: {} } },
    { name: "week_collapsed", selector: { boolean: {} } },
    { name: "week_output", selector: { boolean: {} } },
    { name: "week_days", selector: { select: { mode: "dropdown", options: [{ value: "7", label: "7 days" }, { value: "30", label: "30 days" }, { value: "12", label: "12 months" }] } } },
  ]),
  section("Controls", [
    { name: "show_power_slider", selector: { boolean: {} } },
    { name: "show_priority", selector: { boolean: {} } },
  ]),
  section("Tap actions (empty: show the history)", ["solar_tap_action", "noah_tap_action", "delta_tap_action", "inverter_tap_action", "home_tap_action", "grid_tap_action"].map((name) => ({ name, selector: { ui_action: {} } }))),
  section("Warnings", [
    { name: "show_warnings", selector: { boolean: {} } },
    { name: "stale_minutes", selector: { number: { min: 0, max: 1440, step: 1, mode: "box", unit_of_measurement: "min" } } },
  ]),
  section("Lines and moving dots", [
    { name: "min_flow", selector: { number: { min: 0, max: 50, step: 1, mode: "box", unit_of_measurement: "W" } } },
    {
      name: "animation",
      selector: { select: { mode: "dropdown", options: [
        { value: "slow", label: "Slow" },
        { value: "normal", label: "Normal" },
        { value: "fast", label: "Fast" },
        { value: "off", label: "Off (dots stand still)" },
      ] } },
    },
    { name: "animation_full_power", selector: { number: { min: 100, max: 10000, step: 50, mode: "box", unit_of_measurement: "W" } } },
  ]),
  section(
    "Panels and solar inputs",
    WIRING.map((name) =>
      name.endsWith("_source")
        ? { name, required: true, selector: { select: { mode: "dropdown", options: Object.entries(SOURCES).map(([value, label]) => ({ value, label })) } } }
        : { name, selector: { number: { min: name.startsWith("solar_") ? 1 : 0, max: 20, step: 1, mode: "box" } } }
    ).concat([{ name: "solar_power", selector: { entity: { filter: { domain: "sensor" } } } }])
  ),
  section(
    "Batteries",
    ["noah", "delta"].flatMap((key) => [
      {
        name: `${key}_battery`,
        required: true,
        selector: { select: { mode: "dropdown", options: [
          ...Object.entries(BATTERIES).map(([value, b]) => ({ value, label: b.label })),
          ...(key === "delta" ? [{ value: "none", label: "Nothing" }] : []),
        ] } },
      },
      { name: `${key}_name`, selector: { text: {} } },
    ]).concat([{ name: "battery_size", selector: { number: { min: 0, max: 20, step: "any", mode: "box", unit_of_measurement: "kWh" } } }])
  ),
  section("Colours (empty: colours of your theme)", Object.keys(COLORS).map((name) => ({ name, selector: { color_rgb: {} } }))),
  section("Your own pictures (optional)", PICTURES.map((name) => ({ name, selector: { text: {} } }))),
  section("Inverter", [
    {
      name: "inverter",
      required: true,
      selector: { select: { mode: "dropdown", options: Object.entries(INVERTERS).map(([value, i]) => ({ value, label: i.label })) } },
    },
    { name: "inverter_name", selector: { text: {} } },
    ...entityFields("ps_"),
  ]),
  section("Battery at the battery port", [...entityFields("delta_"), ...capacityFields("delta_")]),
  section("Battery at the solar inputs (optional)", [...entityFields("noah_"), ...capacityFields("noah_")]),
  section("Grid", [...entityFields("grid_"), ...entityFields("home_")]),
  section(
    "Power consumers (optional)",
    [
      { name: "top_consumers", selector: { number: { min: 1, max: 9, step: 1, mode: "slider" } } },
      { name: "consumers_right", selector: { boolean: {} } },
      { name: "consumers_fixed_order", selector: { boolean: {} } },
      { name: "consumers_idle_below", selector: { number: { min: 0, max: 500, step: 1, mode: "box", unit_of_measurement: "W" } } },
      { name: "show_untracked", selector: { boolean: {} } },
      { name: "untracked_in_header", selector: { boolean: {} } },
      { name: "show_consumer_share", selector: { boolean: {} } },
      { name: "untracked_name", selector: { text: {} } },
      ...CONSUMER_SLOTS.map((slot, i) =>
      section(`Consumer ${i + 1}`, [
        ...entityFields(`${slot}_power`),
        { name: `${slot}_name`, selector: { text: {} } },
        {
          name: `${slot}_picture`,
          selector: {
            select: { mode: "dropdown", options: Object.entries(CONSUMERS).map(([value, c]) => ({ value, label: c.name })) },
          },
        },
      ])
    )]
  ),
  section("Smart plug (e.g. Shelly Plug)", [...entityFields("energy_"), ...entityFields("plug_")]),
];

// The chart card: its layout, the charts and totals, and only the sensors and wiring they are drawn from
const schemaField = (name, schema = SCHEMA) => {
  for (const field of schema) {
    const found = field.schema ? schemaField(name, field.schema) : field.name === name ? field : null;
    if (found) return found;
  }
  return null;
};
const sectionOf = (title, names) => section(title, names.map((name) => schemaField(name)));
const CHART_SCHEMA = [
  schemaField("title"),
  sectionOf("Layout", ["widescreen", "compact_header"]),
  SCHEMA.find((field) => field.title === "Charts"),
  // The totals; the runtime belongs to the battery boxes of the diagram
  sectionOf("Totals at the bottom", ["show_totals", "totals_rows", "show_solar_total", "show_solar_energy", "show_capacity", "show_self_sufficiency", "show_grid_energy", "show_feed_in"]),
  SCHEMA.find((field) => field.title === "Panels and solar inputs"),
  sectionOf("Batteries", ["battery_size"]),
  sectionOf("Inverter", ["inverter", "ps_solar_1", "ps_solar_2", "ps_output", "ps_battery"]),
  // The levels and capacities for the energy stored in the batteries
  sectionOf("Battery at the battery port", ["delta_battery", "delta_solar_1", "delta_solar_2", "delta_level", "delta_main_level", "delta_extra_level", "delta_capacity_main", "delta_capacity_extra"]),
  sectionOf("Battery at the solar inputs (optional)", ["noah_solar", "noah_energy_today", "noah_charge", "noah_discharge", "noah_level",
    "noah_level_1", "noah_level_2", "noah_level_3", "noah_level_4", "noah_capacity_1", "noah_capacity_2", "noah_capacity_3", "noah_capacity_4"]),
  sectionOf("Grid", ["grid_power", "grid_energy_in", "grid_energy_out", "home_power"]),
  sectionOf("Smart plug (e.g. Shelly Plug)", ["plug_power", "energy_today", "energy_month", "energy_year"]),
  SCHEMA.find((field) => field.title === "Colours (empty: colours of your theme)"),
];

// The tabs of the editor and their groups in order; "" stands for the fields outside of a group (the title)
const TABS = [
  ["Devices", ["Panels and solar inputs", "Batteries", "Inverter", "Battery at the battery port", "Battery at the solar inputs (optional)", "Grid", "Smart plug (e.g. Shelly Plug)",
    "Power consumers (optional)"]],
  ["Display", ["", "Layout", "Totals at the bottom", "Charts", "Colours (empty: colours of your theme)", "Your own pictures (optional)"]],
  ["Behaviour", ["Controls", "Tap actions (empty: show the history)", "Warnings", "Lines and moving dots"]],
];
// [name, schema] of each tab; a tab without any group of the schema is left out
const tabsOf = (schema) =>
  TABS.map(([name, titles]) => [name, titles.flatMap((title) => schema.filter((field) => (field.title ?? "") === title))])
    .filter(([, fields]) => fields.length);

// Section titles and choices; the labels of the fields are translated when they are shown
const translateSchema = (schema, language) =>
  schema.map((field) => {
    if (field.schema) return { ...field, title: translate(field.title, language), schema: translateSchema(field.schema, language) };
    const select = field.selector.select;
    if (!select) return field;
    const options = select.options.map((o) => ({ ...o, label: translate(o.label, language) }));
    return { ...field, selector: { select: { ...select, options } } };
  });

// How everything is connected, one line per connection, e.g. "3 panels → 2× Noah 2000"
const wiringLines = (config, language) => {
  const c = { ...defaultsFor(config), ...config };
  const t = (text) => translate(text, language);
  const model = (key, fallback) => (c[`${key}_battery`] in BATTERIES ? c[`${key}_battery`] : fallback);
  const battery = c.noah_name || t(BATTERIES[model("noah", "noah")].name);
  const port = c.delta_name || t(BATTERIES[model("delta", "delta")].name);
  const inverterKey = isPowerStream(c) ? "powerstream" : c.inverter;
  const inverter = c.inverter_name || t(INVERTERS[inverterKey].name);
  const home = t("Home consumption");
  const panels = (n) => `${n} ${t(Number(n) === 1 ? "panel" : "panels")}`;
  if (inverterKey === "integrated") {
    return [`${Number(c.noah_panels) ? `${panels(c.noah_panels)} → ` : ""}${battery} → ${home}`];
  }
  const lines = [];
  const sources = [1, 2].map((n) => c[`solar_${n}_source`]);
  if (sources.includes("noah") && Number(c.noah_panels)) lines.push(`${panels(c.noah_panels)} → ${battery}`);
  sources.forEach((source, i) => {
    const input = `${inverter} (${t(`Solar input ${i + 1}`)})`;
    if (source === "panels") lines.push(`${panels(c[`solar_${i + 1}_panels`])} → ${input}`);
    if (source === "noah") lines.push(`${battery} → ${input}`);
  });
  if (c.delta_battery !== "none") {
    if (Number(c.delta_panels)) lines.push(`${panels(c.delta_panels)} → ${port}`);
    lines.push(`${port} ↔ ${inverter} (${t("battery port")})`);
  }
  lines.push(`${inverter} → ${home}`);
  return lines;
};

// Sensors the diagram cannot do without, from the wiring
const requiredEntities = (config) => {
  const c = { ...defaultsFor(config), ...config };
  const keys = [];
  if ((isPowerStream(c) ? "powerstream" : c.inverter) !== "integrated") {
    [1, 2].forEach((n) => {
      if (["panels", "noah"].includes(c[`solar_${n}_source`])) keys.push(`ps_solar_${n}`);
    });
    if (c.delta_battery !== "none") keys.push("ps_battery");
  }
  keys.push(c.plug_power ? "plug_power" : "ps_output", "grid_power");
  if (c.home_power) keys.push("home_power");
  return keys;
};

// One line for each required sensor that is not set, does not exist, is no power sensor,
// or has no statistics while a chart or total needs them
const entityWarnings = (config, hass, language) => {
  const c = { ...defaultsFor(config), ...config };
  const t = (text) => translate(text, language);
  const statistics = c.show_chart || c.show_week || c.show_self_sufficiency || c.show_grid_energy || c.show_feed_in || c.show_solar_energy;
  return requiredEntities(config).flatMap((key) => {
    const label = translate(LABELS[key], language) ?? key;
    const id = c[key];
    if (!id) return [`${label}: ${t("not set")}`];
    const state = hass.states[id];
    if (!state) return [`${label}: ${t("not found")} (${id})`];
    if (!["W", "kW"].includes(state.attributes.unit_of_measurement)) return [`${label}: ${t("not in W or kW")} (${id})`];
    const needed = key !== "ps_battery" || c.chart_battery;
    if (statistics && needed && !state.attributes.state_class) return [`${label}: ${t("no statistics (state_class), needed for the charts and totals")} (${id})`];
    return [];
  });
};

class BalconySolarCardEditor extends HTMLElement {
  static schema = SCHEMA;
  static defaults = {};

  _defaults(config) {
    return { ...defaultsFor(config), ...this.constructor.defaults };
  }

  setConfig(config) {
    this._config = toInternal(config);
    this._update();
  }

  set hass(hass) {
    this._hass = hass;
    this._update();
  }

  _update() {
    if (!this._config || !this._hass) return;
    if (!this._tabs) {
      this._createTabs();
      const version = document.createElement("div");
      version.textContent = `${NAME} v${VERSION}`;
      version.style.cssText = "margin-top: 16px; font-size: 12px; color: var(--secondary-text-color);";
      // The wiring as it is set now, above the devices
      this._wiring = document.createElement("div");
      this._wiring.style.cssText = "margin-bottom: 16px; padding: 8px 12px; border: 1px solid var(--divider-color); border-radius: 8px; font-size: 14px; line-height: 1.6;";
      // Required sensors that are missing or not usable
      this._alert = document.createElement(customElements.get("ha-alert") ? "ha-alert" : "div");
      this._alert.setAttribute("alert-type", "warning");
      this._alert.style.cssText = "display: none; margin-bottom: 16px;";
      this._tabs[0].panel.append(this._wiring);
      this.append(this._alert, this._bar, ...this._tabs.map((tab) => tab.panel), version);
      this._select(0);
    }
    // Home Assistant passes a new hass all the time; a new schema is only needed for another language
    if (this._language !== languageOf(this._hass)) {
      this._language = languageOf(this._hass);
      for (const tab of this._tabs) {
        tab.button.textContent = translate(tab.name, this._language);
        if (tab.form) tab.form.schema = translateSchema(tab.schema, this._language);
      }
    }
    const head = document.createElement("div");
    head.style.cssText = "font-weight: 500;";
    head.textContent = translate("Wiring", this._language);
    const full = { ...this.constructor.defaults, ...this._config };
    this._wiring.replaceChildren(head, ...wiringLines(full, this._language).map((line) => {
      const row = document.createElement("div");
      row.textContent = line;
      return row;
    }));
    const warnings = entityWarnings(full, this._hass, this._language);
    if (warnings.join("\n") !== this._warnings) {
      this._warnings = warnings.join("\n");
      this._alert.style.display = warnings.length ? "" : "none";
      const title = translate("Check these sensors", this._language);
      if (this._alert.localName === "ha-alert") this._alert.title = title;
      this._alert.replaceChildren(
        ...(this._alert.localName === "ha-alert" ? [] : [Object.assign(document.createElement("b"), { textContent: title })]),
        ...warnings.map((line) => Object.assign(document.createElement("div"), { textContent: line })),
      );
    }
    for (const { form } of this._tabs) if (form) this._fill(form);
  }

  _fill(form) {
    form.hass = this._hass;
    form.data = { ...this._defaults(this._config), ...this._config };
  }

  // The buttons of the tabs and an empty panel for each
  _createTabs() {
    const style = document.createElement("style");
    style.textContent = `
      .bsc-tabs { display: flex; margin-bottom: 16px; border-bottom: 1px solid var(--divider-color); }
      .bsc-tabs button { flex: 1; min-width: 0; padding: 12px 4px; margin-bottom: -1px; border: 0; border-bottom: 2px solid transparent; background: none;
                         color: var(--secondary-text-color); font: inherit; font-size: 14px; font-weight: 500; cursor: pointer; }
      .bsc-tabs button[aria-selected="true"] { color: var(--primary-color); border-bottom-color: var(--primary-color); }
      .bsc-tabs button:focus-visible { outline: 2px solid var(--primary-color); outline-offset: -2px; }`;
    this._bar = document.createElement("div");
    this._bar.className = "bsc-tabs";
    this._bar.setAttribute("role", "tablist");
    this._tabs = tabsOf(this.constructor.schema).map(([name, schema], i) => {
      const button = document.createElement("button");
      const panel = document.createElement("div");
      button.type = "button";
      button.id = `bsc-tab-${i}`;
      panel.id = `bsc-panel-${i}`;
      button.setAttribute("role", "tab");
      button.setAttribute("aria-controls", panel.id);
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", button.id);
      button.addEventListener("click", () => this._select(i));
      button.addEventListener("keydown", (ev) => {
        const last = this._tabs.length - 1;
        const next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[ev.key];
        if (next === undefined) return;
        ev.preventDefault();
        this._select(next);
        this._tabs[next].button.focus();
      });
      return { name, schema, button, panel };
    });
    this._bar.append(style, ...this._tabs.map((tab) => tab.button));
  }

  // Each tab has a form of its own, made when it is first opened, so its groups stay open or closed
  _select(index) {
    this._tabs.forEach((tab, i) => {
      tab.button.setAttribute("aria-selected", String(i === index));
      tab.button.tabIndex = i === index ? 0 : -1;
      tab.panel.style.display = i === index ? "" : "none";
    });
    const tab = this._tabs[index];
    if (tab.form) return;
    tab.form = document.createElement("ha-form");
    tab.form.computeLabel = (field) => translate(LABELS[field.name], this._language) ?? field.title ?? field.name;
    tab.form.addEventListener("value-changed", (ev) => {
      ev.stopPropagation();
      this._changed(ev.detail.value);
    });
    tab.form.schema = translateSchema(tab.schema, languageOf(this._hass));
    this._fill(tab.form);
    tab.panel.append(tab.form);
  }

  // Store only what differs from the defaults; a cleared field is stored as "".
  _changed(value) {
    const config = { ...this._config };
    // Another inverter has other defaults; a value that was a default until now becomes the new one
    const before = this._defaults(this._config);
    for (const [key, standard] of Object.entries(this._defaults(value))) {
      const v = value[key] ?? (typeof standard === "number" ? standard : "");
      if (v === standard || (before[key] !== standard && v === before[key])) delete config[key];
      else config[key] = v;
    }
    this._config = config;
    this._update();
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: toPublic(config) }, bubbles: true, composed: true }));
  }
}

// A second copy of the card, e.g. loaded by two resources, must not stop it
const define = (name, element) => {
  if (!customElements.get(name)) customElements.define(name, element);
};
define(CARD, BalconySolarCard);
define(`${CARD}-editor`, BalconySolarCardEditor);
define(CHART_CARD, class extends BalconySolarCard {
  static editor = `${CHART_CARD}-editor`;
  static defaults = CHART_DEFAULTS;
});
define(`${CHART_CARD}-editor`, class extends BalconySolarCardEditor {
  static schema = CHART_SCHEMA;
  static defaults = CHART_DEFAULTS;
});
// The old name keeps working
define("ecoflow-powerstream-card", class extends BalconySolarCard {});

console.info(`${NAME} v${VERSION}`);

window.customCards = window.customCards || [];
window.customCards.push({
  type: CARD,
  name: NAME,
  description: translate("Energy flow of balcony solar systems with batteries", document.documentElement.lang || navigator.language),
  preview: true,
});
window.customCards.push({
  type: CHART_CARD,
  name: CHART_NAME,
  description: translate("Solar, inverter, home and grid power of today and the past days as charts", document.documentElement.lang || navigator.language),
  preview: true,
});

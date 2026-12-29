# Balcony Solar Card Overengineered

**English** | [Deutsch](README.de.md)

A Home Assistant dashboard card that shows the live energy flow of a balcony solar system: panels, batteries, inverter, grid and home. It started with an EcoFlow PowerStream, a Delta 2 Max and two Growatt Noah 2000, and also works with a Zendure SolarFlow, an APsystems EZ1-M, an EcoFlow Stream and many others.

**Even unusual and complex setups are possible:** panels or a battery on each solar input, a second battery on the battery port, up to four battery packs, a battery with a built-in inverter, and up to 15 power consumers. You choose how everything is connected, and the card draws it.

![The card in the light and dark theme, with sample data and all optional parts turned on](images/screenshot.png)

**A regular setup: PowerStream with one Delta 2 Max and 2+2 panels.** One panel is on each solar input of the PowerStream, and two panels are on the Delta 2 Max:

```text
1 panel  ─────────────────► PowerStream (solar input 1) ─┐
1 panel  ─────────────────► PowerStream (solar input 2) ─┼─► Home
2 panels ─► Delta 2 Max ◄─► PowerStream (battery port)  ─┘
```

```yaml
type: custom:balcony-solar-card-overengineered
solar_2_source: panels # a panel instead of a battery on solar input 2
show_pictures: true
show_totals: false # remove this line once you add energy sensors, e.g. of a smart plug
inverter_solar_1: sensor.power_stream_solar_1_watts
inverter_solar_2: sensor.power_stream_solar_2_watts
inverter_battery: sensor.power_stream_battery_input_watts
inverter_output: sensor.power_stream_inverter_output_watts
port_level: sensor.delta_2_max_battery_level
port_solar_1: sensor.delta_2_max_solar_1_in_power
port_solar_2: sensor.delta_2_max_solar_2_in_power
port_in: sensor.delta_2_max_total_in_power
port_out: sensor.delta_2_max_total_out_power
grid_power: sensor.YOUR_GRID_METER_POWER
```

![The regular setup by day and at night, with sample data](images/screenshot-regular.png)

The entity names are the usual ones of the EcoFlow integration; yours may differ. If two panels share one input, set `solar_1_panels: 2`. More sensors are listed under [Configuration](#configuration).

How the system is wired by default (you can [change the panels and solar inputs](#panels-and-solar-inputs)):

```text
1 panel  ─────────────────► PowerStream (solar input 1) ─┐
3 panels ─► 2x Noah 2000 ─► PowerStream (solar input 2) ─┼─► Home (smart plug)
2 panels ─► Delta 2 Max ◄─► PowerStream (battery port)  ─┘
```

It shows:

- the power of each panel group and the direction of every flow
- the Delta 2 Max battery: total level, main unit, extra battery, temperature and remaining time, with a mark at the discharge limit
- the Noah batteries: total level, each battery, temperature and charging or discharging power (once you set the Noah entities)
- the energy measured by a smart plug (e.g. Shelly Plug) today, this month and this year
- the power drawn from or exported to the grid; when you export, the line runs from Home to the grid in its own colour
- the current consumption of your home, calculated as grid power plus PowerStream output, or from your own sensor (`home_power`)
- the power the PowerStream is set to deliver (with an optional slider)
- the current power of all panels together (optional)
- the solar energy of all panels today (optional)
- the energy stored in all batteries together (optional)
- a selector for the supply priority (optional)
- a warning when a device is offline or a battery reaches its discharge limit
- the share of today's home consumption that did not come from the grid (optional)
- the energy drawn from and fed into the grid today, and a chart of today (optional)
- the last 7 days as bars of solar energy, energy from the grid and feed-in (optional)
- the state of health or charge cycles of the batteries (once you set their sensors)

Click any box to open the entity's history. Home consumption needs its own sensor for that, see [Home consumption](#home-consumption).

## Installation

### HACS

HACS installs from GitHub, so these files must be in a public GitHub repository with a description.

[![Open your Home Assistant instance and add this repository to HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=stefan6682&repository=ha-balcony-solar-card-overengineered&category=plugin)

The button opens HACS in your Home Assistant with this repository, ready to download. Otherwise add it by hand:

1. In HACS, open the three-dot menu and choose **Custom repositories**.
2. Enter the repository URL, choose the type **Dashboard**, and add it.
3. Find **Balcony Solar Card Overengineered** in HACS and download it.
4. Reload the browser.

If your dashboards are managed in YAML mode, add the resource yourself:

```yaml
lovelace:
  resources:
    - url: /hacsfiles/ha-balcony-solar-card-overengineered/balcony-solar-card-overengineered.js
      type: module
```

### Manual

1. Copy `balcony-solar-card-overengineered.js` to `/config/www/`. If you had to create the `www` folder, restart Home Assistant.
2. Open **Settings → Dashboards → three-dot menu → Resources**. If Resources is missing, turn on advanced mode in your user profile.
3. Add `/local/balcony-solar-card-overengineered.js?v=1` as a **JavaScript module**.
4. Reload the browser. After replacing the file later, raise the `v=` number.

## Configuration

Edit the dashboard, choose **Add card**, and search for **Balcony Solar Card**. Everything can be set in the visual editor.

The editor has three tabs: **Devices** (the wiring, the sensors and the consumers), **Display** (layout, totals, charts, colours and pictures) and **Behaviour** (controls, tap actions, warnings and moving dots). At the top of **Devices**, it shows how everything is connected with the current settings, for example "3 panels → 2× Noah 2000".

All entities are empty by default. For the PowerStream and the Delta 2 Max with the EcoFlow integration, they are usually named like this (replace the names in capitals with yours):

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
energy_today: sensor.YOUR_SHELLY_ENERGY_TODAY
energy_month: sensor.YOUR_SHELLY_ENERGY_MONTH
energy_year: sensor.YOUR_SHELLY_ENERGY_YEAR
grid_power: sensor.YOUR_GRID_METER_POWER
```

To add the Noah entities and the plug's live power (replace `SERIAL` with your Noah's serial number in lower case, and the Shelly name with yours):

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
plug_power: sensor.YOUR_SHELLY_POWER
```

### Example configurations

![The short view with a Zendure SolarFlow 2000 and an APsystems EZ1-M, and with an EcoFlow Stream 5000 with built-in inverter, with sample data](images/screenshot-short.png)

**EcoFlow PowerStream with Delta 2 Max and Noah 2000** (the default wiring): both blocks above together.

**Zendure SolarFlow 2000 with 4 battery packs and an APsystems EZ1-M** (left in the picture): the panels are on the SolarFlow, the SolarFlow feeds solar input 1 of the inverter, and a smart plug (e.g. Shelly Plug) measures what goes to the home.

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
plug_power: sensor.YOUR_SHELLY_POWER
energy_today: sensor.YOUR_SHELLY_ENERGY_TODAY
energy_month: sensor.YOUR_SHELLY_ENERGY_MONTH
energy_year: sensor.YOUR_SHELLY_ENERGY_YEAR
grid_power: sensor.YOUR_GRID_METER_POWER
```

Each pack counts 2 kWh (`battery_size`). For other packs, set `battery_capacity_1` to `battery_capacity_4`.

**A battery with a built-in inverter**, such as the EcoFlow Stream 5000 or the Zendure SolarFlow 2400 Pro (right in the picture): there is no separate inverter box and no battery port.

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
battery_solar: sensor.YOUR_SOLAR_POWER
battery_level: sensor.YOUR_BATTERY_LEVEL
battery_charge: sensor.YOUR_CHARGING_POWER
battery_discharge: sensor.YOUR_DISCHARGING_POWER
plug_power: sensor.YOUR_OUTPUT_POWER
energy_today: sensor.YOUR_OUTPUT_ENERGY_TODAY
grid_power: sensor.YOUR_GRID_METER_POWER
```

For the SolarFlow 2400 Pro, use `battery_model: zendure_2400`.

### Language

The card and its visual editor are available in English, German, French, Dutch and Italian. They use the language of your Home Assistant profile; all other languages show English. Names you enter yourself are not translated.

Numbers use the **Number format** set in your Home Assistant profile.

### Options

| Option | Default | Meaning |
| --- | --- | --- |
| `title` | `Solar` | Card title. If it is empty, only the status is shown at the top |
| `show_diagram` | `true` | `false` hides the energy flow diagram; the card shows only the charts, the totals and the controls |
| `widescreen` | `false` | Use the left-to-right layout for a double-width section |
| `short_view` | `false` | Short view with less height: small pictures (panels to the left of their values), battery bars beside the battery when nothing is on the battery port, otherwise two in a row (numbered 1, 2, …), shorter lines and all totals in one row (two rows on narrow cards). Not with `widescreen` |
| `short_view_below` | `0` | Switches to the short view while the card is narrower than this many pixels, for example `450` for phones. `0` turns it off. Not with `widescreen` on wide screens |
| `totals_rows` | `auto` | Totals in `one` or `two` rows; `auto` uses one row in the short view and widescreen, otherwise two |
| `show_pictures` | `false` | Show drawings of the solar panels, devices, grid and home |
| `show_power_slider` | `false` | Show a slider to set the power sent to your home; an automation that sets the same value will override it |
| `show_priority` | `false` | Show the priority selector |
| `show_solar_total` | `false` | Show the current power of all panels together; the panels on the battery need `battery_solar` |
| `show_solar_energy` | `false` | Show the solar energy of all panels today in kWh |
| `show_capacity` | `false` | Show the energy stored in all batteries together |
| `show_self_sufficiency` | `false` | Show the share of today's home consumption that did not come from the grid; see [Self-sufficiency](#self-sufficiency) |
| `show_grid_energy` | `false` | Show the energy drawn from the grid today |
| `show_feed_in` | `false` | Show the energy fed into the grid today |
| `show_totals` | `true` | `false` hides the totals at the bottom, so the card shows only the diagram, the charts and the controls |
| `show_runtime` | `false` | Show when the batteries are full or reach their discharge limit; see [Batteries](#batteries) |
| `solar_tap_action`, `battery_tap_action`, `port_tap_action`, `inverter_tap_action`, `home_tap_action`, `grid_tap_action` | empty | What a tap on a box does; see [Tap actions](#tap-actions) |
| `show_chart` | `false` | Show a chart of today; see [Chart](#chart) |
| `chart_battery` | `false` | Also show the power of the batteries in the chart |
| `chart_collapsed` | `false` | The day chart starts folded; click its title to open it |
| `show_week` | `false` | Show the last 7 days; see [Week view](#week-view) |
| `week_days` | `7` | `7` or `30` days, or `12` months, in the bar chart at first; the buttons above it switch |
| `week_collapsed` | `false` | The bar chart starts folded; click its title to open it |
| `charts_foldable` | `true` | `false` turns off folding the charts by clicking their title; in the chart card the default is `false` |
| `charts_foldable` | `true` | `false` turns off folding the charts by clicking their title; in the chart card the default is `false` |
| `week_output` | `false` | Also show the inverter output in the bar chart, from the daily or monthly change of `energy_year` |
| `compact_header` | `false` | Title, current solar power and status in one line, with a smaller title |
| `show_warnings` | `true` | Mark devices that need attention with a red border; see [Warnings](#warnings) |
| `stale_minutes` | `0` | Also warn when no sensor of a device has reported for this many minutes; `0` turns it off |
| `battery_size` | `2` | Capacity of each battery in kWh, used for the total of all batteries without a capacity of their own |
| `battery_capacity_1` … `_4` | empty | Capacity of each battery at the solar inputs in kWh |
| `port_capacity_main`, `port_capacity_extra` | empty | Capacity of the main unit and the extra battery at the battery port in kWh |
| `min_flow` | `5` | Flows below this many watts are treated as standby |
| `animation` | `normal` | Speed of the moving dots: `slow`, `normal`, `fast` or `off` (the dots stand still) |
| `animation_full_power` | `1000` | Watts at which the dots move fastest; smaller flows move slower |

The total of all batteries weights each level by its capacity. If a battery only has a total level, its capacity is that of all its units: for example `battery_capacity_1` and `battery_capacity_2` for 2× Noah.

Up to version 1.24.0 the options of the battery at the solar inputs started with `noah_` (`noah_battery` is now `battery_model`, `picture_noah` is `picture_battery`, and the input value `noah` is `battery`). Up to version 1.25.0 the options of the battery at the battery port started with `delta_` (`delta_battery` is now `port_model`, `picture_delta` is `picture_port`). The old names still work; the editor saves the new ones. Up to version 2.16.1 the inverter options started with `ps_` (`picture_powerstream` is now `picture_inverter`). These old names no longer work: rename them to `inverter_…` in your YAML, or enter the sensors again in the editor. Up to version 2.19.0 `plug_power` was called `shelly_power`; rename it too, because the old name no longer works.

### Panels and solar inputs

Set how many panels you have and what is connected to the two solar inputs of the PowerStream:

| Option | Default | Meaning |
| --- | --- | --- |
| `solar_1_source` | `panels` | Connected to solar input 1: `panels`, `battery` or `none` |
| `solar_1_panels` | `1` | Number of panels on solar input 1, used with `panels` |
| `solar_2_source` | `battery` | Connected to solar input 2: `panels`, `battery` or `none` |
| `solar_2_panels` | `1` | Number of panels on solar input 2, used with `panels` |
| `battery_panels` | `3` | Number of panels on the battery at the solar inputs; `0` hides them |
| `port_panels` | `2` | Number of panels on the Delta 2 Max; `0` hides them |

Both inputs can be connected to the same battery. The card then draws two lines, each with its own power:

```yaml
solar_1_source: battery
solar_2_source: battery
battery_panels: 4
```

If no input is set to `battery`, the battery at the solar inputs is hidden and left out of all totals. The Delta 2 Max is always on the battery port; `port_model: none` removes it and its panels.

Point at a box of panels to see the voltage, current and temperature of its solar inputs, for example **Solar input 1: 312 W · 38.2 V · 8.17 A · 31 °C**. Set the sensors you have; any of them may be left out, and a current in mA is shown in A:

```yaml
inverter_solar_1_volts: sensor.power_stream_solar_1_op_potential
inverter_solar_1_amps: sensor.power_stream_solar_1_current
inverter_solar_1_temperature: sensor.power_stream_solar_1_temperature
port_solar_1_volts: sensor.delta_2_max_solar_1_in_volts
port_solar_1_amps: sensor.delta_2_max_solar_1_in_amps
```

The same goes for `inverter_solar_2_…` and `port_solar_2_…`. The PowerStream inputs show them only while panels are connected to them, not a battery.

### Inverter

Choose another inverter if you do not have a PowerStream:

| `inverter` | Inverter |
| --- | --- |
| `powerstream` | EcoFlow PowerStream (default) |
| `ez1` | APsystems EZ1-M |
| `hoymiles` | Hoymiles HMS-800W-2T |
| `deye` | Deye SUN-M80G4 |
| `growatt_neo` | Growatt NEO 800M-X |
| `tsun` | TSUN TSOL-MS800 |
| `generic_inverter` | Any other inverter |
| `integrated` | Built into the battery: no inverter box, the line runs from the battery straight to home. All panels are on the battery (`battery_panels`) and nothing is on the battery port. The power to home comes from `inverter_output` or `plug_power` |

`inverter_name` sets your own name. For any inverter except the PowerStream, the `inverter_…` sensors are empty, so set the ones you have:

```yaml
inverter: ez1
port_model: none # the EZ1-M has no battery port
inverter_solar_1: sensor.YOUR_INPUT_1_POWER
inverter_solar_2: sensor.YOUR_INPUT_2_POWER
inverter_output: sensor.YOUR_TOTAL_POWER
inverter_load: number.YOUR_MAXIMUM_OUTPUT_POWER # optional
```

The slider needs `inverter_load` and the priority selector needs `inverter_mode`.

### Batteries

Choose the picture and name of each battery:

```yaml
battery_model: generic # battery at the solar inputs
battery_name: My battery # optional
port_model: delta # battery at the battery port
```

| `battery_model`, `port_model` | Battery |
| --- | --- |
| `noah_1` | 1× Growatt Noah 2000 |
| `noah` | 2× Growatt Noah 2000 (default for `battery_model`) |
| `noah_3` | 3× Growatt Noah 2000 |
| `delta` | EcoFlow Delta 2 Max (default for `port_model`) |
| `zendure` | Zendure SolarFlow 2000 |
| `anker` | Anker SOLIX Solarbank |
| `b2500` | Marstek B2500 |
| `venus` | Marstek Venus |
| `stream` | EcoFlow Stream Ultra |
| `stream_5000` | EcoFlow Stream 5000 (inverter built in) |
| `zendure_2400` | Zendure SolarFlow 2400 Pro (inverter built in) |
| `delta_pro` | EcoFlow Delta Pro |
| `rack` | Rack battery (LiFePO4) |
| `generic` | Any other battery |
| `none` | No battery at the battery port (only for `port_model`) |

The choice changes only the picture and the name. For another battery, also set its sensors in the `battery_…` or `port_…` options. The picture is only shown with `show_pictures: true`.

`show_runtime: true` shows how long a battery takes until it is full or until it reaches its discharge limit, for example **730 W · Full in 1 h 25 min** or **300 W · 3 h 20 min left**. A battery that reports this time itself, like the Delta 2 Max with `port_charge_time` and `port_discharge_time`, keeps its own time. For the others the card calculates it from the level, the capacity (`battery_capacity_…`, `port_capacity_…` or `battery_size`), the discharge limit and the charge or discharge power. The battery at the solar inputs needs `battery_charge` and `battery_discharge`, the one at the battery port `port_in` and `port_out`.

Some batteries, such as the Growatt Noah 2000, heat themselves in the cold. Set `battery_heating` (or `port_heating`) to the binary sensor that is on while it heats, for example `binary_sensor.SERIAL_heating`. While it heats, the line below the level shows **Heating** instead of charging or discharging, and heat waves rise over the picture of the battery.

### Widescreen

![The widescreen layout, with sample data](images/screenshot-wide.png)

1. Edit the dashboard, edit the section, and set its width to 2 columns.
2. Turn on **Widescreen layout** in the card, or set `widescreen: true`.
3. If you changed the card's size before, set it to full width in the card's **Layout** tab.

The card needs at least 640 pixels for this layout. On phones and in normal sections it shows the normal layout, also in the small preview of the card editor.

### Power consumers

You can add up to 15 consumers, such as an electric car or a fridge, with a line from your home. A consumer is used as soon as you choose its power sensor:

```yaml
consumer_power: sensor.YOUR_WALLBOX_POWER
consumer_picture: car
consumer_name: My car # optional
consumer_2_power: sensor.YOUR_HEAT_PUMP_POWER
consumer_2_picture: heat_pump
```

The others follow the same pattern, from `consumer_3_…` to `consumer_15_…`.

The card shows the combined power of all consumers and the three that use the most at the moment. Click one to open its history, or point at the box to see the list of all consumers. Consumers without a value are left out of the total.

![All consumer pictures in the light and dark theme](images/consumers.png)

| `consumer_picture` | Picture |
| --- | --- |
| `car` | Electric car |
| `wallbox` | Wallbox |
| `e_bike` | E-bike |
| `heating` | Heating |
| `heat_pump` | Heat pump |
| `boiler` | Water heater |
| `air_conditioner` | Air conditioner |
| `washing_machine` | Washing machine |
| `dryer` | Dryer |
| `dishwasher` | Dishwasher |
| `oven` | Oven |
| `coffee_machine` | Coffee machine |
| `freezer` | Chest freezer |
| `fridge` | Fridge |
| `sauna` | Sauna |
| `pool_pump` | Pool pump |
| `aquarium` | Aquarium |
| `tv` | TV |
| `printer_3d` | 3D printer, open frame |
| `prusa_core_one` | Prusa CORE One+, enclosed 3D printer |
| `network_switch` | Network switch |
| `router` | Router |
| `pc` | PC |
| `server` | Server or NAS |
| `light` | Light bulb |
| `lamp` | Floor lamp |
| `other` | Plug, for anything else (default) |

The picture is only shown with `show_pictures: true`. Consumers are treated as part of the home consumption, so their power is not added to it.

In the normal layout the consumers stand below Home: the ones that use the most, three in a row. `top_consumers` sets how many, from 1 to 9 (default 3). `consumers_right: true` puts them to the right of Home instead, as a list of the top 3. That fits best when nothing is connected to the battery port. In the widescreen layout they stand above Home, and `top_consumers` counts there too, up to 6: the first three in a column, the fourth to sixth in a second column to their right.

The consumers are sorted by their power, the largest first. `consumers_fixed_order: true` keeps them in the order you set them up, so they do not move around. `consumers_idle_below: 10` leaves out consumers that use less than 10 W, so the busy ones move up and the box gets smaller; they still count in the total and in the list you see when you point at the box. One consumer always stays, and a sensor without a value stays visible.

`show_consumer_share: true` adds a thin bar under each consumer with its share of the home consumption; the list you see when you point at the box shows the percentages.

#### Untracked consumption

`show_untracked: true` adds one more consumer for everything your consumers do not cover. It is the home consumption minus the power of all consumers. The total under **Consumers** is then left out, because it would equal the home consumption. Change its name with `untracked_name`.

`untracked_in_header: true` shows the untracked consumption in the head of **Consumers**, where their total would be, as a house with a question mark and its value instead of as a consumer in the list. Pointing at the box shows its name. In widescreen the box grows a little for it. With `consumers_right: true` the narrow list has no room for it, so it stays in the list there.

It needs at least one consumer. It has no history to open, because the card calculates it.

### Pictures

`show_pictures: true` shows simple drawings of the solar panels, each device, the grid and your home. The drawings are part of the card, so there are no files to copy.

To use your own picture of a device instead, copy it to `/config/www/` and enter its address. Each one is optional:

```yaml
picture_battery: /local/noah.png
picture_port: /local/delta.png
picture_inverter: /local/powerstream.png
```

PNG files with a transparent background look best. A picture that cannot be loaded is left out.

### Colours

The card uses the colours of your theme, and light green for the home. To choose your own, pick them in the editor under **Display → Colours**, or set a CSS colour or `[red, green, blue]`:

```yaml
solar_color: "#ffb300"
battery_color: [77, 182, 172]
home_color: dodgerblue
```

| Option | Used for | Theme colour without it |
| --- | --- | --- |
| `solar_color` | Lines from the panels | `--energy-solar-color` |
| `battery_color` | Lines from the batteries and the battery bars | `--energy-battery-out-color` |
| `home_color` | Lines to the home and the consumers, the slider | light green `#7cb342` |
| `grid_color` | Line from the grid | `--energy-grid-consumption-color` |
| `export_color` | Line to the grid when you export | `--energy-grid-return-color` |
| `warning_color` | Warnings and batteries at their discharge limit | `--error-color` |

### Warnings

The status at the top lists every device that needs attention, for example "Delta 2 Max empty", and its box gets a red border:

| Status | When |
| --- | --- |
| offline | Its status entity (`inverter_status`, `port_status` or `battery_status`) is not online |
| empty | One of its battery levels is at or below the discharge limit: `inverter_min_level` for the battery at the battery port, `battery_min_level` for the battery at the solar inputs |
| no new data | Only with `stale_minutes`: none of its sensors has reported for that long. The grid meter counts as a device too |

`show_warnings: false` turns off the red borders, "empty" and "no new data"; devices that are offline are still listed.

The card only sees a new report when a value changes. A solar input that stays at 0 W all night therefore looks as if it sent nothing, so choose `stale_minutes` longer than your sensors keep the same value.

### Self-sufficiency

`show_self_sufficiency: true` shows the share of today's home consumption that did not come from the grid. It needs `grid_power` and the inverter output (`plug_power`, otherwise `inverter_output`). Like the solar energy, it is calculated from the 5-minute averages since midnight:

- home consumption = inverter output + drawn from the grid − exported, or the sensor `home_power`
- self-sufficiency = (inverter output − exported) ÷ home consumption

`show_grid_energy: true` and `show_feed_in: true` show the energy drawn from and fed into the grid today, from the same averages of `grid_power`.

If your grid meter also counts the energy itself, set `grid_energy_in` (drawn from the grid, for example `sensor.power_total_in`) and `grid_energy_out` (fed into the grid, for example `sensor.power_total_out`). These are meters in kWh with `state_class: total_increasing`. The card then takes today's energy from them, the reading now minus the reading at midnight, instead of adding up `grid_power`, which is more precise. Self-sufficiency and the bars of the week view use them too. Until a meter has a reading from midnight, the calculated value stands in.

With four totals, the normal layout puts them in two rows of two and the short view gives them a row of their own. With five or six, they stand in rows of three. The widescreen layout shows up to 8 values in one row, together with today, this month and this year; with six totals they get a row of their own.

### Chart

`show_chart: true` shows the power since midnight: solar (all panels together), the inverter output (dashed, from `plug_power`, otherwise `inverter_output`), home consumption and the grid, below zero while you export. It uses the 5-minute averages that Home Assistant records, so it needs power sensors with a `state_class` and is updated every 5 minutes. A line whose sensors are missing is left out.

Click the title, for example **Power today**, to fold the chart away, and click it again to open it. Point at the chart, or touch it on a phone, to see the values at that time. Below the chart, each name shows its power right now. Click a name to hide its line, and click it again to show it. Use ‹ and › next to the title to go back and forward one day at a time; a past day shows its solar, inverter, home consumption, from-grid and feed-in energy above the chart. Home Assistant keeps the 5-minute values for 10 days by default; older days are drawn from the hourly values. With `grid_energy_in`, `grid_energy_out` or `energy_year`, these totals of a past day come from the meters instead, which is more precise; home consumption is then the inverter energy plus what came from the grid, less what went into it. `charts_foldable: false` turns folding off for both charts, so they always stay open.

`chart_battery: true` adds a line for the batteries: above zero while they supply power, below zero while they charge. It adds up `battery_discharge` minus `battery_charge` and `inverter_battery`, as far as they are set.

### Week view

`show_week: true` shows a bar for each of the last 7 days: solar energy, energy drawn from the grid and feed-in. Point at a day to see its values. It uses the hourly long-term statistics of the panel sensors and of `grid_power`, so today's bar grows once an hour.

`week_output: true` adds a green bar for the energy the inverter delivered, from the daily or monthly change of `energy_year`, for example the yearly energy of the smart plug.

Click the title to fold the bars away, and click it again to open them. The buttons **7 days**, **30 days** and **12 months** above the bars switch between the last week, the last month and the last year with one bar per month; `week_days: 30` or `12` starts with them. The months load once a day. Click a name below the bars to hide them, and click it again to show them. With `show_chart: true`, click a day to see its power in the day chart; click it again, today, or **Back to today** to return. Months cannot be opened in the day chart.

### Chart card

![The chart card in the light and dark theme, with sample data: the day chart with the battery line, the last 7 days and the last 12 months with the inverter bars, and the totals](images/screenshot-charts.png)

The same file adds a second card to the card picker: **Balcony Solar Charts Overengineered**. It shows only the day chart and the bar chart, without the energy flow diagram and without the totals. Its charts cannot be folded unless you set `charts_foldable: true`.

It takes the same options as the main card, but its editor only shows what the charts and totals use: the chart and totals options, the wiring, and the sensors they are drawn from. It does not share its settings with the main card, so enter the sensors in it too. For the default wiring (PowerStream, Delta 2 Max and Noah 2000):

```yaml
type: custom:balcony-solar-charts-overengineered
title: ''
chart_battery: true # the battery line in the day chart
week_output: true # the inverter bars, from energy_year
inverter_solar_1: sensor.power_stream_solar_1_watts
inverter_solar_2: sensor.power_stream_solar_2_watts
inverter_battery: sensor.power_stream_battery_input_watts
inverter_output: sensor.power_stream_inverter_output_watts
plug_power: sensor.YOUR_SHELLY_POWER # optional; used instead of inverter_output
energy_year: sensor.YOUR_SHELLY_ENERGY_YEAR
grid_power: sensor.YOUR_METER_POWER
grid_energy_in: sensor.YOUR_METER_ENERGY_IN # optional; more precise grid energy
grid_energy_out: sensor.YOUR_METER_ENERGY_OUT
battery_solar: sensor.SERIAL_solar_power
battery_charge: sensor.SERIAL_charging_power
battery_discharge: sensor.SERIAL_discharge_power
port_solar_1: sensor.delta_2_max_solar_1_in_power
port_solar_2: sensor.delta_2_max_solar_2_in_power
```

The solar line and bars add up the solar inputs; input 2 carries the Noah, so its panels come from `battery_solar`. The battery line uses `inverter_battery` for the Delta 2 Max and `battery_charge` and `battery_discharge` for the Noah. To add the totals below the charts, as on the right of the picture:

```yaml
show_totals: true
show_solar_total: true
show_solar_energy: true
show_capacity: true
energy_today: sensor.YOUR_SHELLY_ENERGY_TODAY
energy_month: sensor.YOUR_SHELLY_ENERGY_MONTH
battery_level_1: sensor.SERIAL_bat0_soc
battery_level_2: sensor.SERIAL_bat1_soc
port_main_level: sensor.delta_2_max_main_battery_level
port_extra_level: sensor.delta_2_max_slave_1_battery_level
```

### Tap actions

A tap on a box shows the history of its sensor. To make it do something else, set a tap action for the box, as on any dashboard card:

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

The options are `solar_tap_action` (the panels), `battery_tap_action` and `port_tap_action` (the batteries), `inverter_tap_action`, `home_tap_action` and `grid_tap_action`. The actions are `more-info` (with `entity` for another sensor), `navigate`, `url`, `perform-action`, `toggle`, `assist` and `none`. A tap on **Home consumption** only does something with `home_power` or `home_tap_action`. In the editor they are under **Tap actions**.

### Moving dots

The dots on the lines move faster the more power flows, in 8 steps up to `animation_full_power`. Set it to about the largest power you usually see, for example `800` for a single micro-inverter or `2400` for a Stream or SolarFlow 2400 Pro. `animation: slow` or `fast` changes the speed of all lines, `animation: off` keeps the dots in place. If your device is set to reduce motion, the lines are drawn without dots.

### Entities

The visual editor checks the sensors the diagram needs: the solar inputs in use, the battery port if a battery is there, the inverter output (or `plug_power`) and `grid_power`. It lists each one that is not set, does not exist, is not in W or kW, or has no `state_class` while a chart or a total needs its statistics.

| Option | Default |
| --- | --- |
| `inverter_status` | none; the inverter's status is not checked |
| `inverter_solar_1`, `inverter_solar_2` | none; the panels on the solar inputs show "–" |
| `inverter_battery` | none; the line to the battery port shows no power |
| `inverter_output` | none; the power to home shows "–" unless `plug_power` is set |
| `inverter_load` | none; no power slider |
| `inverter_mode` | none; no priority selector |
| `inverter_min_level` | none; no mark at the discharge limit of the battery at the battery port |
| `port_status` | none; its connection is not checked |
| `port_level`, `port_main_level`, `port_extra_level` | none; the level shows "–" and the bars are hidden |
| `port_temperature` | none |
| `port_heating` | none; a binary sensor that is on while the battery heats itself |
| `port_solar_1`, `port_solar_2` | none; its panels show "–" |
| `inverter_solar_1_volts`, `inverter_solar_1_amps`, `inverter_solar_1_temperature` (also `inverter_solar_2_…`), `port_solar_1_volts`, `port_solar_1_amps` (also `port_solar_2_…`) | none; pointing at the panels shows only their power |
| `port_in`, `port_out` | none; charging or discharging is not shown |
| `port_charge_time`, `port_discharge_time` | none; no remaining time |
| `solar_power` | none; **Solar now** is the sum of the solar inputs. With it, **Solar now** shows this sensor and opens its history when clicked; without it, a click opens the sensor of the only solar input, if there is just one |
| `energy_today`, `energy_month`, `energy_year` | none; these totals show "–" |
| `grid_power` | none; the grid and the home consumption show "–" |
| `home_power` | none; the home consumption is `grid_power` plus the inverter output, and a tap on it opens no history |
| `grid_energy_in`, `grid_energy_out` | grid energy today and in the week view is added up from `grid_power` |
| `battery_solar` | none; the panels on the battery show "–" |
| `battery_energy_today` | none; calculated from `battery_solar` if that is set |
| `battery_level` | none; the battery box shows its output power |
| `battery_level_1` … `battery_level_4` | none; the bar of each battery without a sensor is hidden |
| `battery_min_level` | none; no mark at the discharge limit |
| `battery_temperature` | none |
| `battery_heating` | none; a binary sensor that is on while the battery heats itself, such as `binary_sensor.SERIAL_heating` of the Noah |
| `battery_charge`, `battery_discharge` | none |
| `battery_status` | none; the battery's connection is not checked |
| `battery_health`, `port_health` | none; state of health in %, shown after the activity in the battery box |
| `battery_cycles`, `port_cycles` | none; charge cycles, shown if there is no state of health |
| `plug_power` | none; the PowerStream output comes from `inverter_output` |

`inverter_battery` must be positive when the Delta 2 Max feeds the PowerStream and negative when it is being charged.

`grid_power` must be positive when you draw power from the grid and negative when you export it. While you export, the line between Home and the grid runs towards the grid in the feed-in colour.

### Home consumption

Without a sensor, the card adds `grid_power` and the inverter output. A calculated value has no history in Home Assistant, so there is nothing to open. Set `home_power` to a power sensor of your home consumption (W or kW), and the box shows that sensor and opens its history. **Untracked**, the consumers' shares, self-sufficiency and the day chart use it too. For times before the sensor existed, the chart shows the calculated value.

If you have no such sensor, this one in `configuration.yaml` calculates the same value as the card and records it:

```yaml
template:
  - sensor:
      - name: Home consumption
        unique_id: balcony_home_consumption
        unit_of_measurement: W
        device_class: power
        state_class: measurement
        state: "{{ states('sensor.YOUR_GRID_METER_POWER') | float + states('sensor.YOUR_SHELLY_POWER') | float | abs }}"
        availability: "{{ has_value('sensor.YOUR_GRID_METER_POWER') and has_value('sensor.YOUR_SHELLY_POWER') }}"
```

Without a smart plug, use the sensor of `inverter_output` in place of `sensor.YOUR_SHELLY_POWER`. Both sensors must report in W.

### How solar energy today is calculated

The card adds up the 5-minute power averages that Home Assistant has recorded since midnight, so you need no extra helpers. The value is updated every 5 minutes.

This works for power sensors with a `state_class`, which the recorder must not exclude. If one of the sensors has none, the card shows a dash (–).

## Version

What changed in each version is in [CHANGELOG.md](CHANGELOG.md).

The version is shown at the bottom of the card's visual editor and in the browser console.

To publish a new version, change `VERSION` in `balcony-solar-card-overengineered.js`, upload the file, and create a GitHub release with the same number, for example `v2.0.0`. HACS then offers it as an update.

## License

[MIT](LICENSE)

# Changelog

All notable changes to the Balcony Solar Card Overengineered, called EcoFlow PowerStream Card up to version 1.30.0. Each version has a GitHub release with the same number, for example `v1.29.0`.

## 2.22.0

- New: `home_power`, an optional sensor of the home consumption (in the editor under **Grid**). With it, a tap on Home consumption opens its history, and the untracked consumption, self-sufficiency and the day chart use it instead of the calculated value. The README has a template sensor for those who have none yet.

## 2.21.1

- Fixed: without a battery at the solar inputs, the grey line of the missing battery covered the moving dots between the panels on solar input 2 and the inverter.
- New pictures in the README, also for the regular PowerStream setup and of all consumer drawings.

## 2.21.0

- New: 13 more pictures for consumers: `light`, `lamp`, `wallbox`, `e_bike`, `dishwasher`, `oven`, `coffee_machine`, `freezer`, `sauna`, `pool_pump`, `aquarium`, `tv` and `server` (also for a NAS).

## 2.20.0

- Changed: the visual editor has three tabs, Devices, Display and Behaviour. The groups and their options are the same as before. The editor of the chart card has the first two.
- Changed: the group "Shelly plug" in the editor is now called "Smart plug (e.g. Shelly Plug)", and its option `shelly_power` is now `plug_power`. The old name is no longer read: rename it in your YAML, or enter the sensor again in the editor.

## 2.19.0

- New: `battery_heating` and `port_heating`, a binary sensor that is on while a battery heats itself (such as the Growatt Noah). While it heats, the battery shows "Heating" in place of charging or discharging, and heat waves rise over its picture.

## 2.18.2

- New: a second card in the card picker, **Balcony Solar Charts Overengineered** (`custom:balcony-solar-charts-overengineered`), from the same file. It shows only the day chart and the bar chart, and its editor only the options the charts use.
- New: `charts_foldable: false` turns off folding the charts by clicking their title. In the chart card it is off by default.
- Fixed: since 2.17.0, the card lost all `inverter_…` sensors when Home Assistant was set to a language other than English, so the inverter showed "–".

## 2.17.0

- Changed: the inverter options are now called `inverter_…` instead of `ps_…` (for example `inverter_output`, `inverter_solar_1`, `inverter_load`), and `picture_powerstream` is now `picture_inverter`. The old names are no longer read: rename them in your YAML, or enter the sensors again in the editor.

## 2.16.1

- Fixed: `show_totals: false` did not hide the totals in the widescreen layout.

## 2.16.0

- New: a past day in the day chart takes its inverter, from-grid, feed-in and home consumption energy from the meters (`energy_year`, `grid_energy_in`, `grid_energy_out`) where they are set.
- New: `consumers_fixed_order: true` keeps the consumers in the order they are set up instead of sorting them by power.
- New: `consumers_idle_below` hides consumers that use less than this many watts; they still count in the total.
- New: pointing at a box of panels shows the voltage, current and temperature of its solar inputs, from the optional `ps_solar_1_volts`, `ps_solar_1_amps`, `ps_solar_1_temperature`, `port_solar_1_volts`, `port_solar_1_amps` and their input 2 counterparts; a current in mA is shown in A.

## 2.15.0

- New: the day chart shows the inverter output as a dashed green line, from `shelly_power` or `ps_output`; a past day also shows its inverter energy.
- New: `week_output: true` adds the inverter output to the bar chart, from the daily or monthly change of `energy_year` (for example the yearly energy of the Shelly plug).

## 2.14.0

- New: `grid_energy_in` and `grid_energy_out`, the energy meters of the grid (for example `Power_total_in` and `Power_total_out`). With them the energy drawn from and fed into the grid today, self-sufficiency and the bars of the week view come from the meters instead of being added up from `grid_power`, which is more precise.

## 2.13.0

- New: **12 months** in the bar chart, one bar per month of the last year; `week_days: 12` starts with it.
- New: `show_totals: false` hides the totals at the bottom.
- New: `show_runtime: true` shows when the batteries are full or reach their discharge limit. Batteries that report it keep their own time; for the others the card calculates it from level, capacity and power.
- New: tap actions for the boxes of the diagram: `solar_tap_action`, `battery_tap_action`, `port_tap_action`, `inverter_tap_action`, `home_tap_action` and `grid_tap_action`, with the usual actions of Home Assistant dashboards.
- Changed: on narrow cards the head of the bar chart wraps cleanly instead of breaking the buttons.

## 2.12.0

- New: `untracked_in_header: true` shows the untracked consumption in the head of **Consumers**, where their total would be, as a house with a question mark and its value instead of as a consumer in the list. With `consumers_right: true` it stays in the list, as the narrow list has no room for it.
- New: `top_consumers` now counts in widescreen too, up to 6. The fourth to sixth consumer stand in a second column to the right of the first three. Before, widescreen always showed 3.
- Fixed: names of consumers are now shortened to the room they have, so a long name such as "Waschmaschine EG" no longer runs over the edge of the box.

## 2.11.0

- New: `show_diagram: false` hides the energy flow diagram, so the card shows only the charts, the totals and the controls. In the editor it is under Layout.

## 2.10.0

- New: click the title of a chart, for example **Power today** or **Last 7 days**, to fold it away; click it again to open it. `chart_collapsed: true` and `week_collapsed: true` start with the chart folded.
- Fixed: the German README had lost the first sentences of the chart section in 2.8.0.

## 2.9.0

- New: `solar_power`, an optional sensor for **Solar now**. With it, the total, the compact header and the chart legend show this sensor, and clicking **Solar now** opens its history. Without it, the card adds up the solar inputs as before, and a click opens the sensor of the only solar input if there is just one.

## 2.8.0

- New: ‹ and › next to the title of the day chart go back and forward one day at a time. Days older than the 5-minute values Home Assistant keeps (10 days by default) are drawn from the hourly values.
- New: a past day shows its solar, home consumption, from-grid and feed-in energy above the day chart.
- New: the buttons **7 days** and **30 days** above the bar chart switch between the last week and the last month. `week_days: 30` starts with the month.

## 2.7.0

- New: click a day in the week chart to see its power in the day chart. Click it again, today, or **Back to today** to return.
- New: click a name below the week chart to hide its bars; the scale fits the bars that are left.
- New: the visual editor warns about sensors the diagram needs that are not set, do not exist, are not in W or kW, or have no `state_class` while a chart or total needs it.

## 2.6.1

- With `show_untracked: true`, the box **Consumers** no longer shows a total: it always equalled the home consumption.

## 2.6.0

- New: click a name below the day chart to hide its line, and click again to show it. The scale fits the lines that are left. Works with the keyboard too (Enter or Space).

## 2.5.0

- The day chart looks like the power chart of Home Assistant: a scale in kW with grid lines, every 4 hours on the time axis, shaded areas under all lines, a dashed cursor with dots on the lines, a tip with one line per value, and the power right now next to each name below the chart.

## 2.4.1

- Changed: the home and its consumers are light green (`#7cb342`) instead of the theme's primary colour, so they no longer look like the grid. `home_color` still sets any colour, for example `home_color: var(--primary-color)` for the old look.

## 2.4.0

- New: the card and the visual editor in French, Dutch and Italian. The language of your Home Assistant profile decides; other languages still show English.

## 2.3.0

- New: `short_view_below` switches to the short view while the card is narrower than the given width, for example on phones.
- Fixed: the card reported version 2.2.0 in release 2.2.1.

## 2.2.1

- Removed `ecoflow-powerstream-card.js`, which only loaded the new file. A dashboard resource must point to `balcony-solar-card-overengineered.js`; the card type `custom:ecoflow-powerstream-card` still works.
- Removed `preview.html` from the repository.
- The HACS check is skipped while the repository is private.

## 2.2.0

- The visual editor groups the general options into sections: Layout, Totals at the bottom, Charts, Controls, Warnings, and Lines and moving dots. The capacity of each battery moved to Batteries.
- No option changed; existing configurations stay as they are.

## 2.1.0

- New: `animation` sets the speed of the moving dots (`slow`, `normal`, `fast`) or keeps them in place (`off`).
- New: `animation_full_power` sets the power at which the dots move fastest. The speed now grows in 8 steps up to 1000 W by default, instead of 5 steps up to 400 W.
- New screenshots with the new name and the features of 1.30.0.
- GitHub checks that the card can be installed with HACS.

## 2.0.0

- Renamed to **Balcony Solar Card Overengineered**: card type `custom:balcony-solar-card-overengineered`, file `balcony-solar-card-overengineered.js`.
- `custom:ecoflow-powerstream-card` and all options still work. `ecoflow-powerstream-card.js` only loads the new file, so an old resource keeps working.
- Changed: the default title is `Solar` instead of `PowerStream Solar`.
- Two copies of the card loaded at the same time no longer stop each other.

## 1.30.0

- New: point at the chart, or touch it, to see the values at that time.
- New: `chart_battery` adds the power of the batteries to the chart.
- New: `show_week` shows solar energy, energy from the grid and feed-in of the last 7 days as bars.
- New: `battery_health`, `battery_cycles`, `port_health` and `port_cycles` show the state of health or charge cycles in the battery boxes.
- New: `compact_header` puts the title, the current solar power and the status in one line.
- New: `show_consumer_share` adds a bar under each consumer with its share of the home consumption.
- The activity line of a battery is squeezed to fit its box.

## 1.29.1

- Widescreen: up to 8 values in one row again, and every value gets the same width. Only with six totals do they get a row of their own.

## 1.29.0

- New: `show_chart` shows a chart of solar, home consumption and grid power since midnight.
- New: `show_grid_energy` shows the energy drawn from the grid today, `show_feed_in` the energy fed into the grid today.
- New: the visual editor shows the current wiring at the top, for example "3 panels → 2× Noah 2000".
- With more than four totals, they stand in rows of three; in the widescreen layout they get a row of their own.
- New: this changelog.

## 1.28.0

- New: when you export, the line between Home and the grid runs towards the grid in its own colour.
- New: warnings. A device that is offline, a battery at its discharge limit and, with `stale_minutes`, a device without new data get a red border and are named in the status. `show_warnings: false` turns them off.
- New: `show_self_sufficiency` shows the share of today's home consumption that did not come from the grid.
- New: your own colours with `solar_color`, `battery_color`, `home_color`, `grid_color`, `export_color` and `warning_color`.
- New: example configurations and new screenshots in the README.
- Fixed: since 1.27.0 the editor offered only sensors for `ps_load`, `ps_mode` and `ps_min_level`.
- Fixed: harmless errors in the browser console with fewer than three consumers.

## 1.27.0

- Changed: the card has no default entities any more. Add the sensors of your PowerStream, battery, Shelly plug and grid meter to the configuration; the README lists the usual names.

## 1.26.0

- Renamed: the options of the battery at the battery port start with `port_` instead of `delta_` (`delta_battery` is now `port_model`, `picture_delta` is `picture_port`). The old names still work.

## 1.25.0

- Renamed: the options of the battery at the solar inputs start with `battery_` instead of `noah_` (`noah_battery` is now `battery_model`, `picture_noah` is `picture_battery`, the input value `noah` is `battery`). The old names still work.

## 1.24.0

- Widescreen layout for a battery with a built-in inverter without the empty space.

## 1.23.0

- New: `inverter: integrated` for batteries with a built-in inverter, with the EcoFlow Stream 5000 and the Zendure SolarFlow 2400 Pro.

## 1.16.0 – 1.22.0

- New: `short_view`, a normal layout with less height: small pictures, panels to the left of their values, battery bars beside the battery when nothing is on the battery port, the consumers to the right of Home lower down, and the totals in one row.
- New (1.19.0): `totals_rows` puts the totals in one or two rows.
## 1.15.0

- The solar input value for a battery is called "Battery only"; the device names are no longer part of the section labels.

## 1.14.0

- New: `consumers_right` shows the consumers to the right of Home; `top_consumers` shows 1 to 9 consumers below Home.

## 1.13.0

- New: a fourth battery at the solar inputs (`battery_level_4`).

## 1.12.0

- New: a capacity for each single battery.

## 1.11.0

- New: more batteries (1× and 3× Noah, Anker, Marstek B2500 and Venus, EcoFlow Stream, Delta Pro, rack battery, Zendure, other battery) and inverters (Hoymiles, Deye, Growatt NEO, TSUN, APsystems EZ1-M, other inverter).
- New: a third battery at the solar inputs.

## 1.10.0 and earlier

- The energy flow of the PowerStream with Delta 2 Max and Noah 2000, with Shelly plug, grid meter and home consumption.
- Visual editor, HACS support, English and German, Home Assistant's number format.
- Optional power slider, priority selector, total solar power, solar energy today and total battery capacity.
- Configurable panels and solar inputs, pictures of the devices, grid and home, widescreen layout.
- Up to 15 power consumers with pictures and untracked consumption.

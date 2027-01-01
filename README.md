# ha-dashboard-analytics

<!-- ha-marketplace:exclude-start -->
[![Marketplace](https://img.shields.io/badge/Marketplace-Custom-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![HACS Validation](https://github.com/juju35/ha-dashboard-analytics/actions/workflows/hacs.yml/badge.svg)](https://github.com/juju35/ha-dashboard-analytics/actions/workflows/hacs.yml)
[![Validate](https://github.com/juju35/ha-dashboard-analytics/actions/workflows/validate.yml/badge.svg)](https://github.com/juju35/ha-dashboard-analytics/actions/workflows/validate.yml)
[![Lint](https://github.com/juju35/ha-dashboard-analytics/actions/workflows/lint.yml/badge.svg)](https://github.com/juju35/ha-dashboard-analytics/actions/workflows/lint.yml)
[![Release](https://img.shields.io/github/v/release/juju35/ha-dashboard-analytics)](https://github.com/juju35/ha-dashboard-analytics/releases/latest)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://github.com/juju35/ha-dashboard-analytics/blob/main/LICENSE)
[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/julienstep9)
<!-- ha-marketplace:exclude-end -->

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/custom_components/dashboard_analytics/brand/icon.png" alt="Dashboard Analytics" width="120"></p>

<p align="center"><a href="https://buymeacoffee.com/julienstep9">Buy me a coffee</a> · <a href="https://github.com/juju35/ha-dashboard-analytics">Star on GitHub</a></p>

See which dashboard views and explicitly tracked controls get used, with local aggregate reports.

<!-- ha-marketplace:exclude-start -->
## Installation

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-dashboard-analytics&category=integration)

After the first release, open **Settings → Marketplace → Custom repositories** and add `https://github.com/juju35/ha-dashboard-analytics` as **integration**. Install **Dashboard Analytics** and restart Home Assistant.

### Manual installation

Extract the **dashboard_analytics.zip** release into `config/custom_components/dashboard_analytics/` and restart. For a source checkout, run `python3 scripts/build.py` from the repository root before copying `custom_components/dashboard_analytics/`.

<!-- ha-marketplace:exclude-end -->

## Configuration

[Read the user guide](docs/content/index.md) · [Published manual after release](https://juju35.github.io/ha-dashboard-analytics/)

Add Dashboard Analytics in **Settings → Devices & services**. Open the administrator sidebar panel. Collection is **off by default**. Tell dashboard users before enabling it. In Settings enter up to 20 dashboard paths without slashes, e.g. `lovelace, dashboard-home`. Choose 1, 7 or 30 days of retention, enable collection and save. Reload existing dashboard tabs after installation.

## Panel

- Overview shows visits and interactions today or over seven or thirty calendar days.
- Dashboards ranks the selected dashboards and their views.
- Interactions ranks explicitly labelled controls.
- Activity groups clicks by weekday and two-hour slot in Home Assistant local time.
- Settings controls collection, retention, header size, header visibility and deletion.

## Dashboard

Administrators can add a full or compact overview in the visual editor. The title, illustration and theme are editable. Set `zoom: false` on the mini card to disable expansion.

```yaml
type: custom:dashboard-analytics-card
title: Dashboard usage
illustration: true
illustration_theme: auto
```

Use `custom:dashboard-analytics-mini-card` for the compact view. For explicit control tracking wrap a **single** control with this YAML-only card. Keep labels generic. The label is limited to 48 letters, digits, spaces, dots, underscores or hyphens.

```yaml
type: custom:dashboard-analytics-tracked-card
label: Desk lamp
card:
  type: tile
  entity: light.desk
```

## How it works

The browser observes visible Lovelace route changes on enabled dashboards. It ignores query strings and fragments. Use simple dashboard and view paths containing letters, digits, underscores or hyphens. The dashboard root maps to view 0. Reloads count as new visits. Edit mode, embedded browsers, custom routers and cards that do not emit a click can affect coverage.

Only trusted click events on wrapped cards count. A click records an attempt, including more-info interactions. A device state change, automation or voice command alone adds nothing. No automatic inventory of unused controls is inferred.

Counts are batched for up to five seconds. The browser indicator pauses this tab. The server validates dashboard scope and rejects stale batches after clearing or reconfiguration. Reports and settings require administrator rights. Clients can report counts, so the results are indicative. No third-party analytics, raw URLs, text input, service payloads or user identifiers are stored. Use non-sensitive view names and labels. Storage is limited to 256 groups per hour and 30,000 overall. Additional groups can be dropped. A browser closing abruptly or a connection loss can discard pending data.

## Screenshots

Examples with fictional data.

| Light | Dark |
|---|---|
| ![card](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/card.png) | ![card dark](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/card-dark.png) |
| ![mini](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/mini.png) | ![mini dark](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/mini-dark.png) |
| ![panel](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/panel.png) | ![panel dark](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/panel-dark.png) |
| ![dashboards](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/dashboards.png) | ![dashboards dark](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/dashboards-dark.png) |
| ![controls](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/controls.png) | ![controls dark](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/controls-dark.png) |
| ![activity](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/activity.png) | ![activity dark](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/activity-dark.png) |
| ![settings](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/settings.png) | ![settings dark](https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/settings-dark.png) |

## Configuration options

| Option | Available in |
|---|---|
| `title`, `illustration`, `illustration_theme` | Both visual editor and YAML |
| `zoom` on the mini card | Both visual editor and YAML |
| `label` and nested `card` in the tracker | YAML only |

## Development

Use Python 3.14 and install `requirements_test.txt`. Run `python scripts/build.py` after modifying the card in `src/`. The generated JavaScript is ignored by Git and assembled again for releases. Run `pytest`, `node --test test/*.test.mjs`, `pre-commit run -a` and `python scripts/check_screenshots.py`. The screenshot workflow uses mock data.

For temporary debug logging add this to configuration.yaml and remove it after testing.

```yaml
logger:
  logs:
    custom_components.dashboard_analytics: debug
```

[Report an issue](https://github.com/juju35/ha-dashboard-analytics/issues) · [Discussions](https://github.com/juju35/homeassistant-projects/discussions)

## Translations

Home Assistant loads translations for setup and dashboard controls in 22 languages. Published names and source data retain their original wording.

| Language | Code |
|---|---|
| Français | `fr` |
| English | `en` |
| Deutsch | `de` |
| Español | `es` |
| Italiano | `it` |
| Nederlands | `nl` |
| Português (Portugal) | `pt` |
| Polski | `pl` |
| Serbian (Cyrillic) | `sr` |
| Serbian (Latin) | `sr-Latn` |
| Romanian | `ro` |
| Danish | `da` |
| Swedish | `sv` |
| Bulgarian | `bg` |
| Russian | `ru` |
| Ukrainian | `uk` |
| Hungarian | `hu` |
| Slovak | `sk` |
| Czech | `cs` |
| Slovenian | `sl` |
| Latvian | `lv` |
| Greek | `el` |

Contributions for additional languages are welcome!

## License

[MIT](https://github.com/juju35/ha-dashboard-analytics/blob/main/LICENSE)

## Support

If you find this project useful, you can support its development:

<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="50"></a>

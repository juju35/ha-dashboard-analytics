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

<p align="center">💛 <b>Free and open source.</b> Support my work with a coffee or a <a href="https://github.com/juju35/ha-dashboard-analytics">star on GitHub ⭐</a><br>
<a href="https://buymeacoffee.com/julienstep9"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me a Coffee" height="36"></a></p>

See which dashboard views and explicitly tracked controls get used, with local aggregate reports.

[Read the user guide](https://juju35.github.io/ha-dashboard-analytics/)

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-dashboard-analytics&category=integration)

| Card type | Purpose |
|---|---|
| `custom:dashboard-analytics-card` | Compare views and clicks over a selected period |
| `custom:dashboard-analytics-mini-card` | Show visits at a glance and expand the report |
| `custom:dashboard-analytics-tracked-card` | Count clicks on one wrapped control with a non-personal label |

<p align="center"><img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/card.png" width="300" alt="card"><img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/mini.png" width="300" alt="mini"></p>

## Features

### Card

Compare views and clicks over a selected period.

### Mini card

Show visits at a glance and expand the report.

### Tracked card

Count clicks on one wrapped control with a non-personal label.

### Overview

The Overview tab shows visits and interactions today or over seven or thirty calendar days.

### Dashboards

The Dashboards tab ranks the selected dashboards and their views.

### Interactions

The Interactions tab ranks explicitly labelled controls.

### Activity

The Activity tab groups clicks by weekday and two-hour slot in Home Assistant local time.

### Settings

The Settings tab controls collection, retention, header size, header visibility and deletion.

## Prerequisites

Home Assistant 2025.8.0 or later. Administrator access is required for reports and settings. Inform users before enabling collection.

<!-- ha-marketplace:exclude-start -->
## Installation

### Via the Marketplace (recommended)

Click the button below to add the repository directly.

[![Add to the Marketplace](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/marketplace_repository/?owner=juju35&repository=ha-dashboard-analytics&category=integration)

Then click **Install** and restart Home Assistant.

Or manually

1. Open **Settings → Marketplace → Add from link**.
2. Enter `https://github.com/juju35/ha-dashboard-analytics`.
3. Select **Integration** and add the repository.
4. Install the integration and restart Home Assistant.

### Manual

Extract the **dashboard_analytics.zip** release into `config/custom_components/dashboard_analytics/` and restart. For a source checkout, run `python3 scripts/build.py` from the repository root before copying `custom_components/dashboard_analytics/`.

<!-- ha-marketplace:exclude-end -->

## Configuration

Add Dashboard Analytics in **Settings → Devices & services**. Open the administrator sidebar panel. Collection is **off by default**. Tell dashboard users before enabling it. In Settings enter up to 20 dashboard paths without slashes, e.g. `lovelace, dashboard-home`. Choose 1, 7 or 30 days of retention, enable collection and save. Reload existing dashboard tabs after installation.

### Dashboard

Administrators can add a full or compact overview in the visual editor. The title, illustration and theme are editable. Set `zoom: false` on the mini card to disable expansion.

`animations` is `true` by default: the dashboard of the header draws itself, while the collection is on. `false` stops everything that moves in this card, as the reduced motion setting of the system does for all of them. The sidebar panel stays still.

```yaml
type: custom:dashboard-analytics-card
title: Dashboard usage
illustration: true
animations: true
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

### Configuration options

| Option | Available in |
|---|---|
| `title`, `illustration`, `animations`, `illustration_theme` | Both visual editor and YAML |
| `zoom` on the mini card | Both visual editor and YAML |
| `label` and nested `card` in the tracker | YAML only |

### Entities and diagnostics

The integration exposes reports through the administrator panel and cards. It creates no sensor entities. There are no custom actions, events or repairs. Download diagnostics from the integration entry to check the version and whether the entry loaded.

## Screenshots

Examples with fictional data.

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/card.png" alt="card" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/card-dark.png" alt="card dark" width="360"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/mini.png" alt="mini" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/mini-dark.png" alt="mini dark" width="360"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/panel.png" alt="panel" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/panel-dark.png" alt="panel dark" width="360"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/dashboards.png" alt="dashboards" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/dashboards-dark.png" alt="dashboards dark" width="360"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/controls.png" alt="controls" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/controls-dark.png" alt="controls dark" width="360"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/activity.png" alt="activity" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/activity-dark.png" alt="activity dark" width="360"> |
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/settings.png" alt="settings" width="360"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/settings-dark.png" alt="settings dark" width="360"> |

### Animations

| Light | Dark |
|---|---|
| <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/drawing.gif" alt="the dashboard draws itself, light" width="380"> | <img src="https://raw.githubusercontent.com/juju35/ha-dashboard-analytics/main/screenshots/drawing-dark.gif" alt="the dashboard draws itself, dark" width="380"> |

## How it works

The browser observes visible Lovelace route changes on enabled dashboards. It ignores query strings and fragments. Use simple dashboard and view paths containing letters, digits, underscores or hyphens. The dashboard root maps to view 0. Reloads count as new visits. Edit mode, embedded browsers, custom routers and cards that do not emit a click can affect coverage.

Only trusted click events on wrapped cards count. A click records an attempt, including more-info interactions. A device state change, automation or voice command alone adds nothing. No automatic inventory of unused controls is inferred.

Counts are batched for up to five seconds. The browser indicator pauses this tab. The server validates dashboard scope and rejects stale batches after clearing or reconfiguration. Reports and settings require administrator rights. Clients can report counts, so the results are indicative. No third-party analytics, raw URLs, text input, service payloads or user identifiers are stored. Use non-sensitive view names and labels. Storage is limited to 256 groups per hour and 30,000 overall. Additional groups can be dropped. A browser closing abruptly or a connection loss can discard pending data.

To debug:

```yaml
logger:
  default: warning
  logs:
    custom_components.dashboard_analytics: debug
```

## Development

Use Python 3.14 and install `requirements_test.txt`. Run `python scripts/build.py` after modifying the card in `src/`. The generated JavaScript is ignored by Git and assembled again for releases. Run `pytest`, `node --test test/*.test.mjs`, `pre-commit run -a` and `python scripts/check_screenshots.py`. The screenshot workflow uses mock data.

```bash
python -m pip install -r requirements_test.txt
python scripts/build.py
python -m pytest
node --test test/*.test.mjs
python scripts/check_screenshots.py
```

The Screenshots workflow renders the compiled cards with fictional data and commits the results to the pull request through the GitHub App.

[Report an issue](https://github.com/juju35/ha-dashboard-analytics/issues) · [Discussions](https://github.com/juju35/homeassistant-projects/discussions)

### Releasing

1. Update `custom_components/dashboard_analytics/manifest.json` and `VERSION` in `const.py` together. Update `DASHBOARD_ANALYTICS_PANEL_VERSION` in `src/panel.js`.
2. Add a dated section to [CHANGELOG.md](https://github.com/juju35/ha-dashboard-analytics/blob/main/CHANGELOG.md). Run `python scripts/build.py` to derive the card version from the manifest.
3. Merge the reviewed change after validation. Run **Actions → Release → Run workflow** on `main` and verify the attached `dashboard_analytics.zip`.

## Translations

Setup and dashboard controls follow the language of Home Assistant in 22 languages. Published names and source data retain their original wording.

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

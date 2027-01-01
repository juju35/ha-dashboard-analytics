---
title: Privacy and deletion
order: 3
icon: mdiShieldCheck
subtitle: Pause collection or remove totals.
---

> [!SUMMARY]
> The integration keeps hourly counters on your Home Assistant instance. The reports are available to administrators only.

## Pause

Press the Analytics indicator to pause this tab until it reloads. Disable collection in Settings to pause the whole instance. Server-side checks reject new counts immediately after saving. Browsers may take up to 30 seconds to refresh the indicator.

> [!EXAMPLE]
> Before a demonstration, pause the tab. Turn it back on when you finish. An empty interval can reflect a pause or a disconnected browser.

## Delete

Choose Clear counters and confirm. Your settings remain in place. Reduce the retention period to expire older days. Uninstalling the integration removes its local counters. Existing Home Assistant backups may still contain older totals.

> [!EXAMPLE]
> Select seven days to keep today and the previous six calendar days. Reports use the Home Assistant time zone.

Paths and labels can reveal habits even without user names. Use generic labels. The counters are approximate, can be submitted by authenticated clients and are unsuitable for auditing individual people.

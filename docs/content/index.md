---
title: Dashboard Analytics
order: 1
icon: mdiBookOpenPageVariantOutline
subtitle: Find the views you use and see when you use them.
---

> [!SUMMARY]
> Dashboard Analytics counts visits to selected dashboards and taps on controls you mark. Everything starts paused. You decide what to measure.

## Get started

1. Install the integration, restart Home Assistant and add Dashboard Analytics under Settings → Devices & services.
2. Open Dashboard Analytics in the sidebar with an administrator account.
3. In Settings, enter the dashboard paths separated by commas. Use the first part after the host name, without slashes. Tell anyone using these dashboards about the counters.
4. Choose how many days to keep, enable collection and save. Reload an existing dashboard once to load the module.

> [!EXAMPLE]
> For `https://home.example/lovelace/kitchen`, enter `lovelace`. Open the kitchen view and another view. Wait a few seconds. Return to Overview to see the counts.

## Read the results

Select a day, a week or a month, up to your retention limit. Dashboards ranks visits by dashboard and view. Interactions ranks tracked controls. Activity groups interactions into two-hour slots in Home Assistant local time. Each row represents a weekday.

> [!EXAMPLE]
> A busy kitchen view with few recorded taps might be used mainly for display. Check which controls are tracked before deciding to remove a card.

[Track a control](controls.md) · [Privacy and deletion](privacy.md)

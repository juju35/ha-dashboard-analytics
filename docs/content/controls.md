---
title: Track a control
order: 2
icon: mdiGestureTap
subtitle: Add counting to a button or tile you choose.
---

> [!SUMMARY]
> Wrap one dashboard card in a tracking card. You can keep its existing actions.

## Add a button

Edit the dashboard, add a manual card and paste the following example. Replace the entity and label. Use a short label without personal information.

```yaml
type: custom:dashboard-analytics-tracked-card
label: Desk lamp
card:
  type: button
  entity: light.desk
  tap_action:
    action: toggle
```

> [!EXAMPLE]
> Tap the lamp twice. The counter reports two attempts even if the device is offline. An automation turning the same lamp on does not add a tap.

One label groups clicks anywhere on that card. Use one control per wrapper. Sliders, long presses and custom widgets that never emit a click may not be counted.

## Add a summary

Use the card picker or add `custom:dashboard-analytics-card` or `custom:dashboard-analytics-mini-card`. Only administrators can view the results.

> [!EXAMPLE]
> Add the mini card to an administration dashboard. Press + to expand the weekly graph.

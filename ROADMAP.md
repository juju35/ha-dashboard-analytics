# Roadmap

## 1. Validate coverage

- Prototype an explicitly enabled frontend observer on selected dashboards. Count one view on initial visibility or navigation. Ignore rerenders, background tabs, editor previews and duplicate navigation signals.
- Test native tile and button cards, touch, keyboard, mobile companion apps and custom cards. Publish the coverage table. Mark unsupported controls as unmeasured.
- Never infer clicks from generic service calls or state changes. Verify that automations and voice commands leave counters unchanged.

## 2. First usable version

- Default to no collection. Explain what will be counted and provide per-dashboard enablement, pause and deletion. Display a visible collection indicator.
- Aggregate by configured view, control alias and hour. No person, device, session or IP identifiers in stored counters. No raw URLs, text input, service payloads or third-party analytics.
- Use bounded local storage, configurable retention (30 days proposed), batched updates and authenticated endpoints. Restrict reports to administrators by default. Check permissions on the server and test denied access.
- Full and compact summary cards with day, week and month comparison. Detail view for time-of-day patterns and top controls. Highlight gaps after a pause or outage.

## 3. Release checks

Follow [NEW-PROJECT.md](https://github.com/juju35/homeassistant-projects/blob/main/docs/NEW-PROJECT.md). Test deduplication, daylight saving time, storage expiry, restarts, disabled collection, 22 translations, screenshots, HACS and supported Home Assistant versions before publication.

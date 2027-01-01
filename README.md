# Dashboard Analytics

Design proposal for a local Home Assistant integration with a dashboard summary and an administrator detail view. No installable release yet.

Open [the standalone mockup](design/preview.html) locally to compare periods, inspect the heatmap and switch themes. The preview uses fictional counts and collects no events.

![Two light layouts](design/light.png)
![Two dark layouts](design/dark.png)

## Recommendation

Combine the overview (A) with a drill-down into control usage (B). Prioritise actionable counts over user-level reporting. An interaction indicates an attempt to use a control. It does not confirm a physical device changed state.

See [the roadmap](ROADMAP.md) for the observation model and acceptance tests.

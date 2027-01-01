"""Bounded aggregate counters. No event log, per-user statistics or raw URL."""

from collections import Counter
from datetime import timedelta
from time import monotonic

from homeassistant.helpers.storage import Store

from .const import DOMAIN

MAX_KEYS = 30000
DAYS = (1, 7, 30)


class Usage:
    def __init__(self, hass):
        self.store = Store(hass, 1, DOMAIN)
        self.data = {
            "enabled": False,
            "dashboards": [],
            "days": 30,
            "buckets": {},
            "revision": 0,
            "tall": False,
            "hidden": False,
        }
        self.start = monotonic()
        self.requests = 0

    async def load(self, now):
        if saved := await self.store.async_load():
            self.data.update(saved)
        self.prune(now)

    def prune(self, now):
        cutoff = (now.date() - timedelta(days=self.data["days"] - 1)).isoformat()
        buckets = self.data["buckets"]
        for hour in list(buckets):
            if hour[:10] < cutoff or hour[:10] > now.date().isoformat():
                del buckets[hour]

    def accepts(self, dashboard):
        return self.data["enabled"] and dashboard in self.data["dashboards"]

    def configure(self, settings, now):
        self.data.update(settings)
        self.data["revision"] += 1
        self.prune(now)

    def add(self, msg, now):
        if not self.accepts(msg["dashboard"]) or msg["revision"] != self.data["revision"]:
            return False
        if monotonic() - self.start >= 60:
            self.start, self.requests = monotonic(), 0
        if self.requests >= 600:
            return False
        self.requests += 1
        hour = now.strftime("%Y-%m-%dT%H")
        buckets = self.data["buckets"]
        if hour not in buckets:
            self.prune(now)
        values = buckets.setdefault(hour, {})
        prefix = msg["dashboard"] + "|" + msg["view"] + "|"
        new = {prefix + item["control"] for item in msg["items"]} - values.keys()
        if len(values) + len(new) > 256 or (new and sum(map(len, buckets.values())) + len(new) > MAX_KEYS):
            return False
        for item in msg["items"]:
            key = prefix + item["control"]
            values[key] = min(values.get(key, 0) + item["count"], 1000000)
        self.store.async_delay_save(lambda: self.data, 10)
        return True

    def report(self, now, period):
        self.prune(now)
        days = min(self.data["days"], period)
        first = now.date() - timedelta(days=days - 1)
        views, controls, dashboards = Counter(), Counter(), Counter()
        heat = [0] * 84
        series = [0] * (24 if days == 1 else days)
        for hour, items in self.data["buckets"].items():
            date = now.date().fromisoformat(hour[:10])
            if date < first:
                continue
            h = int(hour[-2:])
            for key, n in items.items():
                dash, view, control = key.split("|")
                if control:
                    controls[f"{dash} · {control}"] += n
                    heat[date.weekday() * 12 + h // 2] += n
                else:
                    dashboards[dash] += n
                    views[f"{dash} · {view}"] += n
                    series[h if days == 1 else (date - first).days] += n
        return {
            **{k: self.data[k] for k in ("enabled", "days", "dashboards", "tall", "hidden")},
            "period": days,
            "start": first.isoformat(),
            "series": series,
            "heat": heat,
            "visits": views.total(),
            "actions": controls.total(),
            "views": views.most_common(100),
            "controls": controls.most_common(100),
            "ranking": dashboards.most_common(20),
        }

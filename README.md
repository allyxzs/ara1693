# ara1693 — Science History Timeline

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Centuries of curiosity on one ribbon.

## What it does

Science History Timeline: history of science discoveries timeline: span, discoveries per century, largest gap between discoveries and field counts. Trilingual interface (English default, Português, Español) with saved preference, dark premium UI (discovery ribbon timeline, accent #facc15), local-first on `127.0.0.1:16930`, standard library only (TypeScript), zero dependencies.

## Real demo output

```bash
./bin/ara1693 demo
./bin/ara1693 analyze exemplo/exemplo.json
```

```json
{
  "agent": "ara1693",
  "count": 7,
  "score": 97,
  "span_years": 426,
  "first_year": 1543,
  "last_year": 1969,
  "largest_gap_years": 172,
  "largest_gap_between": "Universal gravitation -> Evolution by natural selection",
  "per_century": {
    "16": 1,
    "17": 1,
    "19": 1,
    "20": 4
  },
  "fields": {
    "Astronomy": 2,
    "Physics": 2,
    "Biology": 2,
    "Medicine": 1
  },
  "items": [
    {
      "year": 1543,
      "title": "Heliocentric model",
      "field": "Astronomy"
    },
    {
      "year": 1687,
      "title": "Universal gravitation",
      "field": "Physics"
    },
    {
      "year": 1859,
      "title": "Evolution by natural selection",
      "field": "Biology"
    },
    {
      "year": 1905,
      "title": "Relativity papers",
      "field": "Physics"
    },
    {
      "year": 1928,
      "title": "Penicillin observed",
      "field": "Medicine"
    },
    {
      "year": 1953,
      "title": "DNA double helix",
      "field": "Biology"
    },
    {
      "year": 1969,
      "title": "First Moon landing",
      "field": "Astronomy"
    }
  ],
  "metrics": [
    {
      "label": "events",
      "value": 7
    },
    {
      "label": "span years",
      "value": 426
    },
    {
      "label": "largest gap",
      "value": 172
    },
    {
      "label": "fields",
      "value": 4
    },
    {
      "label": "score",
      "value": 97
    }
  ],
  "notes": [
    "century = floor((year-1)/100)+1"
  ]
}
```

## Screenshot

![print](assets/print.png)

## Chart

![grafico](assets/grafico.svg)

## Run

```bash
./bin/ara1693 serve   # http://127.0.0.1:16930
./bin/ara1693 --version
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1693","porta":16930}`
- `GET /api/demo` → demo input + result
- `POST /api/analyze` → JSON input (see `exemplo/exemplo.json`) → result JSON

## Tests

`make check` runs the test suite (including EN/PT/ES dictionary parity and README links), regenerates the chart and diffs it byte-for-byte, and runs demo + analyze on the example. Offline and deterministic.

## Privacy

Binds only to `127.0.0.1:16930`. No external network, CDN, accounts or telemetry; your JSON never leaves your machine.

## Honest limits

Local educational/organizational tool with deterministic demo data (reference date 2026-12-18). It does not replace professional, laboratory, academic or official guidance; verify inputs and conclusions independently. No external network, accounts or telemetry.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).

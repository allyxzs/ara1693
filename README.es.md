# ara1693 — Línea de Tiempo de la Historia de la Ciencia

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Siglos de curiosidad en una cinta.

## Qué hace

Línea de Tiempo de la Historia de la Ciencia: línea de tiempo de descubrimientos de la historia de la ciencia: amplitud, descubrimientos por siglo, mayor intervalo y conteo por área. Trilingual interface (English default, Português, Español) with saved preference, dark premium UI (discovery ribbon timeline, accent #facc15), local-first on `127.0.0.1:16930`, standard library only (TypeScript), zero dependencies.

## Salida real de la demostración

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

## Captura de la interfaz

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutar

```bash
./bin/ara1693 serve   # http://127.0.0.1:16930
./bin/ara1693 --version
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1693","porta":16930}`
- `GET /api/demo` → demo input + result
- `POST /api/analyze` → JSON input (see `exemplo/exemplo.json`) → result JSON

## Pruebas

`make check` runs the test suite (including EN/PT/ES dictionary parity and README links), regenerates the chart and diffs it byte-for-byte, and runs demo + analyze on the example. Offline and deterministic.

## Privacidad

Binds only to `127.0.0.1:16930`. No external network, CDN, accounts or telemetry; your JSON never leaves your machine.

## Límites honestos

Herramienta local educativa/organizativa con datos ficticios deterministas (fecha de referencia 2026-12-18). No sustituye orientación profesional, de laboratorio, académica u oficial; verifica entradas y conclusiones de forma independiente. Sin red externa, cuentas ni telemetría.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).

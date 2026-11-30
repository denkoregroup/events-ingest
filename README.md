# events-ingest

Shared events data, a small admin page, and the daily job that fills events from approved sources. The Delmarva Tide and Sussex Nightlife sites read from it.

Events from a source stay hidden until the source is approved and the business has said yes.

## Run it

```bash
npm install
npm run dev
```

## Checks

```bash
npm run lint
npm run typecheck
npm test
```

Work is tracked in GitHub issues.

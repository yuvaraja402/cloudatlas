# cloudAtlas

A multi-cloud, multi-region operations dashboard Demo Preview for planning service health, impact, database activity, and architecture patterns.

## Run locally

Open `index.html` in a browser, or serve this folder:

```sh
python3 -m http.server 4173
```

Then visit `http://127.0.0.1:4173`.

## Deploy

The `pages.yml` workflow deploys the static site to GitHub Pages when changes are pushed to `main` or when started manually from GitHub Actions.

## Demo views

- Searchable region map with provider and geography filters; cloud catalogs’ official region IDs and names.
- Selected sample placements for AWS, Google Cloud, Microsoft Azure, and IBM Cloud, with distinct region IDs and a coverage matrix showing when fewer than three examples are selected.
- Sample active viewers, user impact, outage signals, and P1/P2/P3 alert summaries by provider and region.
- Separate database and queries tab for sample clusters, query rates, latency, and normalized log events.
- Cross-cloud Well-Architected pillar scores and a resilient global media-service reference architecture.

## Provider region sources

Selected provider identities and friendly names are checked against official public catalogs: [AWS Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html), [Google Cloud regions](https://docs.cloud.google.com/compute/docs/regions-zones), [Azure regions](https://learn.microsoft.com/en-us/azure/reliability/regions-list), and [IBM Cloud regions and data centers](https://cloud.ibm.com/docs/overview?topic=overview-locations). The map shows approximate region metro points, not data-center street addresses. Provider regions may share or sit near a metro; the map groups nearby points for legibility and preserves each catalog metro and region ID in the chooser. Fewer than three selected examples for a provider/geography reflect the selection and provider footprint, not an outage.

## Data notes

Viewer counts, user impact, database metrics, logs, workloads, health, alerts, and posture percentages are illustrative demo data, not live telemetry or a vendor assessment. Query examples are normalized labels and contain no customer data. The architecture section uses a large-scale media service planning scenario; audience and concurrency figures are design targets, not customer metrics. Well-Architected pillar names follow the [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/userguide/waf.html) and are applied as a cross-cloud checklist lens.

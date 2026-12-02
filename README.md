# cloudAtlas

An interactive, vendor-neutral dashboard concept for exploring multi-cloud, multi-region infrastructure and keeping operations in check.

## Run locally

Open `index.html` in a browser, or serve this folder:

```sh
python3 -m http.server 4173
```

Then visit `http://127.0.0.1:4173`.

## Deploy

The `pages.yml` workflow deploys the static site to GitHub Pages when changes are pushed to `main` or when started manually from GitHub Actions.

## Preview features

- Searchable map with provider filters and co-located cloud regions grouped at their real map positions.
- Provider region IDs and official display names checked against AWS, Google Cloud, and Azure public region catalogs.
- Sample operations profile for each plotted region.
- Six-pillar architecture posture view with cloud comparison and reusable resilience patterns.
- Operational checks, a sample regional signal timeline, and a downloadable summary.

## Data and source notes

Region identities and provider display names are checked against the official catalogs: [AWS Regions](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html), [Google Cloud locations](https://docs.cloud.google.com/infrastructure-manager/docs/locations), and [Azure regions](https://learn.microsoft.com/en-us/azure/reliability/regions-list). Map coordinates indicate the published region metro or a clearly labeled approximate map point; they do not identify a data-center address. Decorative route arcs do not represent live network connectivity. Availability zone counts, workloads, latency, alerts, operational status, and architecture pillar percentages are illustrative sample data, not a live inventory, vendor assessment, certification, or real service status. The six pillar names follow the [AWS Well-Architected Framework](https://docs.aws.amazon.com/wellarchitected/latest/userguide/waf.html), and are used as a cross-cloud checklist lens.

# cloudAtlas

An interactive, vendor-neutral dashboard concept for exploring multi cloud, multi region infrastructure and keeping operations in check.

## Run locally

Open `index.html` in a browser, or serve the folder:

```sh
python3 -m http.server 4173 --directory cloudAtlas
```

Then visit `http://127.0.0.1:4173`.

## Deploy

The `pages.yml` workflow deploys the static site to GitHub Pages when changes are pushed to `main` or when started manually from GitHub Actions.

## What is in the preview

- A world overview with provider filters and searchable region markers.
- Region profiles with provider, availability zones, workload counts, latency, and sample alerts.
- Cross-provider operational checks and a regional signal timeline.
- A downloadable text summary of the sample footprint.

## Data notes

This is a front end concept preview. The plotted region examples and operational telemetry are sample data; the overview figures are illustrative, not a live inventory or real service status. A production version would connect to provider APIs and monitoring, incident, and deployment systems, with source links and update times attached to each signal.

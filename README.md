# cloudAtlas

An interactive concept dashboard for exploring multi cloud, multi region infrastructure. Built as a portfolio concept for infrastructure research around ClickHouse and the CNCF cloud native ecosystem.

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
- Region profiles with provider, availability zone, and sample cloud native stack details.
- A short list of CNCF projects and example platform signals.
- A downloadable text summary of the sample footprint.

## Data notes

This is a front end concept preview. The plotted region examples and infrastructure associations are sample data; the overview figures are illustrative. They are not a live inventory, and the project list does not claim to describe ClickHouse's actual production stack. A production version would ingest versioned cloud provider region data and CNCF Landscape project metadata, then attach explicit source links and update times to every claim.

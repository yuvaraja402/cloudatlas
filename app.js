const regions = [
  {id:'us-east-1',name:'N. Virginia',city:'Ashburn, United States',provider:'aws',lat:38.95,lon:-77.45,zones:6,stack:['Kubernetes','Prometheus','etcd','OpenTelemetry']},
  {id:'us-west-2',name:'Oregon',city:'Boardman, United States',provider:'aws',lat:45.6,lon:-120.7,zones:4,stack:['Kubernetes','Prometheus','etcd']},
  {id:'us-west1',name:'Los Angeles',city:'Los Angeles, United States',provider:'gcp',lat:34.05,lon:-118.25,zones:3,stack:['Kubernetes','Prometheus','Envoy']},
  {id:'ca-central-1',name:'Canada Central',city:'Toronto, Canada',provider:'aws',lat:43.65,lon:-79.38,zones:3,stack:['Kubernetes','Prometheus','OpenTelemetry']},
  {id:'sa-east-1',name:'São Paulo',city:'São Paulo, Brazil',provider:'aws',lat:-23.55,lon:-46.63,zones:3,stack:['Kubernetes','Prometheus','etcd']},
  {id:'eu-west-1',name:'Ireland',city:'Dublin, Ireland',provider:'aws',lat:53.35,lon:-6.25,zones:3,stack:['Kubernetes','Prometheus','OpenTelemetry']},
  {id:'europe-west4',name:'Netherlands',city:'Eemshaven, Netherlands',provider:'gcp',lat:53.4,lon:6.8,zones:3,stack:['Kubernetes','Prometheus','etcd']},
  {id:'westeurope',name:'West Europe',city:'Amsterdam, Netherlands',provider:'azure',lat:52.37,lon:4.9,zones:3,stack:['Kubernetes','Prometheus','Envoy']},
  {id:'eu-central-1',name:'Frankfurt',city:'Frankfurt, Germany',provider:'aws',lat:50.11,lon:8.68,zones:3,stack:['Kubernetes','Prometheus','OpenTelemetry']},
  {id:'me-central-1',name:'UAE North',city:'Dubai, United Arab Emirates',provider:'aws',lat:25.2,lon:55.27,zones:3,stack:['Kubernetes','etcd']},
  {id:'asia-south1',name:'Mumbai',city:'Mumbai, India',provider:'gcp',lat:19.08,lon:72.88,zones:3,stack:['Kubernetes','Prometheus','OpenTelemetry']},
  {id:'ap-southeast-1',name:'Singapore',city:'Singapore',provider:'aws',lat:1.35,lon:103.82,zones:3,stack:['Kubernetes','Prometheus','etcd']},
  {id:'asia-east1',name:'Taiwan',city:'Changhua County, Taiwan',provider:'gcp',lat:24.07,lon:120.54,zones:3,stack:['Kubernetes','Prometheus']},
  {id:'japaneast',name:'Japan East',city:'Tokyo, Japan',provider:'azure',lat:35.68,lon:139.69,zones:3,stack:['Kubernetes','Prometheus','OpenTelemetry']},
  {id:'ap-northeast-1',name:'Tokyo',city:'Tokyo, Japan',provider:'aws',lat:35.68,lon:139.75,zones:4,stack:['Kubernetes','Prometheus','etcd']},
  {id:'ap-southeast-2',name:'Sydney',city:'Sydney, Australia',provider:'aws',lat:-33.87,lon:151.2,zones:3,stack:['Kubernetes','Prometheus','OpenTelemetry']},
  {id:'australiaeast',name:'Australia East',city:'Sydney, Australia',provider:'azure',lat:-33.87,lon:150.95,zones:3,stack:['Kubernetes','Prometheus']},
  {id:'southamerica-east1',name:'São Paulo',city:'Osasco, Brazil',provider:'gcp',lat:-23.53,lon:-46.78,zones:3,stack:['Kubernetes','Prometheus']}
];

const markers = document.querySelector('#region-markers');
const canvas = document.querySelector('#map-canvas');
const detailContent = document.querySelector('#detail-content');
const emptyDetail = document.querySelector('.detail-empty');
const search = document.querySelector('#region-search');
let providerFilter = 'all';
let query = '';
let selectedId = null;
const providerNames = {aws:'Amazon Web Services',gcp:'Google Cloud',azure:'Microsoft Azure'};

function mapPoint(region) {
  const width = markers.clientWidth;
  const height = markers.clientHeight;
  return {x: ((region.lon + 180) / 360) * width, y: ((90 - region.lat) / 180) * height};
}

function renderMarkers() {
  markers.innerHTML = '';
  const allowedProviders = providerFilter === 'all' ? ['aws','gcp','azure'] : providerFilter.split(',');
  const visible = regions.filter(region => allowedProviders.includes(region.provider) && `${region.name} ${region.city} ${region.id}`.toLowerCase().includes(query));
  visible.forEach((region, index) => {
    const point = mapPoint(region);
    const button = document.createElement('button');
    button.className = `marker ${region.provider}${selectedId === region.id ? ' selected' : ''}`;
    button.style.left = `${point.x}px`;
    button.style.top = `${point.y}px`;
    button.setAttribute('aria-label', `${region.name}, ${providerNames[region.provider]}`);
    button.innerHTML = `<span class="marker-core"></span><span class="marker-label">${region.name} · ${region.provider.toUpperCase()}</span>`;
    button.addEventListener('click', () => selectRegion(region.id));
    markers.append(button);
  });
  if (selectedId && !visible.some(region => region.id === selectedId)) {
    selectedId = null;
    showEmptyDetail();
  }
}

function selectRegion(id) {
  const region = regions.find(item => item.id === id);
  if (!region) return;
  selectedId = id;
  emptyDetail.hidden = true;
  detailContent.hidden = false;
  detailContent.innerHTML = `
    <div class="detail-overline"><span>REGION PROFILE</span><span>${region.id.toUpperCase()}</span></div>
    <h3 class="detail-region-name">${region.name}</h3>
    <div class="detail-location">${region.city}</div>
    <div class="detail-provider"><span class="provider-dot ${region.provider}"></span>${providerNames[region.provider]}</div>
    <div class="detail-divider"></div>
    <div class="detail-section-title">AVAILABILITY ZONES</div>
    <div class="zone-count"><strong>${region.zones}</strong><span>zones available</span></div>
    <div class="detail-section-title">CLOUD NATIVE STACK</div>
    <div class="stack-chips">${region.stack.map(project => `<span class="stack-chip">${project}</span>`).join('')}</div>
    <a class="detail-link" href="#stack">Explore projects <span>→</span></a>`;
  renderMarkers();
}

function showEmptyDetail() {
  selectedId = null;
  detailContent.hidden = true;
  emptyDetail.hidden = false;
  renderMarkers();
}

document.querySelectorAll('.provider-filter').forEach(button => {
  button.addEventListener('click', () => {
    const value = button.dataset.provider;
    if (value === 'all') {
      providerFilter = 'all';
      document.querySelectorAll('.provider-filter').forEach(item => item.classList.add('selected'));
      document.querySelector('[data-provider="all"] .filter-check').textContent = '✓';
    } else {
      button.classList.toggle('selected');
      const selected = ['aws','gcp','azure'].filter(provider => document.querySelector(`[data-provider="${provider}"]`).classList.contains('selected'));
      providerFilter = selected.length === 3 ? 'all' : selected.length === 1 ? selected[0] : selected.length === 2 ? selected.join(',') : 'none';
      document.querySelector('[data-provider="all"]').classList.toggle('selected', selected.length === 3);
      document.querySelector('[data-provider="all"] .filter-check').textContent = selected.length === 3 ? '✓' : '·';
    }
    renderMarkers();
  });
});

search.addEventListener('input', event => {
  query = event.target.value.trim().toLowerCase();
  renderMarkers();
});
search.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); }
});
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); search.focus(); }
  if (event.key === 'Escape' && document.activeElement === search) { search.value = ''; query = ''; renderMarkers(); search.blur(); }
});
window.addEventListener('resize', renderMarkers);

let toastTimer;
function toast(message) {
  const element = document.querySelector('#toast');
  element.textContent = message;
  element.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => element.classList.remove('visible'), 2400);
}
document.querySelector('#share-view').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(window.location.href); toast('View link copied to clipboard'); }
  catch { toast('Share link ready to copy from your browser'); }
});
document.querySelector('#export-report').addEventListener('click', () => {
  const lines = ['cloudAtlas — ClickHouse cloud footprint','', '42 cloud regions · 3 providers · 126 availability zones','CNCF projects: Kubernetes, Prometheus, etcd, OpenTelemetry','','Illustrative exploration data based on public cloud regions and CNCF landscape signals.'];
  const blob = new Blob([lines.join('\n')], {type:'text/plain'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'cloudatlas-footprint.txt';
  link.click();
  URL.revokeObjectURL(link.href);
  toast('Footprint report downloaded');
});
document.querySelector('#view-stack').addEventListener('click', () => toast('Showing the leading projects in this preview'));
document.querySelector('#map-menu').addEventListener('click', () => toast('Map options are coming soon'));
document.querySelector('.add-view').addEventListener('click', () => toast('Saved views are coming soon'));

renderMarkers();

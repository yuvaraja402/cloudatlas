const regions = [
  {id:'us-east-1',name:'N. Virginia',city:'Ashburn, United States',provider:'aws',lat:38.95,lon:-77.45,zones:6,workloads:24,latency:42,alerts:1,health:'watch'},
  {id:'us-west-2',name:'Oregon',city:'Boardman, United States',provider:'aws',lat:45.6,lon:-120.7,zones:4,workloads:13,latency:38,alerts:0,health:'healthy'},
  {id:'us-west1',name:'Los Angeles',city:'Los Angeles, United States',provider:'gcp',lat:34.05,lon:-118.25,zones:3,workloads:9,latency:48,alerts:0,health:'healthy'},
  {id:'ca-central-1',name:'Canada Central',city:'Toronto, Canada',provider:'aws',lat:43.65,lon:-79.38,zones:3,workloads:8,latency:35,alerts:0,health:'healthy'},
  {id:'sa-east-1',name:'São Paulo',city:'São Paulo, Brazil',provider:'aws',lat:-23.55,lon:-46.63,zones:3,workloads:6,latency:82,alerts:0,health:'healthy'},
  {id:'eu-west-1',name:'Ireland',city:'Dublin, Ireland',provider:'aws',lat:53.35,lon:-6.25,zones:3,workloads:11,latency:51,alerts:0,health:'healthy'},
  {id:'europe-west4',name:'Netherlands',city:'Eemshaven, Netherlands',provider:'gcp',lat:53.4,lon:6.8,zones:3,workloads:7,latency:43,alerts:0,health:'healthy'},
  {id:'westeurope',name:'West Europe',city:'Amsterdam, Netherlands',provider:'azure',lat:52.37,lon:4.9,zones:3,workloads:8,latency:47,alerts:0,health:'healthy'},
  {id:'eu-central-1',name:'Frankfurt',city:'Frankfurt, Germany',provider:'aws',lat:50.11,lon:8.68,zones:3,workloads:12,latency:186,alerts:2,health:'watch'},
  {id:'me-central-1',name:'UAE North',city:'Dubai, United Arab Emirates',provider:'aws',lat:25.2,lon:55.27,zones:3,workloads:5,latency:74,alerts:0,health:'healthy'},
  {id:'asia-south1',name:'Mumbai',city:'Mumbai, India',provider:'gcp',lat:19.08,lon:72.88,zones:3,workloads:7,latency:69,alerts:0,health:'healthy'},
  {id:'ap-southeast-1',name:'Singapore',city:'Singapore',provider:'aws',lat:1.35,lon:103.82,zones:3,workloads:10,latency:91,alerts:0,health:'watch'},
  {id:'asia-east1',name:'Taiwan',city:'Changhua County, Taiwan',provider:'gcp',lat:24.07,lon:120.54,zones:3,workloads:6,latency:55,alerts:0,health:'healthy'},
  {id:'japaneast',name:'Japan East',city:'Tokyo, Japan',provider:'azure',lat:35.68,lon:139.69,zones:3,workloads:8,latency:41,alerts:0,health:'healthy'},
  {id:'ap-northeast-1',name:'Tokyo',city:'Tokyo, Japan',provider:'aws',lat:35.68,lon:139.75,zones:4,workloads:11,latency:39,alerts:0,health:'healthy'},
  {id:'ap-southeast-2',name:'Sydney',city:'Sydney, Australia',provider:'aws',lat:-33.87,lon:151.2,zones:3,workloads:9,latency:63,alerts:0,health:'healthy'},
  {id:'australiaeast',name:'Australia East',city:'Sydney, Australia',provider:'azure',lat:-33.87,lon:150.95,zones:3,workloads:7,latency:66,alerts:0,health:'healthy'},
  {id:'southamerica-east1',name:'São Paulo',city:'Osasco, Brazil',provider:'gcp',lat:-23.53,lon:-46.78,zones:3,workloads:6,latency:88,alerts:0,health:'healthy'}
];

const markers = document.querySelector('#region-markers');
const detailContent = document.querySelector('#detail-content');
const emptyDetail = document.querySelector('.detail-empty');
const search = document.querySelector('#region-search');
let providerFilter = 'all';
let query = '';
let selectedId = null;
const providerNames = {aws:'Amazon Web Services',gcp:'Google Cloud',azure:'Microsoft Azure'};

function mapPoint(region) {
  return {
    x: ((region.lon + 180) / 360) * markers.clientWidth,
    y: ((90 - region.lat) / 180) * markers.clientHeight
  };
}

function renderMarkers() {
  markers.innerHTML = '';
  const allowedProviders = providerFilter === 'all' ? ['aws','gcp','azure'] : providerFilter.split(',');
  const visible = regions.filter(region => allowedProviders.includes(region.provider) && `${region.name} ${region.city} ${region.id}`.toLowerCase().includes(query));
  visible.forEach(region => {
    const point = mapPoint(region);
    const button = document.createElement('button');
    button.className = `marker ${region.provider}${region.health === 'watch' ? ' needs-review' : ''}${selectedId === region.id ? ' selected' : ''}`;
    button.style.left = `${point.x}px`;
    button.style.top = `${point.y}px`;
    button.setAttribute('aria-label', `${region.name}, ${providerNames[region.provider]}, ${region.health === 'watch' ? 'needs review' : 'nominal'}`);
    button.innerHTML = `<span class="marker-core"></span><span class="marker-label">${region.name} · ${region.provider.toUpperCase()}</span>`;
    button.addEventListener('click', () => selectRegion(region.id));
    markers.append(button);
  });
  if (selectedId && !visible.some(region => region.id === selectedId)) showEmptyDetail();
}

function selectRegion(id) {
  const region = regions.find(item => item.id === id);
  if (!region) return;
  selectedId = id;
  emptyDetail.hidden = true;
  detailContent.hidden = false;
  const healthLabel = region.health === 'watch' ? 'Needs review' : 'Nominal';
  detailContent.innerHTML = `
    <div class="detail-overline"><span>REGION STATUS</span><span>${region.id.toUpperCase()}</span></div>
    <h3 class="detail-region-name">${region.name}</h3>
    <div class="detail-location">${region.city}</div>
    <div class="detail-provider"><span class="provider-dot ${region.provider}"></span>${providerNames[region.provider]}</div>
    <span class="health-pill ${region.health}"><span></span>${healthLabel}</span>
    <div class="detail-divider"></div>
    <div class="detail-section-title">OPERATIONAL SNAPSHOT</div>
    <div class="ops-facts">
      <div><span>Availability zones</span><b>${region.zones}</b></div>
      <div><span>Active workloads</span><b>${region.workloads}</b></div>
      <div><span>P95 latency</span><b>${region.latency} ms</b></div>
      <div><span>Open alerts</span><b class="${region.alerts ? 'alert-value' : ''}">${region.alerts}</b></div>
    </div>
    <a class="detail-link" href="#signals">View regional signals <span>→</span></a>`;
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
  const lines = [
    'cloudAtlas — multi-cloud operations overview',
    '',
    '42 cloud regions · 3 providers · 128 workloads',
    '39 regions nominal · 3 sample alerts across 2 regions',
    '',
    'Illustrative operational data. Connect telemetry sources for live status.'
  ];
  const blob = new Blob([lines.join('\n')], {type:'text/plain'});
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'cloudatlas-operations.txt';
  link.click();
  URL.revokeObjectURL(link.href);
  toast('Operations summary downloaded');
});
document.querySelector('#view-checks').addEventListener('click', () => toast('Operational checks shown are sample data'));
document.querySelector('#map-menu').addEventListener('click', () => toast('Map options are coming soon'));
document.querySelector('.add-view').addEventListener('click', () => toast('Saved views are coming soon'));

renderMarkers();

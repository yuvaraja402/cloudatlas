const regions = [
  {id:'us-east-1',name:'US East (N. Virginia)',city:'Ashburn, Virginia, United States',provider:'aws',lat:39.04,lon:-77.49,zones:6,workloads:24,latency:42,alerts:1,health:'watch'},
  {id:'us-west-2',name:'US West (Oregon)',city:'Oregon, United States · approximate map point',provider:'aws',lat:45.6,lon:-120.7,zones:4,workloads:13,latency:38,alerts:0,health:'healthy'},
  {id:'us-west2',name:'Los Angeles',city:'Los Angeles, California, United States',provider:'gcp',lat:34.05,lon:-118.25,zones:3,workloads:9,latency:48,alerts:0,health:'healthy'},
  {id:'ca-central-1',name:'Canada (Central)',city:'Montréal area, Canada · approximate map point',provider:'aws',lat:45.5,lon:-73.6,zones:3,workloads:8,latency:35,alerts:0,health:'healthy'},
  {id:'northamerica-northeast2',name:'Toronto',city:'Toronto, Canada',provider:'gcp',lat:43.65,lon:-79.38,zones:3,workloads:8,latency:37,alerts:0,health:'healthy'},
  {id:'sa-east-1',name:'South America (São Paulo)',city:'São Paulo, Brazil · approximate map point',provider:'aws',lat:-23.55,lon:-46.63,zones:3,workloads:6,latency:82,alerts:0,health:'healthy',cluster:'sao-paulo'},
  {id:'eu-west-1',name:'Europe (Ireland)',city:'Ireland · approximate map point',provider:'aws',lat:53.35,lon:-6.25,zones:3,workloads:11,latency:51,alerts:0,health:'healthy'},
  {id:'europe-west4',name:'Netherlands',city:'Eemshaven, Netherlands',provider:'gcp',lat:53.4,lon:6.8,zones:3,workloads:7,latency:43,alerts:0,health:'healthy',cluster:'netherlands'},
  {id:'westeurope',name:'West Europe',city:'Netherlands · approximate map point',provider:'azure',lat:52.37,lon:4.9,zones:3,workloads:8,latency:47,alerts:0,health:'healthy',cluster:'netherlands'},
  {id:'eu-central-1',name:'Europe (Frankfurt)',city:'Frankfurt, Germany',provider:'aws',lat:50.11,lon:8.68,zones:3,workloads:12,latency:186,alerts:2,health:'watch'},
  {id:'me-central-1',name:'Middle East (UAE)',city:'United Arab Emirates · approximate map point',provider:'aws',lat:24.45,lon:54.65,zones:3,workloads:5,latency:74,alerts:0,health:'healthy'},
  {id:'asia-south1',name:'Mumbai',city:'Mumbai, India',provider:'gcp',lat:19.08,lon:72.88,zones:3,workloads:7,latency:69,alerts:0,health:'healthy'},
  {id:'ap-southeast-1',name:'Asia Pacific (Singapore)',city:'Singapore',provider:'aws',lat:1.35,lon:103.82,zones:3,workloads:10,latency:91,alerts:0,health:'watch'},
  {id:'asia-east1',name:'Taiwan',city:'Changhua County, Taiwan',provider:'gcp',lat:24.07,lon:120.54,zones:3,workloads:6,latency:55,alerts:0,health:'healthy'},
  {id:'japaneast',name:'Japan East',city:'Tokyo, Saitama, Japan',provider:'azure',lat:35.68,lon:139.69,zones:3,workloads:8,latency:41,alerts:0,health:'healthy',cluster:'tokyo'},
  {id:'ap-northeast-1',name:'Asia Pacific (Tokyo)',city:'Tokyo, Japan · approximate map point',provider:'aws',lat:35.68,lon:139.75,zones:4,workloads:11,latency:39,alerts:0,health:'healthy',cluster:'tokyo'},
  {id:'ap-southeast-2',name:'Asia Pacific (Sydney)',city:'Sydney, Australia · approximate map point',provider:'aws',lat:-33.87,lon:151.2,zones:3,workloads:9,latency:63,alerts:0,health:'healthy',cluster:'sydney'},
  {id:'australiaeast',name:'Australia East',city:'New South Wales, Australia',provider:'azure',lat:-33.87,lon:151.2,zones:3,workloads:7,latency:66,alerts:0,health:'healthy',cluster:'sydney'},
  {id:'southamerica-east1',name:'São Paulo',city:'Osasco, Brazil',provider:'gcp',lat:-23.53,lon:-46.78,zones:3,workloads:6,latency:88,alerts:0,health:'healthy',cluster:'sao-paulo'},
  {id:'af-south-1',name:'Africa (Cape Town)',city:'Cape Town, South Africa · approximate map point',provider:'aws',lat:-33.92,lon:18.42,zones:3,workloads:5,latency:96,alerts:0,health:'healthy'},
  {id:'africa-south1',name:'Johannesburg',city:'Johannesburg, South Africa',provider:'gcp',lat:-26.2,lon:28.04,zones:3,workloads:5,latency:91,alerts:0,health:'healthy'},
  {id:'southafricanorth',name:'South Africa North',city:'Johannesburg, South Africa',provider:'azure',lat:-26.2,lon:28.04,zones:3,workloads:5,latency:93,alerts:0,health:'healthy'}
];
const pillars = [
  {name:'Operational excellence',key:'operations'}, {name:'Security',key:'security'}, {name:'Reliability',key:'reliability'},
  {name:'Performance efficiency',key:'performance'}, {name:'Cost optimization',key:'cost'}, {name:'Sustainability',key:'sustainability'}
];
const posture = {
  aws:[84,91,88,79,74,68], gcp:[78,86,83,88,81,80], azure:[82,89,81,78,79,73]
};
const markers = document.querySelector('#region-markers');
const detailContent = document.querySelector('#detail-content');
const emptyDetail = document.querySelector('.detail-empty');
const search = document.querySelector('#region-search');
let providerFilter = 'all'; let query = ''; let selectedId = null;
const providerNames = {aws:'Amazon Web Services',gcp:'Google Cloud',azure:'Microsoft Azure'};
function mapPoint(region) { return {x:((region.lon+180)/360)*markers.clientWidth,y:((90-region.lat)/180)*markers.clientHeight}; }
function visibleRegions() {
  const allowed = providerFilter === 'all' ? ['aws','gcp','azure'] : providerFilter.split(',');
  return regions.filter(r=>allowed.includes(r.provider)&&`${r.name} ${r.city} ${r.id}`.toLowerCase().includes(query));
}
function renderMarkers() {
  markers.innerHTML=''; const visible=visibleRegions(); const clusters=new Map();
  visible.forEach(region=>{const key=region.cluster||region.id;if(!clusters.has(key))clusters.set(key,[]);clusters.get(key).push(region);});
  clusters.forEach(group=>{
    const region=group.find(r=>r.id===selectedId)||group[0], point=mapPoint(region), button=document.createElement('button');
    const isCluster=group.length>1; button.className=`marker ${isCluster?'cluster-marker':region.provider}${group.some(r=>r.health==='watch')?' needs-review':''}${group.some(r=>r.id===selectedId)?' selected':''}`;
    button.style.left=`${point.x}px`;button.style.top=`${point.y}px`;
    button.setAttribute('aria-label',isCluster?`${group.length} co-located cloud regions: ${group.map(r=>`${r.name}, ${providerNames[r.provider]}`).join('; ')}`:`${region.name}, ${providerNames[region.provider]}, ${region.health==='watch'?'needs review':'nominal'}`);
    if(isCluster){button.innerHTML=`<span class="cluster-core">${group.map(r=>`<i class="provider-dot ${r.provider}"></i>`).join('')}</span><span class="marker-label">${group.map(r=>r.name).join(' · ')}</span>`;}
    else button.innerHTML=`<span class="marker-core"></span><span class="marker-label">${region.name} · ${region.provider.toUpperCase()}</span>`;
    button.addEventListener('click',()=>isCluster?showRegionChoices(group):selectRegion(region.id)); markers.append(button);
  });
  if(selectedId&&!visible.some(r=>r.id===selectedId))showEmptyDetail();
}
function showRegionChoices(group){
  emptyDetail.hidden=true;detailContent.hidden=false;
  detailContent.innerHTML=`<div class="detail-overline"><span>CO-LOCATED CLOUD REGIONS</span><span>${group.length} PROVIDERS</span></div><h3 class="detail-region-name">${group[0].cluster.replaceAll('-',' ').replace(/\b\w/g,c=>c.toUpperCase())}</h3><div class="detail-location">Exact provider positions retained; choose a region to inspect its sample signals.</div><div class="region-choice-list">${group.map(r=>`<button class="region-choice" data-region="${r.id}"><span class="provider-dot ${r.provider}"></span><span><b>${r.name}</b><small>${r.id} · ${providerNames[r.provider]}</small></span><span>→</span></button>`).join('')}</div>`;
  detailContent.querySelectorAll('[data-region]').forEach(b=>b.addEventListener('click',()=>selectRegion(b.dataset.region)));
}
function selectRegion(id){
  const r=regions.find(x=>x.id===id);if(!r)return;selectedId=id;emptyDetail.hidden=true;detailContent.hidden=false;
  const label=r.health==='watch'?'Needs review':'Nominal';
  detailContent.innerHTML=`<div class="detail-overline"><span>REGION STATUS · SAMPLE</span><span>${r.id}</span></div><h3 class="detail-region-name">${r.name}</h3><div class="detail-location">${r.city}</div><div class="detail-provider"><span class="provider-dot ${r.provider}"></span>${providerNames[r.provider]}</div><span class="health-pill ${r.health}"><span></span>${label}</span><div class="detail-divider"></div><div class="detail-section-title">ILLUSTRATIVE OPERATIONS</div><div class="ops-facts"><div><span>Availability zones*</span><b>${r.zones}</b></div><div><span>Active workloads</span><b>${r.workloads}</b></div><div><span>P95 latency</span><b>${r.latency} ms</b></div><div><span>Open alerts</span><b class="${r.alerts?'alert-value':''}">${r.alerts}</b></div></div><div class="zones-note">* Zone count is sample data; real service and zone availability varies.</div><a class="detail-link" href="#signals">View regional signals <span>→</span></a>`;renderMarkers();
}
function showEmptyDetail(){selectedId=null;detailContent.hidden=true;emptyDetail.hidden=false;renderMarkers();}
document.querySelectorAll('.provider-filter').forEach(button=>button.addEventListener('click',()=>{const value=button.dataset.provider;if(value==='all'){providerFilter='all';document.querySelectorAll('.provider-filter').forEach(x=>x.classList.add('selected'));document.querySelector('[data-provider="all"] .filter-check').textContent='✓';}else{button.classList.toggle('selected');const chosen=['aws','gcp','azure'].filter(x=>document.querySelector(`[data-provider="${x}"]`).classList.contains('selected'));providerFilter=chosen.length===3?'all':chosen.length?chosen.join(','):'none';document.querySelector('[data-provider="all"]').classList.toggle('selected',chosen.length===3);document.querySelector('[data-provider="all"] .filter-check').textContent=chosen.length===3?'✓':'·';}renderMarkers();}));
search.addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderMarkers();});
search.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();}});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();}if(e.key==='Escape'&&document.activeElement===search){search.value='';query='';renderMarkers();search.blur();}});
window.addEventListener('resize',renderMarkers);
function renderPosture(cloud='all'){
  const clouds=cloud==='all'?['aws','gcp','azure']:[cloud];
  const averages=pillars.map((_,i)=>Math.round(clouds.reduce((sum,c)=>sum+posture[c][i],0)/clouds.length));
  document.querySelector('#posture-overall').innerHTML=`${Math.round(averages.reduce((a,b)=>a+b,0)/averages.length)}%<small>sample</small>`;
  document.querySelector('#pillar-list').innerHTML=pillars.map((p,i)=>`<div class="pillar-row"><span>${p.name}</span><div class="pillar-track"><i style="width:${averages[i]}%"></i></div><b>${averages[i]}%</b></div>`).join('');
}
document.querySelectorAll('.posture-filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.posture-filter').forEach(x=>x.classList.toggle('selected',x===b));renderPosture(b.dataset.cloud);}));
let toastTimer;function toast(message){const e=document.querySelector('#toast');e.textContent=message;e.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>e.classList.remove('visible'),2400);}
document.querySelector('#share-view').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);toast('View link copied to clipboard');}catch{toast('Share link ready to copy from your browser');}});
document.querySelector('#export-report').addEventListener('click',()=>{const lines=['cloudAtlas — multi-cloud operations overview','','22 catalog-checked example regions · 3 providers · illustrative workloads','19 of 22 sample regions nominal · 3 sample alerts across 2 regions','','Pillar scores and operations are illustrative, not live evidence.'];const blob=new Blob([lines.join('\n')],{type:'text/plain'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='cloudatlas-operations.txt';a.click();URL.revokeObjectURL(a.href);toast('Operations summary downloaded');});
document.querySelector('#view-checks').addEventListener('click',()=>toast('Operational checks shown are sample data'));
document.querySelector('#map-menu').addEventListener('click',()=>toast('Map options are coming soon'));
document.querySelector('.add-view').addEventListener('click',()=>toast('Saved views are coming soon'));
renderMarkers();renderPosture();

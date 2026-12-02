const providers = {aws:'AWS',gcp:'Google Cloud',azure:'Microsoft Azure',ibm:'IBM Cloud'};
const catalogs={aws:'https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions.html',gcp:'https://docs.cloud.google.com/compute/docs/regions-zones',azure:'https://learn.microsoft.com/en-us/azure/reliability/regions-list',ibm:'https://cloud.ibm.com/docs/overview?topic=overview-locations'};
const regions = [
  // AWS
  {provider:'aws',id:'us-east-1',name:'US East (N. Virginia)',place:'Ashburn, Virginia',area:'North America',lat:39.04,lon:-77.49,cluster:'ashburn',health:'watch'},
  {provider:'aws',id:'us-west-2',name:'US West (Oregon)',place:'Oregon',area:'North America',lat:45.6,lon:-120.7,health:'healthy'},
  {provider:'aws',id:'ca-west-1',name:'Canada West (Calgary)',place:'Calgary, Alberta',area:'North America',lat:51.05,lon:-114.07,health:'healthy'},
  {provider:'aws',id:'sa-east-1',name:'South America (São Paulo)',place:'São Paulo, Brazil',area:'South America',lat:-23.55,lon:-46.63,cluster:'sao-paulo',health:'healthy'},
  {provider:'aws',id:'eu-west-1',name:'Europe (Ireland)',place:'Ireland',area:'EMEA',lat:53.35,lon:-6.25,health:'healthy'},
  {provider:'aws',id:'eu-central-2',name:'Europe (Zurich)',place:'Zurich, Switzerland',area:'EMEA',lat:47.38,lon:8.54,health:'healthy'},
  {provider:'aws',id:'af-south-1',name:'Africa (Cape Town)',place:'Cape Town, South Africa',area:'EMEA',lat:-33.92,lon:18.42,health:'healthy'},
  {provider:'aws',id:'ap-southeast-1',name:'Asia Pacific (Singapore)',place:'Singapore',area:'Asia',lat:1.35,lon:103.82,health:'watch'},
  {provider:'aws',id:'ap-south-1',name:'Asia Pacific (Mumbai)',place:'Mumbai, India',area:'Asia',lat:19.08,lon:72.88,health:'healthy'},
  {provider:'aws',id:'ap-southeast-7',name:'Asia Pacific (Thailand)',place:'Bangkok, Thailand',area:'Asia',lat:13.76,lon:100.5,health:'healthy'},
  {provider:'aws',id:'ap-southeast-2',name:'Asia Pacific (Sydney)',place:'Sydney, Australia',area:'Oceania',lat:-33.87,lon:151.2,cluster:'sydney',health:'watch'},
  {provider:'aws',id:'ap-southeast-4',name:'Asia Pacific (Melbourne)',place:'Melbourne, Australia',area:'Oceania',lat:-37.81,lon:144.96,cluster:'melbourne',health:'healthy'},
  {provider:'aws',id:'ap-southeast-6',name:'Asia Pacific (New Zealand)',place:'Auckland, New Zealand',area:'Oceania',lat:-36.85,lon:174.76,cluster:'auckland',health:'healthy'},
  // Google Cloud
  {provider:'gcp',id:'us-central1',name:'Council Bluffs, Iowa',place:'Council Bluffs, Iowa',area:'North America',lat:41.26,lon:-95.86,health:'healthy'},
  {provider:'gcp',id:'us-west2',name:'Los Angeles, California',place:'Los Angeles, California',area:'North America',lat:34.05,lon:-118.25,health:'healthy'},
  {provider:'gcp',id:'northamerica-south1',name:'Querétaro, Mexico',place:'Querétaro, Mexico',area:'North America',lat:20.59,lon:-100.39,health:'healthy'},
  {provider:'gcp',id:'southamerica-east1',name:'São Paulo, Brazil',place:'Osasco, São Paulo, Brazil',area:'South America',lat:-23.53,lon:-46.78,cluster:'sao-paulo',health:'watch'},
  {provider:'gcp',id:'southamerica-west1',name:'Santiago, Chile',place:'Santiago, Chile',area:'South America',lat:-33.45,lon:-70.67,cluster:'santiago',health:'healthy'},
  {provider:'gcp',id:'europe-west1',name:'Belgium',place:'St. Ghislain, Belgium',area:'EMEA',lat:50.45,lon:3.82,health:'healthy'},
  {provider:'gcp',id:'europe-central2',name:'Warsaw, Poland',place:'Warsaw, Poland',area:'EMEA',lat:52.23,lon:21.01,health:'healthy'},
  {provider:'gcp',id:'europe-southwest1',name:'Madrid, Spain',place:'Madrid, Spain',area:'EMEA',lat:40.42,lon:-3.7,cluster:'madrid',health:'healthy'},
  {provider:'gcp',id:'asia-east1',name:'Taiwan',place:'Changhua County, Taiwan',area:'Asia',lat:24.07,lon:120.54,health:'healthy'},
  {provider:'gcp',id:'asia-south2',name:'Delhi, India',place:'Delhi, India',area:'Asia',lat:28.61,lon:77.21,health:'watch'},
  {provider:'gcp',id:'asia-southeast2',name:'Jakarta, Indonesia',place:'Jakarta, Indonesia',area:'Asia',lat:-6.2,lon:106.85,health:'healthy'},
  {provider:'gcp',id:'australia-southeast1',name:'Sydney, Australia',place:'Sydney, Australia',area:'Oceania',lat:-33.87,lon:151.2,cluster:'sydney',health:'healthy'},
  {provider:'gcp',id:'australia-southeast2',name:'Melbourne, Australia',place:'Melbourne, Australia',area:'Oceania',lat:-37.81,lon:144.96,cluster:'melbourne',health:'healthy'},
  // Microsoft Azure
  {provider:'azure',id:'northcentralus',name:'North Central US',place:'Illinois, United States',area:'North America',lat:41.88,lon:-87.63,health:'healthy'},
  {provider:'azure',id:'westus3',name:'West US 3',place:'Phoenix, Arizona',area:'North America',lat:33.45,lon:-112.07,health:'healthy'},
  {provider:'azure',id:'canadaeast',name:'Canada East',place:'Quebec, Canada',area:'North America',lat:46.81,lon:-71.21,health:'healthy'},
  {provider:'azure',id:'brazilsouth',name:'Brazil South',place:'São Paulo State, Brazil',area:'South America',lat:-23.55,lon:-46.63,cluster:'sao-paulo',health:'healthy'},
  {provider:'azure',id:'brazilsoutheast',name:'Brazil Southeast',place:'Rio de Janeiro, Brazil · restricted access',area:'South America',lat:-22.91,lon:-43.2,cluster:'rio',health:'watch'},
  {provider:'azure',id:'chilecentral',name:'Chile Central',place:'Santiago, Chile',area:'South America',lat:-33.45,lon:-70.67,cluster:'santiago',health:'healthy'},
  {provider:'azure',id:'norwayeast',name:'Norway East',place:'Norway',area:'EMEA',lat:59.91,lon:10.75,health:'healthy'},
  {provider:'azure',id:'italynorth',name:'Italy North',place:'Milan, Italy',area:'EMEA',lat:45.46,lon:9.19,health:'healthy'},
  {provider:'azure',id:'swedencentral',name:'Sweden Central',place:'Gävle, Sweden',area:'EMEA',lat:60.67,lon:17.14,health:'healthy'},
  {provider:'azure',id:'japaneast',name:'Japan East',place:'Tokyo, Saitama, Japan',area:'Asia',lat:35.68,lon:139.69,cluster:'tokyo',health:'healthy'},
  {provider:'azure',id:'koreacentral',name:'Korea Central',place:'Seoul, South Korea',area:'Asia',lat:37.57,lon:126.98,health:'healthy'},
  {provider:'azure',id:'centralindia',name:'Central India',place:'Pune, India',area:'Asia',lat:18.52,lon:73.86,health:'watch'},
  {provider:'azure',id:'australiaeast',name:'Australia East',place:'New South Wales, Australia',area:'Oceania',lat:-33.87,lon:151.2,cluster:'sydney',health:'healthy'},
  {provider:'azure',id:'australiasoutheast',name:'Australia Southeast',place:'Victoria, Australia',area:'Oceania',lat:-37.81,lon:144.96,cluster:'melbourne',health:'healthy'},
  {provider:'azure',id:'newzealandnorth',name:'New Zealand North',place:'Auckland, New Zealand',area:'Oceania',lat:-36.85,lon:174.76,cluster:'auckland',health:'healthy'},
  // IBM Cloud
  {provider:'ibm',id:'us-south',name:'Dallas',place:'Dallas, Texas',area:'North America',lat:32.78,lon:-96.8,health:'healthy'},
  {provider:'ibm',id:'us-east',name:'Washington DC',place:'Washington, DC',area:'North America',lat:38.91,lon:-77.04,health:'healthy'},
  {provider:'ibm',id:'ca-mon',name:'Montreal',place:'Montréal, Quebec',area:'North America',lat:45.5,lon:-73.57,health:'watch'},
  {provider:'ibm',id:'br-sao',name:'Sao Paulo',place:'São Paulo, Brazil',area:'South America',lat:-23.55,lon:-46.63,cluster:'sao-paulo',health:'healthy'},
  {provider:'ibm',id:'eu-de',name:'Frankfurt',place:'Frankfurt, Germany',area:'EMEA',lat:50.11,lon:8.68,health:'healthy'},
  {provider:'ibm',id:'eu-gb',name:'London',place:'London, United Kingdom',area:'EMEA',lat:51.51,lon:-0.12,cluster:'london',health:'healthy'},
  {provider:'ibm',id:'eu-es',name:'Madrid',place:'Madrid, Spain',area:'EMEA',lat:40.42,lon:-3.7,cluster:'madrid',health:'healthy'},
  {provider:'ibm',id:'jp-tok',name:'Tokyo',place:'Tokyo, Japan',area:'Asia',lat:35.68,lon:139.69,cluster:'tokyo',health:'healthy'},
  {provider:'ibm',id:'jp-osa',name:'Osaka',place:'Osaka, Japan',area:'Asia',lat:34.69,lon:135.5,health:'healthy'},
  {provider:'ibm',id:'in-che',name:'Chennai - Airtel',place:'Chennai, India',area:'Asia',lat:13.08,lon:80.27,health:'healthy'},
  {provider:'ibm',id:'au-syd',name:'Sydney',place:'Sydney, Australia',area:'Oceania',lat:-33.87,lon:151.2,cluster:'sydney',health:'healthy'}
];
const areas=['North America','South America','EMEA','Asia','Oceania'];
const pillars=['Operational excellence','Security','Reliability','Performance efficiency','Cost optimization','Sustainability'];
const posture={aws:[84,91,88,79,74,68],gcp:[78,86,83,88,81,80],azure:[82,89,81,78,79,73],ibm:[80,87,85,81,77,75]};
const incidents=[
  {provider:'aws',id:'us-east-1',severity:'P1',title:'Playback manifest latency',impact:'84,200 viewers',time:'4 min ago',log:'Origin read timeout · retry budget exceeded'},
  {provider:'gcp',id:'europe-west1',severity:'P2',title:'Personalization queue delay',impact:'42,600 viewers',time:'12 min ago',log:'Consumer lag above 90s · Belgium'},
  {provider:'azure',id:'japaneast',severity:'P2',title:'Catalog lookup errors',impact:'31,800 viewers',time:'19 min ago',log:'Connection pool saturation · Japan East'},
  {provider:'ibm',id:'us-south',severity:'P3',title:'Playback event ingest lag',impact:'25,600 viewers',time:'27 min ago',log:'Batch flush delayed · Dallas'}
];
const databases=[
  {name:'Playback state cluster',engine:'Amazon Aurora PostgreSQL',provider:'aws',region:'us-east-1',qps:'1.42M',p95:'38 ms',health:'Healthy',load:87},
  {name:'Viewer catalog',engine:'Cloud SQL for PostgreSQL',provider:'gcp',region:'us-central1',qps:'1.18M',p95:'42 ms',health:'Healthy',load:74},
  {name:'Entitlement store',engine:'Azure Database for PostgreSQL',provider:'azure',region:'japaneast',qps:'960K',p95:'51 ms',health:'Watch',load:63},
  {name:'Playback event ledger',engine:'IBM Db2',provider:'ibm',region:'eu-de',qps:'740K',p95:'47 ms',health:'Healthy',load:52}
];
const queryEvents=[
  {time:'14:32:08',severity:'P1',provider:'aws',region:'us-east-1',query:'origin_manifest_read · timeout_ms=2400',impact:'84.2K viewers'},
  {time:'14:24:51',severity:'P2',provider:'gcp',region:'europe-west1',query:'viewer_recommendations · queue_lag=94s',impact:'42.6K viewers'},
  {time:'14:17:14',severity:'P2',provider:'azure',region:'japaneast',query:'catalog_lookup · pool_wait=780ms',impact:'31.8K viewers'},
  {time:'14:09:38',severity:'P3',provider:'ibm',region:'us-south',query:'playback_event_insert · flush_lag=21s',impact:'25.6K viewers'},
  {time:'13:58:03',severity:'P3',provider:'aws',region:'eu-central-2',query:'profile_cache_read · hit_ratio=0.82',impact:'3.4K viewers'}
];
const markers=document.querySelector('#region-markers');
const detailContent=document.querySelector('#detail-content');
const emptyDetail=document.querySelector('.detail-empty');
const search=document.querySelector('#region-search');
let providerFilter='all',areaFilter='all',query='',selectedId=null;
const regionById=id=>regions.find(r=>r.id===id);
function mapPoint(r){return{x:((r.lon+180)/360)*markers.clientWidth,y:((90-r.lat)/180)*markers.clientHeight};}
function geoDistance(a,b){const rad=Math.PI/180,lat1=a.lat*rad,lat2=b.lat*rad,dLat=(b.lat-a.lat)*rad,dLon=(b.lon-a.lon)*rad,h=Math.sin(dLat/2)**2+Math.cos(lat1)*Math.cos(lat2)*Math.sin(dLon/2)**2;return 6371*2*Math.asin(Math.sqrt(h));}
function visibleRegions(){const selected=providerFilter==='all'?Object.keys(providers):providerFilter.split(',');return regions.filter(r=>selected.includes(r.provider)&&(areaFilter==='all'||r.area===areaFilter)&&`${r.name} ${r.place} ${r.id} ${providers[r.provider]}`.toLowerCase().includes(query));}
function renderMarkers(){markers.innerHTML='';const visible=visibleRegions(),base=new Map();visible.forEach(r=>{const key=r.cluster||r.id;if(!base.has(key))base.set(key,[]);base.get(key).push(r);});const groups=[];base.forEach(group=>{const center={lat:group.reduce((n,r)=>n+r.lat,0)/group.length,lon:group.reduce((n,r)=>n+r.lon,0)/group.length};let nearby=groups.find(g=>geoDistance(g.center,center)<400);if(nearby){nearby.regions.push(...group);nearby.center={lat:nearby.regions.reduce((n,r)=>n+r.lat,0)/nearby.regions.length,lon:nearby.regions.reduce((n,r)=>n+r.lon,0)/nearby.regions.length};}else groups.push({regions:[...group],center});});groups.forEach(({regions:group,center})=>{const chosen=group.find(r=>r.id===selectedId)||group[0],point={x:((center.lon+180)/360)*markers.clientWidth,y:((90-center.lat)/180)*markers.clientHeight},b=document.createElement('button'),cluster=group.length>1;b.className=`marker ${cluster?'cluster-marker':chosen.provider}${group.some(r=>r.health==='watch')?' needs-review':''}${group.some(r=>r.id===selectedId)?' selected':''}`;b.style.left=`${point.x}px`;b.style.top=`${point.y}px`;b.setAttribute('aria-label',cluster?`${group.length} nearby cloud regions: ${group.map(r=>`${r.name} · ${providers[r.provider]} · ${r.id} · ${r.place}`).join('; ')}`:`${chosen.name}, ${providers[chosen.provider]}, region ${chosen.id}, ${chosen.health==='watch'?'needs review':'nominal'}`);b.innerHTML=cluster?`<span class="cluster-core">${group.map(r=>`<i class="provider-dot ${r.provider}"></i>`).join('')}</span><span class="marker-label">${group.length} nearby region entries</span>`:`<span class="marker-core"></span><span class="marker-label">${chosen.name} · ${chosen.id}</span>`;b.addEventListener('click',()=>cluster?showRegionChoices(group):selectRegion(chosen.id));markers.append(b);});if(selectedId&&!visible.some(r=>r.id===selectedId))showEmptyDetail();document.querySelector('.map-caption span:nth-child(2)').textContent=`${visible.length} selected region examples`;}
function showRegionChoices(group){emptyDetail.hidden=true;detailContent.hidden=false;detailContent.innerHTML=`<div class="detail-overline"><span>NEARBY CATALOG REGIONS</span><span>${group.length} ENTRIES</span></div><h3 class="detail-region-name">Choose a region</h3><div class="detail-location">Nearby map points are grouped to prevent overlap. Each option keeps its catalog metro and exact region ID.</div><div class="region-choice-list">${group.map(r=>`<button class="region-choice" data-region="${r.id}"><span class="provider-dot ${r.provider}"></span><span><b>${r.name}</b><small>${providers[r.provider]} · ${r.id} · ${r.place}</small></span><span>→</span></button>`).join('')}</div>`;detailContent.querySelectorAll('[data-region]').forEach(b=>b.addEventListener('click',()=>selectRegion(b.dataset.region)));}
function selectRegion(id){const r=regionById(id);if(!r)return;selectedId=id;emptyDetail.hidden=true;detailContent.hidden=false;detailContent.innerHTML=`<div class="detail-overline"><span>${r.area.toUpperCase()} · ${r.health==='watch'?'WATCH':'NOMINAL'}</span><span>${r.id}</span></div><h3 class="detail-region-name">${r.name}</h3><div class="detail-location">${r.place}</div><div class="detail-provider"><span class="provider-dot ${r.provider}"></span>${providers[r.provider]}</div><div class="detail-divider"></div><div class="detail-section-title">REGION PROFILE · DEMO METRICS</div><div class="ops-facts"><div><span>Viewers served</span><b>${(82000+regions.indexOf(r)*1137).toLocaleString()}</b></div><div><span>Workload cells</span><b>${4+regions.indexOf(r)%9}</b></div><div><span>p95 response</span><b>${28+regions.indexOf(r)*3%79} ms</b></div><div><span>Open alerts</span><b>${r.health==='watch'?'2':'0'}</b></div></div><a class="catalog-link" href="${catalogs[r.provider]}" target="_blank" rel="noreferrer">Open official ${providers[r.provider]} region catalog ↗</a><div class="zones-note">Catalog name and region ID are provider-authentic. Map point is an approximate reference, not a data-center address. Operational values are sample telemetry.</div>`;renderMarkers();}
function showEmptyDetail(){selectedId=null;detailContent.hidden=true;emptyDetail.hidden=false;renderMarkers();}
function renderCoverage(){const order=['aws','gcp','azure','ibm'];document.querySelector('#coverage-grid').innerHTML=`<div class="coverage-row coverage-head"><span>CLOUD</span>${areas.map(a=>`<span>${a}</span>`).join('')}</div>`+order.map(p=>`<div class="coverage-row"><b><i class="provider-dot ${p}"></i>${providers[p]}</b>${areas.map(a=>{const n=regions.filter(r=>r.provider===p&&r.area===a).length;return `<span class="coverage-count ${n<3?'gap':''}"><b>${n} / 3</b><small>${n<3?`${3-n} fewer selected`:'sample cap'}</small></span>`;}).join('')}</div>`).join('');}
function renderPosture(cloud='all'){const selected=cloud==='all'?Object.keys(providers):[cloud],scores=pillars.map((_,i)=>Math.round(selected.reduce((n,p)=>n+posture[p][i],0)/selected.length));document.querySelector('#posture-overall').innerHTML=`${Math.round(scores.reduce((a,b)=>a+b,0)/scores.length)}%<small>sample</small>`;document.querySelector('#pillar-list').innerHTML=pillars.map((name,i)=>`<div class="pillar-row"><span>${name}</span><div class="pillar-track"><i style="width:${scores[i]}%"></i></div><b>${scores[i]}%</b></div>`).join('');}
function renderIncidents(){document.querySelector('#impact-list').innerHTML=incidents.map(x=>{const r=regionById(x.id);return `<div class="impact-row"><span class="severity-badge ${x.severity.toLowerCase()}">${x.severity}</span><div class="impact-main"><b>${providers[x.provider]} · ${r.name}</b><small>${x.title} · ${x.time}</small></div><strong>${x.impact}</strong><div class="impact-log">${x.log}</div></div>`;}).join('');document.querySelector('#alert-examples').innerHTML=incidents.map(x=>`<div class="alert-example"><span class="severity-badge ${x.severity.toLowerCase()}">${x.severity}</span><span><b>${x.title}</b><small>${providers[x.provider]} · ${regionById(x.id).name}</small></span><strong>${x.impact}</strong></div>`).join('');}
function renderDatabases(){document.querySelector('#database-rows').innerHTML=databases.map(d=>`<tr data-search="${`${d.name} ${d.engine} ${providers[d.provider]} ${d.region}`.toLowerCase()}"><td><b>${d.name}</b><small>${d.engine}</small></td><td><span class="provider-label"><i class="provider-dot ${d.provider}"></i>${providers[d.provider]}</span></td><td><code>${d.region}</code></td><td>${d.qps}</td><td>${d.p95}</td><td><span class="db-health ${d.health==='Watch'?'watch':''}">${d.health}</span></td></tr>`).join('');document.querySelector('#query-bars').innerHTML=databases.map(d=>`<div class="query-bar-row"><div><span>${providers[d.provider]}</span><b>${d.qps}/s</b></div><i><span style="width:${d.load}%"></span></i></div>`).join('');document.querySelector('#query-event-rows').innerHTML=queryEvents.map(e=>`<tr data-search="${`${e.time} ${e.severity} ${providers[e.provider]} ${regionById(e.region).name} ${e.query}`.toLowerCase()}"><td><code>${e.time}</code></td><td><span class="severity-badge ${e.severity.toLowerCase()}">${e.severity}</span></td><td><span class="provider-label"><i class="provider-dot ${e.provider}"></i>${providers[e.provider]}</span><small>${regionById(e.region).name} <code>${e.region}</code></small></td><td><code>${e.query}</code></td><td>${e.impact}</td></tr>`).join('');}
function setView(name){document.querySelectorAll('[data-view]').forEach(b=>{const active=b.dataset.view===name;b.classList.toggle('active',active);b.setAttribute('aria-selected',String(active));});document.querySelectorAll('[data-view-panel]').forEach(p=>p.hidden=p.dataset.viewPanel!==name);document.querySelector('#view-breadcrumb').textContent=name==='regions'?'Regions & operations':'Databases & queries';if(name==='regions')renderMarkers();}
document.querySelectorAll('[data-view]').forEach(b=>b.addEventListener('click',()=>setView(b.dataset.view)));
document.querySelectorAll('.provider-filter').forEach(b=>b.addEventListener('click',()=>{const value=b.dataset.provider;if(value==='all'){providerFilter='all';document.querySelectorAll('.provider-filter').forEach(x=>x.classList.add('selected'));document.querySelector('[data-provider="all"] .filter-check').textContent='✓';}else{b.classList.toggle('selected');const selected=Object.keys(providers).filter(p=>document.querySelector(`[data-provider="${p}"]`).classList.contains('selected'));providerFilter=selected.length===4?'all':selected.length?selected.join(','):'none';document.querySelector('[data-provider="all"]').classList.toggle('selected',selected.length===4);document.querySelector('[data-provider="all"] .filter-check').textContent=selected.length===4?'✓':'·';}renderMarkers();}));
document.querySelectorAll('.area-filter').forEach(b=>b.addEventListener('click',()=>{areaFilter=b.dataset.area;document.querySelectorAll('.area-filter').forEach(x=>x.classList.toggle('selected',x===b));renderMarkers();}));
search.addEventListener('input',e=>{query=e.target.value.trim().toLowerCase();renderMarkers();});
search.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();}});
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search.focus();}if(e.key==='Escape'&&document.activeElement===search){search.value='';query='';renderMarkers();search.blur();}});
window.addEventListener('resize',renderMarkers);
document.querySelector('#query-search').addEventListener('input',e=>{const q=e.target.value.trim().toLowerCase();document.querySelectorAll('#database-rows tr,#query-event-rows tr').forEach(row=>row.hidden=!row.dataset.search.includes(q));});
document.querySelectorAll('.posture-filter').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.posture-filter').forEach(x=>x.classList.toggle('selected',x===b));renderPosture(b.dataset.cloud);}));
let toastTimer;function toast(message){const el=document.querySelector('#toast');el.textContent=message;el.classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('visible'),2400);}
document.querySelector('#share-view').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(location.href);toast('Demo link copied to clipboard');}catch{toast('Demo link ready to copy from your browser');}});
document.querySelector('#export-report').addEventListener('click',()=>{const lines=['cloudAtlas — Demo Preview','52 catalog-checked region examples across 4 providers and 5 geographies','Viewer, incident, alert, database, query, and architecture values are sample data.'];const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([lines.join('\n')],{type:'text/plain'}));a.download='cloudatlas-demo-report.txt';a.click();URL.revokeObjectURL(a.href);toast('Demo summary downloaded');});
document.querySelector('#map-menu').addEventListener('click',()=>toast('Map labels show provider region catalog names'));
document.querySelector('.add-view').addEventListener('click',()=>toast('Saved views are coming soon'));
renderMarkers();renderCoverage();renderPosture();renderIncidents();renderDatabases();

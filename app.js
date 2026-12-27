const img=id=>'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=1000&q=80';
const seed=[
{title:'Al Nakheel Garden Villa',city:'Riyadh · Al Nakheel',type:'Villa',price:4850000,beds:6,baths:7,area:620,img:img('photo-1600596542815-ffad4c1539a9'),status:'Available'},
{title:'Corniche Sky Penthouse',city:'Jeddah · Al Corniche',type:'Penthouse',price:3900000,beds:4,baths:5,area:380,img:img('photo-1512917774080-9991f1c4c750'),status:'Available'},
{title:'Hittin Modern Apartment',city:'Riyadh · Hittin',type:'Apartment',price:1250000,beds:3,baths:3,area:185,img:img('photo-1560448204-e02f11c3d0e2'),status:'Available'},
{title:'Al Khobar Bay Duplex',city:'Khobar · Al Bandariyah',type:'Duplex',price:2350000,beds:5,baths:4,area:340,img:img('photo-1600585154340-be6161a56a0c'),status:'Reserved'},
{title:'Diplomatic Quarter Villa',city:'Riyadh · DQ',type:'Villa',price:7200000,beds:7,baths:8,area:850,img:img('photo-1600607687920-4e2a09cf159d'),status:'Available'},
{title:'Obhur Marina Apartment',city:'Jeddah · Obhur',type:'Apartment',price:980000,beds:2,baths:2,area:140,img:img('photo-1502672260266-1c1ef2d93688'),status:'Available'}];
let saved=[];try{saved=JSON.parse(localStorage.getItem('darListings')||'[]')}catch(e){}
const properties=seed.concat(saved);
const money=n=>'SAR '+Number(n).toLocaleString('en-US');
function render(list){const g=document.getElementById('grid');if(!g)return;document.getElementById('empty').hidden=list.length>0;g.innerHTML=list.map(p=>'<article class="card"><img src="'+p.img+'" alt="'+p.title+'"><div><span class="tag">'+p.type+' · '+p.status+'</span><h3>'+p.title+'</h3><p class="meta">📍 '+p.city+'</p><p class="meta">🛏 '+p.beds+' beds · 🛁 '+p.baths+' baths · 📐 '+p.area+' m²</p><p class="price">'+money(p.price)+'</p><a class="btn" href="#contact">Book a viewing</a></div></article>').join('')}
render(properties);
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');render(b.dataset.f==='All'?properties:properties.filter(p=>p.type===b.dataset.f))});
const sf=document.getElementById('searchForm');if(sf)sf.onsubmit=e=>{e.preventDefault();const q=document.getElementById('q').value.toLowerCase(),t=document.getElementById('type').value;render(properties.filter(p=>(!t||p.type===t)&&(p.title+' '+p.city+' '+p.type).toLowerCase().includes(q)));document.getElementById('listings').scrollIntoView({behavior:'smooth'})};
const cf=document.getElementById('contactForm');if(cf)cf.onsubmit=e=>{e.preventDefault();document.getElementById('thanks').hidden=false;cf.reset()};

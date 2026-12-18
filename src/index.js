const PAGE = String.raw`<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#123b35"><title>Home — Find your place</title><meta name="description" content="Discover homes, apartments, land and commercial property across South Africa and Africa."><link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"><style>
:root{--ink:#172b28;--green:#17483e;--lime:#d6ef8b;--muted:#697874;--line:#e5ebe8;--paper:#f5f7f5}*{box-sizing:border-box}body{margin:0;font-family:Arial,Helvetica,sans-serif;color:var(--ink);background:#fff}a{color:inherit;text-decoration:none}button,input,select{font:inherit}button{cursor:pointer}.top{height:76px;display:flex;align-items:center;justify-content:space-between;padding:0 5.5%;border-bottom:1px solid var(--line);position:sticky;top:0;background:#fff;z-index:500}.brand{font-size:27px;font-weight:800;letter-spacing:-1.5px;color:var(--green)}.brand span{color:#9bbd51}.nav{display:flex;gap:27px;align-items:center;font-size:14px;font-weight:700}.nav a:hover{color:#62843c}.btn{border:0;border-radius:9px;padding:13px 18px;font-weight:700}.btn.dark{background:var(--green);color:white}.btn.light{background:#eef3e9;color:var(--green)}.btn.lime{background:var(--lime);color:#1d382e}.hero{background:linear-gradient(110deg,rgba(10,40,34,.88),rgba(10,40,34,.26)),url('https://images.unsplash.com/photo-160059학?auto=format&fit=crop&w=2000&q=85');background-image:linear-gradient(110deg,rgba(10,40,34,.88),rgba(10,40,34,.26)),url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85');background-size:cover;background-position:center;min-height:490px;padding:85px 6% 55px;color:#fff}.hero h1{font-size:clamp(38px,5vw,66px);line-height:1.03;max-width:690px;margin:0 0 18px;letter-spacing:-2px}.hero p{font-size:18px;color:#e4eee9;margin-bottom:32px}.searchbox{max-width:980px;background:#fff;border-radius:13px;padding:12px;display:grid;grid-template-columns:1.1fr 1.3fr 1fr 1fr auto;gap:8px;box-shadow:0 15px 45px #0003}.searchbox select,.searchbox input{min-width:0;border:0;border-right:1px solid var(--line);padding:12px;color:#34433e;outline:none}.section{padding:55px 6%}.sectionhead{display:flex;align-items:end;justify-content:space-between;gap:20px;margin-bottom:25px}.section h2{font-size:30px;margin:0 0 8px;letter-spacing:-1px}.sub{color:var(--muted);margin:0}.types{display:grid;grid-template-columns:repeat(4,1fr);gap:15px}.type{border:1px solid var(--line);border-radius:12px;padding:20px;display:flex;gap:13px;align-items:center;font-weight:700}.type b{font-size:26px}.type:hover{border-color:#9bbd51;background:#fbfdf8}.mapwrap{background:var(--paper);padding:42px 6%}.mapbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:17px}.mapbar h2{margin:0;font-size:30px}#map{height:440px;border-radius:15px;border:1px solid var(--line);z-index:1}.filters{display:flex;gap:9px;flex-wrap:wrap;margin:18px 0}.filters select,.filters input{padding:11px;border:1px solid var(--line);border-radius:8px;background:white}.cards{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.listing{border:1px solid var(--line);border-radius:13px;overflow:hidden;background:white;transition:.2s}.listing:hover{transform:translateY(-3px);box-shadow:0 12px 30px #183c3012}.listing img{width:100%;height:210px;object-fit:cover;background:#e8eeea}.listingbody{padding:17px}.price{font-size:22px;font-weight:800;color:var(--green)}.meta{color:var(--muted);font-size:13px;margin:10px 0}.listing h3{font-size:17px;margin:9px 0}.pill{font-size:11px;font-weight:800;background:#eef4e8;color:#42652c;padding:6px 9px;border-radius:20px}.listingfoot{display:flex;justify-content:space-between;align-items:center;margin-top:13px}.empty{padding:35px;text-align:center;color:var(--muted);grid-column:1/-1}.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}.step{background:#f5f7f5;border-radius:13px;padding:25px}.step strong{font-size:20px}.cta{background:var(--green);color:white;padding:48px 6%;display:flex;justify-content:space-between;align-items:center;gap:25px}.cta h2{font-size:30px;margin:0 0 9px}.footer{background:#102f29;color:#d8e5df;padding:45px 6%;display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap}.footer small{color:#9cb2a8}.modal{position:fixed;inset:0;background:#071c18a8;z-index:1000;display:none;align-items:center;justify-content:center;padding:20px}.modal.show{display:flex}.panel{background:white;border-radius:15px;padding:28px;width:min(460px,100%);max-height:90vh;overflow:auto}.panel h2{margin-top:0}.panel input,.panel select,.panel textarea{width:100%;padding:12px;border:1px solid var(--line);border-radius:8px;margin:7px 0 13px}.panel label{font-size:13px;font-weight:700}.panel .btn{width:100%}.close{float:right;border:0;background:none;font-size:24px}.dash{display:none;background:#f6f8f6;padding:30px 6%;min-height:300px}.dashgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.stat{background:white;padding:20px;border:1px solid var(--line);border-radius:10px}.notice{padding:12px;border-radius:8px;background:#eff6e8;color:#31552c;margin:10px 0;display:none}
@media(max-width:850px){.nav{gap:12px}.nav .hide{display:none}.searchbox{grid-template-columns:1fr 1fr}.searchbox select,.searchbox input{border:1px solid var(--line);border-radius:7px}.cards{grid-template-columns:repeat(2,1fr)}.types{grid-template-columns:repeat(2,1fr)}}@media(max-width:560px){.top{padding:0 4%;height:65px}.nav{font-size:12px}.nav a:nth-child(2){display:none}.hero{padding:65px 5%;min-height:530px}.searchbox{grid-template-columns:1fr}.searchbox select,.searchbox input{border:1px solid var(--line)}.section,.mapwrap{padding:38px 5%}.cards,.steps{grid-template-columns:1fr}.types{grid-template-columns:1fr 1fr}.listing img{height:190px}.cta{display:block}.dashgrid{grid-template-columns:1fr}}
</style></head><body>
<header class="top"><a class="brand" href="#">home<span>.</span></a><nav class="nav"><a class="hide" href="#explore">Explore</a><a class="hide" href="#mapsection">Map search</a><a href="#list">List property</a><a href="#" onclick="openAuth('login');return false">Log in</a><button class="btn dark" onclick="openAuth('register')">Create account</button></nav></header>
<section class="hero"><h1>Find a place<br>to call home.</h1><p>Discover property to buy, rent or invest in — across South Africa and beyond.</p><div class="searchbox"><select id="purpose"><option value="">Buy or rent</option><option value="sale">For sale</option><option value="rent">To rent</option></select><select id="kind"><option value="">All property types</option><option>House</option><option>Apartment</option><option>Commercial</option><option>Land</option><option>Farm</option><option>Room</option></select><input id="place" placeholder="City, suburb or area"><select id="maxprice"><option value="">Any price</option><option value="1000000">Under R1m</option><option value="3000000">Under R3m</option><option value="5000000">Under R5m</option><option value="10000">Rent under R10k</option><option value="20000">Rent under R20k</option></select><button class="btn lime" onclick="searchListings()">Search</button></div></section>
<section class="section" id="explore"><div class="sectionhead"><div><h2>Explore property</h2><p class="sub">Find the right space for your next chapter.</p></div><a href="#mapsection">Explore the map →</a></div><div class="types"><a class="type" href="#list" onclick="setKind('House')"><b>⌂</b> Houses</a><a class="type" href="#list" onclick="setKind('Apartment')"><b>▦</b> Apartments</a><a class="type" href="#list" onclick="setKind('Commercial')"><b>⌂</b> Commercial</a><a class="type" href="#list" onclick="setKind('Land')"><b>▧</b> Land & farms</a></div></section>
<section class="mapwrap" id="mapsection"><div class="mapbar"><div><h2>Explore on the map</h2><p class="sub">Discover properties by location.</p></div><button class="btn light" onclick="locateMe()">Near me</button></div><div id="map"></div><div class="filters"><select id="mapPurpose" onchange="searchListings()"><option value="">Buy & rent</option><option value="sale">For sale</option><option value="rent">To rent</option></select><select id="mapKind" onchange="searchListings()"><option value="">All types</option><option>House</option><option>Apartment</option><option>Commercial</option><option>Land</option><option>Farm</option></select><input id="mapArea" placeholder="Search city or suburb"><button class="btn dark" onclick="document.getElementById('place').value=document.getElementById('mapArea').value;searchListings()">Apply area</button></div></section>
<section class="section" id="list"><div class="sectionhead"><div><h2>Latest properties</h2><p class="sub">New opportunities from owners and property professionals.</p></div><a href="#mapsection">View map →</a></div><div id="cards" class="cards"><div class="empty">Loading property listings…</div></div></section>
<section class="section"><div class="sectionhead"><div><h2>Everything you need, in one place.</h2><p class="sub">A simpler way to find, list and manage property.</p></div></div><div class="steps"><div class="step"><strong>For buyers & renters</strong><p>Save favourites, request viewings, contact agents and track your enquiries from your personal dashboard.</p><button class="btn light" onclick="openAuth('register')">Create free account</button></div><div class="step"><strong>For property owners</strong><p>Publish your property, add photos and manage enquiries from one place.</p><button class="btn light" onclick="openListing()">List a property</button></div><div class="step"><strong>For agents & agencies</strong><p>Build your professional profile, manage listings, follow leads and grow your property business.</p><button class="btn light" onclick="openAuth('register','agent')">Join as an agent</button></div></div></section>
<section class="cta"><div><h2>Your property journey starts here.</h2><p>Join Home and make your next move with confidence.</p></div><button class="btn lime" onclick="openAuth('register')">Get started</button></section>
<footer class="footer"><div><div class="brand" style="color:white">home<span>.</span></div><p>Find your place. Make your move.</p><small>South Africa · SADC · Africa</small></div><div><b>Explore</b><p><a href="#list">Properties for sale</a><br><a href="#list">Properties to rent</a><br><a href="#mapsection">Map search</a></p></div><div><b>Professionals</b><p><a href="#" onclick="openAuth('register','agent');return false">Join as agent</a><br><a href="#" onclick="openAuth('register','agency');return false">Agency registration</a></p></div><div><b>Account</b><p><a href="#" onclick="openAuth('login');return false">Log in</a><br><a href="#" onclick="openAuth('register');return false">Create account</a></p></div></footer>
<section class="dash" id="dashboard"><div class="sectionhead"><div><h2>Your dashboard</h2><p class="sub" id="welcome"></p></div><button class="btn light" onclick="logout()">Sign out</button></div><div class="dashgrid"><div class="stat"><b>Saved properties</b><h2 id="savedCount">0</h2></div><div class="stat"><b>My listings</b><h2 id="myCount">0</h2></div><div class="stat"><b>Account type</b><h2 id="roleCount">Personal</h2></div></div><div style="margin-top:20px"><button class="btn dark" onclick="openListing()">+ Add a property</button></div><div id="dashListings" class="cards" style="margin-top:20px"></div></section>
<div class="modal" id="authModal"><div class="panel"><button class="close" onclick="closeModal('authModal')">×</button><h2 id="authTitle">Welcome to Home</h2><p class="sub">Your property journey, all in one place.</p><div class="notice" id="authNotice"></div><form id="authForm"><label>Full name</label><input id="authName" autocomplete="name" placeholder="Your name"><label>Email address</label><input id="authEmail" type="email" required autocomplete="email" placeholder="you@example.com"><label>Password</label><input id="authPassword" type="password" required minlength="8" autocomplete="current-password" placeholder="At least 8 characters"><label id="roleLabel">Account type</label><select id="authRole"><option value="personal">Buyer / renter / owner</option><option value="agent">Real estate agent</option><option value="agency">Agency</option></select><button class="btn dark" id="authSubmit" type="submit">Create account</button></form><p style="font-size:13px">Already registered? <a href="#" onclick="openAuth('login');return false" style="color:#285e4d">Log in</a></p></div></div>
<div class="modal" id="listingModal"><div class="panel"><button class="close" onclick="closeModal('listingModal')">×</button><h2>List a property</h2><p class="sub">Add the details below. You can add photos in a later edit.</p><div class="notice" id="listingNotice"></div><form id="listingForm"><label>Property title</label><input id="lTitle" required placeholder="e.g. Modern family home in Midrand"><label>Listing purpose</label><select id="lPurpose"><option value="sale">For sale</option><option value="rent">To rent</option></select><label>Property type</label><select id="lType"><option>House</option><option>Apartment</option><option>Commercial</option><option>Land</option><option>Farm</option><option>Room</option></select><label>Price (ZAR)</label><input id="lPrice" type="number" min="1" required placeholder="2500000"><label>City / suburb</label><input id="lCity" required placeholder="Johannesburg, Gauteng"><label>Street address (optional)</label><input id="lAddress" placeholder="Address"><label>Bedrooms</label><input id="lBeds" type="number" min="0" placeholder="3"><label>Bathrooms</label><input id="lBaths" type="number" min="0" placeholder="2"><label>Short description</label><textarea id="lDesc" rows="3" placeholder="Describe the property"></textarea><button class="btn dark" type="submit">Publish listing</button></form></div></div>
<script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script>
var token=localStorage.getItem('home_token')||'',me=null,map=null,markers=[],allListings=[];
function el(id){return document.getElementById(id)}function money(n,p){return 'R'+Number(n||0).toLocaleString('en-ZA')+(p==='rent'?'/mo':'')}
function notice(id,msg){el(id).textContent=msg;el(id).style.display='block'}
async function api(path,opts){opts=opts||{};opts.headers=Object.assign({'Content-Type':'application/json'},opts.headers||{});if(token)opts.headers.Authorization='Bearer '+token;var r=await fetch('/api'+path,opts);var d=await r.json();if(!r.ok)throw Error(d.error||'Something went wrong');return d}
function openAuth(mode,role){closeModal('listingModal');el('authModal').classList.add('show');el('authForm').dataset.mode=mode;el('authTitle').textContent=mode==='login'?'Welcome back':'Create your Home account';el('authSubmit').textContent=mode==='login'?'Log in':'Create account';el('authName').style.display=mode==='login'?'none':'block';el('roleLabel').style.display=mode==='login'?'none':'block';if(role)el('authRole').value=role;el('authNotice').style.display='none'}
function openListing(){if(!token){openAuth('login');return}el('listingModal').classList.add('show')}
function closeModal(id){el(id).classList.remove('show')}
el('authForm').addEventListener('submit',async function(e){e.preventDefault();try{var mode=this.dataset.mode;var body={email:el('authEmail').value,password:el('authPassword').value};if(mode==='register'){body.name=el('authName').value;body.role=el('authRole').value}var d=await api(mode==='login'?'/auth/login':'/auth/register',{method:'POST',body:JSON.stringify(body)});token=d.token;localStorage.setItem('home_token',token);me=d.user;closeModal('authModal');await loadDashboard()}catch(err){notice('authNotice',err.message)}});
async function logout(){try{await api('/auth/logout',{method:'POST',body:'{}'})}catch(e){}token='';me=null;localStorage.removeItem('home_token');el('dashboard').style.display='none';}
el('listingForm').addEventListener('submit',async function(e){e.preventDefault();try{var body={title:el('lTitle').value,purpose:el('lPurpose').value,property_type:el('lType').value,price:Number(el('lPrice').value),city:el('lCity').value,address:el('lAddress').value,beds:Number(el('lBeds').value||0),baths:Number(el('lBaths').value||0),description:el('lDesc').value};await api('/listings',{method:'POST',body:JSON.stringify(body)});closeModal('listingModal');this.reset();await loadListings();await loadDashboard();}catch(err){notice('listingNotice',err.message)}});
function setKind(k){el('kind').value=k}
async function searchListings(){var p=el('purpose').value||el('mapPurpose').value,k=el('kind').value||el('mapKind').value,area=el('place').value||el('mapArea').value,max=el('maxprice').value;var q=new URLSearchParams();if(p)q.set('purpose',p);if(k)q.set('type',k);if(area)q.set('q',area);if(max)q.set('max',max);try{var d=await api('/listings?'+q.toString());renderListings(d.listings||[])}catch(e){console.error(e)}}
function renderListings(items){allListings=items;var html='';items.forEach(function(x){var img=x.image_url||'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=80';html+='<article class="listing"><img src="'+img+'" alt="Property"><div class="listingbody"><span class="pill">'+(x.purpose==='rent'?'TO RENT':'FOR SALE')+' · '+x.property_type+'</span><h3>'+esc(x.title)+'</h3><div class="price">'+money(x.price,x.purpose)+'</div><div class="meta">'+esc(x.city)+' · '+(x.beds||0)+' beds · '+(x.baths||0)+' baths</div><p class="sub">'+esc((x.description||'').slice(0,115))+'</p><div class="listingfoot"><button class="btn light" onclick="saveListing('+JSON.stringify(String(x.id))+')">♡ Save</button><button class="btn dark" onclick="contactListing('+JSON.stringify(String(x.id))+')">Enquire</button></div></div></article>'});el('cards').innerHTML=html||'<div class="empty">No properties match these filters yet. Try another area or check back soon.</div>';if(map){markers.forEach(function(m){map.removeLayer(m)});markers=[];items.forEach(function(x){if(x.latitude&&x.longitude){var m=L.marker([x.latitude,x.longitude]).addTo(map).bindPopup('<b>'+esc(x.title)+'</b><br>'+money(x.price,x.purpose)+'<br>'+esc(x.city));markers.push(m)}})}}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
async function loadListings(){try{var d=await api('/listings');renderListings(d.listings||[])}catch(e){el('cards').innerHTML='<div class="empty">Listings are temporarily unavailable.</div>'}}
async function saveListing(id){if(!token){openAuth('register');return}try{await api('/saved',{method:'POST',body:JSON.stringify({listing_id:id})});alert('Saved to your account.')}catch(e){alert(e.message)}}
async function contactListing(id){if(!token){openAuth('register');return}var message=prompt('Write a message to the property advertiser:');if(!message)return;try{await api('/enquiries',{method:'POST',body:JSON.stringify({listing_id:id,message:message})});alert('Your enquiry has been sent.')}catch(e){alert(e.message)}}
async function loadDashboard(){try{var d=await api('/me');me=d.user;el('dashboard').style.display='block';el('welcome').textContent='Signed in as '+me.name+' · '+me.email;el('roleCount').textContent=me.role;try{var s=await api('/saved');el('savedCount').textContent=s.listings.length}catch(e){el('savedCount').textContent='—'}try{var l=await api('/my-listings');el('myCount').textContent=l.listings.length;el('dashListings').innerHTML=l.listings.map(function(x){return '<div class="stat"><b>'+esc(x.title)+'</b><p>'+money(x.price,x.purpose)+' · '+esc(x.city)+'</p><small>Status: '+esc(x.status)+'</small></div>'}).join('')}catch(e){el('myCount').textContent='—';el('dashListings').innerHTML='<p class="sub">Your property dashboard data will be available when the listings database is connected.</p>'}}catch(e){token='';localStorage.removeItem('home_token');el('dashboard').style.display='none'}}
function initMap(){if(!window.L)return;map=L.map('map').setView([-26.2041,28.0473],6);L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,attribution:'© OpenStreetMap'}).addTo(map)}
function locateMe(){if(!navigator.geolocation)return alert('Location is not available in this browser.');navigator.geolocation.getCurrentPosition(function(pos){map.setView([pos.coords.latitude,pos.coords.longitude],12);L.marker([pos.coords.latitude,pos.coords.longitude]).addTo(map).bindPopup('Your location').openPopup()},function(){alert('Could not access your location.')})}
initMap();loadListings();if(token)loadDashboard();
</script></body></html>`;

const STATE_KEY = "home/v1/state.json";
const TABLE_NAMES = ["users","agents","clients","enquiries","listings","offers","password_reset_tokens","projects","properties","quotations","saved_listings","sessions","viewing_requests"];
const emptyTables = () => Object.fromEntries(TABLE_NAMES.map(name => [name, []]));
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", "access-control-allow-origin": "*" } });
const hash = async value => {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes), x => x.toString(16).padStart(2, "0")).join("");
};
const passwordHash = async password => {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 180000, hash: "SHA-256" }, key, 256);
  return btoa(String.fromCharCode(...salt)) + "." + btoa(String.fromCharCode(...new Uint8Array(bits)));
};
const verifyPassword = async (password, stored) => {
  try {
    if (typeof stored !== "string") return false;
    const parts = stored.split(".");
    if (parts.length !== 2) return false;
    const salt = Uint8Array.from(atob(parts[0]), c => c.charCodeAt(0));
    const expected = Uint8Array.from(atob(parts[1]), c => c.charCodeAt(0));
    if (salt.length !== 16 || expected.length !== 32) return false;
    const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
    const actual = new Uint8Array(await crypto.subtle.deriveBits({ name: "PBKDF2", salt, iterations: 180000, hash: "SHA-256" }, key, 256));
    let diff = 0;
    for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
    return diff === 0;
  } catch { return false; }
};
const readState = async env => {
  const object = await env.STORE.get(STATE_KEY);
  if (!object) return { state: { format: "home-r2-v1", version: 1, tables: emptyTables() }, etag: null };
  const state = await object.json();
  if (!state || state.format !== "home-r2-v1" || !state.tables) throw new Error("R2 state format is invalid.");
  for (const name of TABLE_NAMES) if (!Array.isArray(state.tables[name])) state.tables[name] = [];
  return { state, etag: object.etag };
};
const mutateState = async (env, change) => {
  for (let attempt = 0; attempt < 12; attempt++) {
    const current = await readState(env);
    const result = await change(current.state);
    current.state.updated_at = new Date().toISOString();
    const options = { httpMetadata: { contentType: "application/json; charset=utf-8" } };
    options.onlyIf = current.etag ? { etagMatches: current.etag } : { etagDoesNotMatch: "*" };
    const saved = await env.STORE.put(STATE_KEY, JSON.stringify(current.state), options);
    if (saved) return result;
  }
  throw new Error("Storage is busy. Please retry the request.");
};
const requestBody = async req => { try { return await req.json(); } catch { return {}; } };
const expired = value => {
  const time = Date.parse(String(value || "").replace(" ", "T") + (String(value || "").includes("Z") ? "" : "Z"));
  return !Number.isFinite(time) || time <= Date.now();
};
const publicUser = user => ({ id: user.id, name: user.full_name, email: user.email, role: user.role, account_type: user.account_type || (user.role === "client" ? "personal" : user.role) });
const userFor = async (req, env) => {
  const auth = req.headers.get("authorization") || "";
  if (!auth.startsWith("Bearer ")) return null;
  const tokenHash = await hash(auth.slice(7));
  const { state } = await readState(env);
  const session = state.tables.sessions.find(item => item.token_hash === tokenHash && !expired(item.expires_at));
  if (!session) return null;
  const user = state.tables.users.find(item => item.id === session.user_id && item.status === "active");
  return user ? publicUser(user) : null;
};
const getListing = (tables, id) => tables.listings.find(item => String(item.id) === String(id));
const now = () => new Date().toISOString();

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (req.method === "OPTIONS") return new Response(null, { headers: { "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "Content-Type,Authorization" } });
    // Authentication is handled by the Python/PostgreSQL service when configured.
    const pythonAuthPaths = new Set(["/api/auth/register", "/api/auth/login", "/api/auth/logout", "/api/me", "/api/health"]);
    if (env.PYTHON_AUTH_API_URL && pythonAuthPaths.has(url.pathname)) {
      const upstreamPath = url.pathname === "/api/health" ? "/health" : url.pathname;
      const upstream = new URL(upstreamPath + url.search, env.PYTHON_AUTH_API_URL);
      return fetch(new Request(upstream.toString(), req));
    }
    if (!env.STORE && url.pathname.startsWith("/api/")) return json({ error: "Property data storage is not configured. Authentication can still be served by the Python service." }, 503);
    try {
      if (url.pathname === "/api/health" && req.method === "GET") {
        const { state } = await readState(env);
        const counts = Object.fromEntries(TABLE_NAMES.map(name => [name, state.tables[name].length]));
        return json({ app: "Home", storage: "R2", bucket: "nova8i", object: STATE_KEY, d1: false, schema: "home-r2-v1", canonicalPropertyCollection: "listings", legacyPropertyCollection: "properties", counts });
      }
      if (!url.pathname.startsWith("/api/")) return new Response(PAGE, { headers: { "content-type": "text/html; charset=utf-8", "x-content-type-options": "nosniff" } });
      const requestedPath = url.pathname.slice(4);
      // Keep older property clients compatible while listings remains the single canonical collection.
      const path = requestedPath === "properties" ? "listings" : requestedPath;
      const data = req.method === "POST" ? await requestBody(req) : {};
      if (path === "auth/register" && req.method === "POST") {
        const name = String(data.name || "").trim();
        const email = String(data.email || "").trim().toLowerCase();
        const password = String(data.password || "");
        const requestedRole = ["personal", "agent", "agency"].includes(data.role) ? data.role : "personal";
        if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || password.length < 8 || password.length > 256) return json({ error: "Enter your name, a valid email and a password of at least 8 characters." }, 400);
        const userId = crypto.randomUUID();
        const role = requestedRole === "personal" ? "client" : "agent";
        const password_hash = await passwordHash(password);
        const token = crypto.randomUUID() + crypto.randomUUID();
        const session = { id: crypto.randomUUID(), user_id: userId, token_hash: await hash(token), expires_at: new Date(Date.now() + 30 * 86400000).toISOString(), created_at: now() };
        const created = await mutateState(env, state => {
          if (state.tables.users.some(user => String(user.email).toLowerCase() === email)) return false;
          const timestamp = now();
          state.tables.users.push({ id: userId, email, password_hash, full_name: name, role, account_type: requestedRole, status: "active", email_verified_at: null, created_at: timestamp, updated_at: timestamp });
          if (role === "client") state.tables.clients.push({ id: crypto.randomUUID(), user_id: userId, phone: null, country: null, preferred_language: "en", created_at: timestamp });
          else state.tables.agents.push({ id: crypto.randomUUID(), user_id: userId, agency_name: requestedRole === "agency" ? name : null, phone: null, license_number: null, approval_status: "pending", created_at: timestamp });
          state.tables.sessions.push(session);
          return true;
        });
        if (!created) return json({ error: "An account with this email already exists." }, 409);
        return json({ token, user: { id: userId, name, email, role } }, 201);
      }
      if (path === "auth/login" && req.method === "POST") {
        const email = String(data.email || "").trim().toLowerCase();
        const password = String(data.password || "");
        if (!email || !password) return json({ error: "Enter your email and password." }, 400);
        const { state } = await readState(env);
        const user = state.tables.users.find(item => String(item.email).toLowerCase() === email);
        if (!user || !await verifyPassword(password, user.password_hash)) return json({ error: "Email or password is incorrect." }, 401);
        if (user.status !== "active") return json({ error: user.status === "pending" ? "Your account is awaiting approval." : "This account is not active. Please contact support." }, 403);
        const token = crypto.randomUUID() + crypto.randomUUID();
        const session = { id: crypto.randomUUID(), user_id: user.id, token_hash: await hash(token), expires_at: new Date(Date.now() + 30 * 86400000).toISOString(), created_at: now() };
        await mutateState(env, current => { current.tables.sessions = current.tables.sessions.filter(item => !expired(item.expires_at)); current.tables.sessions.push(session); return true; });
        return json({ token, user: publicUser(user) });
      }
      if (path === "auth/logout" && req.method === "POST") {
        const auth = req.headers.get("authorization") || "";
        if (auth.startsWith("Bearer ")) {
          const tokenHash = await hash(auth.slice(7));
          await mutateState(env, state => { state.tables.sessions = state.tables.sessions.filter(item => item.token_hash !== tokenHash); return true; });
        }
        return json({ ok: true });
      }
      if (path === "listings" && req.method === "GET") {
        const { state } = await readState(env);
        let items = state.tables.listings.filter(item => item.status === "active");
        const purpose = url.searchParams.get("purpose");
        const type = url.searchParams.get("type");
        const query = url.searchParams.get("q");
        const maximum = Number(url.searchParams.get("max"));
        if (purpose) items = items.filter(item => item.purpose === purpose);
        if (type) items = items.filter(item => String(item.property_type).toLowerCase() === type.toLowerCase());
        if (query) items = items.filter(item => String(item.city || "").toLowerCase().includes(query.toLowerCase()) || String(item.address || "").toLowerCase().includes(query.toLowerCase()));
        if (url.searchParams.get("max") && Number.isFinite(maximum)) items = items.filter(item => Number(item.price) <= maximum);
        items = items.sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || ""))).slice(0, 100);
        return json({ listings: items.map(item => ({ ...item, advertiser: state.tables.users.find(user => user.id === item.user_id)?.full_name || "" })) });
      }
      if (path === "listings" && req.method === "POST") {
        const user = await userFor(req, env);
        if (!user) return json({ error: "Please log in to publish a property." }, 401);
        const title = String(data.title || "").trim();
        const city = String(data.city || "").trim();
        const price = Number(data.price);
        const purpose = String(data.purpose || "");
        if (title.length < 5 || city.length < 2 || !Number.isFinite(price) || price <= 0 || !["sale", "rent"].includes(purpose)) return json({ error: "Please complete the required property details." }, 400);
        const id = crypto.randomUUID();
        await mutateState(env, state => {
          state.tables.listings.push({ id, user_id: user.id, title, purpose, property_type: String(data.property_type || "House"), price, city, address: String(data.address || ""), beds: Number(data.beds || 0), baths: Number(data.baths || 0), description: String(data.description || ""), image_url: null, latitude: null, longitude: null, status: "active", created_at: now() });
          return true;
        });
        return json({ ok: true, id }, 201);
      }
      if (path === "me" && req.method === "GET") {
        const user = await userFor(req, env);
        return user ? json({ user }) : json({ error: "Not signed in" }, 401);
      }
      const user = await userFor(req, env);
      if (!user) return json({ error: "Please sign in to use your account." }, 401);
      if (path === "saved" && req.method === "GET") {
        const { state } = await readState(env);
        const ids = new Set(state.tables.saved_listings.filter(item => item.user_id === user.id).map(item => String(item.listing_id)));
        return json({ listings: state.tables.listings.filter(item => ids.has(String(item.id))) });
      }
      if (path === "saved" && req.method === "POST") {
        const listingId = String(data.listing_id || "");
        const result = await mutateState(env, state => {
          if (!getListing(state.tables, listingId)) return false;
          if (!state.tables.saved_listings.some(item => item.user_id === user.id && String(item.listing_id) === listingId)) state.tables.saved_listings.push({ user_id: user.id, listing_id: listingId, created_at: now() });
          return true;
        });
        return result ? json({ ok: true }) : json({ error: "Listing not found." }, 404);
      }
      if (path === "my-listings" && req.method === "GET") {
        const { state } = await readState(env);
        return json({ listings: state.tables.listings.filter(item => item.user_id === user.id).sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || ""))) });
      }
      if (path === "enquiries" && req.method === "POST") {
        const listingId = String(data.listing_id || "");
        const message = String(data.message || "").trim();
        if (!message) return json({ error: "Please enter a message." }, 400);
        const id = crypto.randomUUID();
        const result = await mutateState(env, state => {
          const listing = getListing(state.tables, listingId);
          if (!listing || listing.status !== "active" || listing.user_id === user.id) return false;
          state.tables.enquiries.push({ id, listing_id: listing.id, property_id: null, client_id: state.tables.clients.find(item => item.user_id === user.id)?.id || null, sender_id: user.id, recipient_id: listing.user_id, assigned_agent_id: null, name: user.name, email: user.email, phone: null, message, status: "new", created_at: now() });
          return true;
        });
        return result ? json({ ok: true }, 201) : json({ error: "Listing not found or you cannot enquire about your own listing." }, 404);
      }
      if (path === "enquiries" && req.method === "GET") {
        const { state } = await readState(env);
        const enquiries = state.tables.enquiries.filter(item => item.recipient_id === user.id || item.sender_id === user.id).map(item => ({ ...item, title: getListing(state.tables, item.listing_id)?.title || "", sender: state.tables.users.find(u => u.id === item.sender_id)?.full_name || item.name || "" })).sort((a, b) => String(b.created_at || "").localeCompare(String(a.created_at || "")));
        return json({ enquiries });
      }
      if (path === "viewings" && req.method === "POST") {
        const id = crypto.randomUUID();
        const requestedAt = String(data.requested_at || "");
        const message = String(data.message || "");
        const result = await mutateState(env, state => {
          const listing = getListing(state.tables, data.listing_id);
          if (!listing || listing.status !== "active") return false;
          state.tables.viewing_requests.push({ id, listing_id: listing.id, user_id: user.id, requested_at: requestedAt, message, status: "pending", created_at: now() });
          return true;
        });
        return result ? json({ ok: true }, 201) : json({ error: "Listing not found." }, 404);
      }
      if (path === "offers" && req.method === "POST") {
        const amount = Number(data.amount);
        if (!Number.isFinite(amount) || amount <= 0) return json({ error: "Enter a valid offer amount." }, 400);
        const id = crypto.randomUUID();
        const result = await mutateState(env, state => {
          const listing = getListing(state.tables, data.listing_id);
          if (!listing || listing.purpose !== "sale" || listing.status !== "active") return false;
          state.tables.offers.push({ id, listing_id: listing.id, buyer_id: user.id, amount, message: String(data.message || ""), status: "pending", created_at: now() });
          return true;
        });
        return result ? json({ ok: true }, 201) : json({ error: "For-sale listing not found." }, 404);
      }
      return json({ error: "API route not found." }, 404);
    } catch (error) {
      return json({ error: "Server error. Please try again." }, 500);
    }
  }
};

const defaults={newMin:10,newMax:40,oldMin:10,oldMax:30,terms:"१. यह छूट आय प्रमाण पत्र और मूलनिवासी प्रमाण पत्र की आवेदन सेवाओं पर लागू है।\n२. पहली बार सेवा लेने वाले ग्राहकों के लिए ‘नए ग्राहक’ वाला ऑफर है। पहले सेवा ले चुके ग्राहकों के लिए ‘पुराने ग्राहक’ वाला ऑफर है।\n३. हर श्रेणी की न्यूनतम और अधिकतम छूट ऊपर ऑफर में दी गई है। आवेदन शुरू कराने से पहले केंद्र से अपनी छूट का प्रतिशत, छूट की राशि और कुल देय राशि पूछ लें।",services:['आय प्रमाण पत्र','मूलनिवासी प्रमाण पत्र','जाति प्रमाण पत्र संबंधी सहायता','ऑनलाइन फॉर्म भरना','बिजली बिल भुगतान सहायता','प्रिंट, स्कैन एवं फोटोकॉपी','नया पैन कार्ड आवेदन','पैन कार्ड में सुधार','नया वोटर कार्ड आवेदन','वोटर कार्ड में सुधार','आयुष्मान कार्ड सहायता','ईपीएफ केवाईसी (KYC) सहायता','ईपीएफ निकासी आवेदन','आधार से नकद निकासी (AePS)'],contact:'GP Mate, बालाघाट, मध्य प्रदेश – 481051'};
const page=`<!doctype html><html lang="hi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Walke online center GP Mate</title><style>
*{box-sizing:border-box}html{scroll-behavior:smooth}body{margin:0;font-family:system-ui,'Noto Sans Devanagari',sans-serif;color:#142b28;background:#f7faf8;line-height:1.65}header{background:#fff;border-bottom:1px solid #d8e6e0;position:sticky;top:0;z-index:5}.nav{max-width:1130px;margin:auto;padding:14px 24px;display:flex;align-items:center;justify-content:space-between;gap:20px}.brand{display:flex;align-items:center;gap:12px;font-weight:850;line-height:1.3;letter-spacing:-.3px;color:#A61B32;}.mark{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;color:inherit;background:#fff4f5;border:1px solid #e9c4ca;font-family:Georgia,serif;font-size:25px;}.brand small{display:block;font-size:13px;color:#292929;font-weight:650;letter-spacing:.025em;margin-top:2px;}.links{display:flex;align-items:center;gap:23px;flex-wrap:wrap}.links a{color:#2e5248;text-decoration:none;font-size:14px;font-weight:650}button,.btn{font:inherit;font-weight:700;cursor:pointer;border:0;border-radius:10px;background:#12694e;color:white;padding:12px 20px;text-decoration:none;display:inline-block}.secondary{background:#e8f3ec;color:#12533e}.wrap{max-width:1130px;margin:auto;padding:0 24px}.hero{padding:75px 0 60px;background:radial-gradient(ellipse at 78% 40%,#246a56,#073e32 67%);color:#fff}.hero-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:45px;align-items:center}.eyebrow{font-size:14px;font-weight:750;letter-spacing:.065em;color:#ffd479}.hero h1{font-size:clamp(2.2rem,5vw,4.15rem);line-height:1.22;margin:12px 0 18px;letter-spacing:-1.5px}.hero p{color:#d5eae2;max-width:520px;font-size:18px}.hero .btn{background:#f4c768;color:#163d30}.illustration{padding:28px;background:#ffffff12;border:1px solid #ffffff40;border-radius:24px;transform:rotate(2deg)}.paper{background:white;color:#124c3b;border-radius:15px;padding:24px;transform:rotate(-2deg);box-shadow:0 15px 40px #001c1733}.paper svg{width:100%;height:auto}.paper small{font-weight:700}.section{padding:52px 0;scroll-margin-top:85px}h2{font-size:30px;line-height:1.3;margin:0 0 8px;letter-spacing:-.5px}.sub{color:#667870;margin:0 0 24px}.offers{display:grid;grid-template-columns:1fr 1fr;gap:18px}.offer{border-radius:18px;padding:26px;background:#fff;border:1px solid #d8e6dd;position:relative;overflow:hidden}.offer:first-child{background:#fff4d9;border-color:#ead59b}.offer b{color:#197253;font-size:clamp(32px,5vw,53px);line-height:1.25}.offer h3{margin:0;font-size:19px}.offer p{margin:7px 0}.tag{display:inline-block;background:#edf6ee;color:#166447;font-weight:700;padding:4px 10px;border-radius:20px;font-size:13px}.services{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.service{background:#fff;border:1px solid #dbe7e2;border-radius:14px;padding:18px;display:flex;gap:12px;align-items:center;font-weight:650}.icon{width:38px;height:38px;border-radius:10px;background:#e1f2e9;display:grid;place-items:center;font-size:20px;flex-shrink:0;color:#12694e}.terms{background:#e8f3ed;padding:20px 24px;border-radius:14px;white-space:pre-wrap}.contact{display:grid;grid-template-columns:1fr 1.3fr;gap:36px;align-items:start}.card{background:#fff;border:1px solid #dbe7e2;border-radius:16px;padding:24px}label{font-weight:650;display:block;margin:12px 0 5px}input,select,textarea{width:100%;font:inherit;border:1px solid #aebfb6;border-radius:8px;padding:10px 12px;color:#142b28;background:#fff}textarea{min-height:95px;resize:vertical}form button{margin-top:16px}.status{font-weight:650;margin:10px 0;color:#12694e}.admin{display:none}.admin.open{display:block}.row{display:grid;grid-template-columns:1fr 1fr;gap:12px}.inquiry{border-top:1px solid #dbe7e2;padding:12px 0;overflow-wrap:anywhere}.inquiry p{margin:4px 0}footer{background:#163f34;color:#dcebe4;padding:25px 0}.foot{display:flex;align-items:center;justify-content:space-between;gap:16px}.foot button{background:transparent;border:1px solid #9bb7aa;padding:7px 13px;font-size:14px}@media(max-width:700px){.wrap{padding:0 18px}.nav{padding:12px 16px;flex-wrap:wrap;gap:10px}.links{gap:15px}.hero{padding:45px 0}.hero-grid,.contact,.offers{grid-template-columns:1fr}.illustration{display:block;width:min(100%,320px);justify-self:center;padding:14px}.services{grid-template-columns:1fr 1fr}.service{padding:13px;font-size:15px}.section{padding:35px 0;scroll-margin-top:120px}.foot{align-items:flex-start;flex-direction:column}}@media(max-width:380px){.services{grid-template-columns:1fr}} #inquiries{overflow-x:auto;margin-top:16px}#inquiries table{border-collapse:collapse;width:100%;font-size:1rem}#inquiries th,#inquiries td{text-align:left;vertical-align:top;padding:10px;border:1px solid #dbe7e2}#inquiries th{background:#e8f3ed;white-space:nowrap}#inquiries td{min-width:7rem;overflow-wrap:anywhere}#inquiries td:first-child{min-width:4rem}#inquiries td:nth-child(4){white-space:nowrap}#inquiries summary{cursor:pointer;color:#12694e}.links .language{border:1px solid #aebfb6;border-radius:8px;padding:4px 10px}
.illustration .form-line{stroke-dasharray:1 1;animation:fill-field 5s ease-out var(--delay) infinite both}
.illustration .form-success{transform-box:fill-box;transform-origin:center;animation:confirm-form 5s ease-out infinite both}
@keyframes fill-field{0%{opacity:0;stroke-dashoffset:1}20%,68%{opacity:1;stroke-dashoffset:0}84%,100%{opacity:0;stroke-dashoffset:0}}
@keyframes confirm-form{0%,48%{opacity:0;transform:scale(.5)}60%{opacity:1;transform:scale(1.12)}68%,83%{opacity:1;transform:scale(1)}96%,100%{opacity:0;transform:scale(.9)}}
.inquiry-success{background:#e7f6ed;color:#14532d;border:1px solid #86cba2;padding:14px;border-radius:10px;font-weight:700;margin-top:12px}.inquiry-error{color:#991b1b;background:#fef2f2;padding:12px;border-radius:10px}</style></head><body><header><div class="nav"><div class="brand"><span class="mark">W</span><div>Walke online center<small>GP Mate · CSC सेंटर</small></div></div><nav class="links"><a href="#offers">ऑफर</a><a href="#services">सेवाएँ</a><a href="#terms">शर्तें</a><a href="#contact">संपर्क</a><a href="/?lang=en" lang="en" class="language">English</a></nav></div></header><main><section class="hero"><div class="wrap hero-grid"><div><div class="eyebrow">अधिकृत सेवा प्रदाता</div><h1>ऑनलाइन काम,<br>अब और आसान।</h1><p>आय और मूलनिवासी प्रमाण पत्र सहित ऑनलाइन सेवाओं की जानकारी, विशेष छूट और आवेदन संबंधी सहायता एक ही जगह।</p><a class="btn" href="#offers">वर्तमान ऑफर देखें</a></div><div class="illustration"><div class="paper"><svg viewBox="0 0 290 180" aria-hidden="true"><rect width="290" height="180" rx="12" fill="#e8f3ed"/><rect x="44" y="22" width="124" height="136" rx="9" fill="#fff" stroke="#b7d6c5" stroke-width="2"/><rect x="61" y="43" width="87" height="12" rx="6" fill="#1b7153"/><g stroke="#83ab98" stroke-width="5" stroke-linecap="round"><path class="form-line" pathLength="1" style="--delay:0.0s" d="M62 76h82"/><path class="form-line" pathLength="1" style="--delay:0.65s" d="M62 92h65"/><path class="form-line" pathLength="1" style="--delay:1.3s" d="M62 108h82"/></g><g class="form-success"><circle cx="165" cy="119" r="30" fill="#f5c76a"/><path d="m151 119 10 10 18-21" fill="none" stroke="#194d3c" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g><rect x="197" y="42" width="64" height="36" rx="8" fill="#197253"/><text x="229" y="66" text-anchor="middle" font-size="18" font-weight="bold" fill="white">CSC</text></svg><small>आपकी सेवाएँ · आपकी सुविधा</small></div></div></div></section><div class="wrap"><section class="section" id="offers"><h2>ग्राहकों के लिए विशेष ऑफर</h2><p class="sub">आय प्रमाण पत्र और मूलनिवासी प्रमाण पत्र सेवाओं पर</p><div class="offers"><article class="offer"><span class="tag">नए ग्राहक</span><h3>पहली बार सेवा लेने पर</h3><b id="newOffer">10% – 40%</b><p>ऑफ</p></article><article class="offer"><span class="tag">पुराने ग्राहक</span><h3>दोबारा सेवा लेने पर</h3><b id="oldOffer">10% – 30%</b><p>डिस्काउंट</p></article></div></section><section class="section" id="services"><h2>ऑनलाइन सेवाएँ</h2><p class="sub">सेवा की उपलब्धता और शुल्क के लिए पूछताछ करें।</p><div class="services" id="serviceList"></div></section><section class="section" id="terms"><h2>ऑफर के नियम और शर्तें</h2><div class="terms" id="termsText"></div></section><section class="section contact" id="contact"><div><h2>हमसे संपर्क करें</h2><p class="sub">किसी भी ऑनलाइन सेवा या ऑफर की जानकारी के लिए अपना संदेश भेजें।</p><div class="card"><strong>Walke online center GP Mate</strong><p id="location"></p><div style="border-top:1px solid #dbe7e2;padding-top:12px"><strong>मोबाइल नंबर</strong><div style="display:flex;flex-wrap:wrap;gap:8px 18px;margin-top:8px"><a href="tel:+918889393123" style="color:#12694e;font-weight:700">8889393123</a><a href="tel:+919981671957" style="color:#12694e;font-weight:700">9981671957</a></div></div></div></div><form class="card" id="inquiryForm"><h2 style="font-size:23px">पूछताछ फॉर्म</h2><label for="name">आपका नाम</label><input id="name" name="name" required maxlength="100"><label for="address">आपका पता (वैकल्पिक)</label><input id="address" name="address" autocomplete="street-address" maxlength="300" placeholder="गाँव या मोहल्ला"><label for="phone">मोबाइल नंबर</label><input id="phone" name="phone" type="tel" pattern="[0-9]{10}" maxlength="10" required placeholder="10 अंकों का नंबर"><label for="service">सेवा चुनें</label><select id="service" name="service" required></select><label for="message">आपका संदेश</label><textarea id="message" name="message" maxlength="1000" placeholder="आपको किस तरह की सहायता चाहिए?"></textarea><button>पूछताछ भेजें</button><div class="status" id="formStatus" role="status"></div></form></section><section id="admin" class="section admin"><h2>एडमिन डैशबोर्ड</h2><form class="card" id="login"><label>एडमिन कोड<input name="code" type="password" required autocomplete="current-password"></label><label>Authenticator OTP (6 digits)<input name="otp" inputmode="numeric" pattern="[0-9]{6}" autocomplete="one-time-code"></label><button>लॉग इन करें</button><div class="status" id="loginStatus"></div></form><div id="panel" hidden><section class="card"><h3>एडमिन पासवर्ड बदलें</h3><button type="button" id="enroll">Authenticator सेटअप</button><p id="setupInfo" role="status"></p><form id="changePass"><label>वर्तमान पासवर्ड<input name="old" type="password" required autocomplete="current-password"></label><label>नया पासवर्ड (कम से कम 12 अक्षर)<input name="next" type="password" minlength="12" maxlength="128" required autocomplete="new-password"></label><label>Google Authenticator का 6 अंकों का कोड<input name="otp" inputmode="numeric" pattern="[0-9]{6}" required autocomplete="one-time-code"></label><button>पासवर्ड बदलें</button><p id="changeStatus" role="status"></p></form></section><form id="settingsForm" class="card"><h3>ऑफर और सेवाएँ संपादित करें</h3><div class="row"><label>नए ग्राहक न्यूनतम %<input type="number" name="newMin" min="0" max="100" required></label><label>नए ग्राहक अधिकतम %<input type="number" name="newMax" min="0" max="100" required></label><label>पुराने ग्राहक न्यूनतम %<input type="number" name="oldMin" min="0" max="100" required></label><label>पुराने ग्राहक अधिकतम %<input type="number" name="oldMax" min="0" max="100" required></label></div><label>सेवाएँ (हर लाइन में एक सेवा)<textarea name="services" required></textarea></label><label>नियम एवं शर्तें<textarea name="terms" required></textarea></label><label>संपर्क / पता<input name="contact" required></label><button>बदलाव सेव करें</button><div id="saveStatus" class="status" role="status"></div></form><div class="card" style="margin-top:20px"><h3>ग्राहकों की पूछताछ</h3><button id="refresh" class="secondary">रीफ्रेश करें</button><div id="inquiries"></div></div><button class="secondary" id="logout" style="margin-top:14px">लॉग आउट</button></div></section></div></main><footer><div class="wrap foot"><span>© Walke online center GP Mate</span><button id="adminBtn">एडमिन डैशबोर्ड</button></div></footer><script>
const tr=value=>value;let config;const el=id=>document.getElementById(id);const api=async(path,method='GET',data)=>{const r=await fetch('/api/'+path,{method,headers:{'Content-Type':'application/json'},...(data?{body:JSON.stringify(data)}:{})});const j=await r.json();if(!r.ok)throw Error(tr(j.error)||'कुछ समस्या हुई');return j};function render(){el('newOffer').textContent=config.newMin+'% – '+config.newMax+'%';el('oldOffer').textContent=config.oldMin+'% – '+config.oldMax+'%';el('termsText').textContent=config.terms.split(String.fromCharCode(10)).map(tr).join(String.fromCharCode(10));el('location').textContent=tr(config.contact);el('serviceList').replaceChildren();el('service').replaceChildren(new Option('सेवा चुनें',''));config.services.forEach(s=>{let d=document.createElement('div');d.className='service';let i=document.createElement('span');i.className='icon';i.textContent='✓';let t=document.createElement('span');t.textContent=tr(s);d.append(i,t);el('serviceList').append(d);el('service').add(new Option(tr(s),s))});el('service').add(new Option('अन्य सेवा','अन्य सेवा'))}async function load(){config=await api('settings');render()}load().catch(e=>el('formStatus').textContent=e.message);el('inquiryForm').onsubmit=async e=>{e.preventDefault();let form=e.target,b=form.querySelector('button'),status=el('formStatus');if(b.disabled)return;b.disabled=true;status.className='status';status.textContent='पूछताछ भेजी जा रही है…';try{const result=await api('inquire','POST',Object.fromEntries(new FormData(form)));if(result.ok!==true)throw Error('पूछताछ नहीं भेजी जा सकी। फिर प्रयास करें।');form.reset();status.className='status inquiry-success';status.textContent='✓ आपकी पूछताछ सफलतापूर्वक भेज दी गई है। धन्यवाद!';status.scrollIntoView({block:'nearest'});}catch(e){status.className='status inquiry-error';status.textContent=e.message}finally{b.disabled=false}};el('adminBtn').onclick=()=>{el('admin').classList.add('open');el('admin').scrollIntoView()};function populate(){let f=el('settingsForm');for(let k of Object.keys(config)){if(f.elements[k])f.elements[k].value=k==='services'?config[k].join('\\n'):config[k]}}async function inquiries(){let list=el('inquiries');try{let rows=await api('inquiries');list.replaceChildren();if(!rows.length)list.textContent='अभी कोई पूछताछ नहीं है।';if(!rows.length)return;
const table=document.createElement('table');table.setAttribute('aria-label','ग्राहकों की पूछताछ');
const header=table.createTHead().insertRow();
for(const title of ['क्र. सं.','नाम','पता','मोबाइल नंबर','विवरण']){
 const cell=document.createElement('th');cell.scope='col';cell.textContent=title;header.append(cell);
}
const body=table.createTBody();
for(const r of rows){
 const row=body.insertRow();
 for(const value of [r.id,r.name,r.address||'—',r.phone])row.insertCell().textContent=value;
 const detail=document.createElement('details'),summary=document.createElement('summary');summary.textContent='देखें';detail.append(summary);
 for(const value of [tr(r.service),r.message,new Date(r.created).toLocaleString('hi-IN',{timeZone:'Asia/Kolkata'})]){
  if(value){const p=document.createElement('p');p.textContent=value;detail.append(p)}
 }
 if(r.tracked){
  const control=document.createElement('select');control.setAttribute('aria-label',tr('आवेदन स्टेटस'));
  const labels={received:'पूछताछ मिली',reviewing:'जाँच जारी',submitted:'आवेदन जमा',ready:'लेने के लिए तैयार',closed:'पूछताछ बंद'};
  for(const [key,label] of Object.entries(labels))control.add(new Option(tr(label),key));
  control.value=r.case_status;
  const save=document.createElement('button');save.type='button';save.textContent=tr('स्टेटस सेव करें');
  const note=document.createElement('p');note.setAttribute('role','status');
  save.onclick=async()=>{save.disabled=true;try{await api('case','PUT',{id:r.id,status:control.value});note.textContent=tr('बदलाव सेव हो गए।')}catch(e){note.textContent=e.message}finally{save.disabled=false}};
  detail.append(control,save,note);
 }
 row.insertCell().append(detail);
}
list.append(table)}catch(e){list.textContent=e.message}}el('login').onsubmit=async e=>{e.preventDefault();try{const d=Object.fromEntries(new FormData(e.target));const result=await api('admin','POST',d);if(result.seed){el('loginStatus').textContent='Google Authenticator: Walke CSC, time based key: '+result.seed;return;}el('loginStatus').textContent='';await load();populate();el('login').hidden=true;el('panel').hidden=false;e.target.reset();inquiries()}catch(e){el('loginStatus').textContent=e.message}};el('settingsForm').onsubmit=async e=>{e.preventDefault();let d=Object.fromEntries(new FormData(e.target));d.services=d.services.split('\\n').map(v=>v.trim()).filter(Boolean);for(let k of ['newMin','newMax','oldMin','oldMax'])d[k]=Number(d[k]);try{config=await api('settings','PUT',d);render();populate();el('saveStatus').textContent='बदलाव सेव हो गए।'}catch(e){el('saveStatus').textContent=e.message}};el('refresh').onclick=inquiries;el('logout').onclick=async()=>{try{await api('logout','POST',{});}catch(e){el('changeStatus').textContent=e.message;return;}el('panel').hidden=true;el('login').hidden=false;el('inquiries').replaceChildren();el('loginStatus').textContent=''};
el('enroll').onclick=async()=>{try{const d=await api('enroll','POST',{});el('setupInfo').textContent=d.seed?'Google Authenticator में + दबाएँ, सेटअप कुंजी दर्ज करें चुनें और समय आधारित खाता बनाएँ। खाते का नाम Walke CSC रखें। कुंजी: '+d.seed:'Authenticator जुड़ा हुआ है।'}catch(e){el('setupInfo').textContent=e.message}};
el('changePass').onsubmit=async e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));try{await api('password','POST',d);e.target.reset();el('panel').hidden=true;el('login').hidden=false;el('inquiries').replaceChildren();el('loginStatus').textContent='Password changed. Sign in again.';el('setupInfo').textContent='';el('changeStatus').textContent='पासवर्ड बदल गया और Authenticator जुड़ गया।'}catch(e){el('changeStatus').textContent=e.message}};
el('logout').addEventListener('click',()=>{el('setupInfo').textContent='';el('changeStatus').textContent='';el('changePass').reset()});
</script></body></html>`;
const translations={
 "आवेदन स्टेटस":"Application status","पूछताछ मिली":"Enquiry received","जाँच जारी":"Under review","आवेदन जमा":"Application submitted","लेने के लिए तैयार":"Ready for collection","पूछताछ बंद":"Enquiry closed","स्टेटस सेव करें":"Save status",
 "GP Mate · CSC सेंटर": "GP Mate · CSC Centre",
 "ऑफर": "Offers",
 "सेवाएँ": "Services",
 "शर्तें": "Terms",
 "संपर्क": "Contact",
 "अधिकृत सेवा प्रदाता": "Authorized Service Provider",
 "ऑनलाइन काम,": "Online services,",
 "अब और आसान।": "made simple.",
 "आय और मूलनिवासी प्रमाण पत्र सहित ऑनलाइन सेवाओं की जानकारी, विशेष छूट और आवेदन संबंधी सहायता एक ही जगह।": "Find help with income and domicile certificates, explore discounts and ask about applications in one place.",
 "वर्तमान ऑफर देखें": "View offers",
 "आपकी सेवाएँ · आपकी सुविधा": "Digital services, close to you.",
 "ग्राहकों के लिए विशेष ऑफर": "Customer offers",
 "आय प्रमाण पत्र और मूलनिवासी प्रमाण पत्र सेवाओं पर": "For income and domicile certificate applications",
 "नए ग्राहक": "New customers",
 "पहली बार सेवा लेने पर": "On your first visit",
 "ऑफ": "off",
 "पुराने ग्राहक": "Returning customers",
 "दोबारा सेवा लेने पर": "When you use our services again",
 "डिस्काउंट": "discount",
 "ऑनलाइन सेवाएँ": "Online services",
 "सेवा की उपलब्धता और शुल्क के लिए पूछताछ करें।": "Ask about service availability and fees.",
 "ऑफर के नियम और शर्तें": "Offer terms and conditions",
 "हमसे संपर्क करें": "Contact us",
 "किसी भी ऑनलाइन सेवा या ऑफर की जानकारी के लिए अपना संदेश भेजें।": "Send us a message about a service or offer.",
 "मोबाइल नंबर": "Mobile number",
 "पूछताछ फॉर्म": "Enquiry form",
 "आपका नाम": "Your name",
 "आपका पता (वैकल्पिक)": "Your address (optional)",
 "सेवा चुनें": "Select a service",
 "आपका संदेश": "Your message",
 "पूछताछ भेजें": "Send enquiry",
 "एडमिन डैशबोर्ड": "Admin dashboard",
 "एडमिन कोड": "Admin code",
 "लॉग इन करें": "Sign in",
 "एडमिन पासवर्ड बदलें": "Change admin password",
 "Authenticator सेटअप": "Set up Authenticator",
 "वर्तमान पासवर्ड": "Current password",
 "नया पासवर्ड (कम से कम 12 अक्षर)": "New password (at least 12 characters)",
 "Google Authenticator का 6 अंकों का कोड": "6-digit Google Authenticator code",
 "पासवर्ड बदलें": "Change password",
 "ऑफर और सेवाएँ संपादित करें": "Edit offers and services",
 "नए ग्राहक न्यूनतम %": "New customers: minimum %",
 "नए ग्राहक अधिकतम %": "New customers: maximum %",
 "पुराने ग्राहक न्यूनतम %": "Returning customers: minimum %",
 "पुराने ग्राहक अधिकतम %": "Returning customers: maximum %",
 "सेवाएँ (हर लाइन में एक सेवा)": "Services (one per line)",
 "नियम एवं शर्तें": "Terms and conditions",
 "संपर्क / पता": "Contact / address",
 "बदलाव सेव करें": "Save changes",
 "ग्राहकों की पूछताछ": "Customer enquiries",
 "रीफ्रेश करें": "Refresh",
 "लॉग आउट": "Sign out",
 "आय प्रमाण पत्र": "Income certificate",
 "मूलनिवासी प्रमाण पत्र": "Domicile certificate",
 "जाति प्रमाण पत्र संबंधी सहायता": "Caste certificate assistance",
 "ऑनलाइन फॉर्म भरना": "Online form filling",
 "बिजली बिल भुगतान सहायता": "Electricity bill payment assistance",
 "प्रिंट, स्कैन एवं फोटोकॉपी": "Print, scan and photocopy",
 "नया पैन कार्ड आवेदन": "New PAN card application",
 "पैन कार्ड में सुधार": "PAN card correction",
 "नया वोटर कार्ड आवेदन": "New voter ID application",
 "वोटर कार्ड में सुधार": "Voter ID correction",
 "आयुष्मान कार्ड सहायता": "Ayushman card assistance",
 "ईपीएफ केवाईसी (KYC) सहायता": "EPF KYC assistance",
 "ईपीएफ निकासी आवेदन": "EPF withdrawal application",
 "आधार से नकद निकासी (AePS)": "Aadhaar cash withdrawal (AePS)",
 "GP Mate, बालाघाट, मध्य प्रदेश – 481051": "GP Mate, Balaghat, Madhya Pradesh – 481051",
 "कुछ समस्या हुई": "Something went wrong.",
 "अन्य सेवा": "Other service",
 "धन्यवाद! आपकी पूछताछ भेज दी गई है।": "Thank you! Your enquiry has been sent.",
 "अभी कोई पूछताछ नहीं है।": "No enquiries yet.",
 "क्र. सं.": "Serial no.",
 "नाम": "Name",
 "पता": "Address",
 "विवरण": "Details",
 "देखें": "View",
 "बदलाव सेव हो गए।": "Changes saved.",
 "Google Authenticator में + दबाएँ, सेटअप कुंजी दर्ज करें चुनें और समय आधारित खाता बनाएँ। खाते का नाम Walke CSC रखें। कुंजी: ": "In Google Authenticator, tap +, choose Enter a setup key and select Time based. Use Walke CSC as the account name. Key: ",
 "Authenticator जुड़ा हुआ है।": "Authenticator is connected.",
 "पासवर्ड बदल गया और Authenticator जुड़ गया।": "Password changed and Authenticator connected.",
 "GP Mate, बालाघाट, मध्य प्रदेश": "GP Mate, Balaghat, Madhya Pradesh",
 "कृपया सही जानकारी भरें।": "Please check the details you entered.",
 "सेवा चुनें।": "Please choose a service.",
 "छूट की सीमा और सेवाएँ जाँचें।": "Check the discount ranges and services.",
 "पेज नहीं मिला": "Page not found.",
 "सेवा अभी उपलब्ध नहीं है। फिर प्रयास करें।": "Service unavailable. Please try again.",
 "दो गलत प्रयास हुए। 30 मिनट बाद फिर कोशिश करें।": "Two incorrect attempts. Try again in 30 minutes.",
 "दो गलत प्रयासों के कारण वेबसाइट अस्थायी रूप से बंद है। 30 मिनट बाद फिर कोशिश करें।": "Site access is temporarily blocked after two incorrect attempts. Try again in 30 minutes.",
 "लॉग इन करें।": "Please sign in.",
 "कोड गलत है। एक प्रयास शेष है।": "Incorrect code. One attempt remaining.",
 "12 से 128 अक्षरों का नया पासवर्ड चुनें।": "Choose a new password between 12 and 128 characters.",
 "पहले Authenticator सेटअप करें।": "Set up Authenticator first.",
 "नए कोड से फिर प्रयास करें।": "Try again with a fresh code.",
 "अभी अनुरोध पूरा नहीं हुआ। फिर प्रयास करें।": "Unable to complete the request. Please try again.",
 "गाँव या मोहल्ला": "Village or locality",
 "10 अंकों का नंबर": "10-digit mobile number",
 "आपको किस तरह की सहायता चाहिए?": "How can we help you?",
 "१. यह छूट आय प्रमाण पत्र और मूलनिवासी प्रमाण पत्र की आवेदन सेवाओं पर लागू है।": "1. The discount applies to income and domicile certificate application services.",
 "२. पहली बार सेवा लेने वाले ग्राहकों के लिए ‘नए ग्राहक’ वाला ऑफर है। पहले सेवा ले चुके ग्राहकों के लिए ‘पुराने ग्राहक’ वाला ऑफर है।": "2. First-time customers qualify for the new customer offer. Customers who have used our services before qualify for the returning customer offer.",
 "३. हर श्रेणी की न्यूनतम और अधिकतम छूट ऊपर ऑफर में दी गई है। आवेदन शुरू कराने से पहले केंद्र से अपनी छूट का प्रतिशत, छूट की राशि और कुल देय राशि पूछ लें।": "3. Each offer above lists the minimum and maximum discount. Before applying, confirm the percentage, the discount amount and the total payable with the centre."
,
 "✓ आपकी पूछताछ सफलतापूर्वक भेज दी गई है। धन्यवाद!": "✓ Your inquiry has been sent successfully. Thank you!",
 "पूछताछ भेजी जा रही है…": "Sending inquiry…",
 "पूछताछ नहीं भेजी जा सकी। फिर प्रयास करें।": "Unable to send inquiry. Please try again."
};
const translatedPage=page.split('<script>');
let englishMarkup=translatedPage[0];
for(const [hi,en] of Object.entries(translations).sort((a,b)=>b[0].length-a[0].length)){
 englishMarkup=englishMarkup.replaceAll('>'+hi+'<','>'+en+'<').replaceAll('placeholder="'+hi+'"','placeholder="'+en+'"');
}
englishMarkup=englishMarkup.replace('lang="hi"','lang="en"').replace('href="/?lang=en" lang="en" class="language">English','href="/?lang=hi" lang="hi" class="language">हिंदी');
const englishScript=translatedPage[1].replace(/'([^'\n]*)'/g,(literal,value)=>Object.hasOwn(translations,value)?JSON.stringify(translations[value]):literal).replace('new Option("Other service","Other service")','new Option("Other service","अन्य सेवा")').replace("'hi-IN'","'en-IN'").replace('const tr=value=>value;', 'const labels='+JSON.stringify(translations)+';const tr=value=>Object.hasOwn(labels,value)?labels[value]:value;');
const englishPage=englishMarkup+'<script>'+englishScript;
function language(req){const choice=new URL(req.url).searchParams.get('lang');if(choice==='en'||choice==='hi')return choice;return /(?:^|;\s*)walke_lang=en(?:;|$)/.test(req.headers.get('Cookie')||'')?'en':'hi'}
const json=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}});
async function settings(db){const row=await db.prepare('SELECT data FROM settings WHERE id=1').first();if(!row)return defaults;const saved=JSON.parse(row.data);if(saved.contact==='GP Mate, बालाघाट, मध्य प्रदेश')saved.contact=defaults.contact;return saved}
const original={async fetch(req,env){const path=new URL(req.url).pathname;try{if(path==='/')return new Response(language(req)==='en'?englishPage:page,{headers:{'Set-Cookie':'walke_lang='+language(req)+'; Path=/; Secure; SameSite=Lax; Max-Age=31536000','Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});if(path==='/api/settings'&&req.method==='GET')return json(await settings(env.DB));if(path==='/api/inquire'&&req.method==='POST'){const d=await req.json();if(typeof d.name!=='string'||!d.name.trim()||d.name.length>100||(d.address!=null && (typeof d.address!=='string'||d.address.length>300))||typeof d.phone!=='string'||!/^[0-9]{10}$/.test(d.phone)||typeof d.service!=='string'||d.service.length>150||typeof d.message!=='string'||d.message.length>1000)return json({error:'कृपया सही जानकारी भरें।'},400);const c=await settings(env.DB);if(![...c.services,'अन्य सेवा'].includes(d.service))return json({error:'सेवा चुनें।'},400);const fields=[d.name.trim(),d.phone,d.service,d.message.trim(),new Date().toISOString(),d.address?.trim()||null];if(env.STATUS_TRACKING==='1'){const code=hex(crypto.getRandomValues(new Uint8Array(20)));await env.DB.prepare('INSERT INTO inquiries(name,phone,service,message,created,address,tracking_hash) VALUES(?,?,?,?,?,?,?)').bind(...fields,await digest(code)).run();return json({ok:true,tracking:'WALKE-'+code.toUpperCase().match(/.{8}/g).join('-')})}await env.DB.prepare('INSERT INTO inquiries(name,phone,service,message,created,address) VALUES(?,?,?,?,?,?)').bind(...fields).run();return json({ok:true})}if(path==='/api/admin'&&req.method==='GET')return json({ok:true});if(path==='/api/inquiries'&&req.method==='GET')return json((await env.DB.prepare((env.STATUS_TRACKING==='1'?'SELECT id,name,phone,service,message,created,address,case_status,(tracking_hash IS NOT NULL) AS tracked FROM inquiries ORDER BY id DESC LIMIT 500':'SELECT id,name,phone,service,message,created,address FROM inquiries ORDER BY id DESC LIMIT 500')).all()).results);if(path==='/api/settings'&&req.method==='PUT'){const d=await req.json();const keys=['newMin','newMax','oldMin','oldMax'];if(!keys.every(k=>Number.isInteger(d[k])&&d[k]>=0&&d[k]<=100)||d.newMin>d.newMax||d.oldMin>d.oldMax||!Array.isArray(d.services)||!d.services.length||d.services.length>100||!d.services.every(s=>typeof s==='string'&&s.trim()&&s.length<=150)||typeof d.terms!=='string'||d.terms.length>6000||typeof d.contact!=='string'||d.contact.length>500)return json({error:'छूट की सीमा और सेवाएँ जाँचें।'},400);const clean={newMin:d.newMin,newMax:d.newMax,oldMin:d.oldMin,oldMax:d.oldMax,services:d.services,terms:d.terms,contact:d.contact};await env.DB.prepare('INSERT INTO settings(id,data) VALUES(1,?) ON CONFLICT(id) DO UPDATE SET data=excluded.data').bind(JSON.stringify(clean)).run();return json(clean)}return json({error:'पेज नहीं मिला'},404)}catch(err){console.error(err);return json({error:'सेवा अभी उपलब्ध नहीं है। फिर प्रयास करें।'},500)}}};
const encoder=new TextEncoder();
const alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';
const hex=bytes=>Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
async function passwordHash(password,salt){
 const key=await crypto.subtle.importKey('raw',encoder.encode(password),'PBKDF2',false,['deriveBits']);
 return hex(await crypto.subtle.deriveBits({name:'PBKDF2',salt:encoder.encode(salt),iterations:100000,hash:'SHA-256'},key,256));
}
async function otpStep(seed,otp,now){
 const bits=Array.from(seed,c=>alphabet.indexOf(c).toString(2).padStart(5,'0')).join('');
 const key=await crypto.subtle.importKey('raw',Uint8Array.from(bits.match(/.{8}/g),b=>parseInt(b,2)),{name:'HMAC',hash:'SHA-1'},false,['sign']);
 for(const drift of [0,-1,1]){
 const step=Math.floor(now/30000)+drift,buf=new ArrayBuffer(8);new DataView(buf).setBigUint64(0,BigInt(step));
 const sig=new Uint8Array(await crypto.subtle.sign('HMAC',key,buf));
 const value=(new DataView(sig.buffer).getUint32(sig[19]&15)&0x7fffffff)%1000000;
 if(String(value).padStart(6,'0')===otp)return step;
 }return -1;
}
const blocked=()=>json({error:'दो गलत प्रयास हुए। 30 मिनट बाद फिर कोशिश करें।'},429);
const digest=async value=>hex(await crypto.subtle.digest('SHA-256',encoder.encode(value)));
const sessionCookie=(token,age)=>'__Host-walke-session='+token+'; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age='+age;
function withSession(response,token='',age=0){response.headers.append('Set-Cookie',sessionCookie(token,age));return response}
async function handle(req,env,device){
 const db=env.DB,now=Date.now(),url=new URL(req.url),path=url.pathname;
 if(path==='/'||(path==='/api/settings'&&req.method==='GET')||path==='/api/inquire')return original.fetch(req,env);
 if(!['/api/admin','/api/inquiries','/api/settings','/api/password','/api/enroll','/api/logout','/api/case'].includes(path))return json({},404);
 if(req.method!=='GET'&&req.headers.get('Origin')!==url.origin)return json({error:'Invalid origin'},403);
 const ip=req.headers.get('CF-Connecting-IP'),keys=['device:'+device];if(ip)keys.push('ip:'+await digest(ip));
 const placeholders=keys.map(()=>'?').join(',');
 const state=await db.prepare('SELECT * FROM auth WHERE id=1').first();
 async function valid(p){if(typeof p!=='string'||!p||p.length>256)return false;const a=state?.hash?await passwordHash(p,state.salt):await digest(p),b=state?.hash|| (env.ADMIN_CODE?await digest(env.ADMIN_CODE):'');if(a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0}
 async function fail(){const items=await db.batch(keys.map(k=>db.prepare('INSERT INTO guard VALUES(?,1,?) ON CONFLICT(k) DO UPDATE SET n=CASE WHEN until_ms<=? THEN 1 ELSE n+1 END, until_ms=excluded.until_ms RETURNING n').bind(k,now+1800000,now)));return items.some(i=>i.results[0].n>=2)?blocked():json({error:'Invalid credentials. One attempt remaining.'},401)}
 const token=(req.headers.get('Cookie')||'').match(/(?:^|;\s*)__Host-walke-session=([a-f0-9]{64})(?:;|$)/)?.[1];
 const tokenHash=token?await digest(token):null;
 if(path==='/api/logout'&&req.method==='POST'){if(tokenHash)await db.prepare('DELETE FROM admin_sessions WHERE token_hash=?').bind(tokenHash).run();return withSession(json({ok:true}))}
 if(path==='/api/admin'&&req.method==='POST'){
 const denied=await db.prepare('SELECT k FROM guard WHERE n>=2 AND until_ms>? AND k IN ('+placeholders+') LIMIT 1').bind(now,...keys).first();if(denied)return blocked();
 const d=await req.json();if(!await valid(d.code))return fail();
 if(!state?.active&&!d.otp){const seed=Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>alphabet[n&31]).join('');await db.prepare('INSERT OR IGNORE INTO auth(id,seed) VALUES(1,?)').bind(seed).run();const row=await db.prepare('SELECT seed,active FROM auth WHERE id=1').first();return row.active?json({error:'OTP required'},401):json({seed:row.seed})}
 if(!state?.seed||typeof d.otp!=='string'||!/^\d{6}$/.test(d.otp))return fail();
 const step=await otpStep(state.seed,d.otp,now);if(step<=state.last_step)return fail();
 const fresh=hex(crypto.getRandomValues(new Uint8Array(32)));
 const result=await db.prepare('UPDATE auth SET active=1,last_step=? WHERE id=1 AND last_step<?').bind(step,step).run();if(!result.meta.changes)return fail();
 await db.batch([db.prepare('DELETE FROM guard WHERE k IN ('+placeholders+')').bind(...keys),db.prepare('DELETE FROM admin_sessions WHERE expires_ms<=? OR token_hash=?').bind(now,tokenHash||''),db.prepare('INSERT INTO admin_sessions VALUES(?,?)').bind(await digest(fresh),now+1800000)]);
 return withSession(json({ok:true}),fresh,1800);
 }
 if(!tokenHash||!await db.prepare('SELECT token_hash FROM admin_sessions WHERE token_hash=? AND expires_ms>?').bind(tokenHash,now).first())return json({error:'Session expired. Sign in again.'},401);
 if(path==='/api/case'&&req.method==='PUT')return changeCase(req,env);
 if(path==='/api/enroll'&&req.method==='POST')return json({active:true});
 if(path==='/api/password'&&req.method==='POST'){
 const denied=await db.prepare('SELECT k FROM guard WHERE n>=2 AND until_ms>? AND k IN ('+placeholders+') LIMIT 1').bind(now,...keys).first();if(denied)return blocked();
 const d=await req.json();if(!await valid(d.old))return fail();
 if(typeof d.next!=='string'||d.next.length<12||d.next.length>128||d.next===d.old)return json({error:'Choose a new password of 12–128 characters.'},400);
 if(!state?.seed||typeof d.otp!=='string'||!/^\d{6}$/.test(d.otp))return fail();
 const step=await otpStep(state.seed,d.otp,now);if(step<=state.last_step)return fail();
 const salt=crypto.randomUUID(),hash=await passwordHash(d.next,salt);
 const result=await db.prepare('UPDATE auth SET hash=?,salt=?,last_step=? WHERE id=1 AND last_step<?').bind(hash,salt,step,step).run();if(!result.meta.changes)return fail();
 await db.prepare('DELETE FROM admin_sessions').run();return withSession(json({ok:true}));
 }
 return original.fetch(req,env);
}
const secured={async fetch(req,env){
 const cookie=(req.headers.get('Cookie')||'').match(/(?:^|;\s*)__Host-walke=([a-f0-9-]{36})(?:;|$)/);
 const device=cookie?.[1]||crypto.randomUUID();
 try{const r=await handle(req,env,device);if(!cookie)r.headers.append('Set-Cookie','__Host-walke='+device+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=31536000');return r}catch{return json({error:'अभी अनुरोध पूरा नहीं हुआ। फिर प्रयास करें।'},503)}
}};

const caseStatuses=new Set(['received','reviewing','submitted','ready','closed']);
function readTracking(value){
 if(typeof value!=='string'||value.length>80)return '';
 const code=value.trim().replace(/^WALKE[- ]?/i,'').replace(/[\s-]/g,'').toLowerCase();
 return /^[a-f0-9]{40}$/.test(code)?code:'';
}
async function caseLookup(req,env){
 if(env.STATUS_TRACKING!=='1')return json({error:'Tracking is not available yet.'},503);
 const body=await req.json().catch(()=>null),code=readTracking(body?.code);
 if(!code)return json({error:'Enter the tracking code from your enquiry confirmation.'},400);
 const row=await env.DB.prepare('SELECT case_status AS status, COALESCE(case_updated,created) AS updated FROM inquiries WHERE tracking_hash=?').bind(await digest(code)).first();
 return row?json(row):json({error:'No record matches this tracking code.'},404);
}
async function changeCase(req,env){
 if(env.STATUS_TRACKING!=='1')return json({error:'Tracking is not enabled.'},503);
 const d=await req.json().catch(()=>null);
 if(!d||!Number.isSafeInteger(d.id)||d.id<1||!caseStatuses.has(d.status))return json({error:'Invalid status or enquiry.'},400);
 const r=await env.DB.prepare('UPDATE inquiries SET case_status=?,case_updated=? WHERE id=? AND tracking_hash IS NOT NULL').bind(d.status,new Date().toISOString(),d.id).run();
 return r.meta.changes?json({ok:true}):json({error:'This enquiry has no tracking code.'},404);
}
const whatsappHome='https://walkeonlinecenter.github.io/.io/';
const waMenu='Walke Online Center GP Mate\nकृपया 1, 2, 3 या 4 भेजें:\n1. आय प्रमाण पत्र\n2. मूलनिवासी प्रमाण पत्र\n3. नया PAN / सुधार\n4. आवेदन स्टेटस\nआधार, PAN, OTP या दस्तावेज़ की फोटो चैट में न भेजें।';
function waReply(body){
 const word=String(body??'').normalize('NFKC').trim().toLowerCase();
 if(['hi','hello','hey','menu','नमस्ते','मेनू'].includes(word))return waMenu;
 if(['4','४','status','स्टेटस'].includes(word))return 'अपनी रसीद का ट्रैकिंग कोड वेबसाइट में डालें: '+whatsappHome+'#track-application\nकोड चैट में न भेजें।';
 const common='\nपूरी गाइड: '+whatsappHome+'#document-guide\nआधार, PAN, OTP या दस्तावेज़ की फोटो चैट में न भेजें।';
 if(['1','१','आय'].includes(word))return 'आय प्रमाण पत्र: अपनी पहचान, पते और पारिवारिक आय की जानकारी तैयार रखें। मान्य आय प्रमाण की पुष्टि केंद्र से करें।'+common;
 if(['2','२','मूलनिवासी'].includes(word))return 'मूलनिवासी प्रमाण पत्र: पहचान और मध्य प्रदेश में निवास का प्रमाण तैयार रखें। मान्य प्रमाण की पुष्टि केंद्र से करें।'+common;
 if(['3','३','pan'].includes(word))return 'नया PAN: पहचान, पते और जन्मतिथि के प्रमाण तैयार रखें। PAN सुधार: मौजूदा PAN और सही जानकारी का प्रमाण तैयार रखें।'+common;
 return '';
}
async function whatsappWebhook(req,env){
 const url=new URL(req.url);
 if(env.WHATSAPP_ENABLED!=='1'||!env.WA_VERIFY_TOKEN||!env.WA_APP_SECRET||!env.WA_ACCESS_TOKEN||!/^\d+$/.test(env.WA_PHONE_NUMBER_ID||'')||!/^v\d+\.0$/.test(env.WA_GRAPH_VERSION||''))return json({},404);
 if(req.method==='GET'){
  const challenge=url.searchParams.get('hub.challenge');
  return url.searchParams.get('hub.mode')==='subscribe'&&url.searchParams.get('hub.verify_token')===env.WA_VERIFY_TOKEN&&/^\d{1,40}$/.test(challenge||'')
   ?new Response(challenge,{headers:{'Content-Type':'text/plain','Cache-Control':'no-store'}}):json({},403);
 }
 if(req.method!=='POST')return json({},405);
 const signature=req.headers.get('X-Hub-Signature-256')?.match(/^sha256=([a-f0-9]{64})$/i)?.[1];
 if(!signature)return json({},403);
 if(Number(req.headers.get('Content-Length')||0)>262144)return json({},413);
 const raw=await req.arrayBuffer();
 if(raw.byteLength>262144)return json({},413);
 const key=await crypto.subtle.importKey('raw',encoder.encode(env.WA_APP_SECRET),{name:'HMAC',hash:'SHA-256'},false,['verify']);
 if(!await crypto.subtle.verify('HMAC',key,Uint8Array.from(signature.match(/../g),x=>parseInt(x,16)),raw))return json({},403);
 let event;
 try{event=JSON.parse(new TextDecoder().decode(raw))}catch{return json({},400)}
 if(event?.object!=='whatsapp_business_account'||!Array.isArray(event.entry))return json({ok:true});
 const now=Date.now();
 let retry=false,didWork=false;
 for(const entry of event.entry)for(const change of (Array.isArray(entry.changes)?entry.changes:[])){
  const v=change.value;
  if(change.field!=='messages'||v?.metadata?.phone_number_id!==env.WA_PHONE_NUMBER_ID||!Array.isArray(v.messages))continue;
  for(const msg of v.messages){
   if(msg?.type!=='text'||typeof msg.id!=='string'||msg.id.length>250||!/^\d{7,15}$/.test(msg.from||''))continue;
   const timestamp=Number(msg.timestamp)*1000;
   if(!Number.isFinite(timestamp)||timestamp>now+300000||timestamp<now-23*3600000)continue;
   const reply=waReply(msg.text?.body);
   if(!reply)continue;
   const hash=await digest(msg.id);
   const claim=await env.DB.prepare('INSERT OR IGNORE INTO wa_delivery_receipts(event_hash,seen_ms) VALUES(?,?)').bind(hash,now).run();
   if(!claim.meta.changes)continue;
   didWork=true;
   let upstream;
   try{
    upstream=await fetch('https://graph.facebook.com/'+env.WA_GRAPH_VERSION+'/'+env.WA_PHONE_NUMBER_ID+'/messages',{
     method:'POST',headers:{Authorization:'Bearer '+env.WA_ACCESS_TOKEN,'Content-Type':'application/json'},
     body:JSON.stringify({messaging_product:'whatsapp',recipient_type:'individual',to:msg.from,type:'text',text:{preview_url:false,body:reply}}),
     signal:AbortSignal.timeout(8000)
    });
   }catch{continue} // Avoid duplicates if the send outcome is unknown.
   if(upstream.status===429||upstream.status>=500){
    await env.DB.prepare('DELETE FROM wa_delivery_receipts WHERE event_hash=?').bind(hash).run();
    retry=true;
   }
  }
 }
 if(didWork)await env.DB.prepare('DELETE FROM wa_delivery_receipts WHERE seen_ms<?').bind(now-7*86400000).run();
 return json({ok:!retry},retry?503:200);
}

const pagesOrigin="https://walkeonlinecenter.github.io";
const workerFetch=async(req,env)=>{const u=new URL(req.url),o=req.headers.get('Origin'),m=req.method;if(u.pathname==='/webhook/whatsapp'){try{return await whatsappWebhook(req,env)}catch{return json({},503)}}const lookup=u.pathname==='/api/track'&&(m==='POST'||m==='OPTIONS');const publicApi=lookup||(u.pathname==='/api/settings'&&(m==='GET'||m==='OPTIONS'))||(u.pathname==='/api/inquire'&&(m==='POST'||m==='OPTIONS'));if(o===pagesOrigin&&publicApi){const h={'Access-Control-Allow-Origin':pagesOrigin,'Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Vary':'Origin'};if(m==='OPTIONS')return new Response(null,{status:204,headers:h});const res=lookup?await caseLookup(req,env):await original.fetch(req,env);for(const [k,v] of Object.entries(h))res.headers.set(k,v);return res;}return secured.fetch(req,env);};
export default {fetch:workerFetch};

const GAL={"untitled-dec-18-00-35": ["./images/cdn/shop/files/1000460521_bd82f64d.jpg", "./images/cdn/shop/files/1000460523_bd83930b.jpg", "./images/cdn/shop/files/1000205659_c1e4694a.png", "./images/cdn/shop/files/1000204327_baf7044d.jpg"], "premium-kitkat-chocolate-rich-bar": ["./images/cdn/shop/files/1000206251_bfa3f985.png", "./images/cdn/shop/files/1000204327_baf7044d.jpg"], "small-kitkat-delights-rich-bar-🍫": ["./images/cdn/shop/files/1000207115_c1f67dc7.jpg", "./images/cdn/shop/files/1000204327_baf7044d.jpg"], "premium-kitkat-delight-chocolate-bar-🍫": ["./images/cdn/shop/files/1000460523_bd83930b.jpg", "./images/cdn/shop/files/1000204327_baf7044d.jpg"], "premium-jewellery-box-with-light": ["./images/cdn/shop/files/1000202640_b63a8039.jpg", "./images/cdn/shop/files/1000202641_b63a8039.jpg"], "luxury-golden-heart-jewelry-watch-combo": ["./images/cdn/shop/files/1000014820_7971d462.jpg", "./images/cdn/shop/files/1000014820_29d1c8d0-187e-4c6a-8892-d58f3c5e2059_b40cf0ae.jpg", "./images/cdn/shop/files/1000014821_7971d44a.jpg"], "love-jewellery-box": ["./images/cdn/shop/files/1000015647_b6605306.jpg", "./images/cdn/shop/files/1000015638_b6605307.jpg"], "luxury-mini-christmas-box": ["./images/cdn/shop/files/1000015355_79ff8628.png", "./images/cdn/shop/files/1000015311_9517ca25-a7a6-4fa2-9af4-44d81f43a16e_b42dc641.jpg"], "untitled-dec-13-18-24": ["./images/cdn/shop/files/1000015268_b40cf08a.jpg"], "premium-princess-birthday-hamper": ["./images/cdn/shop/files/1000015358_b42e56e7.jpg", "./images/cdn/shop/files/1000015359_7e3b4957.jpg"], "premium-mini-jewellery-organizer-box-with-led-lights": ["./images/cdn/shop/files/1000012562_6e3541f0.jpg", "./images/cdn/shop/files/1000012569_6e3541ef.jpg"], "luxury-bangle-christmas-box": ["./images/cdn/shop/files/1000015274_b40aaac7.png", "./images/cdn/shop/files/1000015275_b40aaac6.png"], "untitled-dec-10-23-16": ["./images/cdn/shop/files/1000014857_79727ab4.jpg", "./images/cdn/shop/files/1000014851_e0f873ac-4b20-442e-8d7f-32028bc4980c_79727e0c.jpg"], "product": ["./images/cdn/shop/files/1000014709_796323d2.jpg", "./images/cdn/shop/files/1000014713_796323d2.jpg"], "premium-elegant-christmas-box": ["./images/cdn/shop/files/1000015272_b40a99c7.png", "./images/cdn/shop/files/1000015282_b40a99c4.png"], "untitled-dec-10-23-09": ["./images/cdn/shop/files/1000014855_3d9884aa-c646-4dae-918f-b701463ff21f_79727233.jpg", "./images/cdn/shop/files/1000014854_9c9badb2-69ab-41f6-a256-4d30edffeca8_7972724b.jpg"], "product-1": ["./images/cdn/shop/files/1000014841_7971ea2b.jpg", "./images/cdn/shop/files/1000014828_52e1ca1b.jpg"], "luxury-love-box": ["./images/cdn/shop/files/1000012316_6da3dc9f.png"], "luxury-birthday-box": ["./images/cdn/shop/files/1000012328_6da3d7ba.png"], "luxe-baby-love-box-💗": ["./images/cdn/shop/files/1000012329_6da3d422.png"]};
const UPI_ID='',WA='917355340171';   // UPI_ID me apni UPI id likhein
// Contact page: khali chhodne par line nahi dikhegi
const INSTA='',ADDRESS='',GSTIN='';
const SHIP=null;   // shipping charge yahan likhein, jaise 60. Free ke liye 0
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const get=(k,d)=>{try{return JSON.parse(localStorage[k])}catch(e){return d}},set=(k,v)=>{try{localStorage[k]=JSON.stringify(v)}catch(e){}};
const cart=()=>get('rbCart',[]),rs=n=>'Rs. '+n.toLocaleString('en-IN'),q=new URLSearchParams(location.search);
const clean=t=>t.replace(/[\p{Extended_Pictographic}\u{1F3FB}-\u{1F3FF}\uFE0F\u200D]/gu,'').trim();
function add(i,n=1){const c=cart(),x=c.find(e=>e.i==i);x?x.n+=n:c.push({i,n});set('rbCart',c.filter(e=>e.n>0));badge()}
function badge(){$$('.rb-count').forEach(b=>b.textContent=cart().reduce((a,e)=>a+e.n,0))}
const card=p=>`<div class="rb-card"><a href="product.html?p=${p.s}"><img loading="lazy" src="${p.img}" alt=""><h3>${clean(p.t)}</h3></a><p>${p.old?`<s>${rs(p.old)}</s> `:''}<b>${rs(p.price)}</b></p><button data-add="${p.s}">Add to cart</button></div>`;
const grid=l=>l.length?`<div class="rb-grid">${l.map(card).join('')}</div>`:`<p>Is category ke products ke liye <a href="https://wa.me/${WA}">WhatsApp karein</a>.</p>`;
const find=s=>P.find(p=>p.s==s),lines=()=>cart().map(e=>({...e,p:find(e.i)})).filter(e=>e.p),total=()=>lines().reduce((a,e)=>a+e.n*e.p.price,0);
const views={
shop(){let c=q.get('c')||'all',s=(q.get('s')||'').toLowerCase(),l=P,m=c.match(/under (\d+)/);
 if(m)l=P.filter(p=>p.price<=+m[1]&&/hamper/i.test(p.t));
 else if(!/^(all|frontpage|our viral)/.test(c)){const k=clean(c).toLowerCase().split(/\s+/).filter(w=>!/^(premium|luxury|box|collection|custom|\d+)$/.test(w)).map(w=>w.replace(/s$/,''));
  l=P.filter(p=>k.length?k.some(w=>p.t.toLowerCase().includes(w)):/box/i.test(p.t))}
 if(s)l=l.filter(p=>p.t.toLowerCase().includes(s));
 const M=+q.get('max');if(M)l=P.filter(p=>p.price<=M);
 return `<h1>${M?'Under Rs. '+M:c=='all'?'All Products':clean(c)}</h1><form><input name="s" placeholder="Search gifts"><button>Search</button></form>`+grid(l)},
product(){const p=find(q.get('p'))||P[0],g=GAL[p.s]||[p.img],kk=/kitkat/i.test(p.t),
 acc=(h,b,o='')=>`<details ${o}><summary>${h}</summary><div>${b}</div></details>`;
 return `<div class="pd"><div class="pd-gal">${g.map((u,i)=>`<img src="${u}" alt="${clean(p.t)} photo ${i+1}" ${i?'loading="lazy"':''}>`).join('')}</div>
 <div class="pd-info"><p class="pd-brand">Rose Bloom Gifts</p><h1>${clean(p.t)}</h1>
 <p><b>Bulk me lena hai?</b><br>Bulk order aur custom hamper ke liye <a href="https://wa.me/${WA}?text=${encodeURIComponent('Bulk inquiry: '+p.t)}">inquiry bhejein</a>.</p>
 <span>Quantity</span><div class="pd-qty"><button type="button" data-step="-1" aria-label="Kam karein">−</button><output id="qty">1</output><button type="button" data-step="1" aria-label="Badhayein">+</button></div>
 <p class="pd-price">${p.old?`<s>${rs(p.old)}</s>`:''}<b>${rs(p.price)}</b>${p.old>p.price?'<em>Sale</em>':''}</p>
 <p><a href="shipping-policy.html">Shipping</a> checkout par confirm hogi.</p>
 <button type="button" class="pd-add" data-padd="${p.s}">Add to cart</button><button type="button" class="pd-buy" data-pbuy="${p.s}">Buy it now</button>
 ${acc('Description & Material',p.d||`${clean(p.t)}. Product ki photos upar dekhein. Material ya andar ke items ke baare me poochne ke liye WhatsApp karein.`,'open')}
 ${kk?acc('Packaging & flavour','Stock ke hisaab se packaging badal sakti hai. Flavour ke liye order se pehle WhatsApp par confirm karein.'):''}
 ${acc('Shipping & returns','<a href="shipping-policy.html">Shipping policy</a> aur <a href="refund-policy.html">Refund policy</a> padhein.')}
 </div></div><h2>You may also like</h2>${grid(P.filter(x=>x.s!=p.s).slice(0,4))}`},
cart(){return `<h1>Your Cart</h1>`+(lines().length?lines().map(e=>`<div class="rb-row"><img src="${e.p.img}" alt=""><span>${clean(e.p.t)}<br>${rs(e.p.price)}</span><button data-q="${e.i}" data-n="-1">−</button>${e.n}<button data-q="${e.i}" data-n="1">+</button></div>`).join('')+`<h2>Total: ${rs(total())}</h2><a class="rb-btn" href="checkout.html">Checkout</a>`:`<p>Cart khali hai. <a href="shop.html">Shopping karein</a></p>`)},
login(){const u=get('rbUser');return u?`<div class="rb-auth"><h1>Namaste, <span id="un"></span></h1><button id="out">Logout</button></div>`:`<div class="rb-auth"><div class="rb-tabs"><button data-tab="in" class="${tab=='in'?'on':''}">Login</button><button data-tab="up" class="${tab=='up'?'on':''}">Create account</button></div><form id="lf" class="rb-form">${tab=='up'?'<input name="name" placeholder="Poora naam" required>':''}<input name="phone" type="tel" placeholder="Mobile number (10 digit)" pattern="[6-9][0-9]{9}" required><input name="pw" type="password" placeholder="Password (kam se kam 6)" minlength="6" required><button>${tab=='up'?'Create account':'Login'}</button><p id="msg" role="alert"></p></form></div>`},
checkout(){if(!lines().length)return views.cart();
 const inr=n=>'₹'+n.toLocaleString('en-IN')+'.00',help=t=>`<em class="co-ic" title="${t}"><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8"/><path d="M7.7 7.8a2.4 2.4 0 114 1.7c-1 .8-1.7 1.1-1.7 2.3M10 14.3v.2"/></svg></em>`,f=(n,l,x='',ic='')=>`<label class="co-f"><input name="${n}" placeholder=" " ${x}><span>${l}</span>${ic}</label>`;
 const states='Delhi,Andhra Pradesh,Arunachal Pradesh,Assam,Bihar,Chhattisgarh,Goa,Gujarat,Haryana,Himachal Pradesh,Jharkhand,Karnataka,Kerala,Madhya Pradesh,Maharashtra,Manipur,Meghalaya,Mizoram,Nagaland,Odisha,Punjab,Rajasthan,Sikkim,Tamil Nadu,Telangana,Tripura,Uttar Pradesh,Uttarakhand,West Bengal,Andaman and Nicobar Islands,Chandigarh,Dadra and Nagar Haveli and Daman and Diu,Jammu and Kashmir,Ladakh,Lakshadweep,Puducherry'.split(',');
 return `<header class="co-head"><a href="index.html">Rose Bloom Gifts</a><a href="cart.html">Cart</a></header><div class="co"><form id="cf">
 <h2>Contact <a href="login.html">Sign in</a></h2>${f('contact','Email or mobile phone number','required',help('Order ki jankari ke liye'))}
 <label class="co-c"><input type="checkbox" name="news"> Email me with news and offers</label>
 <h2>Delivery</h2><label class="co-s">Country/Region<select name="country"><option>India</option></select></label>
 <div class="co-row">${f('first','First name','required')}${f('last','Last name','required')}</div>
 ${f('addr','Address','required','<em class="co-ic"><svg viewBox="0 0 20 20"><circle cx="9" cy="9" r="5.5"/><path d="M13.2 13.2L17 17"/></svg></em>')}${f('apt','Apartment, suite, etc. (optional)')}
 <div class="co-row">${f('city','City','required')}<label class="co-s">State<select name="state">${states.map(x=>`<option>${x}</option>`).join('')}</select></label>${f('pin','PIN code','required inputmode="numeric" pattern="[1-9][0-9]{5}"')}</div>
 ${f('phone','Phone','required type="tel" inputmode="numeric" pattern="[6-9][0-9]{9}"',help('Delivery ke time call karne ke liye'))}
 <label class="co-c"><input type="checkbox" name="save"> Save this information for next time</label>
 <h2>Shipping method</h2><p class="co-box" id="shipbox">Enter your shipping address to view available shipping methods.</p>
 <h2>Payment</h2><div class="co-pay">
 <label><input type="radio" name="pay" value="UPI" ${UPI_ID?'checked':'disabled'}> UPI (GPay, PhonePe, Paytm)${UPI_ID?'':' — abhi setup nahi hua'}</label>
 <label><input type="radio" name="pay" value="Cash on Delivery" ${UPI_ID?'':'checked'}> Cash on Delivery</label></div>
 <button class="co-go">Complete order</button><div id="upi" hidden></div></form>
 <aside><button type="button" class="co-toggle" aria-expanded="false"><span>Order summary</span><b>${inr(total()+(SHIP||0))}</b></button><div class="co-sum">${lines().map(e=>`<div class="co-item"><span><img src="${e.p.img}" alt=""><i>${e.n}</i></span><p>${clean(e.p.t)}</p><b>${inr(e.n*e.p.price)}</b></div>`).join('')}
 <p><span>Subtotal</span><span>${inr(total())}</span></p><p><span>Shipping</span><span class="co-mut" id="shipsum">Enter shipping address</span></p>
 <p class="co-total"><span>Total</span><span><small>INR</small> ${inr(total()+(SHIP||0))}</span></p></div></aside></div>`},
contact(){const ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,row=(i,l,v)=>`<p>${ic(i)} ${l}: ${v}</p>`,a=(h,t)=>`<a href="${h}">${t}</a>`;
 const tel='73553 40171',mail='royalora01@gmail.com';
 return `<div class="ct"><div class="ct-top"><h1>Contact</h1><form id="ct" class="rb-contact"><input name="name" placeholder="Name" aria-label="Name"><input name="email" type="email" placeholder="Email *" aria-label="Email" required><input name="phone" type="tel" placeholder="Phone number" aria-label="Phone number"><textarea name="msg" placeholder="Comment" aria-label="Comment"></textarea><button>Send</button></form></div>
 <section class="ct-story"><h2>Our Story</h2>
 <p>Rose Bloom Gifts began with a simple idea: the right gift can turn an ordinary day into a beautiful memory.</p>
 <p>We bring together jewellery boxes, chocolate surprises and gift hampers for the people who matter most.</p>
 <p>From birthdays and anniversaries to friendships and “just because” moments, we love being a small part of your celebrations.</p>
 <p>Gifting is not only about what is inside the box. It is about the feeling behind it.</p>
 <p>Every gift has a story. We are here to help you make yours unforgettable.</p>
 <h3>Contact Us</h3>
 ${row('<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/>','Call Us',a('tel:+91'+WA.slice(2),tel))}
 ${row('<path d="M21 11.5a8.5 8.5 0 01-12.6 7.4L3 21l2.1-5.2A8.5 8.5 0 1121 11.5z"/>','WhatsApp',a('https://wa.me/'+WA,tel))}
 ${INSTA?row('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>','Instagram',a('https://instagram.com/'+INSTA,'@'+INSTA)):''}
 ${row('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>','Email',a('mailto:'+mail,mail))}
 ${ADDRESS?row('<path d="M12 21s-7-6.2-7-11.5a7 7 0 0114 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>','Business Address',ADDRESS):''}
 ${GSTIN?`<p>GSTIN: ${GSTIN}</p>`:''}
 ${row('<path d="M5 8h14l-1 12H6z"/><path d="M9 10V7a3 3 0 016 0v3"/>','Shop Online',a('shop.html','Rose Bloom Gifts'))}
 <p>Thank you for choosing Rose Bloom Gifts!</p>
 <h3 class="ct-subh">Subscribe to our emails</h3><form id="sub" class="ct-sub"><input name="email" type="email" placeholder="Email" aria-label="Email" required><button aria-label="Subscribe">${ic('<path d="M4 12h15M13 6l6 6-6 6"/>')}</button></form></section></div>`}};
function render(){const v=$('#rb');if(!v)return;v.innerHTML=views[v.dataset.v]();const u=get('rbUser');
 if(u){if($('#un'))$('#un').textContent=u.name;if($('#cf')){$('#cf').first.value=u.name;$('#cf').phone.value=u.phone}}const a=get('rbAddr');if(a&&$('#cf'))for(const k in a){const el=$('#cf').elements[k];if(el&&el.type!='radio'&&el.type!='checkbox')el.value=a[k]}ship();watch()}
let io;function watch(){io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.05});
 $$('#MainContent .grid__item,#MainContent h2,#MainContent h1,.rb-card,.rb-row,.footer-block').forEach((e,i)=>{if(!e.classList.contains('rb-an')){e.classList.add('rb-an',i%2?'r':'l');io.observe(e)}})}
document.addEventListener('click',e=>{const d=e.target.closest('button,a');if(!d)return;const x=d.dataset;
 if(x.step)$('#qty').textContent=Math.max(1,+$('#qty').textContent+ +x.step);
 if(x.padd){add(x.padd,+$('#qty').textContent);d.textContent='Added ✓'}if(x.pbuy){add(x.pbuy,+$('#qty').textContent);location='checkout.html'}
 if(x.add){add(x.add);d.textContent='Added ✓'}if(x.buy){add(x.buy);location='checkout.html'}if(x.q){add(x.q,+x.n);render()}
 if(d.id=='out'){localStorage.removeItem('rbUser');render()}});
function ship(){const f=$('#cf');if(!f||!(f.addr.value&&f.city.value&&/^[1-9]\d{5}$/.test(f.pin.value)))return;
 $('#shipbox').textContent=SHIP===null?'Shipping charge WhatsApp par confirm hoga.':'Standard shipping: '+(SHIP?rs(SHIP):'Free');$('#shipsum').textContent=SHIP===null?'Baad me confirm':SHIP?rs(SHIP):'Free'}
document.addEventListener('input',ship);
document.addEventListener('click',e=>{const t=e.target.closest('.co-toggle');if(t)t.setAttribute('aria-expanded',t.parentNode.classList.toggle('open'))});
document.addEventListener('submit',e=>{const f=e.target,d=Object.fromEntries(new FormData(f));
 if(f.id=='lf'){e.preventDefault();auth(d)}
 if(f.id=='ct'){e.preventDefault();location='https://wa.me/'+WA+'?text='+encodeURIComponent(`Name: ${d.name}\nEmail: ${d.email}\nPhone: ${d.phone}\n${d.msg}`)}
 if(f.id=='sub'){e.preventDefault();location='https://wa.me/'+WA+'?text='+encodeURIComponent('Mujhe offers ke emails bhejein: '+d.email)}
 if(f.id=='cf'){e.preventDefault();order(f,d)}});
function order(f,d){if(d.save)set('rbAddr',d);
 const amt=total()+(SHIP||0),send=utr=>location='https://wa.me/'+WA+'?text='+encodeURIComponent(`New order\n${lines().map(l=>`${l.p.t} x${l.n} = ${rs(l.n*l.p.price)}`).join('\n')}\nTotal: ${rs(amt)}\nPayment: ${d.pay}${utr?'\nUPI ref: '+utr:''}\n${d.first} ${d.last}, ${d.phone}\n${d.contact}\n${[d.addr,d.apt,d.city,d.state,d.pin].filter(Boolean).join(', ')}`);
 if(d.pay!='UPI')return send();
 const link=`upi://pay?pa=${encodeURIComponent(UPI_ID)}&pn=Rose%20Bloom%20Gifts&am=${amt}&cu=INR`,b=$('#upi');b.hidden=false;
 b.innerHTML=`<h3>${rs(amt)} pay karein</h3><div id="qr"></div><a class="rb-btn" href="${link}">UPI app kholein</a><input id="utr" placeholder="Payment ke baad 12 digit UTR number" inputmode="numeric"><button type="button" class="co-go">WhatsApp par order bhejein</button><p id="um" role="alert"></p>`;
 b.querySelector('.co-go').onclick=()=>{const v=$('#utr').value.trim();/^\d{12}$/.test(v)?send(v):$('#um').textContent='12 digit UTR number likhein.'};
 const qr=()=>new QRCode($('#qr'),{text:link,width:180,height:180});
 if(window.QRCode)qr();else{const t=document.createElement('script');t.src='https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';t.onload=qr;document.head.append(t)}
 b.scrollIntoView({behavior:'smooth'})}
document.addEventListener('DOMContentLoaded',()=>{
 const w=document.createTreeWalker(document.body,4,{acceptNode:n=>/SCRIPT|STYLE/.test(n.parentNode.tagName)?2:1});let n;while(n=w.nextNode())if(/\p{Extended_Pictographic}/u.test(n.data))n.data=clean(n.data.replace(/[📞💬📧📍]/gu,m=>({'📞':'☎︎','💬':'','📧':'✉︎','📍':''}[m])));
 const I={Home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
 Shop:'<path d="M5 8h14l-1 12H6z"/><path d="M9 10V7a3 3 0 016 0v3"/>',
 Cart:'<path d="M3 4h2l2.5 11h10l2.5-8H6"/><circle cx="9" cy="19" r="1.4"/><circle cx="17" cy="19" r="1.4"/>',
 Login:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.5-7 8-7s8 3 8 7"/>',
 Contact:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z"/>'};
 const page=location.pathname.split('/').pop()||'index.html',on={'product.html':'Shop','checkout.html':'Cart'}[page]||Object.keys(I).find(k=>page==(k=='Home'?'index':k.toLowerCase())+'.html');
 document.body.insertAdjacentHTML('beforeend','<nav class="rb-nav" aria-label="Main"><span class="rb-blob"></span>'+Object.keys(I).map(k=>`<a href="${k=='Home'?'index':k.toLowerCase()}.html" ${k==on?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>${k=='Cart'?'<b class="rb-count"></b>':''}<small>${k}</small></a>`).join('')+'</nav>');
 liquid(Object.keys(I).indexOf(on));
 if($('#rb')?.dataset.v=='checkout'&&lines().length)document.body.classList.add('co-page');
 render();badge();watch()});
function liquid(to){const n=$('.rb-nav'),b=$('.rb-blob');if(to<0){b.hidden=true;return}
 let from=to;try{from=+(sessionStorage.rbTab??to);sessionStorage.rbTab=to}catch(e){}
 const put=i=>n.style.setProperty('--i',i);put(from);if(from==to)return;
 b.getBoundingClientRect();requestAnimationFrame(()=>{put(to);b.classList.add('go')})}
addEventListener('pageshow',e=>{const a=$$('.rb-nav a').findIndex(x=>x.hasAttribute('aria-current'));if(e.persisted&&a>=0){$('.rb-nav').style.setProperty('--i',a);try{sessionStorage.rbTab=a}catch(x){}}});
document.addEventListener('submit',e=>{const i=e.target.querySelector('input[name=q]');if(i){e.preventDefault();location='shop.html?s='+encodeURIComponent(i.value)}},true);
let tab='in';
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].join('.');
async function auth(d){const all=get('rbAccounts',{}),h=await hash(d.phone+d.pw),a=all[d.phone],say=t=>$('#msg').textContent=t;
 if(tab=='up'){if(a)return say('Is number ka account pehle se hai. Login karein.');all[d.phone]={name:d.name,h};set('rbAccounts',all)}
 else if(!a||a.h!=h)return say('Number ya password galat hai, ya account nahi bana.');
 set('rbUser',{name:all[d.phone].name,phone:d.phone});location=cart().length?'checkout.html':'index.html'}
document.addEventListener('click',e=>{const t=e.target.dataset&&e.target.dataset.tab;if(t){tab=t;render()}});

// koi bhi link ya form naye tab me nahi khulega
['click','auxclick','submit'].forEach(t=>addEventListener(t,e=>{const a=e.target.closest?.('a[target],area[target],form[target]');if(a)a.removeAttribute('target')},true));
window.open=u=>{if(u)location.href=u;return null};

const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],rnd=(a,b)=>a+Math.random()*(b-a),esc=encodeURIComponent;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const SP=q=>'https://open.spotify.com/search/'+esc('ROA '+q),YT=q=>'https://www.youtube.com/results?search_query='+esc('ROA '+q);
const he=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const WOLF='<svg viewBox="0 0 200 200" aria-hidden="true"><path d="M30 30l35 40 35-20 35 20 35-40 5 80-30 45-45 12-45-12-30-45z" fill="rgba(155,60,255,.55)" stroke="#c9a3ff" stroke-width="3" stroke-linejoin="round"/><path d="M62 98l22 8-8 14zM138 98l-22 8 8 14z" fill="#fff"/></svg>';
$$('[data-wolf]').forEach(e=>e.insertAdjacentHTML('afterbegin',WOLF));

/* ---------- Datos (los de la versión original) ---------- */
const S=[['ETA (RMX)','Private Suite Vol. 2','4 dic 2024','con De La Rose, Luar La L, Yan Block y Omar Courtz','ps ft'],['JETSKI (Remix)','Vol. 1 Reloaded','24 jun 2022','con Omar Courtz, Bryant Myers y Dei V','ps ft'],['UuU','Private Suite Vol. 1','2023','con Hades66','ps ft'],['NEVER 2 LATE','Private Suite Vol. 2','dic 2024','con Yan Block','ps ft'],['PETITE','Private Suite Vol. 2','dic 2024','','ps'],['NOCHE PASAJERA II','Vol. 1 Reloaded','13 jul 2023','con Jay Wheeler','ps ft'],['FREELANCE','Private Suite Vol. 1','2023','','ps'],['FANTASÍA','Sencillo','19 feb 2025','','sg'],['11:11','Private Suite Vol. 3','nov 2025','','ps sg'],['PPC','Sencillo','26 feb 2025','con Hades66','sg ft'],['REINA','Sencillo','2 abr 2025','','sg'],['ME GUSTAS CC','Private Suite Vol. 2','dic 2024','','ps'],['LA FAVORITA DE DIOS','Private Suite Vol. 3','dic 2025','con Dei V','ps ft'],['MI CHIMBITA','Private Suite Vol. 4','27 dic 2025','con Kris R, Hades66, Topboy TGR y GeezyDee','ps ft'],['VAMO A VEL','Sencillo','2026','con Anuel AA','sg ft'],['PA CUANDO','Sencillo','29 jul 2022','con Young Cister','sg ft'],['BELLAKEAME','Private Suite Vol. 1','2022','','ps'],['ECLIPSE','Private Suite Vol. 2','dic 2024','con J Abdiel y Slayter','ps ft']];
const BIO=[['Antes de la música','Trabajó como modelo y apareció en videoclips, como «Fingías» de Paloma Mami.'],['Hacia 2020','Empieza a publicar sus propios sencillos.'],['2022','Firma con Universal Music Latino y se da a conocer con «Bellakeame» y «JETSKI». Llegan «Pa Cuando» y el remix de JETSKI.'],['2023','Sale Private Suite Vol. 1, certificado por la RIAA, y su reedición Reloaded.'],['2024','«ETA (RMX)» se vuelve viral y debuta en el Top 50 de Hot Latin Songs de Billboard. En diciembre llega Private Suite Vol. 2, Platino Latino.'],['2025','Publica sencillos casi cada mes, hace giras agotadas por EE. UU. (25 fechas) y España (17) y recibe un Premio Tu Música Urbano y un Premio Juventud. En diciembre salen Private Suite Vol. 3 y Vol. 4.'],['2026','Gana el Premio Lo Nuestro a Artista Revelación Masculino, hace su primera gira por Latinoamérica y prepara su primer álbum de estudio.']];
const D=[['Private Suite Vol. 1','3 mar 2023','EP',['Freelance','UuU (con Hades66)','JETSKI','11:11 (Interlude)','Bellakeame','Noche Pasajera','LA CURA… coming soon (Outro)'],['PRIVATE SUITE','VOL. 1','']],['Private Suite Vol. 1 Reloaded','2023','Reedición',['La Cura','Y Si Te Llamo','NOCHE PASAJERA II (con Jay Wheeler)','JETSKI Remix (con Dei V, Omar Courtz y Bryant Myers)','11:12 (Interlude) (con De La Rose)','UuU 2 (con Hades66 y Luar La L)'],['PRIVATE SUITE VOL. 1','RELOADED','']],['Private Suite Vol. 2','13 dic 2024','EP',['ETA','ECLIPSE (con J Abdiel y Slayter)','777','PETITE','MI DEMONIA… COMING SOON','TATE QUIETA (con CDobleta)','NEVER 2 LATE (con Yan Block)','ME GUSTAS CC','ETA (RMX)'],['PRIVATE SUITE','VOL. 2','']],['Private Suite Vol. 3','dic 2025','EP',['QUE TE PASA?','EENIMINIMAINIMOE','J’s INTERLUDE','MI DEMONIA','LA FAVORITA DE DIOS (con Dei V)','11:11','ARE YOU FEELING ME? (OUTRO)'],['PRIVATE SUITE','VOL. 3','']],['Private Suite Vol. 4','27 dic 2025','EP',['BABY HOY','MI PEOR ERROR (con Botlok)','EL MALO… Coming soon','TU Y YO','MI CHIMBITA (con Kris R, Hades66, Topboy TGR y GeezyDee)','TATE QUIETA (RMX) (con CDobleta, Midnvght, Tutu, Luar La L y Almighty)'],['PRIVATE SUITE','VOL. 4','']],['Private Suite (Complete EP Edition)','30 ene 2026','38 temas',['Reúne los volúmenes 1 a 4 en una sola edición.'],['PRIVATE SUITE','COMPLETE','EP EDITION']]];
const SL=[['24 jun 2022','JETSKI (Remix)'],['29 jul 2022','Pa Cuando'],['13 jul 2023','Noche Pasajera II'],['6 oct 2023','Freelance 2.0'],['3 jul 2024','NunK es Tarde'],['4 dic 2024','ETA (RMX)'],['19 feb 2025','Fantasía'],['26 feb 2025','PPC (con Hades66)'],['5 mar 2025','Burbujita'],['2 abr 2025','Reina'],['18 abr 2025','Mi Kilito'],['30 jul 2025','Reinaa (con Clarent y Midnvght)'],['27 oct 2025','Pieza Exhibición (con Luar La L y Blessd)'],['12 nov 2025','11:11'],['8 ene 2026','Netflix and Chill (con Chris Jedi y Anuel AA)'],['14 feb 2026','Falsas Promesas Remix (con Midnvght, Mora y Eladio Carrión)'],['28 may 2026','Ganas Remixxx (con Kris R, Clarent, Luar La L, De La Rose y Blessd)'],['11 jun 2026','Contigo Na Más Remix (con Luar La L, Dei V, Bryant Myers, Ozuna, Hades66 y Jay Wheeler)'],['2026','Vamo a Vel (con Anuel AA)']];
const C=[['Anuel AA','Vamo a Vel, Netflix and Chill'],['Omar Courtz','JETSKI Remix, ETA (RMX), Wo Oh Oh'],['Bryant Myers','JETSKI Remix, Contigo Na Más Remix'],['Dei V','JETSKI Remix, La Favorita de Dios'],['Hades66','UuU, PPC, Deja Vu, Mi Chimbita'],['Jay Wheeler','Noche Pasajera II'],['Yan Block','ETA (RMX), Never 2 Late'],['Luar La L','ETA (RMX), UuU 2, Pieza Exhibición'],['De La Rose','ETA (RMX), 11:12 Interlude'],['Midnvght','Reinaa, Tate Quieta RMX, Falsas Promesas'],['Kris R','Mi Chimbita, Ganas Remixxx'],['J Abdiel','Eclipse'],['Blessd','Pieza Exhibición, Ganas Remixxx'],['Clarent','Reinaa, Ganas Remixxx']];
const FA=[['Su nombre','Su nombre artístico, ROA, sale de las tres últimas letras de su apellido.','El Heraldo'],['El apodo','Medios lo llaman «El Lobo». Su personaje en redes alude al lobo de Caperucita Roja, y su TikTok oficial se llama @el.lobo.de.caperucita.','Chartmetric, Diario Occidente'],['Su estilo','Mezcla de trap y reggaetón romántico con influencias de R&B y soul.',''],['Su evolución','De modelo y videoclips, a publicar sus propios sencillos hacia 2020, firmar con Universal Music Latino en 2022 y ganar el Premio Lo Nuestro en 2026.',''],['Sus influencias','Creció con 2Pac, Biggie Smalls y Prince.','El Heraldo'],['Antes de cantar','Fue modelo y salió en el videoclip «Fingías» de Paloma Mami.','El Heraldo, Qobuz'],['Una serie anual','Private Suite se ha convertido en una tradición anual. El Vol. 3 se grabó en suites privadas de Puerto Rico, EE. UU. y España.','Apple Music, Diario Occidente'],['Un EP con preguntas','El Vol. 3 empieza con «Que te pasa?» y termina con «Are U Feeling Me?».','Diario Occidente'],['Récord de ritmo','En la primera mitad de 2025 publicó al menos un sencillo cada mes.','Apple Music'],['Certificados','Más de 18 placas de la RIAA; Vol. 1 certificado por la RIAA y Vol. 2 Platino Latino.','Diario Occidente'],['Premios','Premio Lo Nuestro 2026 (Artista Revelación Masculino), Tu Música Urbano 2025 y Premios Juventud 2025.','El Heraldo, Diario Occidente'],['Escenarios','Dos conciertos agotados en el Coca-Cola Music Hall de Puerto Rico y gira LATAM 2026 con más de diez países.','El Heraldo'],['Vevo','Elegido en la lista DSCVR Artists to Watch 2026.','Diario Occidente'],['Lo que viene','Trabaja en su primer álbum de estudio (informado en mayo de 2026).','El Heraldo']];
const VID=['Contigo Na Más (Remix)','Deja Vu','11:11','REINAA','REINA','FANTASÍA','ECLIPSE','UuU 2','NOCHE PASAJERA II','Pa Cuando','Bellakéame'];
const IC={Instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle class="f" cx="17.3" cy="6.7" r="1.1"/>',TikTok:'<path d="M14 3v11.2a3.6 3.6 0 1 1-3.6-3.6"/><path d="M14 3c.4 2.6 2 4.2 5 4.5"/>',YouTube:'<rect x="2.5" y="5" width="19" height="14" rx="4.5"/><path class="f" d="M10 9l5.5 3-5.5 3z"/>',Spotify:'<circle cx="12" cy="12" r="9.5"/><path d="M6.8 9.4c3.7-1.1 7.4-.8 10.4 1"/><path d="M7.4 12.6c3-.8 6.1-.5 8.6 1"/><path d="M8 15.5c2.4-.6 4.8-.4 6.9.8"/>',"Apple Music":'<path d="M9 18V6.5l10-2V16"/><circle cx="6.8" cy="18" r="2.2"/><circle cx="16.8" cy="16" r="2.2"/>',Audiomack:'<path d="M4 14v-4M8 18V6M12 15V9M16 20V4M20 14v-4"/>',X:'<path d="M5 5l14 14M19 5L5 19"/>',Facebook:'<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>'};
const SO=[['Instagram','@roapr__','https://www.instagram.com/roapr__/'],['TikTok','@el.lobo.de.caperucita','https://www.tiktok.com/@el.lobo.de.caperucita'],['YouTube','@roapr','https://www.youtube.com/channel/UCBM0c0QSo3S-oxHMbExB0Cg'],['Spotify','Buscar a ROA','https://open.spotify.com/search/ROA%20Puerto%20Rico'],['Apple Music','Perfil de artista','https://music.apple.com/us/artist/roa/1617105458'],['Audiomack','@roapr','https://audiomack.com/roapr'],['X','@roapr_','https://x.com/roapr_'],['Facebook','RoaPRMusic','https://www.facebook.com/RoaPRMusic/']];
const TV=[['#MEGUSTASCC es himno','7458812228905487659'],['Esta se llama LA FAVORITA DE DIOS','7506358077411560735'],['Tu siempre vas a volver','7560833249518374175'],['Hay una maracucha que si me llama yo le llego','7452920405993524523']];

/* ---------- Portadas ilustradas (propias) ---------- */
let uid=0;const mb=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hs=s=>{let h=2166136261;for(const c of s){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
function wrapT(t,n){const w=t.split(' '),L=[];let c='';w.forEach(x=>{if((c+' '+x).trim().length>n&&c){L.push(c);c=x}else c=(c+' '+x).trim()});c&&L.push(c);return L.slice(0,4)}
function cover(title,sub,o={}){
 const id='c'+(uid++),k=hs(title+(o.big||'')),h=o.h??260+k%70,m=o.m??k%6,r=mb(k),cy=o.cy||250;
 const a1=`hsl(${h} 90% 55%)`,a2=`hsl(${(h+40)%360} 90% 72%)`;let art='';
 if(m==0)for(let i=1;i<8;i++)art+=`<circle cx="200" cy="170" r="${i*30}" fill="none" stroke="${a2}" stroke-width="1.6" opacity="${(.55-i*.06).toFixed(2)}"/>`;
 else if(m==1)for(let i=0;i<16;i++){const a=-Math.PI+i/15*Math.PI,b=a+.08;art+=`<path d="M200 380L${200+Math.cos(a)*520} ${380+Math.sin(a)*520}L${200+Math.cos(b)*520} ${380+Math.sin(b)*520}Z" fill="${a1}" opacity=".2"/>`}
 else if(m==2)art=`<circle cx="200" cy="150" r="108" fill="${a2}" opacity=".92"/><circle cx="238" cy="132" r="102" fill="hsl(${h} 70% 8%)"/>`;
 else if(m==3){art=`<circle cx="200" cy="190" r="90" fill="url(#g${id})"/>`;for(let i=0;i<9;i++)art+=`<path d="M0 ${200+i*i*3.2+i*8}H400" stroke="${a2}" stroke-width="1.4" opacity=".45"/>`;for(let i=-8;i<=8;i++)art+=`<path d="M${200+i*14} 200L${200+i*60} 400" stroke="${a2}" stroke-width="1.2" opacity=".35"/>`}
 else if(m==4)for(let i=1;i<7;i++)art+=`<rect x="${200-i*26}" y="${150-i*26}" width="${i*52}" height="${i*52}" transform="rotate(45 200 150)" fill="none" stroke="${a2}" stroke-width="1.6" opacity="${(.6-i*.08).toFixed(2)}"/>`;
 else art=`<ellipse cx="200" cy="170" rx="170" ry="90" fill="url(#g${id})" opacity=".7"/><path d="M110 190l30-24 10 18zM290 190l-30-24-10 18z" fill="${a2}" opacity=".9"/>`;
 let st='';for(let i=0;i<26;i++)st+=`<circle cx="${(r()*400).toFixed(0)}" cy="${(r()*400).toFixed(0)}" r="${(r()*1.6+.4).toFixed(1)}" fill="#fff" opacity="${(r()*.7+.2).toFixed(2)}"/>`;
 let txt='';const FF='font-family="Unbounded,Arial Black,sans-serif" font-weight="900" text-anchor="middle"';
 if(o.big){const fs=Math.min(30,330/(title.length*.95)),bg=Math.min(98,330/(o.big.length*.92));
  txt=`<text x="200" y="${cy-bg*.55}" ${FF} font-size="${fs.toFixed(1)}" letter-spacing="2" fill="#dfe3f5">${he(title)}</text><text x="200" y="${cy+bg*.45}" ${FF} font-size="${bg.toFixed(1)}" fill="#fff" stroke="hsl(${h} 80% 10%)" stroke-width="7" paint-order="stroke" style="filter:drop-shadow(0 0 12px ${a1})">${he(o.big)}</text>`}
 else{const L=wrapT(title.toUpperCase(),o.w||9),mx=Math.max(...L.map(l=>l.length)),fs=Math.max(20,Math.min(62,Math.floor(330/(mx*.9))));
  txt=L.map((l,i)=>`<text x="200" y="${(cy+(i-(L.length-1)/2)*fs*1.08+fs*.36).toFixed(1)}" ${FF} font-size="${fs}" fill="#fff" stroke="hsl(${h} 80% 10%)" stroke-width="7" paint-order="stroke" style="filter:drop-shadow(0 0 10px ${a1})">${he(l)}</text>`).join('')}
 const head=o.cy?'':`<text x="26" y="42" ${FF.replace('middle','start')} font-size="15" letter-spacing="5" fill="#dfe3f5">ROA</text>`;
 const foot=(sub&&!o.cy)?`<text x="200" y="374" font-family="Manrope,sans-serif" font-weight="800" text-anchor="middle" font-size="13" letter-spacing="4" fill="#dfe3f5" opacity=".85">${he(String(sub).toUpperCase().slice(0,30))}</text>`:'';
 return `<div class="cv"><svg viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Ilustración: ${he(title)}"><defs><linearGradient id="b${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${h} 80% 34%)"/><stop offset="1" stop-color="#07050d"/></linearGradient><radialGradient id="g${id}"><stop offset="0" stop-color="${a2}"/><stop offset="1" stop-color="${a1}" stop-opacity="0"/></radialGradient><radialGradient id="v${id}" cx=".5" cy=".5" r=".75"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".7"/></radialGradient></defs><rect width="400" height="400" fill="url(#b${id})"/>${art}${st}<rect width="400" height="400" fill="url(#v${id})"/>${head}${txt}${foot}</svg></div>`}

/* ---------- Almacén de fotos (IndexedDB) ---------- */
const DB={db:null,mem:{},async init(){if(this.db||this.fail)return;try{this.db=await new Promise((ok,no)=>{const r=indexedDB.open('roa_fan',1);r.onupgradeneeded=()=>r.result.createObjectStore('p');r.onsuccess=()=>ok(r.result);r.onerror=()=>no()})}catch(e){this.fail=1}},
 async run(m,fn){await this.init();if(!this.db)return;return new Promise(ok=>{try{const t=this.db.transaction('p',m),q=fn(t.objectStore('p'));t.oncomplete=()=>ok(q.result);t.onerror=()=>ok()}catch(e){ok()}})},
 async get(k){const v=await this.run('readonly',s=>s.get(k));return v??this.mem[k]},async set(k,v){this.mem[k]=v;await this.run('readwrite',s=>s.put(v,k))},async del(k){delete this.mem[k];await this.run('readwrite',s=>s.delete(k))}};
(async()=>{try{const o=JSON.parse(localStorage.getItem('roa_ph')||'null');if(!o)return;const mp={h:'hero',pt:'bio'};for(const k in o){const n=mp[k]||k;if(!(await DB.get(n)))await DB.set(n,o[k])}}catch(e){}})();
function photo(root,key,max=1800){const inp=$('input[type=file]',root),im=$('img.up',root),rm=$('.rmv',root);
 const show=u=>{im.src=u;im.hidden=false;root.classList.add('has')},clear=()=>{im.removeAttribute('src');im.hidden=true;root.classList.remove('has')};
 DB.get(key).then(u=>{if(u){show(u);root.dispatchEvent(new CustomEvent('photochange',{bubbles:true}))}});
 inp.addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{const i=new Image();i.onload=()=>{const s=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*s;c.height=i.height*s;c.getContext('2d').drawImage(i,0,0,c.width,c.height);const u=c.toDataURL('image/jpeg',.86);show(u);DB.set(key,u);root.dispatchEvent(new CustomEvent('photochange',{bubbles:true}))};i.src=r.result};r.readAsDataURL(f);inp.value=''});
 rm&&rm.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();clear();DB.del(key);root.dispatchEvent(new CustomEvent('photochange',{bubbles:true}))})}
photo($('#hph'),'hero');photo($('#bph'),'bio');

/* ---------- Títulos 3D por letra ---------- */
function split(el){let n=0;const t=el.textContent.trim();if(!el.hasAttribute('aria-hidden'))el.setAttribute('aria-label',t);
 el.innerHTML=t.split(/\s+/).map(w=>'<span class="w" aria-hidden="true">'+[...w].map(c=>`<span class="l" data-c="${c}" style="--x:${rnd(-500,500)|0}px;--y:${rnd(-400,400)|0}px;--z:${rnd(-600,300)|0}px;--r:${rnd(-200,200)|0}deg;--d:${n++*45+80}ms"><i>${c}</i></span>`).join('')+'</span>').join('')}
$$('.t3').forEach(split);

/* ---------- Contenido ---------- */
$('#mq').innerHTML=('<b>✦</b>GIRA EE. UU. DIC 2026<b>✦</b>San Francisco 3 dic<b>✦</b>Los Ángeles 6 dic<b>✦</b>Atlanta 10 dic<b>✦</b>Elizabeth 11 dic<b>✦</b>Reading 13 dic<b>✦</b>Houston 16 dic').repeat(6);
{const t=$('#bti');t.innerHTML=BIO.map(b=>{const y=/\d{4}/.test(b[0]);const hy=b[0]=='Hacia 2020';return `<div class="ti"><i class="dot"></i><div class="tc pn"><time>${y?b[0]:hy?'~2020':'Inicios'}</time><h4>${y?'':hy?'HACIA 2020':'ANTES DE LA MÚSICA'}</h4><p>${b[1]}</p></div></div>`}).join('')}
$('#fcv').innerHTML=cover('ETA (RMX)','Private Suite Vol. 2');$('#fsp').href=SP('ETA (RMX)');$('#fyt').href=YT('ETA (RMX)');

const parse=n=>{const m=n.match(/^(.*?)\s*\((con [^)]*)\)\s*(.*)$/);return m?[m[1]+(m[3]?' '+m[3]:''),m[2]]:[n,'']};
const links=q=>`<a class="btn s p" target="_blank" rel="noopener" href="${SP(q)}">SPOTIFY</a><a class="btn s" target="_blank" rel="noopener" href="${YT(q)}">YOUTUBE</a>`;
const mcard=(s,lab)=>`<article class="mc" data-tilt="7">${cover(s[0],s[1])}<div class="mci"><span class="tag">${lab}</span><h4>${he(s[0])}</h4><p>${he(s[1])} · ${he(s[2])}</p>${s[3]?`<p>${he(s[3])}</p>`:''}<div class="ac">${links(s[0])}</div></div></article>`;
const HUE=[270,285,300,255,240,275];
const dcov=(d,i,o={})=>cover(d[4][0],d[4][2],Object.assign({big:d[4][1],h:HUE[i],m:i%6},o));
const ecard=(d,i)=>`<article class="mc" data-tilt="7">${dcov(d,i)}<div class="mci"><span class="tag">${d[2].toUpperCase()}</span><h4>${he(d[0])}</h4><p>${d[1]} · ${d[2]=='38 temas'?'38 temas':d[3].length+' temas'}</p><div class="ac"><a class="btn s p" href="#discos" data-disc="${i}">VER CANCIONES</a><a class="btn s" target="_blank" rel="noopener" href="${YT(d[0])}">YOUTUBE</a></div></div></article>`;
const rw=(k,id,t,sub,items)=>`<div class="rowwrap rv" data-k="${k}"><div class="rowh"><div><h3>${t}</h3><p>${sub}</p></div><div class="arrs"><button class="arr" data-t="${id}" data-d="-1" aria-label="Anterior">‹</button><button class="arr" data-t="${id}" data-d="1" aria-label="Siguiente">›</button></div></div><div class="track" id="${id}">${items}</div></div>`;
$('#rows').innerHTML=rw('sg','r-sg','Sencillos','Canciones lanzadas como sencillo.',S.filter(s=>s[4].includes('sg')).map(s=>mcard(s,'SENCILLO')).join(''))
 +rw('ep','r-ep','Álbumes y EP','Private Suite: volúmenes, reedición y edición completa. Su primer álbum de estudio está en preparación.',D.map(ecard).join(''))
 +rw('ps','r-ps','Canciones de los EP','Temas de los volúmenes de Private Suite.',S.filter(s=>s[4].includes('ps')).map(s=>mcard(s,'EP · PRIVATE SUITE')).join(''))
 +rw('ft','r-ft','Colaboraciones','Canciones junto a otros artistas.',S.filter(s=>s[4].includes('ft')).map(s=>mcard(s,'COLABORACIÓN')).join(''));
$('#ch').innerHTML=[['all','Todo'],['sg','Sencillos'],['ep','Álbumes y EP'],['ps','Canciones de EP'],['ft','Colaboraciones']].map((f,i)=>`<button class="chip" data-f="${f[0]}" aria-pressed="${!i}">${f[1]}</button>`).join('');
$$('.chip').forEach(c=>c.onclick=()=>{$$('.chip').forEach(x=>x.setAttribute('aria-pressed',x==c));$$('.rowwrap').forEach(r=>{r.hidden=!(c.dataset.f=='all'||r.dataset.k==c.dataset.f);r.classList.add('on')})});

/* Reproductor (carga bajo demanda) */
let pm='yt',pOn=false;const pb=$('#pbox');
const loadP=()=>{pOn=true;pb.classList.toggle('vid',pm=='yt');pb.innerHTML=pm=='yt'?'<iframe src="https://www.youtube.com/embed/videoseries?list=UUBM0c0QSo3S-oxHMbExB0Cg" title="Vídeos de ROA en YouTube" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>':'<iframe src="https://embed.music.apple.com/us/artist/roa/1617105458" title="ROA en Apple Music" height="450" loading="lazy" allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write" sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-top-navigation-by-user-activation"></iframe>'};
$('#pload').onclick=loadP;$$('.ptabs button').forEach(b=>b.onclick=()=>{pm=b.dataset.p;$$('.ptabs button').forEach(x=>x.classList.toggle('on',x==b));if(pOn)loadP()});

/* Discografía */
let di=0;
$('#dsel').innerHTML=D.map((d,i)=>`<button class="dp" aria-pressed="${!i}" data-i="${i}"><b>${d[0].replace('Private Suite','PS').replace('(Complete EP Edition)','Completa').toUpperCase()}</b><span>${d[1]}</span></button>`).join('');
function selDisc(i){di=(i+D.length)%D.length;const d=D[di];$$('.dp').forEach((b,j)=>b.setAttribute('aria-pressed',j==di));
 $('#cfront').innerHTML=dcov(d,di);$('#dtype').textContent=d[2].toUpperCase();$('#dname').textContent=d[0];$('#dmeta').textContent=d[1]+' · '+(d[2]=='38 temas'?'38 temas':d[3].length+' temas');
 $('#dtr').innerHTML=d[2]=='38 temas'?`<li><span class="tn">${d[3][0]}</span></li>`:d[3].map((t,j)=>{const p=parse(t),q=p[0].replace(/….*$/,'').trim();return `<li><span class="n">${String(j+1).padStart(2,'0')}</span><span class="tn">${he(p[0])}${p[1]?`<small>${he(p[1])}</small>`:''}</span><span class="lk"><a target="_blank" rel="noopener" href="${SP(q)}" aria-label="Spotify: ${he(q)}">S</a><a target="_blank" rel="noopener" href="${YT(q)}" aria-label="YouTube: ${he(q)}">▶</a></span></li>`}).join('');
 $('#dsp').href=SP(d[0]);$('#dyt').href=YT(d[0]);
 ['#dinfo','#stage'].forEach(q=>{const e=$(q);e.classList.remove('in');void e.offsetWidth;e.classList.add('in')})}
$('#dsel').addEventListener('click',e=>{const b=e.target.closest('.dp');b&&selDisc(+b.dataset.i)});$('#dprev').onclick=()=>selDisc(di-1);$('#dnext').onclick=()=>selDisc(di+1);
document.addEventListener('click',e=>{const a=e.target.closest('[data-disc]');a&&selDisc(+a.dataset.disc)});selDisc(0);
$('#sti').innerHTML=SL.map(x=>{const p=parse(x[1]);return `<div class="ti"><i class="dot"></i><div class="tc pn"><time style="font-size:clamp(1rem,1.5vw,1.3rem)">${x[0]}</time><h4>${he(p[0].toUpperCase())}</h4>${p[1]?`<small>${he(p[1])}</small>`:''}<div class="ac">${links(p[0])}</div></div></div>`}).join('');

/* Colaboraciones */
$('#cct').innerHTML=C.map((c,i)=>`<article class="cc" data-tilt="9"><label class="cph" id="cp${i}"><img class="up" hidden alt="${he(c[0])}"><div class="ph mono"><span>${c[0].split(' ').map(w=>w[0]).join('').slice(0,2)}</span><small>Toca para añadir foto</small></div><input type="file" accept="image/*" hidden><button type="button" class="rmv" aria-label="Quitar foto">✕</button></label><div class="cb"><h3>${he(c[0])}</h3><div class="chips2">${c[1].split(', ').map(s=>`<a class="chip2" target="_blank" rel="noopener" href="${SP(s)}">♪ ${he(s)}</a>`).join('')}</div></div></article>`).join('');
C.forEach((c,i)=>photo($('#cp'+i),'c'+i,900));

/* Curiosidades */
$('#fg').innerHTML=FA.map((f,i)=>`<article class="fc rv" data-tilt="8"><span class="fi">${String(i+1).padStart(2,'0')}</span><h3>${f[0].toUpperCase()}</h3><p>${f[1]}</p>${f[2]?`<small>Fuente: ${f[2]}</small>`:''}</article>`).join('');

/* Galería */
const GL=['Retrato de ROA','Concierto','Sesión de fotos','En el estudio','Con fans','Backstage'];
$('#gt').innerHTML=GL.map((t,i)=>`<label class="gs" id="gs${i}"><div class="gi"><img class="up" hidden alt="${t}"><div class="ph">${WOLF}<b>${t.toUpperCase()}</b><small>Toca para añadir tu foto</small></div></div><span class="cap">${String(i+1).padStart(2,'0')} · ${t}</span><input type="file" accept="image/*" hidden><span class="chg">Cambiar</span><button type="button" class="rmv" aria-label="Quitar foto">✕</button></label>`).join('');
GL.forEach((t,i)=>{const s=$('#gs'+i);photo(s,'g'+i);s.addEventListener('click',e=>{if(s.classList.contains('has')&&!e.target.closest('.chg,.rmv')){e.preventDefault();openLB(s)}})});
function gfx(){const g=$('#gt'),r=g.getBoundingClientRect(),c=r.left+r.width/2;$$('.gs',g).forEach(s=>{const b=s.getBoundingClientRect(),d=(b.left+b.width/2-c)/r.width,a=Math.min(Math.abs(d)*1.6,1);s.style.setProperty('--s',(1-a*.16).toFixed(3));s.style.setProperty('--o',(1-a*.55).toFixed(3));s.style.setProperty('--px',(-d*80).toFixed(1)+'px')})}
$('#gt').addEventListener('scroll',gfx,{passive:true});addEventListener('resize',gfx);setTimeout(gfx,80);document.addEventListener('photochange',gfx);
$('#vd').innerHTML=VID.map((v,i)=>`<a class="vc" data-tilt="6" target="_blank" rel="noopener" href="${YT(v+' video oficial')}"><div class="vt">${cover(v,'',{cy:200,h:250+i*14,m:i%6,w:11})}<div class="pl"><i>▶</i></div></div><span>${he(v)}</span></a>`).join('');
/* Lightbox */
const lb=$('#lb'),lbi=$('#lbi');let lbl=[],lbx=0;
function showLB(){const s=lbl[lbx];lbi.src=$('img.up',s).src;lbi.alt=$('img.up',s).alt;lbi.classList.remove('z');$('#lbc').textContent=(lbx+1)+' / '+lbl.length+' · '+lbi.alt.toUpperCase();lb.classList.add('on');lb.setAttribute('aria-hidden','false')}
function openLB(s){lbl=$$('#gt .gs.has');lbx=Math.max(0,lbl.indexOf(s));showLB()}
const clLB=()=>{lb.classList.remove('on');lb.setAttribute('aria-hidden','true')},stp=d=>{lbx=(lbx+d+lbl.length)%lbl.length;showLB()};
$('#lbx').onclick=clLB;$('#lbp').onclick=()=>stp(-1);$('#lbn').onclick=()=>stp(1);lb.addEventListener('click',e=>{if(e.target==lb)clLB()});
lbi.addEventListener('click',e=>{lbi.classList.toggle('z')});lbi.addEventListener('pointermove',e=>{if(lbi.classList.contains('z')){const r=lbi.getBoundingClientRect();lbi.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%'}});
lb.addEventListener('wheel',e=>{lbi.classList.toggle('z',e.deltaY<0)},{passive:true});
addEventListener('keydown',e=>{if(!lb.classList.contains('on'))return;if(e.key=='Escape')clLB();if(e.key=='ArrowLeft')stp(-1);if(e.key=='ArrowRight')stp(1)});

/* Redes */
$('#sg').innerHTML=SO.map(s=>`<a class="so" data-tilt="12" target="_blank" rel="noopener" href="${s[2]}"><div class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[s[0]]}</svg></div><b>${s[0]}</b><small>${s[1]}</small></a>`).join('');
$('#tv').innerHTML=TV.map((v,i)=>`<a class="tvc" data-tilt="8" target="_blank" rel="noopener" href="https://www.tiktok.com/@el.lobo.de.caperucita/video/${v[1]}">${cover(v[0],'TikTok',{h:270+i*18,w:10})}<h4>${he(v[0])}</h4><p>@el.lobo.de.caperucita</p></a>`).join('');

/* ---------- Interacción ---------- */
let mx=0,my=0,smx=0,smy=0;const cur=$('#cur');
addEventListener('pointermove',e=>{mx=e.clientX/innerWidth*2-1;my=e.clientY/innerHeight*2-1;cur.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;const b=e.target.closest&&e.target.closest('.btn');if(b){const r=b.getBoundingClientRect();b.style.translate=`${((e.clientX-r.left)/r.width-.5)*10}px ${((e.clientY-r.top)/r.height-.5)*8}px`}});
$$('.btn').forEach(b=>b.addEventListener('pointerleave',()=>b.style.translate=''));
let last=null;const rst=el=>{el&&(el.style.setProperty('--rx','0deg'),el.style.setProperty('--ry','0deg'))};
document.addEventListener('pointermove',e=>{if(e.pointerType=='touch')return;const el=e.target.closest&&e.target.closest('[data-tilt]');if(last&&last!==el)rst(last);last=el;if(!el)return;const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height,k=+el.dataset.tilt||10;el.style.setProperty('--ry',((x-.5)*k*2).toFixed(2)+'deg');el.style.setProperty('--rx',((.5-y)*k*2).toFixed(2)+'deg');el.style.setProperty('--mx',(x*100).toFixed(1)+'%');el.style.setProperty('--my',(y*100).toFixed(1)+'%')});
document.documentElement.addEventListener('mouseleave',()=>{rst(last);last=null});
/* Carriles: flechas, arrastre, progreso */
document.addEventListener('click',e=>{const b=e.target.closest('.arr[data-t]');if(!b)return;const t=document.getElementById(b.dataset.t);t.scrollBy({left:b.dataset.d*t.clientWidth*.8,behavior:'smooth'})});
function dragS(t){let down=false,sx=0,sl=0,moved=false;t.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button)return;down=true;moved=false;sx=e.clientX;sl=t.scrollLeft});
 addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-sx;if(Math.abs(dx)>6&&!moved){moved=true;t.classList.add('drag')}if(moved)t.scrollLeft=sl-dx});
 addEventListener('pointerup',()=>{if(down){down=false;setTimeout(()=>t.classList.remove('drag'),0)}});t.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true)}
$$('.track,.gtrack,.tvg').forEach(dragS);
function prog(t){const i=$('.tin',t);if(!i)return;const f=()=>i.style.setProperty('--p',Math.min(1,(t.scrollLeft+t.clientWidth)/t.scrollWidth).toFixed(3));t.addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()}
['#bt','#st'].forEach(q=>prog($(q)));
const tio=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{threshold:.55});
[['#bt','#bti'],['#st','#sti']].forEach(([a,b])=>{const root=$(a),o=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('on')),{root,threshold:.6});$$('.ti',$(b)).forEach(x=>o.observe(x))});
/* Menú, navegación con transición y progreso */
const hd=$('#hd'),bar=$('#bar');
$('#bg').onclick=()=>{const o=document.body.classList.toggle('menu');$('#bg').setAttribute('aria-expanded',o)};
function bindNav(){$$('a[href^="#"]').forEach(a=>{if(a._b)return;a._b=1;a.addEventListener('click',e=>{const id=a.getAttribute('href'),t=id.length>1&&$(id);if(!t)return;e.preventDefault();document.body.classList.remove('menu');$('#bg').setAttribute('aria-expanded','false');const go=()=>{scrollTo({top:t.getBoundingClientRect().top+scrollY,behavior:'instant'});history.replaceState(null,'',id)};if(RM){go();return}const w=$('#wipe');w.classList.remove('go');void w.offsetWidth;w.classList.add('go');setTimeout(go,420)})})}bindNav();
let tick=false;addEventListener('scroll',()=>{if(tick)return;tick=true;requestAnimationFrame(()=>{tick=false;bar.style.transform=`scaleX(${(scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)).toFixed(4)})`;hd.classList.toggle('solid',scrollY>40)})},{passive:true});
const nav=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){$$('#nv a').forEach(a=>a.toggleAttribute('aria-current',a.getAttribute('href')=='#'+e.target.id))}}),{rootMargin:'-40% 0px -55% 0px'});
$$('main>section').forEach(s=>nav.observe(s));
/* Revelado y contadores */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.18});
$$('.rv,.t3').forEach(n=>io.observe(n));
$$('[data-count]').forEach(el=>{const to=+el.dataset.count,sf=el.dataset.suf||'';const o=new IntersectionObserver(es=>{if(!es[0].isIntersecting)return;o.disconnect();if(window.gsap&&!RM){const v={n:0};el.textContent='0'+sf;gsap.to(v,{n:to,duration:2.2,ease:'power3.out',onUpdate:()=>el.textContent=Math.round(v.n)+sf})}else el.textContent=to+sf});o.observe(el)});
if(window.gsap&&!RM){const tl=gsap.timeline({delay:.2,defaults:{ease:'power4.out'}});tl.from('.kicker',{y:20,opacity:0,duration:.8}).from('.hero-photo',{x:140,opacity:0,scale:.9,duration:1.5},.1).from('.cta',{y:30,opacity:0,duration:.9},.9).from('.stat',{y:40,opacity:0,stagger:.12,duration:.9},1.1);
 gsap.from('.badge',{scale:.6,opacity:0,stagger:.25,duration:1,delay:1.4,ease:'back.out(2)'})}

/* ---------- Three.js: letras ROA 3D, humo y partículas ---------- */
let R,S3,Cm,G,L=[],pts,bs,bv,bo=0,tm=0,SM=[],rc,first=true;const slots=[$('#slot0'),$('#slot8')],ndc={x:9,y:9};
const tex=(f,sz=128)=>{const c=document.createElement('canvas');c.width=c.height=sz;f(c.getContext('2d'),sz);return new THREE.CanvasTexture(c)};
function init3d(){
 R=new THREE.WebGLRenderer({canvas:$('#gl'),antialias:true,alpha:true});R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.5:2));R.setClearColor(0,0);R.toneMapping=THREE.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.outputEncoding=THREE.sRGBEncoding;
 S3=new THREE.Scene();Cm=new THREE.PerspectiveCamera(50,1,.1,100);Cm.position.z=9;
 const es=new THREE.Scene();[[0xffffff,0,7,0,14,.3,8],[0x9b3cff,-7,0,0,.3,10,8],[0x7a2cff,7,0,0,.3,10,8],[0xcfd6ff,0,0,-7,14,10,.3],[0x888888,0,0,7,8,8,.3],[0xffffff,0,-6,0,14,.3,6]].forEach(a=>{const m=new THREE.Mesh(new THREE.BoxGeometry(a[4],a[5],a[6]),new THREE.MeshBasicMaterial({color:a[0]}));m.position.set(a[1],a[2],a[3]);es.add(m)});
 const pm=new THREE.PMREMGenerator(R);S3.environment=pm.fromScene(es).texture;pm.dispose();
 S3.add(new THREE.AmbientLight(0xffffff,.35));
 const p1=new THREE.PointLight(0xb070ff,3,40);p1.position.set(-4,3,6);S3.add(p1);const p2=new THREE.PointLight(0xffffff,2,40);p2.position.set(5,-2,7);S3.add(p2);S3.userData.p1=p1;
 const mf=new THREE.MeshStandardMaterial({color:0xdde2ff,metalness:1,roughness:.16}),ms=new THREE.MeshStandardMaterial({color:0x8a3cff,metalness:.9,roughness:.25,emissive:0x2a0070});
 const sp=(a,h)=>{const s=new THREE.Shape();a.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));(h||[]).forEach(q=>{const t=new THREE.Path();q.forEach((p,i)=>i?t.lineTo(p[0],p[1]):t.moveTo(p[0],p[1]));s.holes.push(t)});return s};
 const el=(rx,ry,cx,cy,n)=>Array.from({length:n},(_,i)=>{const a=i/n*Math.PI*2;return[cx+Math.cos(a)*rx,cy+Math.sin(a)*ry]});
 const LS=[sp([[0,0],[.8,0],[.8,1.6],[1.3,1.6],[2,0],[2.9,0],[2.1,1.8],[2.6,2.1],[2.9,2.7],[2.9,3.3],[2.5,3.8],[2,4],[0,4]],[[[.8,2.3],[1.9,2.3],[2.1,2.6],[2.1,3],[1.9,3.3],[.8,3.3]]]),sp(el(1.5,2,1.5,2,48),[el(.75,1.25,1.5,2,40)]),sp([[0,0],[.9,0],[1.1,.9],[1.9,.9],[2.1,0],[3,0],[1.95,4],[1.05,4]],[[[1.05,1.5],[1.95,1.5],[1.5,2.9]]])];
 G=new THREE.Group();S3.add(G);
 LS.forEach((s,i)=>{const g=new THREE.ExtrudeGeometry(s,{depth:1.4,bevelEnabled:true,bevelThickness:.16,bevelSize:.12,bevelSegments:4,curveSegments:32});g.translate(-1.5,-2,-.7);const m=new THREE.Mesh(g,[mf,ms]);
  m.add(new THREE.LineSegments(new THREE.EdgesGeometry(g,35),new THREE.LineBasicMaterial({color:0xc08bff,transparent:true,opacity:.5})));
  m.userData={rest:new THREE.Vector3((i-1)*3.6,0,0),d:.35+i*.28,i,spin:0,next:4+i*1.9,cool:0};m.position.set(rnd(-9,9),rnd(-6,6),rnd(-22,-8));m.rotation.set(rnd(-3,3),rnd(-3,3),rnd(-3,3));L.push(m);G.add(m)});
 const sprT=tex(g=>{const r=g.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,'#fff');r.addColorStop(.3,'rgba(190,140,255,.8)');r.addColorStop(1,'rgba(155,60,255,0)');g.fillStyle=r;g.fillRect(0,0,128,128)});
 const N=innerWidth<700?600:1100,pa=new Float32Array(N*3);for(let i=0;i<N;i++){pa[i*3]=rnd(-16,16);pa[i*3+1]=rnd(-10,10);pa[i*3+2]=rnd(-10,6)}
 const pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pa,3));pts=new THREE.Points(pg,new THREE.PointsMaterial({map:sprT,size:.2,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,color:0xd9c2ff}));S3.add(pts);
 const BN=700,ba=new Float32Array(BN*3);bv=new Float32Array(BN*3);const bg=new THREE.BufferGeometry();bg.setAttribute('position',new THREE.BufferAttribute(ba,3));bs=new THREE.Points(bg,new THREE.PointsMaterial({map:sprT,size:.4,transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false,color:0xffffff}));S3.add(bs);
 /* Humo */
 const smT=[0,1,2].map(()=>tex((g,z)=>{for(let i=0;i<28;i++){const x=rnd(50,206),y=rnd(50,206),r=rnd(26,70),gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,'rgba(255,255,255,'+rnd(.18,.4)+')');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,z,z)}},256));
 const cols=[0x6a1fd0,0x3d1a78,0x8a7bb8,0x9b3cff];
 for(let i=0;i<(innerWidth<700?14:24);i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:smT[i%3],color:cols[i%4],transparent:true,opacity:rnd(.1,.22),depthWrite:false,blending:THREE.AdditiveBlending}));const z=rnd(8,18);sp.scale.set(z,z,1);sp.position.set(rnd(-14,14),rnd(-8,6),rnd(-12,-2));sp.userData={vx:rnd(.002,.008)*(Math.random()<.5?-1:1),vr:rnd(-.0012,.0012)};SM.push(sp);S3.add(sp)}
 rc=new THREE.Raycaster();
}
try{init3d()}catch(e){R=null;document.body.classList.add('nogl')}
function rs(){if(R){R.setSize(innerWidth,innerHeight,false);Cm.aspect=innerWidth/innerHeight;Cm.updateProjectionMatrix()}}addEventListener('resize',rs);rs();
addEventListener('pointermove',e=>{ndc.x=e.clientX/innerWidth*2-1;ndc.y=-(e.clientY/innerHeight*2-1)});
function howl(){document.body.classList.remove('shake');void document.body.offsetWidth;document.body.classList.add('shake');['#fl','#sw'].forEach(q=>{const e=$(q);e.classList.remove('go');void e.offsetWidth;e.classList.add('go')});
 if(R){const a=bs.geometry.attributes.position.array;for(let i=0;i<a.length/3;i++){a[i*3]=G.position.x;a[i*3+1]=G.position.y;a[i*3+2]=0;const t=rnd(0,6.28),u=rnd(-1,1),r=Math.sqrt(1-u*u),v=rnd(.05,.4);bv[i*3]=Math.cos(t)*r*v;bv[i*3+1]=Math.sin(t)*r*v;bv[i*3+2]=u*v}bs.geometry.attributes.position.needsUpdate=true;bo=1;L.forEach(m=>m.userData.spin+=Math.PI*2)}}
$('#how').onclick=howl;
const deps=$$('[data-depth]'),halfH=Math.tan(25*Math.PI/180)*9;
function frame(){requestAnimationFrame(frame);tm+=.016;smx+=(mx-smx)*.06;smy+=(my-smy)*.06;
 deps.forEach(el=>{const d=+el.dataset.depth;el.style.translate=`${(-smx*d).toFixed(1)}px ${(-smy*d).toFixed(1)}px`});
 if(!R)return;
 /* sigue a la zona (slot) visible: portada o final */
 let best=null,bv2=0;slots.forEach(s=>{const r=s.getBoundingClientRect(),v=Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,0))*Math.max(0,Math.min(r.right,innerWidth)-Math.max(r.left,0));if(v>bv2){bv2=v;best={r,fin:s.id=='slot8'}}});
 let tx=G.position.x,ty=G.position.y,ts=.0001;
 if(best){const r=best.r,ppu=innerHeight/(2*halfH);tx=((r.left+r.width/2)/innerWidth*2-1)*halfH*Cm.aspect;ty=-((r.top+r.height/2)/innerHeight*2-1)*halfH;ts=Math.min(2,r.width/ppu/10.2)}
 const k=first&&best?1:.22;if(best)first=false;G.position.x+=(tx-G.position.x)*k;G.position.y+=(ty-G.position.y)*k;G.scale.setScalar(G.scale.x+(ts-G.scale.x)*(k==1?1:.14));G.visible=G.scale.x>.02;
 if(best&&best.fin)G.rotation.y+=.012;else G.rotation.y+=(smx*.3-G.rotation.y)*.05;G.rotation.x+=(smy*.18-G.rotation.x)*.05;
 Cm.position.x+=(smx*.8-Cm.position.x)*.04;Cm.position.y+=(-smy*.5-Cm.position.y)*.04;Cm.lookAt(0,0,0);
 S3.userData.p1.position.x=Math.sin(tm*.6)*6;S3.userData.p1.position.y=3+Math.cos(tm*.5)*2;
 let hit=null;if(G.visible&&!RM&&Math.abs(ndc.x)<=1){rc.setFromCamera(ndc,Cm);hit=rc.intersectObjects(L,false)[0]}
 const tv=new THREE.Vector3();
 L.forEach(m=>{const u=m.userData;if(tm<u.d)return;tv.set(u.rest.x,u.rest.y+Math.sin(tm*1.2+u.i*1.3)*.18,u.rest.z+Math.sin(tm*.8+u.i)*.35);m.position.lerp(tv,.08);
  if(!RM&&tm>u.next){u.spin+=Math.PI*2;u.next=tm+rnd(6,10)}if(hit&&hit.object===m&&tm>u.cool){u.spin+=Math.PI*2;u.cool=tm+1.8}
  m.rotation.x+=(Math.sin(tm+u.i)*.1-m.rotation.x)*.06;m.rotation.z+=(0-m.rotation.z)*.06;m.rotation.y+=((u.spin+Math.sin(tm*.9+u.i*1.7)*.3)-m.rotation.y)*.06});
 SM.forEach(s=>{s.position.x+=s.userData.vx;s.material.rotation+=s.userData.vr;if(s.position.x>16)s.position.x=-16;if(s.position.x<-16)s.position.x=16});
 pts.rotation.y=smx*.12+tm*.02;pts.position.y=scrollY*.003;const p=pts.geometry.attributes.position.array;for(let i=1;i<p.length;i+=3){p[i]+=.006;if(p[i]>10)p[i]=-10}pts.geometry.attributes.position.needsUpdate=true;
 if(bo>0){const a=bs.geometry.attributes.position.array;for(let i=0;i<a.length;i++)a[i]+=bv[i];bs.geometry.attributes.position.needsUpdate=true;bo-=.012;bs.material.opacity=Math.max(bo,0)}
 R.render(S3,Cm)}
frame();

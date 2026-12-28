/* La Virgen sobre el mundo, dibujada a mano en un lienzo de 400×600: una versión por advocación. */
window.VIRGEN=(function(){
'use strict';
const PI=Math.PI,TAU=PI*2;
const mirror=d=>d.replace(/(-?\d+\.?\d*)[ ,](-?\d+\.?\d*)/g,(m,a,b)=>(400-(+a))+' '+b);
/* contorno simétrico a partir de su mitad derecha, de arriba abajo */
const sym=(y0,segs)=>{let d='M200 '+y0;const pts=[[200,y0]];for(const s of segs){d+='C'+s.join(' ');pts.push([s[4],s[5]])}
 for(let i=segs.length-1;i>=0;i--){const s=segs[i],q=pts[i];d+='C'+(400-s[2])+' '+s[3]+' '+(400-s[0])+' '+s[1]+' '+(400-q[0])+' '+q[1]}return d+'Z'};
const AZUL={m:['#6a90f4','#2a4dca','#0f2474'],lin:'#9db6f7',fold:'rgba(5,14,80,',hi:'rgba(200,216,255,',edge:'#e9c672',dark:'rgba(2,6,46,.46)'};
const BLANCO={m:['#ffffff','#f6f0e1','#c9bea2'],lin:'#fffdf6',fold:'rgba(112,96,62,',hi:'rgba(255,255,255,',edge:'#dcb455',dark:'rgba(96,76,34,.32)',t:['#fffefa','#e8e0cc'],tf:'rgba(112,96,62,'};
const ORO=['#f4da92','#c2933a'];
const V=[
 Object.assign({n:'Inmaculada de manto azul',t:['#fffcf4','#e3d7bd'],tf:'rgba(118,92,56,',cin:ORO,sash:1,brooch:1},AZUL),
 Object.assign({n:'Milagrosa, con rayos hacia el mundo',t:['#ffffff','#dfd8c8'],tf:'rgba(104,96,90,',cin:ORO,sash:1,brooch:1,open:1},AZUL),
 {n:'Vestida de sol y coronada',m:['#4a78de','#1c3fae','#0a1c66'],lin:'#8aa6ee',fold:'rgba(3,10,64,',hi:'rgba(186,208,255,',edge:'#f3d07c',dark:'rgba(2,6,46,.46)',t:['#f9dfd3','#d49a8a'],tf:'rgba(128,56,48,',cin:['#7a56ae','#3c2466'],sash:1,brooch:1,mandorla:1,stars:1,pattern:1,crown:'reina',tilt:-.075},
 Object.assign({n:'De blanco, con cinto azul y rosario',cin:['#7fa6f7','#3559c8'],sash:1,brooch:1,rosary:1,footRose:1},BLANCO),
 Object.assign({n:'Rosa Mística, con las tres rosas',cin:ORO,roses:1,rosary:2},BLANCO,{m:['#ffffff','#f1f0ec','#c2c0b8'],fold:'rgba(96,94,88,',dark:'rgba(70,70,80,.3)'}),
 Object.assign({n:'Fátima, con corona, estrella y rosario',cin:ORO,wide:1,crown:'fatima',cord:1,hemStar:1,rosary:3,encina:1},BLANCO),
 {n:'Inmaculado Corazón',m:['#b4d0fc','#5f8fe8','#2a52b4'],lin:'#dbe8ff',fold:'rgba(16,40,120,',hi:'rgba(236,244,255,',edge:'#e9c672',dark:'rgba(8,24,90,.4)',t:['#fffdf7','#e6dcc6'],tf:'rgba(118,92,56,',cin:ORO,sash:1,heart:1},
 {n:'Virgen del Pilar, con el Niño',pilar:1,cy:150},
 Object.assign({n:'Lourdes, de blanco con cinto azul',cin:['#7fa6f7','#3559c8'],sash:1,rosary:4,footRoses:2,base:'roca',thin:1},BLANCO,{edge:'#e2cf9a'}),
 {n:'Guadalupe, con manto de estrellas',m:['#62c9bb','#1f8f88','#0c5154'],lin:'#f0d9a0',fold:'rgba(3,44,48,',hi:'rgba(200,244,236,',edge:'#f3d07c',dark:'rgba(2,30,36,.46)',t:['#f7cfc0','#cf8c7c'],tf:'rgba(128,56,48,',cin:ORO,cinta:1,nocord:1,mandorla:1,stars:1,pattern:1,tilt:-.1,lunaNegra:1,angel:1,brooch:2,vi:['#f8ecd0','#efdcae','#c4ad7c']},
 Object.assign({n:'Carmen, con el Niño y el escapulario',cin:ORO,nocord:1,nino:1,escap:1,crown:'reina'},BLANCO,{t:['#a5744c','#5c3820'],tf:'rgba(46,22,8,'}),
 Object.assign({n:'La Salette, con el crucifijo y las rosas',cin:ORO,nocord:1,salette:1,base:'nube'},BLANCO),
 Object.assign({n:'Knock, en oración y coronada',cin:ORO,nocord:1,orans:1,crown:'knock',brooch:1,base:'nube'},BLANCO),
 {n:'Pontmain, con el crucifijo rojo',m:['#4a6ce0','#1d339c','#0b1658'],lin:'#8aa6ee',fold:'rgba(3,8,58,',hi:'rgba(170,196,255,',edge:'#e9c672',dark:'rgba(2,4,40,.46)',t:['#4a6ce0','#1d339c'],tf:'rgba(3,8,58,',cin:ORO,nocord:1,gown:1,stars:1,cruz:1,veloNegro:1,crown:'pontmain',ovalo:1,base:'nada'},
 Object.assign({n:'Reina de la Paz, de Medjugorje',cin:ORO,nocord:1,open:1,norays:1,base:'nube',hair:['#2a1a10','#0e0906']},BLANCO,{t:['#e6ebf4','#a3afca'],tf:'rgba(64,76,108,'}),
 Object.assign({n:'Beauraing, la Virgen del Corazón de Oro',cin:ORO,nocord:1,heart:2,rosary:4,rayos:1,base:'nube'},BLANCO,{hi:'rgba(214,230,255,',fold:'rgba(70,90,140,',dark:'rgba(60,80,130,.26)'}),
 {n:'Dolores, con el corazón traspasado',m:['#5a4c86','#2a2150','#100b26'],lin:'#8f83b8',fold:'rgba(6,3,30,',hi:'rgba(196,186,240,',edge:'#e9c672',dark:'rgba(4,2,22,.5)',t:['#8a3350','#48122a'],tf:'rgba(40,6,20,',cin:ORO,nocord:1,heart:3,tears:1,base:'nube'},
 {n:'Kibeho, Madre del Verbo',m:['#d6eaff','#8fbdf2','#4678c8'],lin:'#eef6ff',fold:'rgba(20,56,130,',hi:'rgba(244,250,255,',edge:'#e6d9a8',dark:'rgba(16,48,120,.32)',t:['#ffffff','#e4e2da'],tf:'rgba(96,100,112,',cin:ORO,nocord:1,thin:1,skin:['#e2b68e','#c9966c','#a3704a'],hair:['#241610','#0c0806'],base:'flores'},
 Object.assign({n:'Rosario de San Nicolás, con el Niño',t:['#f9d3d8','#d98c9c'],tf:'rgba(128,48,64,',cin:ORO,nocord:1,nino:1,enMano:'rosario',crown:'reina',base:'nube'},AZUL),
 {n:'Tre Fontane, la Virgen de la Revelación',m:['#8fd67c','#3a9a48','#12582a'],lin:'#c9efb8',fold:'rgba(4,50,18,',hi:'rgba(220,250,206,',edge:'#e9c672',dark:'rgba(2,36,12,.44)',t:['#ffffff','#e6e0d0'],tf:'rgba(104,96,80,',cin:['#f9b3c8','#d4627f'],sash:1,libro:1,hair:['#1c120c','#080504'],base:'toba'},
 {n:'Akita, la imagen de madera ante la cruz',m:['#ecd2aa','#c89c6a','#7c5632'],lin:'#f2dcb8',fold:'rgba(70,40,14,',hi:'rgba(255,242,216,',edge:'#b98a52',dark:'rgba(60,34,10,.4)',t:['#f2dab4','#c9a070'],tf:'rgba(80,48,18,',cin:['#d9b684','#a67c50'],nocord:1,open:1,norays:1,thin:1,madera:1,tears:1,skin:['#f0d8b2','#d9b88c','#b08a5c'],hair:['#b08a5c','#7c5632'],vi:['#f2dcb8','#e0c296','#b89264'],velo:['#f2dcb8','#cfa878'],cruzDetras:1,base:'globo'},
 Object.assign({n:'Champion, de blanco con cinto amarillo',cin:['#ffe680','#dba622'],sash:1,melena:1,hair:['#f2d27c','#b8862e'],luz:'255,250,226',base:'nube'},BLANCO),
 {n:'La Vang, con túnica vietnamita y el Niño',m:['#cfe6ff','#74aae8','#2c5fb2'],lin:'#eef6ff',fold:'rgba(10,40,110,',hi:'rgba(240,248,255,',edge:'#f1ca62',dark:'rgba(8,32,100,.4)',t:['#ffffff','#e9e2cf'],tf:'rgba(112,96,62,',cin:ORO,nocord:1,nino:1,pattern:1,crown:'khan',hair:['#1c120c','#080504'],base:'nube'},
 {n:'Zeitún, figura de luz con la rama de olivo',m:['#ffffff','#e6f1ff','#a6c2ee'],lin:'#ffffff',fold:'rgba(60,96,170,',hi:'rgba(255,255,255,',edge:'#e8f0ff',dark:'rgba(70,110,190,.2)',t:['#ffffff','#d6e6fc'],tf:'rgba(70,104,170,',cin:['#d6e4ff','#8fb0ee'],nocord:1,open:1,norays:1,thin:1,luz:'214,232,255',olivo:1,palomas:1,base:'cupula'},
 {n:'Coromoto, en su trono con el Niño',m:['#d0566a','#941e36','#500c1e'],lin:'#f0a8b4',fold:'rgba(50,4,14,',hi:'rgba(255,214,222,',edge:'#f3d07c',dark:'rgba(40,2,10,.46)',t:['#fff3d2','#dfc07a'],tf:'rgba(120,84,24,',cin:ORO,nocord:1,ninoC:1,trono:1,crown:'reina',base:'nada'},
 {n:'Caridad del Cobre, con el Niño y la cruz',m:['#fff2b0','#f0c64e','#b88420'],lin:'#fff8d8',fold:'rgba(120,80,6,',hi:'rgba(255,252,226,',edge:'#fff0b0',dark:'rgba(110,70,4,.36)',t:['#fffdf2','#eadcae'],tf:'rgba(130,96,30,',cin:ORO,nocord:1,nino:1,ninoObj:'orbe',enMano:'cruz',crown:'reina',rayos:1,wide:1,lunaInv:1},
 Object.assign({n:'Candelaria, con el Niño y la vela',cin:ORO,nocord:1,nino:1,ninoObj:'oro',enMano:'vela',crown:'reina',rayos:1,wide:1,flip:1,skin:['#b07a52','#8e5c38','#643c22'],hair:['#1c120c','#080504'],base:'nube'},BLANCO,{t:['#c8463e','#7a181c'],tf:'rgba(60,6,8,',pattern:1}),
 Object.assign({n:'Buen Suceso de Quito, con el báculo',t:['#fffdf4','#e6dcc0'],tf:'rgba(118,92,56,',cin:ORO,nocord:1,nino:1,enMano:'baculo',crown:'reina',wide:1,pattern:1,base:'nube'},AZUL),
 Object.assign({n:'Merced, con el escudo y las cadenas',cin:ORO,nocord:1,open:1,norays:1,crown:'reina',escudo:1,cadenas:1,base:'nube'},BLANCO),
 Object.assign({n:'Laus, con el Niño de la mano',t:['#f9d3d8','#d98c9c'],tf:'rgba(128,48,64,',cin:ORO,sash:1,open:1,norays:1,crown:'reina',ninoLado:1,base:'nube'},AZUL),
 Object.assign({n:'Pellevoisin, con el escapulario del Sagrado Corazón',cin:['#7fa6f7','#3559c8'],nocord:1,open:1,norays:1,lluvia:1,escapSC:1,guirnalda:1,base:'nube'},BLANCO),
 Object.assign({n:'L’Île-Bouchard, Nuestra Señora de la Oración',cin:['#7fa6f7','#3559c8'],sash:1,melena:2,hair:['#f2d27c','#b8862e'],rosary:4,rosas5:1,gruta:1,base:'nada'},BLANCO,{edge:'#e2cf9a'}),
 Object.assign({n:'Garabandal, con el escapulario en la muñeca',t:['#ffffff','#e4ddcc'],tf:'rgba(104,96,90,',cin:ORO,nocord:1,open:1,norays:1,melena:2,hair:['#6a4526','#2c1a0c'],velo:['#6a90f4','#2a4dca'],vi:['#9db6f7','#6a90f4','#2a4dca'],escapMano:1,base:'nube'},AZUL),
 {n:'Covadonga, la Santina, con la rosa de oro',m:['#d8485a','#a01830','#560a1a'],lin:'#f6b8a8',fold:'rgba(56,4,12,',hi:'rgba(255,214,214,',edge:'#f3d07c',dark:'rgba(44,2,8,.46)',t:['#fffdf2','#eadcae'],tf:'rgba(130,96,30,',cin:ORO,nocord:1,nino:1,ninoObj:'orbe',enMano:'rosa',crown:'reina',rayos:1,wide:1,pattern:1,base:'pena'},
 {n:'Cuapa, sobre la nube y con rayos en las manos',m:['#fffaf0','#f3ead2','#cdbf9c'],lin:'#cfe4ff',fold:'rgba(112,96,62,',hi:'rgba(255,255,255,',edge:'#e9c672',dark:'rgba(96,76,34,.3)',t:['#ffffff','#e6e4de'],tf:'rgba(96,100,112,',cin:['#8fc4f2','#4a86d0'],open:1,wide:1,velo:['#fffaf0','#e6dcc0'],hair:['#6a4526','#33200f'],base:'nube'},
 Object.assign({n:'Banneux, la Virgen de los Pobres',cin:['#7fa6f7','#3559c8'],sash:1,rosary:4,footRose:1,tilt:.1,luz:'255,250,226',base:'fuente'},BLANCO,{edge:'#e2cf9a'})];
function make(v,K){
 K=K||3;const c=document.createElement('canvas');c.width=400*K;c.height=600*K;const x=c.getContext('2d');x.scale(K,K);x.lineJoin=x.lineCap='round';
 const p=V[v].pilar?Object.assign({t:['#fff8e6','#e2cf9c'],tf:'rgba(130,96,40,'},AZUL):V[v],P=d=>new Path2D(d),GOLD=p.edge,open=!!p.open;
 const lin=(x0,y0,x1,y1,st)=>{const g=x.createLinearGradient(x0,y0,x1,y1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
 const rad=(cx,cy,r0,r1,st)=>{const g=x.createRadialGradient(cx,cy,r0,cx,cy,r1);st.forEach(s=>g.addColorStop(s[0],s[1]));return g};
 const fill=(d,f)=>{x.fillStyle=f;x.fill(P(d))},stroke=(d,s,w)=>{x.strokeStyle=s;x.lineWidth=w;x.stroke(P(d))};
 const soft=(d,col,a,w,n)=>{n=n||6;for(let i=n;i>0;i--){x.strokeStyle=col+(a/n).toFixed(3)+')';x.lineWidth=w*i/n;x.stroke(P(d))}};
 const fold=(d,w,a)=>{w=w||8;soft(d,p.fold,a||.55,w);stroke(d,p.fold+'.45)',.8);x.save();x.translate(-w*.42,0);soft(d,p.hi,.3,w*.7,4);x.restore()};
 const tfold=(d,w,a)=>{soft(d,p.tf,a||.32,w||5);stroke(d,p.tf+'.38)',.7)};
 const both=(d,f)=>{f(d);f(mirror(d))};
 const clip=(d,f)=>{x.save();x.clip(P(d));f();x.restore()};
 const star=(cx,cy,r,col)=>{x.fillStyle=col;x.beginPath();for(let i=0;i<8;i++){const a=i*PI/4-PI/2,q=i%2?r*.36:r;x.lineTo(cx+Math.cos(a)*q,cy+Math.sin(a)*q)}x.closePath();x.fill()};
 const ball=(cx,cy,r,st)=>{x.fillStyle=rad(cx,cy,0,r,st);x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill()};
 const SK=p.skin||['#f8e0c6','#ecc9a6','#d6a983'],SL=p.skin?'rgba(70,40,24,.62)':'rgba(136,88,58,.62)',FC=p.skin||['#fae4cc','#f0d0ae','#dbb08a'],FT=p.skin?[SK[1],SK[2]]:['#f3d6b8','#d9ae88'];
 const gota=(tx,ty,ts)=>{const T='M'+tx+' '+(ty-3.4*ts)+'C'+(tx+1.9*ts)+' '+(ty-.4*ts)+' '+(tx+1.7*ts)+' '+(ty+1.9*ts)+' '+tx+' '+(ty+2*ts)+'C'+(tx-1.7*ts)+' '+(ty+1.9*ts)+' '+(tx-1.9*ts)+' '+(ty-.4*ts)+' '+tx+' '+(ty-3.4*ts)+'Z';fill(T,'rgba(226,240,255,.96)');stroke(T,'rgba(70,110,190,.75)',.5)};
 /* mano abierta: la palma en el origen, los dedos hacia abajo */
 const hand=(cx,cy,rot,flip,sc)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.scale(flip*(sc||1),sc||1);
  x.fillStyle=lin(-7,0,8,0,[[0,SK[0]],[1,SK[2]]]);x.strokeStyle=SL;x.lineWidth=.7;
  x.beginPath();x.moveTo(-6,-7);x.bezierCurveTo(-7,1,-6.6,7,-5,11);x.lineTo(-4.5,20);x.quadraticCurveTo(-3.3,22.2,-2.1,20);x.lineTo(-1.6,12);x.lineTo(-.9,22.6);x.quadraticCurveTo(.4,24.8,1.6,22.6);x.lineTo(2,12);x.lineTo(2.8,21.6);x.quadraticCurveTo(4,23.8,5.2,21.6);x.lineTo(5.2,11.6);x.lineTo(6.2,18);x.quadraticCurveTo(7.4,19.6,8.2,17.8);x.bezierCurveTo(8.4,9,7.6,-1,6,-7);x.closePath();x.fill();x.stroke();
  x.beginPath();x.moveTo(-6,-1);x.bezierCurveTo(-11,2,-12.6,7,-11.6,11.6);x.quadraticCurveTo(-9.6,13,-8.6,10.6);x.bezierCurveTo(-8.6,7,-7.4,5,-5.6,4);x.closePath();x.fill();x.stroke();x.restore()};
 const rose=(cx,cy,r,c0,c1,c2)=>{ball(cx,cy,r,[[0,c0],[.65,c1],[1,c2]]);x.strokeStyle=c2;x.lineWidth=.6;
  for(let i=0;i<5;i++){const a=i*TAU/5+.3;x.beginPath();x.arc(cx+Math.cos(a)*r*.44,cy+Math.sin(a)*r*.44,r*.6,a-1.15,a+1.15);x.stroke()}
  x.beginPath();for(let t=0;t<8;t+=.3){const rr=r*.075*t,a=t*1.5;x.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.stroke()};
 const leaf=(cx,cy,rot,s)=>{x.save();x.translate(cx,cy);x.rotate(rot);x.scale(s||1,s||1);x.fillStyle='#5f8f4a';x.strokeStyle='#2f5a2a';x.lineWidth=.5;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(4,-4,9,0);x.quadraticCurveTo(4,4,0,0);x.fill();x.stroke();x.restore()};
 const beads=(pts,col,r)=>{x.fillStyle=col;x.strokeStyle='rgba(110,78,18,.55)';x.lineWidth=.4;for(const q of pts){x.beginPath();x.arc(q[0],q[1],r||1.6,0,TAU);x.fill();x.stroke()}};
 const cruz=(cx,cy,h,col)=>{for(const [c2,w] of [['rgba(110,78,18,.6)',3],[col,2.2]]){x.strokeStyle=c2;x.lineWidth=w;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx,cy+h);x.moveTo(cx-h*.34,cy+h*.32);x.lineTo(cx+h*.34,cy+h*.32);x.stroke()}};
 const luna=(osc,inv)=>{const t=document.createElement('canvas');t.width=c.width;t.height=c.height;const y=t.getContext('2d');y.scale(K,K);
  const gm=y.createLinearGradient(0,480,0,584);gm.addColorStop(0,osc?'#4a4452':'#fff8e2');gm.addColorStop(1,osc?'#15131b':'#d2a851');
  y.fillStyle=gm;y.beginPath();y.arc(200,478,104,0,TAU);y.fill();y.strokeStyle=osc?'#0a090e':'#b98f3c';y.lineWidth=1.5;y.stroke();
  y.globalCompositeOperation='destination-out';y.beginPath();y.arc(200,440,112,0,TAU);y.fill();
  y.globalCompositeOperation='source-over';y.strokeStyle=osc?'#6a6474':'#fff3cf';y.lineWidth=1.2;y.beginPath();y.arc(200,440,112,.42,PI-.42);y.stroke();
  x.save();x.setTransform(1,0,0,1,0,0);if(inv){x.translate(200*K,543*K);x.scale(.62,-.62);x.translate(-200*K,-582*K)}x.drawImage(t,0,0);x.restore()};
 const nube=(L,a)=>{for(const [cx,cy,rx,ry] of L){x.save();x.translate(cx,cy);x.scale(1,ry/rx);x.fillStyle=rad(0,0,rx*.2,rx,[[0,'rgba(255,255,255,'+a+')'],[.7,'rgba(246,248,255,'+(a*.75).toFixed(2)+')'],[1,'rgba(240,244,255,0)']]);x.beginPath();x.arc(0,0,rx,0,TAU);x.fill();x.restore()}};
 const corona=tipo=>{ /* en coordenadas de la cabeza */
  if(tipo==='khan'){for(const [cl,w] of [['#8a6418',13.4],['#f1ca62',12]]){x.strokeStyle=cl;x.lineWidth=w;x.lineCap='butt';x.beginPath();x.arc(200,91,22,PI-.3,TAU+.3);x.stroke()}
   x.lineCap='round';for(const r of [18,22,26]){x.strokeStyle='rgba(138,100,24,.55)';x.lineWidth=.6;x.beginPath();x.arc(200,91,r,PI-.3,TAU+.3);x.stroke()}
   x.strokeStyle='rgba(255,246,206,.75)';x.lineWidth=1;x.beginPath();x.arc(200,91,24.6,PI+.5,TAU-.5);x.stroke();return}
  if(tipo==='pontmain'){x.translate(0,-6);const C='M181 67L177.5 47Q200 33 222.5 47L219 67Q200 61 181 67Z';fill(C,lin(0,36,0,67,[[0,'#fff3c0'],[.5,'#f1ca62'],[1,'#b5862a']]));stroke(C,'#8a6418',.7);stroke('M179 56.4Q200 44.4 221 56.4','#c62828',2.2);stroke('M180.6 63.4Q200 57.4 219.4 63.4','#8a6418',.6)}
  else if(tipo==='reina'||tipo==='knock'){x.translate(200,60);x.scale(1.22,1.22);x.translate(-200,-66.5);const C='M180 66L177.5 45L188 55.5L193 39.5L200 53L207 39.5L212 55.5L222.5 45L220 66Q200 60 180 66Z';
   fill(C,lin(0,40,0,66,[[0,'#fff3c0'],[.5,'#f1ca62'],[1,'#b5862a']]));stroke(C,'#8a6418',.7);stroke('M180.6 62.4Q200 56.4 219.4 62.4','#8a6418',.6);
   for(const [jx,jy,jc] of [[193,42.5,'#e04848'],[207,42.5,'#e04848'],[200,55.5,'#4a78e0'],[178.6,47.2,'#fff5cc'],[221.4,47.2,'#fff5cc'],[188.2,58.8,'#58bf8a'],[211.8,58.8,'#58bf8a']]){x.fillStyle=jc;x.beginPath();x.arc(jx,jy,1.9,0,TAU);x.fill();x.strokeStyle='rgba(80,50,10,.6)';x.lineWidth=.4;x.stroke()}
   if(tipo==='knock'){for(const cx of [193,200,207])cruz(cx,33.4,5.4,'#fff3c0');rose(200,65.4,3.6,'#fff2b6','#f0c44e','#a2741a')}}
  else{x.translate(0,-5.5);const G=lin(0,38,0,67,[[0,'#fff3c0'],[.5,'#f1ca62'],[1,'#b5862a']]);
   const D='M181.6 59C181 49 188.6 44.6 200 43.8C211.4 44.6 219 49 218.4 59Q200 53 181.6 59Z';fill(D,lin(0,44,0,59,[[0,'#fff6d2'],[1,'#e9c56a']]));stroke(D,'#8a6418',.7);
   for(const d of ['M200 43.8L200 54.6','M190.6 45.6C188.8 49 188 52.6 188 55.8','M209.4 45.6C211.2 49 212 52.6 212 55.8','M194.6 44.4C193.6 48 193.4 51.6 193.8 54.8','M205.4 44.4C206.4 48 206.6 51.6 206.2 54.8']){stroke(d,'#8a6418',2.2);stroke(d,'#f1ca62',1.4)}
   for(const [jx,jy] of [[191,50.6],[197,49.4],[203,49.4],[209,50.6]]){x.fillStyle='#fffbe8';x.beginPath();x.arc(jx,jy,.9,0,TAU);x.fill()}
   const B='M180 67L180.4 58.6Q200 52.6 219.6 58.6L220 67Q200 61 180 67Z';fill(B,G);stroke(B,'#8a6418',.7);
   for(const [jx,jy,jc] of [[200,58.4,'#4a78e0'],[190,60,'#fff5cc'],[210,60,'#fff5cc'],[183.4,62.6,'#e04848'],[216.6,62.6,'#e04848']]){x.fillStyle=jc;x.beginPath();x.arc(jx,jy,1.6,0,TAU);x.fill();x.strokeStyle='rgba(80,50,10,.6)';x.lineWidth=.4;x.stroke()}
   x.fillStyle=G;x.strokeStyle='#8a6418';x.lineWidth=.6;x.beginPath();x.arc(200,41.8,2.3,0,TAU);x.fill();x.stroke();cruz(200,33.6,6,'#f6d67a')}};
 /* cabeza: velo interior, cuello, cabello y rostro; se dibuja en torno a (200,93.5) y se lleva a su sitio */
 const cabeza=(cx,cy,sc,tilt,oro,tipo,o)=>{o=o||{};x.save();x.translate(cx,cy+42*sc/1.28);x.rotate(tilt);x.translate(-cx,-cy-42*sc/1.28);x.translate(cx,cy);x.scale(sc,sc);x.translate(-200,-93.5);
  const VI='M200 60.5C217 60.5 225.6 75 226 93.5C226.3 107 220.5 121 211.5 132.8L188.5 132.8C179.5 121 173.7 107 174 93.5C174.4 75 183 60.5 200 60.5Z';
  fill(VI,lin(174,0,228,0,o.vi?[[0,o.vi[0]],[.5,o.vi[1]],[1,o.vi[2]]]:[[0,'#ffffff'],[.5,'#fbf6ea'],[1,'#d8cfbb']]));
  clip(VI,()=>{stroke('M220.5 78C223 96 221 114 213 130','rgba(120,104,74,.3)',2.4);stroke('M179.5 78C177 96 179 114 187 130','rgba(120,104,74,.18)',2.4)});
  stroke('M200 60.5C217 60.5 225.6 75 226 93.5C226.3 107 220.5 121 211.5 132.8M200 60.5C183 60.5 174.4 75 174 93.5C173.7 107 179.5 121 188.5 132.8',oro?GOLD:'rgba(140,124,90,.45)',oro?1.25:.8);
  fill('M191.5 106L208.5 106C208.8 116 209.6 126 211 134L189 134C190.4 126 191.2 116 191.5 106Z',lin(0,106,0,134,p.skin?[[0,SK[2]],[1,SK[1]]]:[[0,'#cf9f78'],[.6,'#e4bf9b'],[1,'#ecc9a6']]));
  fill('M200 69.6C187 69.6 181.2 80 181.6 95C181.8 103 183.6 109 186 113C184.8 100 187 86 200 77.4C213 86 215.2 100 214 113C216.4 109 218.2 103 218.4 95C218.8 80 213 69.6 200 69.6Z',lin(0,70,0,113,o.hair?[[0,o.hair[0]],[1,o.hair[1]]]:[[0,'#5c3b22'],[1,'#33200f']]));
  stroke('M194 73.4C188.6 78 185.4 86 184.6 96M206 73.4C211.4 78 214.6 86 215.4 96','rgba(140,96,60,.5)',.5);stroke('M190.6 76.6C186.6 82 184.2 92 184.4 104M209.4 76.6C213.4 82 215.8 92 215.6 104','rgba(20,10,4,.35)',.5);
  x.fillStyle=rad(196.5,90,2,25,[[0,FC[0]],[.68,FC[1]],[1,FC[2]]]);x.beginPath();x.moveTo(200,74.6);x.bezierCurveTo(209.5,75.4,214.6,84,214.4,95);x.bezierCurveTo(214.2,104,208.6,113.6,200,113.8);x.bezierCurveTo(191.4,113.6,185.8,104,185.6,95);x.bezierCurveTo(185.4,84,190.5,75.4,200,74.6);x.closePath();x.fill();
  stroke('M185.9 99C187.4 108 193 113.7 200 113.8C207 113.7 212.6 108 214.1 99','rgba(146,100,70,.55)',.75);stroke('M200 70L200 76.8','rgba(20,10,4,.55)',.55);
  stroke('M189 88.4Q193 86.3 197 88M203 88Q207 86.3 211 88.4','rgba(66,40,22,.78)',.9);
  stroke('M189.6 93.1Q193.3 95.7 197.1 93.3M202.9 93.3Q206.7 95.7 210.4 93.1','#2a170c',1.15);stroke('M189.4 93.2L188.5 94.2M210.6 93.2L211.5 94.2','#2a170c',.6);
  stroke('M190.2 91.8Q193.3 90.3 196.6 91.9M203.4 91.9Q206.7 90.3 209.8 91.8','rgba(120,78,50,.45)',.6);
  stroke('M200.9 92.6C200.7 97 199.9 100 198.9 101.9Q200.3 103.1 202.1 102.1','rgba(146,96,66,.62)',.75);
  fill('M196.2 106.5Q198.4 105.1 200 105.9Q201.6 105.1 203.8 106.5Q200 107.5 196.2 106.5Z','#bf6a62');fill('M196.9 106.8Q200 109.6 203.1 106.8Q200 107.6 196.9 106.8Z','#d58b82');
  stroke('M198.6 110.6Q200 111.2 201.4 110.6','rgba(146,100,70,.35)',.5);
  for(const qx of [190.4,209.6])ball(qx,101,5.8,[[0,'rgba(228,128,118,.32)'],[1,'rgba(228,128,118,0)']]);
  ball(203,82,7,[[0,'rgba(255,255,255,.22)'],[1,'rgba(255,255,255,0)']]);
  if(p.tears)for(const [tx,ty,ts] of [[192.4,98.6,1],[207.8,99,1],[208.8,105,.8]])gota(tx,ty,ts);
  if(tipo)corona(tipo);x.restore()};
 /* el Niño sentado en el brazo de la Madre; se dibuja en torno a (232,250) */
 const ninoP=(conPaloma,conCorona)=>{
  /* el Niño en su brazo izquierdo */
  x.strokeStyle=GOLD;x.lineWidth=1.2;x.beginPath();x.arc(232,220,15.5,0,TAU);x.stroke();ball(232,220,15,[[0,'rgba(255,244,200,.85)'],[1,'rgba(255,226,150,.25)']]);
  const NI='M213 262C211 246 219 236 232 236C245 236 251 246 250 260C251 276 247 290 242 298L217 298C213 286 213 274 213 262Z';
  fill(NI,lin(0,236,0,298,[[0,'#ffffff'],[1,'#e3d9c2']]));clip(NI,()=>{x.fillStyle=lin(212,0,252,0,[[0,'rgba(255,255,255,.3)'],[.5,'rgba(255,255,255,0)'],[1,'rgba(112,96,62,.34)']]);x.fillRect(208,232,48,70);tfold('M228 250C226 268 226 284 228 298',3);tfold('M238 252C240 270 240 284 238 298',3)});
  stroke(NI,'rgba(112,96,62,.6)',.8);stroke('M224 238Q232 244 240 238',GOLD,1.3);stroke('M217 298L242 298',GOLD,1.6);
  fill('M228 228L236 228L237 239L227 239Z',p.skin?SK[2]:'#e4bf9b');
  ball(232,220,10.6,[[0,FC[0]],[.7,FC[1]],[1,FC[2]]]);
  fill('M221.6 219C221 211 225.6 208.6 232 208.6C238.4 208.6 243 211 242.4 219C240 214.4 236.6 212.6 232 212.6C227.4 212.6 224 214.4 221.6 219Z','#6a4526');
  stroke('M227 219.6Q228.6 220.8 230.2 219.6M233.8 219.6Q235.4 220.8 237 219.6','#2a170c',.9);stroke('M229.6 225Q232 226.8 234.4 225','#bf6a62',.9);
  for(const qx of [226.4,237.6])ball(qx,223.4,3,[[0,'rgba(228,128,118,.34)'],[1,'rgba(228,128,118,0)']]);
  /* su bracito hacia la Madre y la paloma en la otra mano */
  fill('M217 258C210 256 206 258 203 262L205 268C209 265 213 265 218 267Z','#f4eedd');stroke('M217 258C210 256 206 258 203 262L205 268C209 265 213 265 218 267','rgba(112,96,62,.6)',.7);hand(202,262,1.9,1,.42);
  fill('M246 262C252 260 256 262 259 266L257 272C253 269 249 269 245 270Z','#f4eedd');stroke('M246 262C252 260 256 262 259 266L257 272C253 269 249 269 245 270','rgba(112,96,62,.6)',.7);
  if(conPaloma==='orbe'){ball(263,264,6.6,[[0,'#fff6d2'],[.6,'#f1ca62'],[1,'#a2741a']]);x.strokeStyle='rgba(110,78,18,.7)';x.lineWidth=.6;x.beginPath();x.arc(263,264,6.6,0,TAU);x.stroke();cruz(263,248.4,9,'#f6d67a')}
  else if(conPaloma){const or=conPaloma==='oro',pc=or?'#f6d67a':'#ffffff',ps=or?'rgba(120,84,10,.8)':'rgba(90,90,110,.7)';
  x.fillStyle=pc;x.strokeStyle=ps;x.lineWidth=.6;x.beginPath();x.ellipse(264,262,7,4.4,-.3,0,TAU);x.fill();x.stroke();x.beginPath();x.arc(270,256.4,2.8,0,TAU);x.fill();x.stroke();
  fill('M272.6 256L276 256.8L272.6 258Z','#e0a23c');fill('M258 262C260 256 266 255 270 259C266 260 262 262 258 262Z',or?'#e2b450':'#e9edf6');stroke('M258 262C260 256 266 255 270 259',ps,.6);fill('M257.6 263L250.6 268L258.6 266Z',pc);
  x.fillStyle='#2a170c';x.beginPath();x.arc(270.8,255.8,.55,0,TAU);x.fill();}
  if(conCorona){x.save();x.translate(232,211.5);x.scale(.5,.5);x.translate(-200,-66);const C='M180 66L177.5 45L188 55.5L193 39.5L200 53L207 39.5L212 55.5L222.5 45L220 66Q200 60 180 66Z';fill(C,lin(0,40,0,66,[[0,'#fff3c0'],[.5,'#f1ca62'],[1,'#b5862a']]));stroke(C,'#8a6418',1.2);x.restore()}};
 const HOOD=[[230,36,242,58,241,88],[240,108,244,122,258,136]];

 if(V[v].pilar){ /* ---------- la Virgen del Pilar: resplandor, imagen con el Niño y manto sobre la columna ---------- */
  const cy=150;
  ball(200,cy,170,[[0,'rgba(255,242,196,.96)'],[.5,'rgba(255,216,124,.6)'],[1,'rgba(255,190,80,0)']]);
  for(let i=0;i<64;i++){const a=i/64*TAU,r0=85,r1=i%2?112:138,w=i%2?.036:.05,ca=Math.cos(a),sa=Math.sin(a);
   x.fillStyle=lin(200+ca*r0,cy+sa*r0,200+ca*r1,cy+sa*r1,[[0,'#fff2bc'],[.55,'#f1c860'],[1,'rgba(226,170,60,0)']]);x.beginPath();x.moveTo(200+Math.cos(a-w)*r0,cy+Math.sin(a-w)*r0);x.lineTo(200+ca*r1,cy+sa*r1);x.lineTo(200+Math.cos(a+w)*r0,cy+Math.sin(a+w)*r0);x.closePath();x.fill()}
  ball(200,cy,78,[[0,'rgba(255,250,224,.95)'],[1,'rgba(255,228,156,.7)']]);
  x.strokeStyle=lin(0,cy-87,0,cy+87,[[0,'#fff2c0'],[1,'#c4953a']]);x.lineWidth=9;x.beginPath();x.arc(200,cy,82,0,TAU);x.stroke();
  x.strokeStyle='#8a6418';x.lineWidth=.7;for(const r of [86.6,77.4]){x.beginPath();x.arc(200,cy,r,0,TAU);x.stroke()}
  for(let i=0;i<24;i++){const a=i/24*TAU+.13;x.fillStyle=i%2?'#e04848':'#4a78e0';x.beginPath();x.arc(200+Math.cos(a)*82,cy+Math.sin(a)*82,1.5,0,TAU);x.fill()}
  /* manto del Pilar sobre la columna */
  const MP='M152 392Q200 384 248 392L290 546Q200 566 110 546Z';
  fill(MP,lin(0,388,0,560,[[0,'#fffdf4'],[1,'#e6d9bb']]));
  clip(MP,()=>{x.fillStyle=lin(110,0,290,0,[[0,'rgba(255,255,255,.4)'],[.4,'rgba(255,255,255,0)'],[1,'rgba(120,96,50,.36)']]);x.fillRect(100,380,200,190);
   x.strokeStyle='rgba(196,146,52,.75)';x.lineWidth=1;for(let r=0;r<5;r++)for(let k=-4;k<=4;k++){const yy=418+r*27,xx=200+k*(17+r*3.4)+(r%2?8+r*1.6:0);if(Math.abs(xx-200)<26&&yy>428&&yy<516)continue;
     x.beginPath();x.moveTo(xx,yy-6);x.quadraticCurveTo(xx+6,yy,xx,yy+6);x.quadraticCurveTo(xx-6,yy,xx,yy-6);x.stroke();x.beginPath();x.arc(xx,yy,1,0,TAU);x.stroke()}
   for(const d of ['M176 392L140 552','M224 392L260 552','M200 392L200 430','M200 520L200 560'])tfold(d,5,.22);
   x.strokeStyle='#d9ae4a';x.lineWidth=7;x.beginPath();x.moveTo(110,543);x.quadraticCurveTo(200,563,290,543);x.stroke();
   x.strokeStyle='rgba(140,100,24,.8)';x.lineWidth=.8;for(let k=0;k<=44;k++){const t=k/44,xx=112+176*t,yy=546+17*(1-Math.pow(2*t-1,2))*.6;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx+(t-.5)*3,yy+9);x.stroke()}
   x.strokeStyle='#d9ae4a';x.lineWidth=6;x.beginPath();x.moveTo(150,395);x.quadraticCurveTo(200,387,250,395);x.stroke()});
  stroke(MP,'#b98f3c',1.2);
  /* emblema: cruz de oro con piedra roja */
  for(const [cl,w] of [['#8a6418',11],['#f0c860',9]]){x.strokeStyle=cl;x.lineWidth=w;x.lineCap='butt';x.beginPath();x.moveTo(200,438);x.lineTo(200,510);x.moveTo(176,462);x.lineTo(224,462);x.stroke();x.lineCap='round'}
  for(const [ax,ay] of [[200,436],[200,512],[174,462],[226,462]])star(ax,ay,7,'#f6d67a');
  x.fillStyle='#c22a2a';x.strokeStyle='#6a0f0f';x.lineWidth=.6;x.beginPath();x.arc(200,462,4,0,TAU);x.fill();x.stroke();
  /* capitel dorado de la columna */
  fill('M168 380L232 380L238 394Q200 388 162 394Z',lin(0,380,0,394,[[0,'#fff0b8'],[1,'#b98a30']]));stroke('M168 380L232 380L238 394Q200 388 162 394Z','#8a6418',.7);
  /* imagen: manto azul sobre la cabeza y túnica dorada */
  const MA=sym(112,[[224,112,233,130,232,150],[231,166,236,178,250,190],[264,202,268,236,263,266],[258,304,254,342,251,372],[234,380,216,381,200,381]]);
  const AB=sym(192,[[204,192,208,192,212,192],[222,222,226,262,228,292],[231,322,234,352,236,374],[222,381,210,382,200,382]]);
  fill(MA,lin(0,112,0,381,[[0,p.m[0]],[.4,p.m[1]],[1,p.m[2]]]));
  clip(MA,()=>{x.fillStyle=lin(136,0,264,0,[[0,'rgba(255,255,255,.26)'],[.32,'rgba(255,255,255,.04)'],[.62,'rgba(0,0,30,0)'],[1,p.dark]]);x.fillRect(120,100,160,290);
   both('M250 200C258 250 256 310 248 372',d=>fold(d,7));both('M240 286C240 320 242 350 244 378',d=>fold(d,5,.4));fold('M158 200C150 236 148 258 152 286',5,.4);
   stroke(MA,p.fold+'.3)',9);stroke(MA,GOLD,6.5);x.setLineDash([.1,5.5]);stroke(MA,'rgba(255,248,214,.9)',1.3);x.setLineDash([])});
  fill(AB,lin(0,192,0,382,[[0,p.t[0]],[1,p.t[1]]]));
  clip(AB,()=>{x.fillStyle=lin(164,0,236,0,[[0,'rgba(255,255,255,.4)'],[.42,'rgba(255,255,255,0)'],[1,p.tf+'.36)']]);x.fillRect(150,190,100,200);
   tfold('M200 292L200 382',4);both('M211 292C214 320 218 350 222 380',d=>tfold(d,4));both('M207 196C210 230 212 262 211 290',d=>tfold(d,3,.24));
   x.strokeStyle='rgba(176,124,44,.6)';x.lineWidth=.8;for(let yy=304;yy<380;yy+=22)for(let xx=176+((yy/22|0)%2?10:0);xx<232;xx+=20){x.beginPath();x.moveTo(xx,yy-4.5);x.quadraticCurveTo(xx+4.5,yy,xx,yy+4.5);x.quadraticCurveTo(xx-4.5,yy,xx,yy-4.5);x.stroke()}
   x.fillStyle=lin(0,190,0,216,[[0,p.tf+'.4)'],[1,p.tf+'0)']]);x.fillRect(180,190,40,28);
   x.fillStyle=lin(0,372,0,382,[[0,'#f3d6b8'],[1,'#d9ae88']]);x.beginPath();x.ellipse(191,378,8,3.8,-.08,0,TAU);x.fill();x.strokeStyle='rgba(140,92,62,.55)';x.lineWidth=.6;x.stroke()});
  both('M212 192C222 222 226 262 228 292C231 322 234 352 236 374',d=>{stroke(d,p.fold+'.25)',7);stroke(d,p.lin,5);stroke(d,GOLD,1.7)});
  fill('M171 287Q200 295 229 287L229 296Q200 304 171 296Z',lin(0,286,0,304,[[0,ORO[0]],[1,ORO[1]]]));
  ninoP(true,false);
  /* manos de la Madre: una sostiene al Niño, la otra recoge el manto */
  hand(238,300,1.35,1,.74);
  fill('M157 266C162 260 170 261 174 268L180 280C177 285 171 287 166 284Z',lin(156,260,180,288,[[0,p.t[0]],[1,p.t[1]]]));stroke('M157 266C162 260 170 261 174 268L180 280C177 285 171 287 166 284Z',p.tf+'.5)',.7);stroke('M166 284C171 287 177 285 180 280',GOLD,1.1);hand(177,284,-.5,-1,.74);
  /* cabeza con corona */
  cabeza(200,cy,1,-.03,true,'reina');
  stroke('M188 190.5Q200 203 212 190.5',GOLD,1.5);
  return c}

 /* ---------- las demás versiones ---------- */
 /* 1. lo que queda detrás */
 if(p.mandorla){ /* mandorla de rayos: la mujer vestida de sol */
  x.fillStyle=rad(200,300,40,262,[[0,'rgba(255,246,206,.96)'],[.5,'rgba(255,218,128,.8)'],[1,'rgba(255,190,80,0)']]);x.beginPath();x.ellipse(200,300,158,284,0,0,TAU);x.fill();
  const N=68,RX=118,RY=246;for(let i=0;i<N;i++){const a=i/N*TAU,ca=Math.cos(a),sa=Math.sin(a),bx=200+ca*RX,by=298+sa*RY,L=i%2?32:54,w=i%2?4:5.4;let nx=-sa*RY,ny=ca*RX,ux=ca*RY,uy=sa*RX;const nl=Math.hypot(nx,ny),ul=Math.hypot(ux,uy);nx/=nl;ny/=nl;ux/=ul;uy/=ul;
   x.fillStyle=lin(bx,by,bx+ux*L,by+uy*L,[[0,'#fff0b6'],[.45,'#f2c965'],[1,'rgba(226,170,60,0)']]);x.beginPath();x.moveTo(bx-nx*w,by-ny*w);
   if(i%2){x.quadraticCurveTo(bx+ux*L*.5+nx*5,by+uy*L*.5+ny*5,bx+ux*L,by+uy*L);x.quadraticCurveTo(bx+ux*L*.5+nx*9,by+uy*L*.5+ny*9,bx+nx*w,by+ny*w)}
   else{x.lineTo(bx+ux*L,by+uy*L);x.lineTo(bx+nx*w,by+ny*w)}
   x.closePath();x.fill()}
  x.strokeStyle='rgba(255,240,180,.95)';x.lineWidth=1.4;x.beginPath();x.ellipse(200,298,RX,RY,0,0,TAU);x.stroke()}
 if(p.luz){x.save();x.translate(200,300);x.scale(.64,1);x.fillStyle=rad(0,0,40,298,[[0,'rgba('+p.luz+',.94)'],[.5,'rgba('+p.luz+',.5)'],[.8,'rgba('+p.luz+',.14)'],[1,'rgba('+p.luz+',0)']]);x.beginPath();x.arc(0,0,298,0,TAU);x.fill();x.restore()}
 if(p.gruta){ /* la gruta dorada */
  const G='M44 600C30 430 58 160 200 34C342 160 370 430 356 600Z',I='M84 600C74 440 96 200 200 92C304 200 326 440 316 600Z';
  fill(G,lin(0,34,0,600,[[0,'#c99a44'],[.5,'#9a6c26'],[1,'#5e3e14']]));stroke(G,'rgba(60,36,8,.8)',2);
  clip(G,()=>{let s=17;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<70;i++){const a=PI+rnd()*PI,r=.86+rnd()*.14,gx=200+Math.cos(a)*164*r,gy=600+Math.sin(a)*560*r;ball(gx,gy,10+rnd()*14,[[0,'rgba(255,226,150,.5)'],[1,'rgba(255,226,150,0)']]);x.strokeStyle='rgba(60,36,8,.35)';x.lineWidth=1;x.beginPath();x.arc(gx,gy,8+rnd()*10,rnd()*TAU,rnd()*TAU+2.4);x.stroke()}});
  fill(I,rad(200,330,30,300,[[0,'rgba(255,248,214,1)'],[.55,'rgba(250,216,128,1)'],[1,'rgba(206,150,56,1)']]));stroke(I,'rgba(90,56,12,.55)',1.6)}
 if(p.trono){ /* trono dorado con respaldo */
  const G=lin(0,90,0,570,[[0,'#fbe6a0'],[.5,'#dcae4c'],[1,'#9a6c1e']]),B='M96 566L96 152Q200 58 304 152L304 566Z';
  fill(B,lin(0,80,0,566,[[0,'#8e2c3e'],[1,'#470d19']]));for(const [cl,w] of [['#8a6418',9],['#f1ca62',6.5]])stroke('M96 152Q200 58 304 152',cl,w);
  x.strokeStyle='#8a6418';x.lineWidth=.8;for(const px of [82,298]){x.fillStyle=G;x.fillRect(px,140,20,430);x.strokeRect(px,140,20,430);for(let yy=176;yy<560;yy+=40){x.beginPath();x.moveTo(px,yy);x.lineTo(px+20,yy);x.stroke()}
   ball(px+10,127,13.5,[[0,'#fff3c0'],[.6,'#e2b450'],[1,'#9a6c1e']])}
  x.strokeStyle='#8a6418';x.lineWidth=.8;for(const ax of [102,270]){x.fillStyle=G;x.fillRect(ax,298,28,13);x.strokeRect(ax,298,28,13)}
  x.fillStyle=G;x.fillRect(70,566,260,18);x.strokeRect(70,566,260,18)}
 if(p.cruzDetras){ /* la cruz de madera */
  const W=lin(80,0,320,0,[[0,'#9a6f46'],[.5,'#7a5230'],[1,'#553620']]);for(const [a,b,c2,d2] of [[184,8,32,570],[78,150,244,30]]){x.fillStyle=W;x.fillRect(a,b,c2,d2);x.strokeStyle='rgba(40,22,8,.7)';x.lineWidth=1;x.strokeRect(a,b,c2,d2)}}
 if(p.guirnalda){ /* guirnalda de rosas */
  const COL=[['#ffd0d8','#e8788a','#9a3a4c'],['#fff6ee','#f2d2ae','#b08a5c'],['#ffb0a8','#d83a44','#7e1420']];
  for(let i=0;i<46;i++){const a=i/46*TAU,gx=200+Math.cos(a)*158,gy=300+Math.sin(a)*276;leaf(gx,gy,a+1.2,1.3);leaf(gx,gy,a-1.9,1.3)}
  for(let i=0;i<46;i++){const a=i/46*TAU,cl=COL[i%3];rose(200+Math.cos(a)*158,300+Math.sin(a)*276,6.4,cl[0],cl[1],cl[2])}}
 /* nimbo */
 if(!p.madera)ball(200,86,60,[[0,'rgba(255,242,196,.8)'],[.62,'rgba(255,226,152,.3)'],[1,'rgba(255,220,140,0)']]);
 if(!p.madera){x.strokeStyle=GOLD;x.lineWidth=1.6;x.beginPath();x.arc(200,86,50,0,TAU);x.stroke();x.strokeStyle='rgba(255,238,186,.55)';x.lineWidth=.8;x.beginPath();x.arc(200,86,54,0,TAU);x.stroke()}
 if(p.ovalo){ /* óvalo azul con cuatro velas */
  x.strokeStyle='rgba(120,150,255,.35)';x.lineWidth=14;x.beginPath();x.ellipse(200,300,152,276,0,0,TAU);x.stroke();x.strokeStyle='#6f8ff5';x.lineWidth=4.5;x.beginPath();x.ellipse(200,300,152,276,0,0,TAU);x.stroke();
  for(const [cx,cy] of [[72,172],[328,172],[66,430],[334,430]]){fill('M'+(cx-3)+' '+cy+'L'+(cx+3)+' '+cy+'L'+(cx+3)+' '+(cy+30)+'L'+(cx-3)+' '+(cy+30)+'Z',lin(cx-3,0,cx+3,0,[[0,'#fffdf2'],[1,'#d9d0b6']]));ball(cx,cy-7,13,[[0,'rgba(255,236,160,.85)'],[1,'rgba(255,220,120,0)']]);fill('M'+cx+' '+(cy-14)+'C'+(cx+4)+' '+(cy-7)+' '+(cx+3)+' '+(cy-1)+' '+cx+' '+(cy-1)+'C'+(cx-3)+' '+(cy-1)+' '+(cx-4)+' '+(cy-7)+' '+cx+' '+(cy-14)+'Z','#ffd76a')}}
 if(p.rayos){ /* corona de rayos finos */
  for(let i=0;i<34;i++){const a=PI+(i+.5)/34*PI*1.36-PI*.18,r1=i%2?70:80;x.strokeStyle=lin(200+Math.cos(a)*46,86+Math.sin(a)*46,200+Math.cos(a)*r1,86+Math.sin(a)*r1,[[0,'#fff3c0'],[1,'rgba(240,196,90,0)']]);x.lineWidth=1.5;x.beginPath();x.moveTo(200+Math.cos(a)*46,86+Math.sin(a)*46);x.lineTo(200+Math.cos(a)*r1,86+Math.sin(a)*r1);x.stroke()}}
 if(p.salette){ /* diadema de luz sobre la corona de rosas */
  for(let i=0;i<21;i++){const a=PI+(i+.5)/21*PI,r1=i%2?72:86;x.strokeStyle=lin(200+Math.cos(a)*44,84+Math.sin(a)*44,200+Math.cos(a)*r1,84+Math.sin(a)*r1,[[0,'#fff6d0'],[1,'rgba(240,196,90,0)']]);x.lineWidth=2;x.beginPath();x.moveTo(200+Math.cos(a)*44,84+Math.sin(a)*44);x.lineTo(200+Math.cos(a)*r1,84+Math.sin(a)*r1);x.stroke()}}
 if(p.base==='roca'||p.base==='toba'||p.base==='pena'){const tb=p.base!=='roca',tc=p.base==='toba'; /* la roca de Massabielle con el rosal silvestre, o la toba de la gruta */
  fill('M92 600C98 566 134 548 200 545C266 548 302 566 308 600Z',lin(0,545,0,600,tc?[[0,'#b89a72'],[1,'#57422c']]:[[0,'#9a9ea8'],[1,'#3f424c']]));
  for(const d of ['M120 600C130 582 150 570 176 566','M286 600C274 580 252 568 226 562','M150 600C160 590 176 584 196 584','M214 600C224 588 240 584 258 586'])stroke(d,'rgba(20,22,30,.45)',1.2);
  if(!tb)for(const [lx,ly,r] of [[118,566,2.9],[132,558,-2.6],[146,556,2.4],[270,556,.6],[284,562,.3],[258,552,-.5],[112,580,2.2],[292,578,.8]])leaf(lx,ly,r);
  if(!tb)for(const [rx,ry] of [[124,560],[140,552],[276,556],[262,548],[290,570]])rose(rx,ry,3.6,'#fff0f2','#f3a7b5','#b85a70')}
 else if(p.base==='globo'){ball(200,598,60,[[0,'#f0d8b2'],[.55,'#c89c6a'],[1,'#6e4a2c']]);x.strokeStyle='rgba(70,40,14,.4)';x.lineWidth=.9;for(const k of [.34,.7]){x.beginPath();x.ellipse(200,598,60*k,60,0,0,TAU);x.stroke()}
  for(const k of [.3,.62]){x.beginPath();x.ellipse(200,598-60*k,60*Math.sqrt(1-k*k),5,0,0,PI);x.stroke()}x.beginPath();x.arc(200,598,60,0,TAU);x.stroke()}
 else if(p.base==='cupula'){ /* la cúpula de la iglesia, con su cruz */
  const D='M60 600C66 562 140 546 200 546C260 546 334 562 340 600Z';fill(D,lin(0,546,0,600,[[0,'#f6efdc'],[1,'#b9ab8a']]));stroke(D,'rgba(110,96,60,.6)',1);
  for(const d of ['M130 600C140 576 166 558 200 548','M270 600C260 576 234 558 200 548','M200 548L200 600'])stroke(d,'rgba(110,96,60,.3)',1);
  for(const [cl,w] of [['#8a6418',5],['#f1ca62',3.2]]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.moveTo(328,576);x.lineTo(328,504);x.moveTo(313,523);x.lineTo(343,523);x.stroke()}
  for(const [ax,ay] of [[328,502],[311,523],[345,523]])ball(ax,ay,3,[[0,'#fff3c0'],[1,'#c2933a']])}
 else if(p.base==='nube'||p.base==='nada'||p.base==='flores'||p.base==='fuente'){}
 else if(p.lunaNegra)luna(true);
 else if(p.lunaInv)luna(false,true);
 else if(p.encina){ /* copa de la encina de Cova da Iria */
  for(const [cx,cy,r] of [[132,586,26],[166,576,30],[200,572,34],[234,576,30],[268,586,26],[150,598,24],[250,598,24],[200,596,30]])ball(cx,cy,r,[[0,'#4f7d3c'],[.7,'#2f5a2a'],[1,'#1c3a1c']]);
  x.fillStyle='rgba(150,190,110,.55)';let s=5;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<70;i++){const lx=112+rnd()*176,ly=562+rnd()*36;x.beginPath();x.ellipse(lx,ly,3.2,1.5,rnd()*PI,0,TAU);x.fill()}}
 else luna();

 /* contornos */
 const HEM=[[282,532,270,528,260,535],[250,543,238,537,228,542],[218,546,210,541,200,544]];
 const MANTO=sym(36,HOOD.concat(open
  ?[[274,152,286,196,294,244],[299,272,303,300,305,324],[301,384,298,452,300,522]]
  :[[272,148,278,176,281,206],[284,232,281,258,277,282],[277,342,282,442,292,522]],HEM));
 const ABERT=sym(136,(open
  ?[[204,136,209,136,214,136],[224,180,232,230,236,272],[242,352,250,452,256,535]]
  :[[204,136,209,136,214,136],[222,160,232,190,240,214],[244,232,240,256,232,272],[238,352,246,452,252,535]]).concat([[240,543,228,538,218,543],[212,546,206,542,200,545]]));

 /* 2. manto */
 fill(MANTO,lin(0,36,0,544,[[0,p.m[0]],[.4,p.m[1]],[1,p.m[2]]]));
 clip(MANTO,()=>{
  x.fillStyle=lin(100,0,300,0,[[0,'rgba(255,255,255,.26)'],[.3,'rgba(255,255,255,.04)'],[.62,'rgba(0,0,30,0)'],[1,p.dark]]);x.fillRect(0,0,400,600);
  if(!open){both('M262 150C272 216 270 300 284 524',d=>fold(d,10));both('M250 286C256 360 264 450 272 538',d=>fold(d,9));both('M276 290C278 360 284 440 292 518',d=>fold(d,6,.4));
   both('M244 140C256 160 264 186 268 216',d=>fold(d,6,.4));both('M240 60C244 84 244 110 252 130',d=>fold(d,5,.3));both('M240 300C244 380 250 460 256 540',d=>fold(d,5,.35))}
  else{both('M264 146C280 190 292 240 300 300',d=>fold(d,8));both('M298 330C294 400 294 460 298 520',d=>fold(d,9));both('M280 336C276 400 278 470 282 532',d=>fold(d,7));both('M262 330C260 400 264 470 268 538',d=>fold(d,8));
   both('M246 150C258 196 270 250 280 316',d=>fold(d,6,.4));both('M240 60C244 84 244 110 252 130',d=>fold(d,5,.3));both('M244 330C246 400 250 470 256 540',d=>fold(d,5,.35))}
  /* ribete dorado ancho, con filete */
  const wb=p.wide?13:p.thin?3.4:8;stroke(MANTO,p.fold+'.3)',wb+3);stroke(MANTO,GOLD,wb);if(!p.thin){x.setLineDash([.1,6.5]);stroke(MANTO,p.m[0]==='#ffffff'?'rgba(150,110,30,.75)':'rgba(255,248,214,.9)',1.5);x.setLineDash([])}
  if(p.wide){stroke(MANTO,'rgba(150,110,30,.55)',wb+.8);stroke(MANTO,GOLD,wb-.6);x.setLineDash([.1,6.5]);stroke(MANTO,'rgba(150,110,30,.75)',1.5);x.setLineDash([])}
  if(p.stars){let s=11;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647};for(let i=0;i<60;i++){const sx=106+rnd()*188,sy=60+rnd()*456;if(!p.gown&&sx>160&&sx<240)continue;star(sx,sy,2.8+rnd()*1.8,'rgba(252,220,132,.96)')}}
 });
 /* 3. túnica en la abertura */
 if(!p.gown){fill(ABERT,lin(0,136,0,544,[[0,p.t[0]],[1,p.t[1]]]));
 clip(ABERT,()=>{x.fillStyle=lin(148,0,252,0,[[0,'rgba(255,255,255,.4)'],[.42,'rgba(255,255,255,0)'],[1,p.tf+'.34)']]);x.fillRect(0,0,400,600);
  tfold('M200 284L200 546',4);both('M214 282C219 360 228 450 238 540',d=>tfold(d,6));both('M224 284C232 360 240 450 250 536',d=>tfold(d,4));both('M207 284C209 370 213 460 217 544',d=>tfold(d,3,.24));
  both('M209 142C214 180 216 226 214 268',d=>tfold(d,4,.26));
  if(p.pattern){x.strokeStyle='rgba(196,140,64,.55)';x.lineWidth=.9;for(let yy=160;yy<536;yy+=30)for(let xx=158+((yy/30|0)%2?12:0);xx<252;xx+=24){x.beginPath();x.moveTo(xx,yy-5.5);x.quadraticCurveTo(xx+5.5,yy,xx,yy+5.5);x.quadraticCurveTo(xx-5.5,yy,xx,yy-5.5);x.stroke();x.beginPath();x.arc(xx,yy,.9,0,TAU);x.stroke()}}
  if(p.escap){const E='M183 150L217 150L222 524L178 524Z';fill(E,lin(0,150,0,524,[[0,'#7a4f2e'],[1,'#472a16']]));stroke(E,'rgba(30,14,4,.6)',1);tfold('M200 160L200 520',4,.3)}
  if(p.salette){ /* delantal dorado y perlas */
   const D='M176 280L224 280C230 360 238 450 244 532Q200 542 156 532C162 450 170 360 176 280Z';fill(D,lin(0,280,0,540,[[0,'rgba(250,224,140,.95)'],[1,'rgba(214,170,70,.95)']]));stroke(D,'rgba(140,100,24,.6)',.8);
   for(const d of ['M200 284L200 538','M188 284C186 360 182 450 176 534','M212 284C214 360 218 450 224 534'])stroke(d,'rgba(140,100,24,.4)',1);
   x.fillStyle='rgba(255,255,255,.95)';x.strokeStyle='rgba(150,140,120,.6)';x.lineWidth=.3;for(let yy=150;yy<276;yy+=13)for(let xx=176+((yy/13|0)%2?6:0);xx<228;xx+=12){x.beginPath();x.arc(xx,yy,1.1,0,TAU);x.fill();x.stroke()}}
  if(!open){x.fillStyle=rad(200,236,2,46,[[0,p.tf+'.36)'],[1,p.tf+'0)']]);x.fillRect(150,196,100,90)}
  x.fillStyle=lin(0,134,0,168,[[0,p.tf+'.42)'],[1,p.tf+'0)']]);x.fillRect(176,134,48,36);
  if(p.hemStar){ball(200,470,22,[[0,'rgba(255,236,170,.8)'],[1,'rgba(255,226,150,0)']]);star(200,470,12,'#b98a30');star(200,470,10.4,'#f3d07c');star(200,470,4.6,'#fff6d6')}
  if(p.wide){stroke('M148 528Q200 540 252 528','rgba(150,110,30,.55)',7.6);stroke('M148 528Q200 540 252 528',GOLD,6)}
  x.fillStyle=lin(0,532,0,542,[[0,FT[0]],[1,FT[1]]]);x.beginPath();x.ellipse(187,538.5,10,4.8,-.08,0,TAU);x.fill();x.strokeStyle='rgba(140,92,62,.55)';x.lineWidth=.7;x.stroke();
  if(p.footRose)rose(186,536.5,5.4,'#fff2b6','#f0c44e','#a2741a');
  if(p.footRoses){x.fillStyle=lin(0,532,0,542,[[0,FT[0]],[1,FT[1]]]);x.beginPath();x.ellipse(213,538.5,10,4.8,.08,0,TAU);x.fill();x.strokeStyle='rgba(140,92,62,.55)';x.lineWidth=.7;x.stroke();rose(186,536,6,'#fff2b6','#f0c44e','#a2741a');rose(214,536,6,'#fff2b6','#f0c44e','#a2741a')}
  if(p.salette)for(const rx of [170,182,194,206,218,230])rose(rx,537+Math.abs(rx-200)*-.05,4.4,rx%24?'#ffd0d8':'#fff4f0',rx%24?'#e8788a':'#f2c9a0','#9a3a4c');
 });
 /* vuelta del forro y ribete en los bordes de la abertura */
 both(open?'M214 136C224 180 232 230 236 272C242 352 250 452 256 535':'M214 136C222 160 232 190 240 214C244 232 240 256 232 272C238 352 246 452 252 535',d=>{stroke(d,p.fold+'.25)',9);stroke(d,p.lin,6.5);stroke(d,GOLD,p.wide?3.4:2)});}
 else{ /* vestido entero: zapatos azules con lazo de oro */
  for(const fx of [186,214]){x.fillStyle=lin(0,532,0,543,[[0,'#3d5fd6'],[1,'#12247a']]);x.beginPath();x.ellipse(fx,538,10,5,0,0,TAU);x.fill();x.strokeStyle='rgba(2,6,46,.6)';x.lineWidth=.7;x.stroke();star(fx,536.6,3.4,'#f3d07c')}}
 /* cinto con lazada, o cordón */
 {const yc=272,a=open?165:169,b=400-a,cl=y=>lin(0,yc-6,0,y,[[0,p.cin[0]],[1,p.cin[1]]]);
  if(p.sash){fill('M'+a+' '+(yc-6)+'Q200 '+(yc+3)+' '+b+' '+(yc-6)+'L'+b+' '+(yc+5)+'Q200 '+(yc+14)+' '+a+' '+(yc+5)+'Z',cl(yc+14));
   fill('M196 '+(yc+7)+'C191 '+(yc+52)+' 194 '+(yc+100)+' 187 '+(yc+150)+'L198 '+(yc+154)+'C202 '+(yc+100)+' 201 '+(yc+52)+' 203 '+(yc+8)+'Z',cl(yc+154));
   fill('M201 '+(yc+7)+'C206 '+(yc+46)+' 211 '+(yc+84)+' 214 '+(yc+124)+'L204 '+(yc+128)+'C204 '+(yc+88)+' 201 '+(yc+48)+' 198 '+(yc+8)+'Z',cl(yc+128));
   x.fillStyle=p.cin[0];x.beginPath();x.ellipse(200,yc+4,6.5,5.4,0,0,TAU);x.fill();x.strokeStyle='rgba(40,26,8,.4)';x.lineWidth=.7;x.stroke()}
  else if(!p.nocord){stroke('M'+a+' '+(yc-2)+'Q200 '+(yc+7)+' '+b+' '+(yc-2),'rgba(120,84,20,.5)',3.4);stroke('M'+a+' '+(yc-2)+'Q200 '+(yc+7)+' '+b+' '+(yc-2),p.cin[0],2.2)}
  if(p.cinta){ /* cinta negra anudada alta */
   const N=lin(0,236,0,290,[[0,'#3c2d33'],[1,'#120c10']]);fill('M172 240Q200 249 228 240L228 249Q200 258 172 249Z',N);fill('M196 250L188 286L197 290L202 252Z',N);fill('M204 250L212 286L203 290L198 252Z',N);x.fillStyle='#2a1e24';x.beginPath();x.ellipse(200,249,5.4,4.4,0,0,TAU);x.fill()}}
 if(p.cord){ /* cordón con la esfera de luz */
  for(const [cl,w] of [['rgba(120,84,20,.55)',2.6],['#f1ca62',1.6]])stroke('M189 140C192 200 197 270 200 332M211 140C208 200 203 270 200 332',cl,w);
  ball(200,339,14,[[0,'rgba(255,246,200,.9)'],[1,'rgba(255,230,150,0)']]);ball(200,339,6.4,[[0,'#fff8dc'],[.6,'#f3d07c'],[1,'#b98a30']])}

 /* 4. brazos y manos */
 if(!open){
  const dx=p.heart?9:0,dy=p.heart?14:0;
  const CL=p.gown?MANTO:ABERT,s0=p.gown?p.m[0]:p.t[0],s1=p.gown?p.m[1]:p.t[1];
  if(!p.nino&&!p.orans&&!p.salette)clip(CL,()=>{for(const s of [1,-1]){x.save();x.translate(s*dx,dy+(p.cruz?10:0));const f=d=>s>0?d:mirror(d);
    const A1=f('M262 244C246 232 226 216 210 200L198 222C210 244 228 262 252 272Z'),A2=f('M198 222C199 250 206 274 217 288C230 284 242 278 252 272C234 262 216 244 206 226Z');
    fill(A1,lin(200,200,260,272,[[0,s0],[1,s1]]));stroke(A1,p.tf+'.45)',.8);fill(A2,lin(0,222,0,288,[[0,s1],[1,s0]]));stroke(A2,p.tf+'.5)',.8);
    tfold(f('M212 204C222 214 236 226 252 238'),3,.26);stroke(f('M204 211C214 224 230 238 246 248'),GOLD,1.2);x.restore()}});
  if(p.roses){ /* tres rosas sobre el pecho: blanca, roja y dorada */
   leaf(186,174,2.6);leaf(214,174,.54);leaf(193,178,1.9);leaf(207,178,1.24);leaf(176,160,3.5);leaf(224,160,-.36);
   rose(182.5,164.5,9.6,'#ffffff','#f1ece2','#b3a890');rose(217.5,164.5,9.6,'#fff2b6','#f0c44e','#a2741a');rose(200,159.5,10.8,'#ff8f84','#d42f36','#780e14')}
  if(p.heart){ /* corazón con llama y espinas, entre las manos */
   const hx=200,hy=188;ball(hx,hy,40,[[0,'rgba(255,238,176,.95)'],[1,'rgba(255,220,130,0)']]);
   x.strokeStyle='rgba(255,226,140,.95)';x.lineWidth=1.2;for(let i=0;i<24;i++){const a=i*TAU/24,r0=20,r1=i%2?28:36;x.beginPath();x.moveTo(hx+Math.cos(a)*r0,hy+Math.sin(a)*r0);x.lineTo(hx+Math.cos(a)*r1,hy+Math.sin(a)*r1);x.stroke()}
   const HC='M200 208C187 197 181 190 181 182.5C181 176 186 172 191.5 172C195.5 172 198.8 174.6 200 178C201.2 174.6 204.5 172 208.5 172C214 172 219 176 219 182.5C219 190 213 197 200 208Z';
   if(p.heart!==2)fill('M194.5 174C191.6 165 197 161 200 152C203 161 208.4 165 205.5 174C203 170.6 197 170.6 194.5 174Z',lin(0,152,0,175,[[0,'#fff6c0'],[.55,'#f7b33c'],[1,'#e2622a']]));
   fill(HC,p.heart===2?rad(194,181,1,25,[[0,'#fffbe0'],[.5,'#f6cf5e'],[1,'#b88420']]):rad(194,181,1,25,[[0,'#ff8a78'],[.55,'#d42a2a'],[1,'#861010']]));stroke(HC,p.heart===2?'rgba(120,84,10,.75)':'rgba(80,8,8,.75)',.8);
   if(p.heart===1){x.strokeStyle='#4e3216';x.lineWidth=1.7;x.beginPath();x.ellipse(200,188.5,20.5,5.2,0,.1,PI-.1);x.stroke();x.lineWidth=.9}
   if(p.heart===1)for(let i=0;i<9;i++){const a=.25+i*(PI-.5)/8,ex=200+Math.cos(a)*20.5,ey=188.5+Math.sin(a)*5.2;x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+Math.cos(a)*2.5+(i%2?1.6:-1.6),ey+3.4);x.stroke();x.beginPath();x.moveTo(ex,ey);x.lineTo(ex+(i%2?-1.8:1.8),ey-2.8);x.stroke()}
   stroke('M187.6 179C189 176.4 191.4 175.4 193.6 176','rgba(255,220,210,.8)',1.1);
   if(p.heart===3)for(const a of [PI-.82,PI-.36,PI+.1,PI+.56,-.6,-.1,.42]){ /* las siete espadas */
    const ca=Math.cos(a),sa=Math.sin(a),q=(r,o)=>[200+ca*r-sa*(o||0),187+sa*r+ca*(o||0)];
    for(const [cl,w] of [['rgba(60,66,84,.9)',3.4],['#e8ecf4',2]]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.moveTo(...q(8));x.lineTo(...q(40));x.stroke()}
    for(const [cl,w] of [['#8a6418',3.4],['#f1ca62',2]]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.moveTo(...q(40,-5.5));x.lineTo(...q(40,5.5));x.moveTo(...q(40));x.lineTo(...q(48));x.stroke()}
    const e=q(49.6);ball(e[0],e[1],2.3,[[0,'#fff3c0'],[1,'#b5862a']])}
   hand(187,236,PI+.5,1,.92);hand(213,236,PI-.5,-1,.92)}
  else if(p.cruz){ /* crucifijo rojo sostenido con las dos manos */
   for(const [cl,w] of [['#5e0a0a',9],['#d32222',7]]){x.strokeStyle=cl;x.lineWidth=w;x.lineCap='butt';x.beginPath();x.moveTo(200,158);x.lineTo(200,262);x.moveTo(176,184);x.lineTo(224,184);x.stroke();x.lineCap='round'}
   fill('M184 148L216 148L216 158L184 158Z','#fffaf0');stroke('M184 148L216 148L216 158L184 158Z','#8a6418',.6);stroke('M188 153L212 153','#c62828',1.6);
   stroke('M200 176L200 214M190 186L200 190L210 186M200 214L196 232M200 214L204 232','#7e0f0f',2.2);x.fillStyle='#7e0f0f';x.beginPath();x.arc(200,172.6,3.4,0,TAU);x.fill();
   hand(191,244,PI+.5,1,.9);hand(209,244,PI-.5,-1,.9)}
  else if(p.salette){ /* brazos cruzados dentro de las mangas, cadena y crucifijo con martillo y tenazas */
   for(const f of [d=>d,mirror]){const M=f('M166 236C184 226 208 232 230 252L226 272C206 258 186 254 164 260Z');fill(M,lin(0,228,0,272,[[0,p.t[0]],[1,p.t[1]]]));stroke(M,p.tf+'.5)',.8);tfold(f('M176 240C192 238 208 244 222 256'),3,.26)}
   stroke('M186 138C188 160 194 176 200 184M214 138C212 160 206 176 200 184','rgba(120,84,20,.6)',2.2);stroke('M186 138C188 160 194 176 200 184M214 138C212 160 206 176 200 184','#f1ca62',1.3);
   ball(200,200,30,[[0,'rgba(255,244,196,.9)'],[1,'rgba(255,226,150,0)']]);
   for(const [cl,w] of [['#8a6418',6.4],['#f6d67a',4.6]]){x.strokeStyle=cl;x.lineWidth=w;x.lineCap='butt';x.beginPath();x.moveTo(200,184);x.lineTo(200,222);x.moveTo(186,195);x.lineTo(214,195);x.stroke();x.lineCap='round'}
   stroke('M200 190L200 208M195 196L200 198L205 196','#8a6418',1.3);
   stroke('M188 198L188 210','#6a5236',1.6);stroke('M184.4 199.4L191.6 199.4','#4a3a28',3);stroke('M210 198.6C212.4 202.6 213.8 205.4 214.2 210.6M214.2 198.6C211.8 202.6 210.4 205.4 210 210.6','#4a3a28',1.3)}
  else if(p.libro){ /* el libro ceniciento contra el pecho */
   x.save();x.translate(200,214);x.rotate(-.1);const B='M-17 -25L17 -25L17 23L-17 23Z';stroke('M17 -22L19.6 -20L19.6 25.4L-14 25.4L-17 23','rgba(250,246,236,.95)',1.8);fill(B,lin(-17,0,17,0,[[0,'#c9c6c0'],[1,'#86827c']]));stroke(B,'rgba(50,48,44,.7)',1);
   fill('M-17 -25L-12.5 -25L-12.5 23L-17 23Z','rgba(60,58,54,.35)');
   for(const [cl,w] of [['rgba(60,58,54,.6)',2.6],['#eee9da',1.5]]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.moveTo(2,-15);x.lineTo(2,7);x.moveTo(-5,-8);x.lineTo(9,-8);x.stroke()}
   x.restore();hand(185,241,PI+.75,1,.9);hand(216,227,PI-1.2,-1,.9)}
  else if(p.ninoC){ /* el Niño sentado en su regazo, de frente */
   x.save();x.translate(200,262);x.scale(1.5,1.5);x.translate(-232,-250);ninoP(false,true);x.restore();
   hand(166,302,-.95,-1,.95);hand(234,302,.95,1,.95)}
  else if(p.nino){ /* el Niño en el brazo izquierdo; en la otra mano, el escapulario, el rosario, la cruz, la vela o el báculo */
   x.save();x.translate(242,228.6);x.scale(1.42,1.42);x.translate(-232,-250);ninoP(p.ninoObj||false,p.crown!=='khan');hand(238,300,1.35,1,.74);x.restore();
   const MG='M150 246C158 238 170 240 176 250L184 268C180 276 170 278 164 272Z';fill(MG,lin(150,240,184,278,[[0,p.t[0]],[1,p.t[1]]]));stroke(MG,p.tf+'.6)',.8);const em=p.enMano||(p.escap?'escap':'');
   if(em==='cruz'){for(const [cl,w] of [['#8a6418',6.4],['#f6d67a',4.4]]){x.strokeStyle=cl;x.lineWidth=w;x.lineCap='butt';x.beginPath();x.moveTo(180,216);x.lineTo(180,302);x.moveTo(164,236);x.lineTo(196,236);x.stroke();x.lineCap='round'}
    for(const [ax,ay] of [[180,214],[162,236],[198,236]])ball(ax,ay,3.2,[[0,'#fff3c0'],[1,'#c2933a']])}
   if(em==='vela'){const C='M176.4 228L183.6 228L184.4 304L175.6 304Z';fill(C,lin(175,0,185,0,[[0,'#9fdc98'],[.5,'#4fae5c'],[1,'#237a3a']]));stroke(C,'rgba(10,60,24,.7)',.7);
    ball(180,214,17,[[0,'rgba(255,236,160,.9)'],[1,'rgba(255,220,120,0)']]);fill('M180 202C185 211 184 222 180 226C176 222 175 211 180 202Z','#ffd76a');fill('M180 212C182 217 182 222 180 225C178 222 178 217 180 212Z','#fff6d0');stroke('M180 226L180 229','#3a2a14',1)}
   if(em==='baculo'){for(const [cl,w] of [['#8a6418',5.4],['#f1ca62',3.6]]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.moveTo(192,552);x.lineTo(172,122);x.bezierCurveTo(170,96,146,94,144,114);x.bezierCurveTo(143,128,158,132,160,120);x.stroke()}
    for(const by of [150,330,470])ball(172+(by-122)*20/430,by,4,[[0,'#fff3c0'],[1,'#b5862a']])}
   if(em==='rosa'){for(const [cl,w] of [['#8a6418',2.8],['#f1ca62',1.6]])stroke('M182 302C181 286 180 268 180 250',cl,w);for(const [lx,ly,lr] of [[180,276,-2.5],[181,262,-.6]]){x.save();x.translate(lx,ly);x.rotate(lr);x.fillStyle='#f1ca62';x.strokeStyle='#8a6418';x.lineWidth=.6;x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(6,-5,13,0);x.quadraticCurveTo(6,5,0,0);x.fill();x.stroke();x.restore()}
    ball(180,240,15,[[0,'rgba(255,236,160,.8)'],[1,'rgba(255,220,120,0)']]);rose(180,240,9.4,'#fff6c8','#f0c44e','#a2741a')}
   hand(182,272,-.55,-1,1);
   if(em==='rosario'){const B=[],S=[180,292],C=[184,452],E=[199.4,246];for(let i=0;i<=30;i++){const t=i/30,u=1-t;B.push([u*u*S[0]+2*u*t*C[0]+t*t*E[0],u*u*S[1]+2*u*t*C[1]+t*t*E[1]])}
    for(let i=1;i<=3;i++)B.push([B[15][0],B[15][1]+i*5.6]);beads(B,'#fffaf0',1.7);cruz(B[15][0],B[15][1]+19,17,'#ecc96f')}
   if(em==='baculo'){x.strokeStyle='#c2933a';x.lineWidth=1.3;x.beginPath();x.arc(176,304,4.4,0,TAU);x.stroke();for(const [kx,ka] of [[173,.25],[179,-.2]]){x.save();x.translate(kx,308);x.rotate(ka);for(const [cl,w] of [['#8a6418',2.6],['#f1ca62',1.5]]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.moveTo(0,0);x.lineTo(0,24);x.moveTo(0,19);x.lineTo(4.4,19);x.moveTo(0,23.4);x.lineTo(4.4,23.4);x.stroke()}x.restore()}}
   if(em==='escap')stroke('M180 288C176 300 170 306 164 310M184 288C186 300 188 306 190 312','#e9dcc0',1.2);
   if(em==='escap')for(const [ex,ey] of [[154,308],[181,310]]){fill('M'+ex+' '+ey+'L'+(ex+18)+' '+ey+'L'+(ex+18)+' '+(ey+22)+'L'+ex+' '+(ey+22)+'Z',lin(0,ey,0,ey+22,[[0,'#8a5a36'],[1,'#553218']]));stroke('M'+ex+' '+ey+'L'+(ex+18)+' '+ey+'L'+(ex+18)+' '+(ey+22)+'L'+ex+' '+(ey+22)+'Z','#2e1808',.8);cruz(ex+9,ey+5,11,'#f3d07c')}}
  else if(p.orans){ /* antebrazos alzados, palmas enfrentadas */
   for(const f of [d=>d,mirror]){const M=f('M222 254C236 250 250 242 251 228L243 192C237 185 226 185 222 192L213 236C213 244 217 250 222 254Z');fill(M,lin(212,0,252,0,[[0,p.t[0]],[1,p.t[1]]]));stroke(M,p.tf+'.5)',.8);tfold(f('M232 196C230 214 228 232 226 250'),3,.26);stroke(f('M222 192C227 187 237 187 243 192'),GOLD,1.4)}
   hand(232,188,PI+.12,-1,1.05);hand(168,188,PI-.12,1,1.05)}
  else{ /* manos juntas, algo inclinadas */
   x.save();x.translate(200,230);x.rotate(-.05);x.translate(-200,-230);
   const H='M190.2 230C188 208 193.6 188 200.2 175C207 188 212 208 209.8 230Q200 235 190.2 230Z';
   fill(H,lin(189,0,211,0,[[0,SK[0]],[.5,SK[1]],[1,SK[2]]]));stroke(H,SL,.85);
   stroke('M200.2 177C199.2 194 199.4 212 200 231',SL,.8);stroke('M195.4 188C194.2 202 194 216 194.6 229M205 188C206.2 202 206.4 216 205.8 229','rgba(150,100,70,.34)',.6);
   stroke('M191.6 218C195 222 199 223 202.4 221',SL,.8);stroke('M197 181.5Q200.2 179.4 203.4 181.5','rgba(255,240,224,.7)',.7);
   x.restore()}
  if(p.rosary===1){const B=[];for(let i=0;i<=28;i++){const a=PI*i/28;B.push([200-Math.cos(a)*17,229+Math.sin(a)*62])}for(let i=1;i<=4;i++)B.push([200,291+i*5.6]);beads(B,'#ecc96f');cruz(200,318,19,'#ecc96f')}
  if(p.rosary>1){ /* rosario que cuelga del brazo */
   const B=[],r2=p.rosary!==3,x0=p.rosary===2?226:p.rosary===4?174:193,y0=r2?262:230,n=r2?16:13,sg=p.rosary===2?1:-1;for(let i=0;i<=n;i++){const t=i/n;B.push([x0+sg*(Math.sin(t*PI)*5-t*3),y0+t*(r2?74:66)])}
   beads(B,p.rosary===2?'#ecc96f':'#fffaf0',1.7);if(p.rosary===4)stroke('M'+B.map(q=>q[0].toFixed(1)+' '+q[1].toFixed(1)).join('L'),'rgba(236,201,111,.7)',.7);cruz(B[n][0],B[n][1]+3,17,'#ecc96f')}
 }else{
  /* rayos de las manos hacia el mundo */
  if(!p.norays)for(const s of [-1,1]){const hx=200+s*91,hy=338;for(let i=0;i<9;i++){const a=PI/2-s*(.03+i*.105),L=Math.min(226-i*4,(200-12-91)/Math.max(.05,Math.abs(Math.cos(a)))),ex=hx+Math.cos(a)*L,ey=hy+Math.sin(a)*L,nx=-Math.sin(a),ny=Math.cos(a),w=i%2?3.2:6.5;
    x.fillStyle=lin(hx,hy,ex,ey,[[0,'rgba(255,248,214,.96)'],[.45,'rgba(255,230,156,.5)'],[1,'rgba(255,220,130,0)']]);x.beginPath();x.moveTo(hx-nx*.8,hy-ny*.8);x.lineTo(ex+nx*w,ey+ny*w);x.lineTo(ex-nx*w,ey-ny*w);x.lineTo(hx+nx*.8,hy+ny*.8);x.closePath();x.fill()}}
  both('M255 250C263 243 274 246 280 256L298 317C295 327 285 331 277 326Z',d=>{fill(d,lin(250,240,300,330,[[0,p.t[0]],[1,p.t[1]]]));stroke(d,p.tf+'.45)',.8)});
  both('M275 320C278 337 290 345 304 335C304 326 302 318 299 311Z',d=>{fill(d,lin(0,310,0,346,[[0,p.t[1]],[1,p.t[0]]]));stroke(d,p.tf+'.5)',.8)});
  both('M266 250L288 322',d=>tfold(d,3,.26));both('M277 326C285 331 295 327 298 317',d=>stroke(d,GOLD,1.3));
  if(p.olivo){stroke('M111 344C102 318 86 292 62 268','#4e6e34',2.2);for(let i=0;i<7;i++){const t=i/6,bx=108-46*t,by=336-66*t;leaf(bx,by,-2.5-(i%2?.5:0),1.5);leaf(bx,by,-1.1+(i%2?.4:0),1.5)}
   for(const [ox,oy] of [[96,312],[82,292],[70,280]])ball(ox,oy,2.2,[[0,'#8a9a5a'],[1,'#3f5a2a']])}
  for(const s of [-1,1]){hand(200+s*91,332,-s*.34,s);if(!p.norays)ball(200+s*91,341,15,[[0,'rgba(255,252,228,.95)'],[1,'rgba(255,236,170,0)']])}
  if(p.lluvia)for(const s of [-1,1]){let sd=s>0?5:9;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};for(let i=0;i<18;i++)gota(200+s*91+(rnd()-.5)*40,368+rnd()*130,1.2+rnd()*.7)}
  if(p.cadenas){ /* grillete abierto con su cadena, y el escapulario pequeño */
   x.strokeStyle='#5c5c66';x.lineWidth=1.5;for(let i=0;i<8;i++){x.beginPath();x.ellipse(103+(i%2?.8:-.8),362+i*8.6,i%2?2.4:3.2,5.2,0,0,TAU);x.stroke()}
   for(const [cl,w] of [['#4a4a54',3.6],['#b9b9c4',1.6]]){x.strokeStyle=cl;x.lineWidth=w;x.beginPath();x.arc(103,441,9,-1.1,PI+.5);x.stroke()}
   stroke('M294 354C292 364 290 370 289 376M300 354C302 364 304 370 305 376','#e9dcc0',1.2);const E='M288 376L306 376L306 398L288 398Z';fill(E,'#fffdf6');stroke(E,'#b98f3c',.8);
   fill('M292 380L302 380L302 387L292 387Z','#c62828');fill('M292 387L302 387L302 390C302 393 299 394.6 297 395.6C295 394.6 292 393 292 390Z','#f1ca62');stroke('M297 381L297 386M294.6 383.4L299.4 383.4','#ffffff',1)}
  if(p.escudo){const S='M185 162L215 162L215 184C215 196 207 203 200 207C193 203 185 196 185 184Z';clip(S,()=>{x.fillStyle='#c62828';x.fillRect(180,160,40,22);x.fillStyle='#f1ca62';x.fillRect(180,182,40,30);x.fillStyle='#c62828';for(const bx of [188.4,194.8,201.2,207.6])x.fillRect(bx,182,3.2,30);
    x.strokeStyle='#ffffff';x.lineWidth=3;x.lineCap='butt';x.beginPath();x.moveTo(200,165);x.lineTo(200,179.6);x.moveTo(192.6,172.2);x.lineTo(207.4,172.2);x.stroke();x.lineCap='round'});stroke(S,'#8a6418',1.2);stroke('M185 182L215 182','#8a6418',.7)}
  if(p.escapSC){stroke('M188 140C188 152 189 160 190 166M212 140C212 152 211 160 210 166','#e9dcc0',1.3);const E='M187 166L213 166L213 198L187 198Z';fill(E,'#fffdf6');stroke(E,'#b98f3c',.9);
   const h='M200 193C194 188 191 185 191 181.4C191 178.4 193.4 176.6 195.9 176.6C197.8 176.6 199.4 177.8 200 179.4C200.6 177.8 202.2 176.6 204.1 176.6C206.6 176.6 209 178.4 209 181.4C209 185 206 188 200 193Z';fill(h,'#d42a2a');stroke(h,'rgba(80,8,8,.75)',.6);
   fill('M198 177C197 173.6 199 172 200 169C201 172 203 173.6 202 177Z','#f7b33c');stroke('M200 171.6L200 167.6M198.4 169.2L201.6 169.2','#7e0f0f',.9)}
  if(p.escapMano){stroke('M102 340C100 354 99 364 98 372M112 340C114 354 115 364 116 372','#e9dcc0',1.2);const E='M96 372L118 372L118 398L96 398Z';fill(E,lin(0,372,0,398,[[0,'#8a5a36'],[1,'#553218']]));stroke(E,'#2e1808',.8);cruz(107,378,13,'#f3d07c')}
  if(p.ninoLado){const cx=121; /* el Niño de pie, de la mano de la Madre */
   x.strokeStyle=GOLD;x.lineWidth=1.1;x.beginPath();x.arc(cx,398,17.5,0,TAU);x.stroke();ball(cx,398,17,[[0,'rgba(255,244,200,.85)'],[1,'rgba(255,226,150,.25)']]);
   for(const fx of [cx-8,cx+8]){x.fillStyle=lin(0,522,0,531,[[0,FT[0]],[1,FT[1]]]);x.beginPath();x.ellipse(fx,527,6,3.4,0,0,TAU);x.fill();x.strokeStyle='rgba(140,92,62,.55)';x.lineWidth=.6;x.stroke()}
   const T='M'+(cx-11)+' 414C'+(cx-14)+' 450 '+(cx-18)+' 490 '+(cx-21)+' 524L'+(cx+21)+' 524C'+(cx+18)+' 490 '+(cx+14)+' 450 '+(cx+11)+' 414Q'+cx+' 407 '+(cx-11)+' 414Z';
   fill(T,lin(0,410,0,524,[[0,'#ffffff'],[1,'#e3d9c2']]));stroke(T,'rgba(112,96,62,.6)',.8);for(const d of ['M'+(cx-3)+' 432L'+(cx-6)+' 520','M'+(cx+6)+' 432L'+(cx+10)+' 520'])stroke(d,'rgba(112,96,62,.3)',2);
   stroke('M'+(cx-21)+' 523L'+(cx+21)+' 523',GOLD,1.6);stroke('M'+(cx-8)+' 413Q'+cx+' 419 '+(cx+8)+' 413',GOLD,1.2);
   const A='M'+(cx-10)+' 421C'+(cx-17)+' 405 '+(cx-19)+' 385 '+(cx-17)+' 368L'+(cx-11)+' 369C'+(cx-12)+' 385 '+(cx-10)+' 402 '+(cx-3)+' 416Z';fill(A,'#f4eedd');stroke(A,'rgba(112,96,62,.6)',.7);ball(cx-14,364,4.4,[[0,FC[0]],[1,FC[2]]]);
   const A2='M'+(cx+9)+' 420C'+(cx+15)+' 436 '+(cx+16)+' 452 '+(cx+14)+' 464L'+(cx+9)+' 463C'+(cx+9)+' 450 '+(cx+7)+' 436 '+(cx+3)+' 424Z';fill(A2,'#f4eedd');stroke(A2,'rgba(112,96,62,.6)',.7);ball(cx+11.6,467,3.8,[[0,FC[0]],[1,FC[2]]]);
   fill('M'+(cx-4)+' 406L'+(cx+4)+' 406L'+(cx+5)+' 415L'+(cx-5)+' 415Z',FC[2]);ball(cx,398,11.4,[[0,FC[0]],[.7,FC[1]],[1,FC[2]]]);
   fill('M'+(cx-11.2)+' 397C'+(cx-12)+' 388 '+(cx-6.6)+' 385.4 '+cx+' 385.4C'+(cx+6.6)+' 385.4 '+(cx+12)+' 388 '+(cx+11.2)+' 397C'+(cx+8.6)+' 392 '+(cx+5)+' 390 '+cx+' 390C'+(cx-5)+' 390 '+(cx-8.6)+' 392 '+(cx-11.2)+' 397Z','#6a4526');
   stroke('M'+(cx-5.4)+' 397.6Q'+(cx-3.7)+' 398.9 '+(cx-2)+' 397.6M'+(cx+2)+' 397.6Q'+(cx+3.7)+' 398.9 '+(cx+5.4)+' 397.6','#2a170c',.9);stroke('M'+(cx-2.6)+' 403.4Q'+cx+' 405.3 '+(cx+2.6)+' 403.4','#bf6a62',.9)}
 }
 if(p.encina||p.base==='nube'||p.base==='flores'||p.base==='fuente')nube([[150,548,40,13],[250,548,40,13],[200,553,54,15],[112,555,26,9],[288,555,26,9]],.95);
 if(p.base==='fuente'){ /* el manantial */
  x.save();x.translate(200,585);x.scale(1,.15);x.fillStyle=rad(0,0,6,74,[[0,'rgba(220,240,255,.98)'],[.6,'rgba(120,176,240,.92)'],[1,'rgba(60,110,200,0)']]);x.beginPath();x.arc(0,0,74,0,TAU);x.fill();x.restore();
  x.strokeStyle='rgba(255,255,255,.75)';x.lineWidth=.8;for(const r of [18,34,50]){x.beginPath();x.ellipse(200,585,r,r*.15,0,0,TAU);x.stroke()}}
 if(p.base==='flores'){let s=3;const rnd=()=>{s=(s*16807)%2147483647;return s/2147483647},FL=[['#ffffff','#f1ece2','#b3a890'],['#fff2b6','#f0c44e','#a2741a'],['#ffd0d8','#e8788a','#9a3a4c'],['#e6d4ff','#a884e0','#5a3a9a']];
  for(let i=0;i<22;i++){const fx=108+rnd()*184,fy=549+rnd()*20,cl=FL[i%4];leaf(fx-4,fy+2,2.6);leaf(fx+4,fy+2,.5);rose(fx,fy,3.6+rnd()*1.6,cl[0],cl[1],cl[2])}}
 if(p.rosas5)for(const rx of [174,187,200,213,226])rose(rx,544-Math.abs(rx-200)*.06,5.4,'#ffd0d8','#e8788a','#9a3a4c');
 if(p.melena){const L=p.melena===2?340:238; /* cabello largo sobre los hombros */
  both('M212 124C230 140 241 168 238 198C236 '+(L-44)+' 243 '+(L-18)+' 236 '+L+'C228 '+(L-22)+' 224 '+(L-46)+' 225 198C226 170 220 146 206 130Z',d=>{fill(d,lin(0,124,0,L,[[0,p.hair[0]],[1,p.hair[1]]]));stroke(d,'rgba(120,80,20,.55)',.7)});
  both('M218 138C230 158 233 180 231 204C230 '+(L-40)+' 235 '+(L-24)+' 233 '+(L-8),d=>stroke(d,'rgba(255,246,206,.65)',.9));both('M213 134C224 152 228 178 227 200',d=>stroke(d,'rgba(120,80,20,.4)',.7))}
 if(p.palomas){ /* palomas de luz */
  for(const [cx,cy,sc,f] of [[82,116,1.15,1],[320,150,1,-1],[308,56,.8,-1]]){x.save();x.translate(cx,cy);x.scale(sc*f,sc);ball(0,0,22,[[0,'rgba(255,255,255,.85)'],[1,'rgba(220,236,255,0)']]);x.fillStyle='#ffffff';x.strokeStyle='rgba(120,150,210,.7)';x.lineWidth=.6;
   x.beginPath();x.ellipse(0,0,9,4.6,-.2,0,TAU);x.fill();x.stroke();x.beginPath();x.arc(8.4,-3.6,3,0,TAU);x.fill();x.stroke();for(const d of ['M-3 -2C-6 -14 2 -18 8 -14C4 -10 2 -6 3 -2Z','M-8 1L-18 5L-9 5Z']){x.fill(P(d));x.stroke(P(d))}x.restore()}}
 if(p.angel){ /* el ángel que sostiene el manto y la túnica */
  for(const s of [-1,1]){for(const [c0,w0,w1] of [['#c8423c',50,16],['#fff4de',38,12],['#3f7fb8',26,9]]){x.fillStyle=c0;x.beginPath();x.moveTo(200+s*8,572);x.quadraticCurveTo(200+s*w0*.6,556-w1*.4,200+s*w0,560);x.quadraticCurveTo(200+s*w0*.7,574,200+s*8,582);x.closePath();x.fill();x.strokeStyle='rgba(60,30,20,.4)';x.lineWidth=.5;x.stroke()}}
  fill('M188 574C190 566 210 566 212 574L214 598L186 598Z','#c8423c');for(const s of [-1,1]){stroke('M'+(200+s*10)+' 576C'+(200+s*18)+' 568 '+(200+s*24)+' 560 '+(200+s*26)+' 552','#e4bf9b',4.4)}
  ball(200,563,9.4,[[0,'#f6dcc0'],[.7,'#e6c09c'],[1,'#c99870']]);fill('M190.4 562C190 554 195 551 200 551C205 551 210 554 209.6 562C207 557 203.6 555.6 200 555.6C196.4 555.6 193 557 190.4 562Z','#3a2414');
  stroke('M196 563.6Q197.4 564.6 198.8 563.6M201.2 563.6Q202.6 564.6 204 563.6','#2a170c',.8);stroke('M198 568Q200 569.4 202 568','#b5605a',.8)}
 if(p.salette){ /* rosas en el borde de la pañoleta y en la diadema */
  const bz=(a,b,c,d,t)=>{const u=1-t;return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]]};
  const COL=[['#ffd0d8','#e8788a','#9a3a4c'],['#fff6ee','#f2d2ae','#b08a5c'],['#ffb0a8','#d83a44','#7e1420'],['#fff2b6','#f0c44e','#a2741a']];let k=0;
  for(const sg of [1,-1])for(const [a,b,c,d] of [[[214,138],[222,160],[232,190],[240,214]],[[240,214],[244,232],[240,256],[232,272]]])for(let t=.1;t<1;t+=.26){const q=bz(a,b,c,d,t),cl=COL[k++%4];rose(sg>0?q[0]:400-q[0],q[1],4.6,cl[0],cl[1],cl[2])}
  for(let i=0;i<9;i++){const a=PI+(i+.5)/9*PI,cl=COL[i%4];rose(200+Math.cos(a)*42,84+Math.sin(a)*46,4.8,cl[0],cl[1],cl[2])}}

 /* 5. cabeza */
 if(open||p.veloNegro){const VELO=sym(36,HOOD.concat([[264,150,260,168,250,180],[236,170,222,152,214,137],[210,137,204,137,200,137]]));
  x.save();x.translate(200,128);x.rotate(-.04);x.translate(-200,-128);
  fill(VELO,p.veloNegro?lin(0,36,0,180,[[0,'#3a3a46'],[1,'#0c0c12']]):lin(0,36,0,180,p.velo?[[0,p.velo[0]],[1,p.velo[1]]]:[[0,'#ffffff'],[1,'#e4dccb']]));clip(VELO,()=>{x.fillStyle=lin(150,0,250,0,[[0,'rgba(255,255,255,'+(p.veloNegro?.14:.3)+')'],[.5,'rgba(255,255,255,0)'],[1,p.veloNegro?'rgba(0,0,0,.4)':'rgba(104,96,90,.3)']]);x.fillRect(0,0,400,200);both('M236 62C242 92 244 120 256 146',d=>tfold(d,6));both('M228 140C236 152 244 164 250 176',d=>tfold(d,4))});stroke(VELO,GOLD,1.8);x.restore()}
 cabeza(200,86,1.28,p.tilt||-.04,!open&&!p.veloNegro,p.crown,{vi:p.veloNegro?['#34343e','#1c1c24','#0a0a10']:p.vi||null,hair:p.hair});
 fill('M185 134Q200 151 215 134L215 139Q200 156 185 139Z',p.gown?p.m[0]:p.t[0]);stroke('M185 135.5Q200 152.5 215 135.5',GOLD,1.6);
 if(p.brooch===2){x.fillStyle='#f1ca62';x.strokeStyle='#8a6418';x.lineWidth=.7;x.beginPath();x.ellipse(200,150,5.6,4.6,0,0,TAU);x.fill();x.stroke();stroke('M200 147L200 153M197.4 149.4L202.6 149.4','#1a1210',1.1)}
 else if(p.brooch){star(200,150,5.6,'#fff3c8');star(200,150,3.3,GOLD)}
 if(p.flip){const c2=document.createElement('canvas');c2.width=c.width;c2.height=c.height;const y2=c2.getContext('2d');y2.translate(c.width,0);y2.scale(-1,1);y2.drawImage(c,0,0);return c2}
 return c}
return {make:make,n:V.length,nombres:V.map(q=>q.n),cy:V.map(q=>q.cy||86)}})();

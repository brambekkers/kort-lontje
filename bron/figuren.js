import{T,KL,mat,GOUD,M,bol,buis,doos,foto,uit,verf}from'./basis.js';
const D='#2a0d12',W='#ffffff';
export function figuur(i,pose){const g=new T.Group(),kl=KL[i],af=pose=='af',blij=pose=='blij';const zw=mat(D,{roughness:.3}),wit=mat(W,{roughness:.15,clearcoat:1});
 // lijf: glanzend kartonnen rotje
 const pts=[[0,-1.02],[.5,-1.02],[.62,-.98],[.66,-.88],[.66,.86],[.62,.96],[.55,1]].map(p=>new T.Vector2(...p));
 const tx=verf(1024,512,(x,w,h)=>{x.fillStyle=af?new T.Color(kl).lerp(new T.Color('#3b2a2a'),.38).getStyle():kl;x.fillRect(0,0,w,h);x.fillStyle='#fff6e2';x.fillRect(0,h*.73,w,h*.11);x.fillStyle='#d9a02a';x.fillRect(0,h*.72,w,h*.014);x.fillRect(0,h*.835,w,h*.014);if(af){for(let q=0;q<40;q++){const X=Math.random()*w,Y=Math.random()*h*.7,r=20+Math.random()*50;const G=x.createRadialGradient(X,Y,0,X,Y,r);G.addColorStop(0,'#1a0f0faa');G.addColorStop(1,'#1a0f0f00');x.fillStyle=G;x.fillRect(X-r,Y-r,2*r,2*r)}}});
 const lg=new T.LatheGeometry(pts,72),uv=lg.attributes.uv,ps=lg.attributes.position;for(let q=0;q<uv.count;q++)uv.setY(q,(ps.getY(q)+1.02)/2.02);
 M(lg,mat('#fff',{map:tx,roughness:.32,clearcoat:.8}),0,0,0,g);
 const gd=GOUD();for(const y of[.93,-.95]){const k=M(new T.TorusGeometry(.6,.075,20,72),gd,0,y,0,g);k.rotation.x=Math.PI/2}
 M(new T.CylinderGeometry(.56,.56,.04,48),mat('#4a1b20',{roughness:.8,clearcoat:0}),0,.97,0,g);M(new T.TorusGeometry(.13,.05,12,30),gd,0,1.0,0,g).rotation.x=Math.PI/2;
 for(const d of[-1,1]){bol(.24,zw,d*.32,-1.12,.12,g,1.1,.7,1.35);
  const arm=blij?[[d*.62,-.05,.1],[d*.95,.2,.15],[d*1.02,.62,.2]]:af?[[d*.62,-.1,.1],[d*.9,-.3,.2],[d*1.02,-.2,.35]]:[[d*.62,-.1,.1],[d*.88,-.28,.2],[d*.86,-.52,.35]];buis(arm,.075,zw,g);const e=arm[2];bol(.19,wit,e[0],e[1],e[2],g);bol(.09,wit,e[0]-d*.14,e[1]+.1,e[2]+.06,g)}
 const Z=.62;
 for(const d of[-1,1]){const x=d*.25;
  if(af){for(const s of[-1,1]){const k=M(new T.CapsuleGeometry(.045,.26,6,12),zw,x,.38,Z+.04,g);k.rotation.z=s*.78}}
  else if(blij){buis([[x-.15,.32,Z],[x,.48,Z+.05],[x+.15,.32,Z]],.045,zw,g)}
  else{bol(.2,wit,x,.38,Z-.05,g,1,1.25,.6);bol(.105,mat('#160508',{roughness:.05,clearcoat:1}),x-d*.02,.36,Z+.055,g,1,1.15,.45);bol(.032,new T.MeshBasicMaterial({color:'#fff'}),x-.045,.42,Z+.105,g)}}
 for(const d of[-1,1])bol(.1,mat('#ff5a7a',{transparent:true,opacity:.55,roughness:.9,clearcoat:0}),d*.43,.08,.5,g,1.1,.7,.4);
 if(blij){const s=new T.Shape();s.moveTo(-.2,0);s.lineTo(.2,0);s.quadraticCurveTo(.19,-.27,0,-.28);s.quadraticCurveTo(-.19,-.27,-.2,0);M(new T.ExtrudeGeometry(s,{depth:.05,bevelSize:.02,bevelThickness:.02,bevelSegments:4}),mat('#5a0f1c'),0,.12,Z,g);bol(.1,mat('#ff6f7d'),0,-.09,Z+.07,g,1.1,.6,.3)}
 else buis(af?[[-.15,-.06,Z+.03],[0,.04,Z+.06],[.15,-.06,Z+.03]]:[[-.17,.06,Z+.03],[0,-.05,Z+.06],[.17,.06,Z+.03]],.035,zw,g);
 g.rotation.y=-.12;g.rotation.x=.02;return g}

// losse hoeden en gezichten: het lijf staat er onzichtbaar bij, zodat het de achterkant afdekt
const Z=.62,V=()=>{const g=new T.Group(),m=new T.MeshBasicMaterial({colorWrite:false});const k=M(new T.CylinderGeometry(.655,.655,2.0,60),m,0,-.03,0,g);k.castShadow=k.receiveShadow=false;k.renderOrder=-1;g.rotation.y=-.12;g.rotation.x=.02;return g};
const zw=mat(D),rood=mat('#d3202a'),gr=mat('#218a45'),cr=mat('#fffaf0',{roughness:.85,clearcoat:0}),gd=GOUD();
const HOED=[
 g=>{const h=new T.Group();const tx=verf(256,256,x=>{x.fillStyle='#d3202a';x.fillRect(0,0,256,256);x.fillStyle='#ffc928';for(let i=0;i<9;i++)for(let j=0;j<4;j++){x.beginPath();x.arc(i*32+(j%2)*16,j*64+30,9,0,7);x.fill()}});M(new T.ConeGeometry(.36,.85,40),mat('#fff',{map:tx}),0,.42,0,h);bol(.12,cr,0,.87,0,h);M(new T.TorusGeometry(.35,.05,12,40),gd,0,.02,0,h).rotation.x=Math.PI/2;h.position.set(.33,.98,.12);h.rotation.z=-.3;g.add(h)},
 g=>{const h=new T.Group();M(new T.CylinderGeometry(.52,.52,.06,50),zw,0,0,0,h);M(new T.CylinderGeometry(.36,.34,.62,50),zw,0,.32,0,h);M(new T.CylinderGeometry(.352,.352,.13,50),rood,0,.1,0,h);h.position.set(-.3,1.03,.1);h.rotation.z=.28;g.add(h)},
 g=>{const h=new T.Group();M(new T.TorusGeometry(.6,.15,18,60),cr,0,0,0,h).rotation.x=Math.PI/2;const p=[];for(let i=0;i<=20;i++){const t=i/20;p.push(new T.Vector2(.58*Math.cos(t*1.45)+.02,t*.62))}M(new T.LatheGeometry(p,50),rood,0,.03,0,h);buis([[0,.55,0],[.35,.72,.05],[.66,.5,.1],[.78,.16,.14]],.13,rood,h);bol(.17,cr,.79,.06,.14,h);h.position.y=.93;g.add(h)},
 g=>{const k=M(new T.TorusGeometry(.74,.07,14,60,Math.PI),rood,0,.42,0,g);for(const d of[-1,1]){bol(.27,cr,d*.74,.36,.05,g,.6,1,1);bol(.2,rood,d*.86,.36,.05,g,.4,1,1)}},
 g=>{const s=[];const h=new T.Group();M(new T.CylinderGeometry(.62,.62,.2,60,1,true),mat('#ffb21a',{metalness:.8,roughness:.22,side:2}),0,0,0,h);for(let i=0;i<9;i++){const a=i/9*6.283;const k=M(new T.ConeGeometry(.17,.42,4),gd,Math.sin(a)*.6,.26,Math.cos(a)*.6,h);k.rotation.y=a+.785;k.scale.z=.6;bol(.07,i%2?rood:mat('#2f6fe0'),Math.sin(a)*.62,.5,Math.cos(a)*.62,h);bol(.06,i%2?mat('#2f6fe0'):rood,Math.sin(a+.35)*.64,0,Math.cos(a+.35)*.64,h)}h.position.y=1.06;g.add(h)},
 g=>{const f=new T.Group();for(let a=0;a<6;a++)bol(.17,mat('#ff5f9e'),Math.cos(a*1.047)*.2,Math.sin(a*1.047)*.2,0,f,1,1,.45);bol(.13,gd,0,0,.07,f);f.position.set(.42,.86,.52);g.add(f)},
 g=>{const b=mat('#8a5a34',{roughness:.7});for(const d of[-1,1]){buis([[d*.35,.95,.1],[d*.5,1.3,.05],[d*.42,1.72,.05]],.065,b,g);buis([[d*.5,1.3,.05],[d*.75,1.4,.05],[d*.84,1.62,.05]],.055,b,g);buis([[d*.47,1.5,.05],[d*.3,1.6,.05]],.05,b,g)}bol(.13,mat('#e01b2b'),0,.16,Z+.13,g)},
 g=>{for(const d of[-1,1]){const k=buis([[d*.4,.92,.15],[d*.62,1.15,.15],[d*.58,1.45,.15]],.1,rood,g);const c=M(new T.ConeGeometry(.1,.26,24),rood,d*.55,1.55,.15,g);c.rotation.z=d*.22}},
 g=>{const h=new T.Group();for(const d of[-1,1]){const k=bol(.28,mat('#ff5f9e'),d*.3,0,0,h,1.1,.8,.5);k.rotation.z=d*.35}bol(.12,mat('#d13a78'),0,0,.08,h);h.position.set(-.3,1.02,.35);h.rotation.z=.2;g.add(h)},
];
const GEZ=[
 g=>{for(const d of[-1,1])doos(.46,.34,.08,mat('#0c0c10',{roughness:.05,clearcoat:1}),d*.26,.38,Z+.12,g,.1);doos(1.0,.07,.06,mat('#0c0c10'),0,.52,Z+.1,g)},
 g=>{for(const d of[-1,1])M(new T.TorusGeometry(.25,.04,14,40),zw,d*.27,.38,Z+.1,g);buis([[-.05,.4,Z+.12],[.05,.4,Z+.12]],.035,zw,g)},
 g=>{for(const d of[-1,1])buis([[0,.15,Z+.08],[d*.18,.21,Z+.1],[d*.38,.08,Z+.02],[d*.47,.24,Z-.08]],.085,mat('#3a1a10',{roughness:.6}),g)},
 g=>{for(let r=0;r<5;r++)for(let q=0;q<22;q++){const a=(q/21-.5)*2.3*(1-r*.15);bol(.11,cr,Math.sin(a)*.64,-.14-r*.13-Math.cos(a)*.08,Math.cos(a)*.62+.02*r,g)}for(const d of[-1,1])buis([[0,.13,Z+.1],[d*.2,.15,Z+.08],[d*.36,.02,Z]],.08,cr,g)},
 g=>{bol(.24,zw,.25,.38,Z+.05,g,1.05,1.1,.35);buis([[-.62,.72,.3],[0,.58,Z+.06],[.62,.24,.32]],.035,zw,g)},
 g=>{M(new T.TorusGeometry(.24,.04,14,40),gd,.25,.38,Z+.1,g);buis([[.48,.3,Z],[.56,0,.45],[.6,-.3,.4]],.015,gd,g);for(const d of[-1,1])buis([[0,.15,Z+.08],[d*.14,.17,Z+.08],[d*.26,.24,Z+.02]],.045,zw,g)},
 g=>{for(const d of[-1,1]){const k=M(new T.ConeGeometry(.24,.42,28),rood,d*.23,-.36,Z+.1,g);k.rotation.z=d*Math.PI/2;k.scale.z=.5}bol(.1,gd,0,-.36,Z+.17,g)},
 g=>{const k=M(new T.TorusGeometry(.66,.14,18,60),gr,0,-.32,0,g);k.rotation.x=Math.PI/2;doos(.26,.6,.14,gr,.34,-.64,.69,g,.06);for(const y of[-.55,-.72])doos(.265,.07,.15,cr,.34,y,.69,g,.02)},
 g=>{const k=M(new T.ConeGeometry(.19,.55,30,1,true),mat('#1fae8c',{side:2}),.3,-.02,Z+.3,g);k.rotation.set(-1.2,0,.7);const q=M(new T.TorusGeometry(.18,.035,12,30),gd,.46,.05,Z+.52,g);q.rotation.set(.3,.7,0)},
 g=>{for(const d of[-1,1]){const s=new T.Shape();s.moveTo(0,-.22);s.bezierCurveTo(-.42,.08,-.2,.36,0,.17);s.bezierCurveTo(.2,.36,.42,.08,0,-.22);M(new T.ExtrudeGeometry(s,{depth:.04,bevelSize:.03,bevelThickness:.03,bevelSegments:4}),mat('#ff2f6d',{roughness:.05,clearcoat:1}),d*.27,.36,Z+.07,g)}doos(.2,.05,.05,mat('#ff2f6d'),0,.44,Z+.1,g)},
];
// kader 200x200 speleenheden, 1 eenheid 3D = 53 speleenheden
window.werk.figuren=()=>{const S=320,k=uit(S*12,S*5),x=k.getContext('2d'),z=(o,i,r)=>x.drawImage(foto(o,200/53,200/53,S,S),i*S,r*S);['rust','blij','af'].forEach((p,r)=>{for(let i=0;i<12;i++)z(figuur(i,p),i,r)});HOED.forEach((f,i)=>{const g=V();f(g);z(g,i,3)});GEZ.forEach((f,i)=>{const g=V();f(g);z(g,i,4)});
 return k};
window.werk.kijk=()=>{const c=werk.figuren(),k=uit(320*10,640),x=k.getContext('2d');x.fillStyle='#24406e';x.fillRect(0,0,3200,640);for(let i=0;i<20;i++){const X=i%10*320,Y=(i/10|0)*320,b=(i*5)%12;x.drawImage(c,b*320,i>9?320*(1+i%2):0,320,320,X,Y,320,320);if(i%10<10)x.drawImage(c,(i+3)%10*320,1280,320,320,X,Y,320,320);if(i%10<9)x.drawImage(c,(i%10)*320,960,320,320,X,Y,320,320)}return k};

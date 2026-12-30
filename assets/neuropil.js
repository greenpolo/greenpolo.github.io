var e={soma_node:65535,voxel:3,main_axon:[.36,.5,.79],taper:{distance:[0,10,25,50,100,150,400],radius:[1.06,.92,.7,.6,.53,.49,.46]},pruning:{"0-0":[`nac`,.988,3,2,1],"0-1":[`nac`,.52,3,2,1],"1-0":[`nac`,.78,4,2,1],"1-1":[`nac`,1,4,2,1],"3-0":[`proximal`,.5,5,2,1],"3-1":[`proximal`,.5,5,2,.9],"3-3":[null,.15,5,2,1],"2-0":[null,.5,10,15,.1],"2-1":[null,.5,10,10,.1],"9-0":[`distal`,1,15,3,.3],"9-1":[`distal`,1,15,3,.3]}};function t(e){let t=e>>>0||0x9e3779b9,n=()=>{t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},r=n;return r.range=(e,t)=>e+(t-e)*n(),r.normal=()=>{let e=Math.max(n(),1e-12);return Math.sqrt(-2*Math.log(e))*Math.cos(6.283185307179586*n())},r.lognormal=(e,t)=>e*Math.exp(t*r.normal()),r.chance=e=>n()<e,r.poisson=e=>{let t=Math.exp(-e),r=0,i=n();for(;i>t&&r<64;)r++,i*=n();return r},r}var n=(e=0,t=0,n=0)=>({x:e,y:t,z:n}),r=(e,t,r=1)=>n(e.x+r*t.x,e.y+r*t.y,e.z+r*t.z),i=(e,t)=>r(e,t,-1),a=e=>Math.sqrt(e.x*e.x+e.y*e.y+e.z*e.z),o=(e,t)=>a(i(e,t)),s=(e,t,n)=>r(e,i(t,e),n),c=e=>r(n(),e,1/(a(e)||1)),l=e=>Math.min(1,Math.max(0,e)),u=e=>c(n(e.normal(),e.normal(),e.normal()));function d(e,t){let n=u(t);return c(r(n,e,-(n.x*e.x+n.y*e.y+n.z*e.z)))}var f=function(e){return e[e.D1=0]=`D1`,e[e.D2=1]=`D2`,e[e.ChAT=2]=`ChAT`,e[e.PV=3]=`PV`,e[e.DA=4]=`DA`,e[e.PSD=5]=`PSD`,e[e.Protein=6]=`Protein`,e[e.Contact=7]=`Contact`,e[e.Plastic=8]=`Plastic`,e[e.SST=9]=`SST`,e}({}),p=function(e){return e[e.Shaft=0]=`Shaft`,e[e.Spine=1]=`Spine`,e[e.Head=2]=`Head`,e[e.Axon=3]=`Axon`,e[e.Bead=4]=`Bead`,e[e.Vesicle=5]=`Vesicle`,e}({});function m(e,t,n,r,i,a,s,c,l=0,u=0,d=0){e.push(t.x,t.y,t.z,r,n.x,n.y,n.z,i,a,s,c,l,u,d,(l===0||l===3)&&c>0?o(t,n):0,0)}function h(e,t,n,r,i,a,o=4,s=0,c=0){m(e,t,t,n,n,r,i,a,o,s,c)}var g=class{pos;label;seed;radius;branches=[];rods=[];target;trailing;distal;moving=!1;body;gain=1;movable=!1;constructor(e,t,n,r){this.pos=e,this.label=t,this.seed=n,this.radius=r,this.target=this.trailing=this.distal=e}plasticSites(){if(this.label>=2)return;let e=t(this.seed*277+91);for(let t of this.branches)if(!t.axon)for(let n=1;n<t.nodes.length;n++){let i=t.nodes[n];if(i.s<30||!e.chance(.2))continue;let a=s(t.nodes[n-1].p,i.p,e()),o=r(a,c(r(d(i.dir,e),i.dir,e.range(-.65,.65))),i.rad+e.range(1.37,4.53)),l=e.range(.28,.69),u=.16+e()**1.4*2.83,f=e.chance(.75)?8:6;m(this.rods,a,o,.16,.12,f,.84,i.s,1,0,u),m(this.rods,a,o,l,l,f,1.31,i.s,2,0,u)}}world(e){let t=l((e.s-6)/134);return r(e.p,s(s(this.pos,this.trailing,t),s(this.trailing,this.distal,t),t))}carry(e){if(!this.moving)return;let t=(t,n,r)=>s(t,n,Math.min(1-Math.exp(-e/r),e*440/(o(t,n)||1)));this.pos=t(this.pos,this.target,.084),this.trailing=t(this.trailing,this.pos,.081),this.distal=t(this.distal,this.trailing,.147),o(this.distal,this.target)+o(this.pos,this.target)+o(this.trailing,this.target)<.018&&(this.pos=this.trailing=this.distal=this.target,this.moving=!1)}};function _(e,t,i){let a=[];for(let o=0;o<e*t/1480;o++){let o=n(i.range(-80,e+80),i.range(-80,t+80),i.range(-145,145)),s=u(i);for(let e=0;e<97;e++){s=c(r(s,u(i),.48));let e=r(o,s,i.range(3,5));m(a,o,e,.17,.17,4,i.range(.14,.44),0,3),i.chance(.43)&&h(a,e,i.range(.22,.51),4,i.range(.126,.306),0,3),o=e}}return a}var v=e=>new URL(e,import.meta.url).href,y=e.soma_node;function b(e,t,n,r,i,a){let o=new Uint16Array(e,t+r[0],n),s=new Int8Array(e,t+i[0],3*n),c=a?new Uint8Array(e,t+a[0],n):void 0,l={n,parent:new Int32Array(n),pos:new Float32Array(3*n),rad:new Float32Array(n),s:new Float32Array(n)};for(let e=0;e<n;e++){let t=o[e]?e-o[e]:-1;l.parent[e]=t;let n=s[3*e]/8,r=s[3*e+1]/8,i=s[3*e+2]/8;t<0?(l.pos.set([n,r,i],3*e),l.s[e]=Math.hypot(n,r,i)):(l.pos[3*e]=l.pos[3*t]+n,l.pos[3*e+1]=l.pos[3*t+1]+r,l.pos[3*e+2]=l.pos[3*t+2]+i,l.s[e]=l.s[t]+Math.hypot(n,r,i)),c&&(l.rad[e]=c[e]/64)}return l}function x(e,t,n,r,i){let a=new DataView(e,t+n[0],4*r),o=i?new Uint16Array(e,t+i[0],r):void 0,s=[];for(let e=0;e<r;e++)s.push({node:a.getUint16(4*e,!0),type:a.getUint8(4*e+2),partner:a.getUint8(4*e+3),mate:o?o[e]:0});return s}function S(e){let t=new DataView(e,0,8);if(String.fromCharCode(...new Uint8Array(e,0,4))!==`SNC1`)throw Error(`Not a circuit file`);let r=t.getUint32(4,!0),i=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,r))),a=8+r;return{templates:i.templates.map(t=>({...b(e,a,t.n,t.parent,t.delta,t.rad),soma:t.soma})),cells:i.cells.map((t,r)=>({index:r,type:t.type,template:t.template,pos:n(t.pos[0],t.pos[1],t.pos[2]),quat:t.quat,axon:b(e,a,t.axon_n,t.axon[0],t.axon[1]),inputs:x(e,a,t.inputs,t.n_in),outputs:x(e,a,t.outputs,t.n_out,t.mates)})),report:i.report}}async function C(){let e=await fetch(v(`circuit.bin`));if(!e.ok||!e.body)throw Error(`Circuit unavailable: `+e.status);let t=new Uint8Array(await e.arrayBuffer());return S(t[0]===31&&t[1]===139?await new Response(new Blob([t]).stream().pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer():t.buffer)}function w(e){let[t,n,r,i]=e;return[1-2*(r*r+i*i),2*(n*r-i*t),2*(n*i+r*t),2*(n*r+i*t),1-2*(n*n+i*i),2*(r*i-n*t),2*(n*i-r*t),2*(r*i+n*t),1-2*(n*n+r*r)]}var T=1600,E=1e3,D=T/377,ee=()=>(document.documentElement.dataset.theme??(matchMedia(`(prefers-color-scheme: dark)`).matches?`dark`:`light`))===`dark`;function O(e){let t=new Image;t.alt=``,t.style.cssText=`position:absolute;inset:0;width:100%;height:100%;object-fit:cover`,t.onerror=()=>t.remove(),e.prepend(t);let n=()=>{let{width:n,height:r,x:i,y:a}=e.getBoundingClientRect(),o=document.querySelector(`.about`)?.getBoundingClientRect();t.src=v(`still-${ee()?`dark`:`light`}.webp`),t.style.maskImage=o?`radial-gradient(${o.width*.8}px ${o.height*.85}px at ${o.x-i+o.width/2}px ${o.y-a+o.height/2}px, rgb(0 0 0 / .15) 55%, #000)`:`linear-gradient(90deg, transparent 40%, #000 80%)`,document.querySelector(`.scalebar`)?.style.setProperty(`--bar`,25*D*Math.max(n/T,r/E)+`px`)};new ResizeObserver(n).observe(e),document.addEventListener(`nb-theme`,n),e.classList.add(`is-ready`,`is-still`)}function k(e,t,n,r,i){let a=document.createElement(`label`);a.className=`fine-focus`,a.innerHTML=`<span>Focus</span><input type="range" min="-145" max="135" value="0" aria-label="Focal depth"><output>0 µm</output>`;let o=a.querySelector(`input`),s=a.querySelector(`output`);e.parentElement.append(a);let c=()=>{let e=n.depth=o.valueAsNumber;s.textContent=(e>0?`+`:``)+e+` µm`,o.setAttribute(`aria-valuetext`,e+` micrometres`),i()},l=r=>{n.exploring=r,document.documentElement.classList.toggle(`exploring`,r),t.inert=r,e.title=r?`Return to profile`:`Explore tissue`,e.setAttribute(`aria-pressed`,String(r)),e.setAttribute(`aria-label`,`25 micrometres · `+e.title),r||(o.value=`0`),c()};l(!1),o.oninput=c;let u=()=>{r()||(l(!n.exploring),(n.exploring?o:e).focus({preventScroll:!0}))},d=0,f=0;return e.addEventListener(`click`,e=>{if(e.detail===0)return u();clearTimeout(d),f++,d=window.setTimeout(()=>{f===1&&u(),f=0},420)}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&n.exploring&&u()}),()=>l(!1)}function A(e,t){let n=Math.imul(e|0,0x9e3779b1)^Math.imul((t|0)+0x632be5ab,0x85ebca6b);return n^=n>>>15,n=Math.imul(n,739982445),n^=n>>>12,n=Math.imul(n,695872825),n^=n>>>15,(n>>>0)/4294967296}function j(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i,s=a*a*(3-2*a),c=o*o*(3-2*o),l=(e,t)=>A(e*7919+t,n),u=l(r,i)*(1-s)+l(r+1,i)*s,d=l(r,i+1)*(1-s)+l(r+1,i+1)*s;return(u*(1-c)+d*c)*2-1}var{sin:M,cos:N,abs:P}=Math,F=e=>l(e)**2*(3-2*l(e)),I=[-9,1.1,9.8];function L(e,t,n){let r=e*e+.78*t*t;return-.14*e+.57*M(.21*e+.09*t)+.42*M(.24*t+.4)+n*(1.48+.0038*r+.021*Math.max(0,Math.sqrt(r)-14)**2)}var R=class{link;static=[];rng;packets=[];pre;post;constructor(e){this.link=e;let i=this.rng=t(e.a.seed*311+e.b.seed*7+e.seed);this.pre=e.a.label,this.post=e.b.label;let a=this.static;for(let e of[-1,1]){let t=e===-1?this.pre:this.post;for(let o=0;o<11200;o++){let s=i.range(-43,43),c=i.range(-19,19),l=L(s,c,e);if(e===-1&&P(c)<2.4&&I.some(e=>P(e-s)<2.2))continue;let u=n(s,l+i.normal()*.158,c),d=.41+.43*j(s*.35,c*.3,t+3)+.3*i();h(a,u,i.range(.12,.32),t,d,0),o%3==0&&m(a,u,r(u,n(i.normal()*.11,.47*e,i.normal()*.11)),.1,.085,t,.39,0),o%14==0&&h(a,u,i.range(.16,.4),f.Protein,.74,0),e===1&&s*s+c*c<256&&o%3==0&&h(a,n(s,l+i.range(.65,2.33),c),i.range(.13,.38),i.chance(.74)?t:f.PSD,i.range(.37,.98),0)}for(let r=0;r<7100;r++){let r=i.range(-55,55),o=i.range(-22,22),s=L(r,o,e)+e*i.range(.5,50),c=j(r*.21,s*.13,t);h(a,n(r,s,o),i.range(.12,.72),t,Math.max(.05,i.range(.09,.26)+c*.14),0)}for(let o=0;o<(e===1?85:36);o++){let o=i.range(-36,36),s=i.range(-15,15),c=n(o,L(o,s,e)+e*i.range(1,9),s),l=i.range(-.31,.31);for(let o=0;o<80;o++){l=.91*l+i.normal()*.113;let o=r(c,n(l-.12,.49*e,i.normal()*.3));m(a,c,o,.074,.08,t,i.range(.21,.47),0),c=o,i.chance(.18)&&h(a,c,.16,f.Protein,.44,0)}}}let s=[];for(let e=0;e<700;e++){let e=i.range(-36,36),t=i.range(-12,12),r=n(e,L(e,t,-1)-i.range(2.6,27),t);I.some(e=>o(r,n(e,L(e,0,-1)-4,0))<5)||s.some(e=>o(r,e)<4.65)||(s.push(r),this.vesicle(a,r,i.range(1.68,2.45),i.range(.5,.99)))}for(let e=0;e<65;e++){let e=i.range(-15,15),t=i.range(-5,5),o=n(e,L(e,t,1),t);for(let e of[-1,1]){let t=r(o,n(.12*e,.42)),s=r(o,n(.25*e,-.58));m(a,t,s,.11,.16,f.Protein,i.range(.57,.98),0),h(a,s,.19,f.PSD,.87,0)}}for(let e of I){let t=[];for(let a=0;a<71;a++){let a=r(n(e,L(e,0,-1),0),u(i),.21*i()),o=e+i.normal()*3,s=i.normal()*1.72;t.push({p:a,to:n(o,L(o,s,1)-.42,s),start:i.range(0,.37),speed:i.range(.71,1.75),seed:i()*13})}this.packets.push(t)}}vesicle(e,t,n,i){let a=this.rng;h(e,t,n,this.pre,.18*i,0,p.Vesicle);for(let o=0;o<39;o++){let s=u(a);h(e,r(t,s,n),a.range(.09,.23),o%9==1?f.Protein:this.pre,i*a.range(.46,.98),0),o%2==0&&h(e,r(t,s,n*a()*.77),.102,f.PSD,.49*i,0)}}draw(e,t){for(let i=0;i<I.length;i++){let a=I[i],o=L(a,0,-1),c=t-i*.73,u=F((c-.1)/.81),d=F((c-.96)/.34),p=F((c-1.29)/1.16),g=2.04,_=n(a,o-g-2.92*(1-u),0);for(let t=-2;t<=2;t++){let r=t*.81,i=Math.sqrt(g*g-r*r),o=Math.PI-Math.asin(.79*d*i/g),c;for(let l=0;l<=52;l++){let u=(l/26-1)*o,d=s(n(_.x+M(u)*i,_.y-N(u)*i,r),n(a+(l/26-1)*2.25,L(a+(l/26-1)*2.25,r,-1),r),p);if(c){let n=.74+.23*M(l*13+t*41)+.07*N(l*3+t);m(e,c,d,.132,.14,this.pre,(.98-.09*P(t))*n,0),l%4==0&&h(e,d,.164,l%13==0?f.Protein:this.pre,n,0)}c=d}for(let c of[-1,1]){let l=a+c*2.33,u=a+c*d*i*.79,f=n(l,L(l,r,-1),r),h=n(u,L(u,r,-1)-d*(1-p)*.72,r),g=f;for(let n=1;n<=8;n++){let r=s(f,h,n/8);r.y+=.093*M(n*23+t*7)*M(Math.PI*n/8),m(e,g,r,.146,.14,this.pre,.61+.23*N(n*3+t),0),g=r}d>0&&p<1&&m(e,h,n(u,_.y-Math.cos(o)*i,r),.14,.14,this.pre,1-p,0)}}for(let t of this.packets[i]){let i=l((c-1.07-t.start)*t.speed),a=r(_,n(M(7*t.seed+c)*1.23,N(t.seed*31+c)*1.15,M(t.seed*11))),o=i<.22?s(a,t.p,F(i/.22)):s(t.p,t.to,F((i-.22)/.78)),u=.33*Math.sin(Math.PI*i);o.x+=u*M(c*15+t.seed),o.y+=u*N(c*17+t.seed*3);let p=(.77+.52*d)*(1-F((c-2.02-t.start)/.81));p>0&&h(e,o,.104+.023*i,f.Contact,p,0)}let v=F((c-1.36)/.56)*(1-F((c-2.14)/1.2));if(v>0)for(let t=0;t<38;t++){let r=a+4.1*M(t*13.23),i=2*M(t*19);h(e,n(r,L(r,i,1)+.5+Math.abs(M(t*3.78))*1.1,i),.24,f.Contact,v,0)}}}},te=class{host;scope;tissue;wake;dialog=document.createElement(`dialog`);replay;marker;entering=!1;released=!1;clock=0;aim=n();constructor(e,t,r,i){this.host=e,this.scope=t,this.tissue=r,this.wake=i;let{dialog:a}=this;a.className=`objective`,a.setAttribute(`aria-label`,`Synaptic cleft`),a.innerHTML=`<div><span>Synaptic cleft</span><button type="button" autofocus aria-label="Return to tissue">×</button></div>
    <div><span class="nano-scale"><i></i>50 nm</span><button type="button" class="replay">Replay release</button></div>`,this.replay=a.querySelector(`.replay`),document.body.append(a);let o=()=>{this.entering=!1,i()};a.querySelector(`button`).onclick=o,a.oncancel=e=>{e.preventDefault(),o()},a.onpointermove=t=>{t.pointerType===`mouse`&&(this.aim=n((t.clientX/e.clientWidth-.5)*.44,(t.clientY/e.clientHeight-.5)*.44),i())};let s=-1/0;a.onpointerup=e=>{if(e.target.closest(`button`))return;let n=performance.now(),a=n-s<450&&t.cleft;s=a?-1/0:n,a&&(r().net.fire(a.link.a),this.released=!0,t.release=-.16,i())},this.replay.onclick=()=>{t.release=0,i(!0)}}open(e){let{scope:t,dialog:n}=this;!t.cleft&&e.syn&&(n.style.setProperty(`--nm`,t.open(new R(e))+`px`),this.entering=!0,this.clock=0,this.released=Number.isFinite(this.tissue().net.lastRelease(e.syn)),document.body.classList.add(`close-focus`),n.showModal(),this.wake())}close(){document.body.classList.remove(`close-focus`),this.scope.close(),this.scope.tilt=this.aim=n(),this.clock=0,this.dialog.close()}reset(){this.close(),this.mark(void 0)}get busy(){return!!this.scope.cleft&&(!this.entering||this.clock<1||this.released&&this.scope.release<5.2)}get tilting(){return o(this.aim,this.scope.tilt)>.001}step(e){let{scope:t,replay:n,released:r}=this;if(!t.cleft)return;t.tilt=s(t.tilt,this.aim,1-Math.exp(-e*3.5));let i=this.clock=Math.min(1,Math.max(0,this.clock+(this.entering?1:-1)*e*.95));t.zoom=i*i*(3-2*i),!this.entering&&i<.42&&document.body.classList.remove(`close-focus`),!this.entering&&!i&&this.close(),r&&i===1&&(t.release=Math.min(6,t.release+e));let a=r?`Replay release`:matchMedia(`(pointer:coarse)`).matches?`Double-tap tissue to fire`:`Double-click tissue to fire`;n.textContent!==a&&(n.textContent=a),n.disabled=!r}point(e){let{scope:t}=this,{links:n,net:r,all:i}=this.tissue(),a,o=-1/0;for(let s of n){if(!s.syn)continue;let n=r.lastRelease(s.syn),c=t.project(s.joint),l=Math.abs(c.z-t.plane);if(s.reach===void 0&&r.time-n>9||l>1.55*t.depth||!e(c))continue;let u=i.some(e=>{let n=t.project(e.pos);return Math.abs(n.z-t.plane)<=1.35*t.depth&&Math.hypot(n.x-c.x,n.y-c.y)<36}),d=(s.reach===void 0?0:1)+Math.exp((Math.max(s.syn.born,n)-r.time)/8)-.001*l;u||d<=o||(o=d,a=s)}this.mark(t.cleft?.link??a)}mark(e){if(this.marker?.link!==e&&(this.marker?.button.remove(),this.marker=void 0),!e)return;if(!this.marker){let t=document.createElement(`button`);t.className=`junction`,t.type=`button`,t.setAttribute(`aria-label`,`Magnify this synapse`),t.onclick=()=>this.open(e),this.host.insertAdjacentElement(`afterend`,t),this.marker={link:e,button:t}}let t=this.scope.project(e.joint);this.marker.button.style.transform=`translate(${t.x}px,${t.y}px) translate(-50%,-50%)`}},ne=`// The synapse close-up: its own sharp, near-isotropic rendering, tilted by the pointer.
layout(location=0) in vec4 a;
layout(location=1) in vec4 b;
layout(location=2) in vec4 detail; // label, power, -, kind
uniform vec2 size, tilt;
uniform float nanoScale, zoom, transmission;
uniform vec4 dyes[10];
flat out vec4 line, profile, colour;
void main(){
  float dz=abs(.5*(a.z+b.z)), k=nanoScale*exp(-2.35*(1.-zoom));
  vec2 A=.5*size+k*(a.xy+tilt*a.z*2.4), B=.5*size+k*(b.xy+tilt*b.z*2.4);
  float blur=min((.028+.012*dz*dz)*k,10.), sigma=sqrt(.225+blur*blur);
  float R=max(a.w,b.w)*k+sigma*2.65+1.;
  vec2 dir=B-A;dir=dot(dir,dir)<.0001?vec2(1,0):normalize(dir);
  vec2 uv=corners[gl_VertexID];
  vec2 at=mix(A,B,uv.x)+R*((uv.x*2.-1.)*dir+uv.y*vec2(dir.y,-dir.x));
  gl_Position=vec4(at/size*2.-1.,0,1);
  line=vec4(A,B);
  profile=vec4(a.w*k,b.w*k,sigma,detail.w);
  colour=transmission/(1.+dz*dz*.049)*dyes[int(detail.x)]*detail.y;
}
`,re=`flat in vec4 line, profile, colour;
out vec4 result;
void main(){
  vec2 d=gl_FragCoord.xy-line.xy, axis=line.zw-line.xy;
  float along=clamp(dot(d,axis)/max(.001,dot(axis,axis)),0.,1.);
  float r=mix(profile.x,profile.y,along), sd=profile.z, h=length(d-axis*along);
  float power=min(1.,r/sqrt(r*r*.49+sd*sd)), x=max(0.,h-r*.46)/(sd+r*.31);
  float psf=exp(-.5*x*x);
  // A vesicle is a shell.
  if(profile.w==5.)psf+=3.5*exp(-.5*pow(abs(h-r)/(sd+r*.045),2.));
  result=colour*psf*pow(power,.86);
}
`,z=`#version 300 es
precision highp float;
precision highp int;
// Put before every shader.
const vec2 corners[4]=vec2[](vec2(0,-1),vec2(0,1),vec2(1,-1),vec2(1,1));
// Standard normal CDF (logistic fit, |error| < 2e-4).
float Phi(float x){return 1./(1.+exp(-1.5976*x-.07056*x*x*x));}
// Hashes, and smooth noise, in [0,1).
float hash(vec2 p){vec3 h=fract(p.xyx*vec3(.1031,.11369,.13787));h+=dot(h,h.yzx+19.19);return fract((h.x+h.y)*h.z);}
float hash(vec3 p){p=fract(p*vec3(.1031,.1137,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}
// Signed distance to a box given as centre and half size.
float outside(vec2 p,vec4 box){vec2 d=abs(p-box.xy)-box.zw;return length(max(d,0.))+min(max(d.x,d.y),0.);}
// Cubic B-spline from four bilinear taps. \`at\` is in texels; taps stay inside lo..hi.
vec4 cubic(sampler2D t,vec2 at,vec2 lo,vec2 hi,vec2 full,float lod){
  vec2 x=at-.5,i=floor(x),f=x-i;
  vec2 g=f*f*f/6.,e=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f*f+3.*f*f*f)/6.,w2=1.-g-e-w1;
  vec2 a=e+w1,b=w2+g;
  vec2 p=clamp(i-.5+w1/a,lo+.5,hi-.5)/full,q=clamp(i+1.5+g/b,lo+.5,hi-.5)/full;
  return a.y*(a.x*textureLod(t,p,lod)+b.x*textureLod(t,vec2(q.x,p.y),lod))
    +b.y*(a.x*textureLod(t,vec2(p.x,q.y),lod)+b.x*textureLod(t,q,lod));
}
vec4 cubic(sampler2D t,vec2 uv,float lod){vec2 n=vec2(textureSize(t,int(lod)));return cubic(t,uv*n,vec2(0),n,n,lod);}
// How strongly a depth dz (um) from the focal plane is lit or weighed, and its blur sigma (um); s0 is the blur in
// focus, \`dip\` how much further away the tissue has sunk. Fluorescence: \`sheet\` is the light sheet's sigma, the fraction it fails to section, the depth of focus and
// the blur gained per um beyond it. Golgi: one Gaussian window, \`golgi\` um deep.
uniform float golgi;
vec2 optics(float dz,float dip,vec4 sheet,float s0){
  if(golgi>0.){float h=dz/golgi;return vec2(exp(-.5*h*h),s0+.18*h*h);}
  dz=sqrt(dz*dz+dip*dip);
  float d=sheet.w*max(0.,dz-sheet.z*(1.-exp(-dz/sheet.z)));
  return vec2(mix(exp(-.5*dz*dz/(sheet.x*sheet.x)),1.,sheet.y/(1.+dz*dz/3600.)),sqrt(s0*s0+d*d));
}
// Light theme: how much of the stain shows at a place on the page, less behind its text, navigation and footer.
// Something \`far\` pixels across is judged by its side farthest from them.
float besideText(vec2 xy,float far,vec2 page,vec4 text,float compact,float inspect,float zoom){
  float blank=smoothstep(-32.,mix(88.,131.,smoothstep(930.,1290.,page.x)),outside(xy,text)+far);
  float nav=smoothstep(34.,mix(122.,95.,compact),xy.y+far), foot=smoothstep(17.,90.,page.y-xy.y+far);
  return mix(mix(.126+.874*blank,1.,inspect)*(.12+.88*nav)*(.34+.66*foot),1.,smoothstep(0.,.6,zoom));
}
`,B=`out vec2 uv;
void main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(2.*uv-1.,0,1);}`;function V(e,t,n){let r=e.createProgram(),i=[t,n].map((t,n)=>{let i=e.createShader(n?e.FRAGMENT_SHADER:e.VERTEX_SHADER);return e.shaderSource(i,z+t),e.compileShader(i),e.attachShader(r,i),i});if(e.linkProgram(r),!e.getProgramParameter(r,e.LINK_STATUS))throw Error(i.map(t=>e.getShaderInfoLog(t)).join(` `)+e.getProgramInfoLog(r));for(let t of i)e.deleteShader(t);let a={[e.FLOAT]:`uniform1fv`,[e.FLOAT_VEC2]:`uniform2fv`,[e.FLOAT_VEC3]:`uniform3fv`,[e.FLOAT_VEC4]:`uniform4fv`,[e.INT]:`uniform1iv`,[e.BOOL]:`uniform1iv`,[e.SAMPLER_2D]:`uniform1iv`},o={};for(let t=0;t<e.getProgramParameter(r,e.ACTIVE_UNIFORMS);t++){let{name:n,type:i}=e.getActiveUniform(r,t),s=e.getUniformLocation(r,n);o[n.replace(`[0]`,``)]=t=>typeof t==`object`?i===e.FLOAT_MAT3?e.uniformMatrix3fv(s,!1,t):e[a[i]](s,t):i===e.FLOAT?e.uniform1f(s,+t):e.uniform1i(s,+t)}return t=>{e.useProgram(r);for(let e in t)o[e]?.(t[e])}}function H(e,t,n){let r={vao:e.createVertexArray(),buffer:e.createBuffer(),width:n,n:0};e.bindVertexArray(r.vao),e.bindBuffer(e.ARRAY_BUFFER,r.buffer);for(let t=0;t<n/4;t++)e.enableVertexAttribArray(t),e.vertexAttribPointer(t,4,e.FLOAT,!1,n*4,t*16),e.vertexAttribDivisor(t,1);return e.bindVertexArray(null),U(e,r,t,!1),r}function U(e,t,n,r=!0){t.n=n.length/t.width,e.bindBuffer(e.ARRAY_BUFFER,t.buffer),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),r?e.DYNAMIC_DRAW:e.STATIC_DRAW)}function W(e,t){t.n&&(e.bindVertexArray(t.vao),e.drawArraysInstanced(e.TRIANGLE_STRIP,0,4,t.n))}function G(e,t){e.deleteBuffer(t.buffer),e.deleteVertexArray(t.vao)}var ie=class{gl;float;all=new Map;constructor(e){this.gl=e,this.float=!!(e.getExtension(`EXT_color_buffer_float`)||e.getExtension(`EXT_color_buffer_half_float`)),this.float&&(this.get(`test`,4,4),this.float=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,this.free(`test`))}get(e,t,n,r=!1){let i=this.gl,a=this.all.get(e);if(a?.w===t&&a.h===n)return a;this.free(e);let o={tex:i.createTexture(),fbo:i.createFramebuffer(),w:t,h:n};return i.bindTexture(i.TEXTURE_2D,o.tex),i.texStorage2D(i.TEXTURE_2D,r?Math.floor(Math.log2(Math.max(t,n)))+1:1,this.float?i.RGBA16F:i.RGBA8,t,n),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,r?i.LINEAR_MIPMAP_LINEAR:i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.bindFramebuffer(i.FRAMEBUFFER,o.fbo),i.framebufferTexture2D(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,o.tex,0),this.all.set(e,o),o}free(e){let t=this.all.get(e);t&&(this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fbo),this.all.delete(e))}clear(){for(let e of[...this.all.keys()])this.free(e)}into(e){let{gl:t}=this,{width:n,height:r}=t.canvas;t.bindFramebuffer(t.FRAMEBUFFER,e?.fbo??null),t.viewport(0,0,e?.w??n,e?.h??r),e&&t.clear(t.COLOR_BUFFER_BIT)}bind(...e){let t=this.gl;e.forEach((e,n)=>{t.activeTexture(t.TEXTURE0+n),t.bindTexture(t.TEXTURE_2D,e.tex)}),t.activeTexture(t.TEXTURE0)}},K=`// One rod of a cell: a length of dendrite or axon, a spine, a bouton or a synaptic tag, posed, blurred by its
// depth and lit. Its light is conserved: away from the focal plane the same amount lands on a wider spot.
layout(location=0) in vec4 a; // end, radius
layout(location=1) in vec4 b;
layout(location=2) in vec4 detail; // label, power, path distance at b, kind
layout(location=3) in vec4 clock; // phase, life, length (0 unless it is a cable), how far bodies hide each end
uniform vec2 origin, lag, tail; // where the soma is, and where 73 and 140 um out are while it is carried
uniform float z, time, dose;
uniform highp vec2 seam; // path distances over which a cell's body hands over to its cables
uniform vec4 sheet;
uniform float density[5], emission[10], limit; // label by kind; wavelength; in-focus blur at 520 nm
flat out vec4 line, profile, bounds;
flat out vec4 colour;
flat out vec4 ends; // blur and light at each end
flat out vec4 path; // path distance at each end, true over drawn length, phase
flat out ivec2 what; // 0 cable, 1 bead, 2 tag; axon
const int SPINE=1, HEAD=2, AXON=3;
// Each point follows by its own cable distance, so shared forks stay welded.
vec2 carried(float s){
  float t=clamp((s-6.)/134.,0.,1.);
  return mix(mix(origin,lag,t),mix(lag,tail,t),t);
}
void main(){
  float s=detail.z, phase=clock.x, life=clock.y, s0=limit*emission[int(detail.x)]/520.;
  int label=int(detail.x), kind=int(detail.w);
  bool cable=clock.z>0., tag=label==5||label==7, spine=kind==SPINE||kind==HEAD, bead=kind==HEAD||a.xyz==b.xyz;
  hide();
  // Inside the seam this length belongs to the body.
  if(cable&&s<=seam.x)return;
  float growth=1.;
  if(life<0.)growth=smoothstep(.02,.24,abs(fract(phase+time*(.004-.009*life))-.5));
  if(life>0.)growth=smoothstep(max(.01,life-.5),life+.12,dose*1.15);
  if(growth<.01)return;
  float k=scale*magnified(), swell=spine?1.+.115*dose:1.;
  vec3 p=a.xyz, q=mix(p,b.xyz,growth);
  if(spine)q=p+(q-p)*(1.+.12*dose);
  if(kind==HEAD)p=q;
  vec2 A=(p.xy+carried(s-clock.z))*scale, B=(q.xy+carried(s))*scale;
  float dip=dipAt(.5*(A+B)), dz=.5*(p.z+q.z)+z-focus;
  vec2 middle=optics(dz,dip,sheet,s0), first=optics(p.z+z-focus,dip,sheet,s0), second=optics(q.z+z-focus,dip,sheet,s0);
  float weight=middle.x, sigma=middle.y, r=max(a.w,b.w);
  // Too faint to register once spread out.
  if(golgi>0.?weight<.034:weight*r*r/(sigma+r)<(tag?.012:.0011)||(tag&&abs(dz)>14.))return;
  // A blurred spine is only counted, not seen: draw a quarter of them four times as bright.
  if(spine&&sigma>1.1&&golgi==0.){
    if(fract(phase*61.7)>.25)return;
    weight*=4.;
  }
  int level=levelFor(sigma*k);
  if((level>0)!=atlas)return;
  bounds=tileBounds(level);
  A=inTile(zoomed(A),level);
  B=inTile(zoomed(B),level);
  k*=exp2(-float(level));
  vec2 dir=B-A, seen=golgi>0.?vec2(1):1.-vec2(floor(clock.w)/250.,fract(clock.w)/.99);
  float drawn=length(dir), whole=length(vec3(dir,(q.z-p.z)*k)), least=cable&&golgi==0.?.5:.002;
  dir=drawn<.01?vec2(1,0):dir/drawn;
  // Seen end-on a process is all depth: keep a sliver of length for its light to stand on.
  if(!bead&&drawn<least){vec2 m=.5*(A+B);A=m-.5*least*dir;B=m+.5*least*dir;drawn=least;}
  profile=vec4(vec2(a.w,b.w)*k*swell,sigma*k,k);
  line=vec4(A,B);
  vec2 uv=corners[gl_VertexID];
  float reach=1.25*max(profile.x,profile.y)+2.8*max(max(first.y,second.y)*k,.6)+.5;
  vec2 at=mix(A,B,uv.x)+reach*((uv.x*2.-1.)*dir+uv.y*vec2(dir.y,-dir.x));
  gl_Position=vec4(at/canvas*2.-1.,0,1);
  // Along a cable light and blur change with depth, and one turning toward the eye puts more dye in each pixel's column.
  ends=vec4(first.y*k,second.y*k,cable?vec2(first.x,second.x)/weight*seen:seen);
  if(bead)weight*=seen.y;
  path=vec4(s-clock.z,s,cable?whole/(drawn+(whole-drawn)/2.2):1.,phase);
  what=ivec2(tag?2:bead?1:0,kind==AXON);
  // New spines carry the tag of plasticity, and dosed dendrites take up some of it.
  vec4 dye=stain[label];
  if(life>0.)dye=mix(dye,stain[8],.56);
  if(kind==0&&s>14.)dye=mix(dye,stain[8],.12*dose*smoothstep(14.,40.,s));
  colour=weight*transmission*(tag?1.:density[kind])*dye*(detail.y+.17*hover+flash(s,label));
}
`,q=`// Micrometres of label in this pixel's column, seen through the blur.
flat in vec4 line, profile, bounds;
flat in vec4 colour;
flat in vec4 ends, path;
flat in ivec2 what;
uniform highp vec2 seam;
out vec4 result;
void main(){
  vec2 P=gl_FragCoord.xy, d=P-line.xy;
  if(any(lessThan(P,bounds.xy))||any(greaterThan(P,bounds.zw)))discard;
  float k=profile.w, sigma=profile.z, value;
  if(what.x>0){
    vec2 e=P-line.zw;
    float r=max(profile.x,profile.y), rho2=dot(e,e);
    if(what.x==2){
      // A synaptic tag cluster is below the resolution: its image is the point-spread function.
      float s2=max(sigma*sigma+.25*r*r,.32);
      value=.5*k*r*r*exp(-.5*rho2/s2)/(2.*s2);
    }else if(golgi>0.){
      // A solid bead of deposit: a dome with a flat core and a soft shoulder, holding a sphere's volume.
      float core=.5*r, s2=max(sigma*sigma+.09*r*r,.32), x=max(0.,sqrt(rho2)-core);
      value=4./3.*r*r*r*exp(-.5*x*x/s2)/(core*core+2.*s2+2.5066283*core*sqrt(s2));
    }else{
      // Bouton or spine head: a sphere's volume under the blur.
      float s2=max(sigma*sigma+.2*r*r,.32);
      value=.667*r*r*r/s2*exp(-.5*rho2/s2);
    }
    result=colour*value/k;
    return;
  }
  // A cylinder: across it a chord through its thickness, along it an erf, so collinear lengths sum to a seamless line.
  vec2 axis=line.zw-line.xy;
  float len=length(axis), along=dot(d,axis)/len, side=(d.x*axis.y-d.y*axis.x)/len, across=abs(side);
  float t=clamp(along/len,0.,1.), r=mix(profile.x,profile.y,t), s=mix(path.x,path.y,t);
  sigma=mix(ends.x,ends.y,t);
  if(golgi>0.){
    float core=.42*r, w=sqrt(max(sigma*sigma+.0784*r*r,.32)), x=max(0.,across-core)/w;
    value=3.14159265*r*r*exp(-.5*x*x)/(2.*core+2.5066283*w)*(Phi(along/w)-Phi((along-len)/w));
  }else{
    // Calibre and dye are never even along a process; thin ones vary most. The pattern belongs to the
    // fibre, by path distance, and goes when the blur is wider than it is.
    float u=sigma/k, phase=path.w, fine=mix(.45,1.,smoothstep(1.4,.35,r/k));
    float near=1./(1.+1.4*u*u), slow=1./(1.+.12*u*u);
    r*=1.+fine*(.5*near*(noise(vec2(s*.95,phase))-.5)+.42*slow*(noise(vec2(s*.21,phase+40.))-.5));
    // The ends are softened by the radius too, which keeps thick bends from showing their joints.
    float w=sqrt(sigma*sigma+.08), end=sqrt(w*w+.2*r*r);
    // Sharp it is the chord; blurred, a normal curve of the same light and width.
    float soft=.5*w, h=(r-across)/w, g=w*w+.25*r*r;
    float chord=2.*sqrt(max(0.,r*r-across*across)+.5*r*soft)*Phi(h)*r/(r+.25*w);
    float broad=3.14159265*r*r/2.5066283/sqrt(g)*exp(-.5*across*across/g);
    float dye=.6*near*(noise(vec2(s*1.3,phase+.8*side/k))-.5)+.7*slow*(noise(vec2(s*.27,phase+90.))-.5);
    value=mix(chord,broad,smoothstep(.22,.6,w/r))*(Phi(along/end)-Phi((along-len)/end))
      *path.z*mix(ends.z,ends.w,t)*(1.+fine*(what.y>0?1.25:.75)*dye);
  }
  // Next to a cell the body's own volume draws this.
  result=colour*value/k*clamp((s-seam.x)/(seam.y-seam.x),0.,1.);
}
`,ae=`// One tile of a cell body's square: which cones can show in it, and between which depths.
const int MAX=40;
uniform vec4 from[MAX], to[MAX];
uniform vec3 home, radii;
uniform float reach, gain;
uniform vec4 sheet, section;
uniform float inspect;
uniform int count, grid, label;
flat out uvec2 near;
flat out vec4 span; // depth range, dip, whether the soma itself is here
flat out vec4 bounds, colour;
flat out vec2 shown; // light theme: marks the body, and how much of it the page's text leaves (see golgi.frag)
out vec2 um;
float spread(float z,float dip,vec4 o){return optics(z+home.z-focus,dip,o,golgi>0.?.165:.2236).y;}
void main(){
  hide();
  float dip=dipAt(home.xy*scale);
  float R=max(radii.x,max(radii.y,radii.z));
  float pad=2.8*max(spread(-R,dip,section),spread(R,dip,section))+.8;
  float widest=max(max(spread(-reach,dip,sheet),spread(reach,dip,sheet)),(R+pad-reach)/2.8);
  // The whole body goes where its sharpest part belongs.
  int level=levelFor(spread(clamp(focus-home.z,-R,R),dip,sheet)*scale*magnified());
  if((level>0)!=atlas)return;
  float side=2.*(reach+2.8*widest)/float(grid);
  vec2 cell=vec2(gl_InstanceID%grid,gl_InstanceID/grid), uv=corners[gl_VertexID]*vec2(1,.5)+vec2(0,.5);
  um=(cell+uv-.5*float(grid))*side;
  vec2 mid=(cell+.5-.5*float(grid))*side;
  float half_=.7072*side;
  near=uvec2(0);
  float lo=1e5, hi=-1e5, soma=0.;
  if(length(mid)<R+half_+pad){soma=1.;lo=-R-pad;hi=R+pad;}
  for(int i=0;i<count;i++){
    vec2 ab=to[i].xy-from[i].xy, pa=mid-from[i].xy;
    float h=clamp(dot(pa,ab)/max(dot(ab,ab),1e-4),0.,1.);
    float blur=2.8*max(spread(from[i].z,dip,sheet),spread(to[i].z,dip,sheet))+.6, r=max(from[i].w,to[i].w);
    if(length(pa-ab*h)>r+blur+half_)continue;
    if(i<32)near.x|=1u<<uint(i);else near.y|=1u<<uint(i-32);
    lo=min(lo,min(from[i].z,to[i].z)-r-blur);
    hi=max(hi,max(from[i].z,to[i].z)+r+blur);
  }
  if(hi<lo)return;
  span=vec4(lo,hi,dip,soma);
  bounds=tileBounds(level);
  gl_Position=vec4(inTile(zoomed((home.xy+um)*scale),level)/canvas*2.-1.,0,1);
  shown=golgi>0.?(1.-smoothstep(.1,.38,zoom))*vec2(1,besideText(home.xy*scale/ratio,1.3*R*scale/ratio,size/ratio,clearZone,compact,inspect,zoom)):vec2(0);
  colour=transmission*stain[label]*gain*(1.+.17*hover+flash(4.,label));
}
`,oe=`// Light through a solid cell body: walk down the pixel's line of sight and add up the dye. The body is
// a distance field, so blurring it by sigma turns its surface into the normal curve of distance/sigma,
// and sigma and the light sheet may differ at every depth: focus passes through the cell.
const int MAX=40;
uniform vec4 from[MAX], to[MAX];
uniform vec2 along[MAX]; // path distances of each cone's ends
uniform highp vec2 seam;
uniform vec3 home, radii, core, nucleus;
uniform mat3 turn;
uniform float focus, seed;
uniform vec2 shade;
uniform vec4 flats[5];
uniform vec4 sheet, section, dye; // dye: soma, stem, share missing from the nucleus, mottling
flat in uvec2 near;
flat in vec4 span, bounds, colour;
flat in vec2 shown;
in vec2 um;
out vec4 result;
float ellipsoid(vec3 q,vec3 r){float a=length(q/r),b=length(q/(r*r));return a<1e-3?-min(r.x,min(r.y,r.z)):a*(a-1.)/b;}
float cap(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
// Toward the light: the sheet comes in from the upper left, a little in front.
const vec3 LIT=vec3(-.62,-.68,-.39);
float ripple(vec3 p){return dot(sin(p),cos(p.yzx*1.31+1.7));}
float soma(vec3 p){
  float d=ellipsoid(p*turn,radii);
  for(int j=0;j<5;j++)d=cap(d,dot(p,flats[j].xyz)-flats[j].w,2.6);
  return d+.13*ripple(p*.55+seed);
}
// How full a place is once a body of local half-width r is blurred by s.
float fill(float d,float r,float s){
  float x=s/r;
  float sharp=Phi(-d/s);
  if(x<.4)return sharp;
  float g=s*s+.12*r*r, rho=max(0.,d+r);
  return mix(sharp,(1.-exp(-r*r/(2.*g)))*exp(-rho*rho/(2.*g)),smoothstep(.4,1.,x));
}
// Both in-focus blurs are the body's own, a touch wider than a cable's.
vec2 at(float z,vec4 o){return optics(z+home.z-focus,span.z,o,golgi>0.?.165:.2236);}
void main(){
  vec2 P=gl_FragCoord.xy;
  if(any(lessThan(P,bounds.xy))||any(greaterThan(P,bounds.zw)))discard;
  // \`whole\` is the part of \`total\` that counts as the cell body itself, less and less along a stem.
  float z=span.x, total=0., last=0., whole=0., before=0., stride=0., through=0.;
  float small=min(radii.x,min(radii.y,radii.z));
  for(int i=0;i<64;i++){
    vec3 p=vec3(um,z);
    // Light and blur at this depth, for the stems (as their cables have it) and for the body.
    vec2 thin=at(z,sheet), thick=at(z,section);
    float stem=1e3, rStem=1., away=0., facing=0., steep=0.;
    for(int word=0;word<2;word++)for(uint m=near[word];m!=0u;m&=m-1u){
      int j=32*word+int(log2(float(m&(~m+1u)))+.5);
      vec3 pa=p-from[j].xyz, ba=to[j].xyz-from[j].xyz;
      float len2=dot(ba,ba), h=clamp(dot(pa,ba)/len2,0.,1.), r=mix(from[j].w,to[j].w,h), d=length(pa-ba*h)-r;
      if(d>=stem)continue;
      stem=d;rStem=r;
      away=mix(along[j].x,along[j].y,h);
      facing=clamp(dot(pa-ba*dot(pa,ba)/len2,LIT)/r,-1.,1.);
      steep=ba.z*ba.z/len2;
    }
    float d=stem, here=0., mine=0., s=min(thin.y,thick.y);
    if(d<1e2||span.w>0.){
      // The broad root of a stem is soma, not dendrite. One that points at the eye would pile up into a bright knot.
      float own=0., body=1e3, amount=0.;
      if(span.w>0.){
        body=soma(p);
        const float K=1.7;
        float h=max(K-abs(body-stem),0.)/K;
        d=min(body,stem)-h*h*K*.25;
        own=max(smoothstep(-1.4,1.4,stem-body),smoothstep(.6,-1.,body));
        // Dye is thinner in the body than in a stem: organelles fill much of it, in patches a micrometre or two across.
        amount=dye.x*(1.-dye.z*fill(ellipsoid((p-core)*turn,nucleus),.7*small,max(thick.y,.45)));
        float s2=thick.y*thick.y;
        amount*=1.+dye.w*(3.*exp(-.6*s2)*(noise(p.zxy*.62+seed)-.5)+1.8*exp(-3.*s2)*(noise(p*1.45+seed)-.5));
        facing=mix(facing,clamp(soma(p+LIT)-body,-1.,1.),own);
      }
      float full=fill(d,small,thick.y)*own, neck=fill(d,rStem,thin.y)*(1.-own);
      // Cytoplasm scatters: its lit side is brighter, and what lies deep in it reaches the eye less.
      s=mix(thin.y,thick.y,own);
      float clear=1./(1.+.5*s*s), veil=exp(-through*shade.x*clear+shade.y*clear*(facing-.25));
      through+=(full+neck)*stride;
      here=veil*(full*amount*thick.x+neck*dye.y*min(1.,1.5/rStem)*(1.-.6*steep*steep)*(1.-clamp((away-seam.x)/(seam.y-seam.x),0.,1.))*thin.x);
      mine=here*mix(1.-smoothstep(small,seam.y,away),1.,own);
    }
    total+=.5*(here+last)*stride;
    whole+=.5*(mine+before)*stride;
    last=here;before=mine;
    if(z>=span.y)break;
    stride=min(clamp(.6*abs(d),max(.34,.55*min(thin.y,thick.y)),3.),span.y-z+.001);
    z+=stride;
  }
  // One bad pixel would spread through every blur after this.
  result=total<1e4?colour*total:vec4(0);
  if(total>0.)result.yz+=result.x*whole/total*shown;
}
`,J=`// Where and how brightly a cell shows: shared by its cables and its body.
uniform vec2 size, canvas; // the picture and the target being drawn, in pixels
uniform float focus, scale, ratio, zoom, relief, compact;
uniform float age, hover, transmission; // seconds since the cell fired
uniform bool atlas;
uniform vec4 clearZone, tile[6], stain[10];
uniform vec3 point; // the synapse zoomed on
uniform float response[10];
void hide(){gl_Position=vec4(2,2,2,1);}
float magnified(){return zoom>0.?exp(zoom*3.35):1.;}
vec2 zoomed(vec2 P){
  if(zoom<=0.)return P;
  vec2 pivot=scale*point.xy;
  return mix(pivot,.5*size,smoothstep(0.,.51,zoom))+(P-pivot)*magnified();
}
// The tissue surface dips under the page's text: what lies there is further from the focal plane.
float dipAt(vec2 P){return relief*(1.-smoothstep(mix(-90.,-30.,compact),mix(210.,60.,compact),outside(P/ratio,clearZone)));}
// Blurred things go to a coarser tile of the atlas whose pixels suit their width, so a broad, dim spot costs as
// little as a sharp one. Level 0 is the full-size picture. sigma is in its pixels.
int levelFor(float sigma){return golgi>0.||sigma<2.6?0:clamp(int(floor(log2(sigma/1.3))),1,5);}
vec2 inTile(vec2 P,int level){return P*exp2(-float(level))+(level>0?tile[level].xy:vec2(0));}
vec4 tileBounds(int level){return level>0?vec4(tile[level].xy,tile[level].xy+tile[level].zw):vec4(-1e5,-1e5,1e5,1e5);}
uniform float speed; // of a spike, um/s
// Calcium after a spike, once it has run \`s\` um from the soma: how much brighter the indicator is.
float flash(float s,int label){
  float dt=age-s/speed;
  return dt<=0.?0.:exp(-dt*2.65)*(1.-exp(-dt*29.))*response[label];
}
`,se=[.345,.735,1,1,.81,.357,.251,1,.562,0,0,0],ce=[1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,1,0,0,0,0,0,0,1,0,0,1,0,0,1,0,0],le=[.95,0,0,0,.95,0,0,0,0,.44,0,0,0,.44,0,0,0,.3,0,0,0,0,.8,0,.95,0,0,0,0,0,.8,0,0,0,.8,0,0,.44,0,0],ue=[623,623,520,520,520,461,623,693,461,520],de={RS:{a:.02,b:.2,c:-65,d:8,inhibitory:!1},FS:{a:.1,b:.2,c:-65,d:2,inhibitory:!0},LTS:{a:.02,b:.25,c:-65,d:2,inhibitory:!0},SPN:{a:.02,b:.2,c:-65,d:8,inhibitory:!0}},fe=30,Y=.5,pe=30,me=2,he=0,ge=-75,_e=3,ve=6,ye=800,be=.3,xe=1.25,Se=48,Ce=1,we=1e3,Te=2,Ee=.01,De=.001,Oe=1e-5,ke=256,Ae=48,je=20,Me=Math.exp(-.5/_e),Ne=Math.exp(-.5/ve),Pe=Y/2,Fe=class{cell;type;v;u;vRest;uRest;gE=0;gI=0;awake=!1;refractory=-1/0;spikes=[];constructor(e,t){this.cell=e,this.type=t;let n=5-t.b;this.vRest=(-n-Math.sqrt(Math.max(0,n*n-22.4)))/.08,this.uRest=t.b*this.vRest,this.v=this.vRest,this.u=this.uRest}},Ie=class{synapses=[];time=0;model=0;busy=!1;cascade=0;rng;neurons=new Map;awake=[];heap=[];pool=[];carry=0;constructor(e=1){this.rng=t(e^0x5bd1e995)}add(e,t){this.neurons.set(e,new Fe(e,de[t]))}remove(e){this.synapses=this.synapses.filter(t=>t.pre!==e&&t.post!==e);let t=this.neurons.get(e);if(!t)return;this.neurons.delete(e);let n=this.awake.indexOf(t);n>=0&&this.awake.splice(n,1);let r=this.heap.filter(e=>e.target!==t);if(r.length!==this.heap.length){this.heap.length=0;for(let e of r)this.push(e)}}connect(e){let t={...e,born:this.time,x:1,used:-1/0,released:-1/0};return this.neuron(t.pre),this.neuron(t.post),this.synapses.push(t),t}fire(e){let t=this.neuron(e);this.begin(),t.refractory<=this.model?this.spike(t,this.model,this.time):this.schedule(t.refractory,t,0,!1,!0,null)}step(e){let t=this.time;if(this.time+=e,!this.awake.length&&!this.heap.length){this.carry=0,this.busy&&this.end();return}let n=this.busy||this.heap.length?1/fe:1;n<1&&!this.busy&&this.begin(),this.carry+=e*1e3*n;let r=Math.floor(this.carry/Y);this.carry-=r*Y,r=Math.min(r,n<1?ke:Ae);let i=this.model,a=!1;for(let e=0;e<r;e++){let e=this.model;for(;this.heap.length&&this.heap[0].t<=e+Pe;){let r=this.pop(),a=Math.min(this.time,t+(e-i)/(1e3*n));r.force?e>=r.target.refractory?this.spike(r.target,e,a):this.schedule(r.target.refractory,r.target,0,!1,!0,null):(r.inhibitory?r.target.gI+=r.g:r.target.gE+=r.g,r.from&&(r.from.released=a),this.wake(r.target)),this.pool.push(r)}let r=e+Y;this.model=r;let o=Math.min(this.time,t+(r-i)/(1e3*n));a=!1;for(let t=this.awake.length-1;t>=0;t--){let n=this.awake[t],i=n.type;if(e<n.refractory)n.v=i.c;else{let e=n.gE*(he-n.v)+n.gI*(ge-n.v),t=n.v;t+=Pe*(.04*t*t+5*t+140-n.u+e),t<pe&&(t+=Pe*(.04*t*t+5*t+140-n.u+e)),n.v=t}n.gE*=Me,n.gI*=Ne,n.v>=pe?(this.spike(n,r,o),a=!0):(n.u+=Y*i.a*(i.b*n.v-n.u),n.v>n.vRest+Te||n.gE>Ee||n.gI>Ee||r<n.refractory?a=!0:Math.abs(n.v-n.vRest)<De&&Math.abs(n.u-n.uRest)<De&&n.gE+n.gI<Oe&&(n.v=n.vRest,n.u=n.uRest,n.gE=n.gI=0,n.awake=!1,this.awake[t]=this.awake[this.awake.length-1],this.awake.pop()))}}r===0&&(a=this.busy),this.busy&&!a&&!this.heap.length?this.end():!this.busy&&(a||this.heap.length)&&this.begin()}spikes(e){let t=this.neurons.get(e);if(!t||!t.spikes.length)return Le;let n=t.spikes;for(;n.length&&n[0]<this.time-je;)n.shift();return n}lastRelease(e){return e.released??-1/0}neuron(e){return this.neurons.has(e)||this.add(e,`RS`),this.neurons.get(e)}wake(e){e.awake||(e.awake=!0,this.awake.push(e))}begin(){this.busy||(this.busy=!0,this.carry=0,this.cascade=0)}end(){this.busy=!1}spike(e,t,n){let r=e.type;for(e.v=r.c,e.u+=r.d,e.refractory=t+me,e.spikes.push(n);e.spikes[0]<n-je;)e.spikes.shift();if(this.wake(e),this.begin(),this.cascade++,this.cascade>=Se)for(let e of this.awake)e.gI+=Ce;this.propagate(e,t)}propagate(e,t){let n=this.synapses.filter(t=>t.pre===e.cell),r=new Set(n.map(e=>e.post)),i=Math.min(1,(Se-this.cascade)/24);if(!n.length||i<=0)return;let{inhibitory:a}=e.type,o=this.cascade===1?n.find(e=>e.evoked)?.post:void 0,s=this.rng(),c=new Set,l=0;for(let e of r){let t=o?e===o?1:.25/(r.size-1):a?1:xe/r.size,n=Math.min(1,i*t),u=l;l+=n,(n>=1||Math.ceil(l-s)>Math.ceil(u-s))&&c.add(e)}for(let e of n)c.has(e.post)&&(e.x=1-(1-e.x)*Math.exp(-(t-e.used)/ye),this.schedule(t+e.length/we*(1e3/fe),this.neuron(e.post),be*e.x,a,!1,e),e.x*=.5,e.used=t)}schedule(e,t,n,r,i,a){let o=this.pool.pop()??{t:0,target:t,g:0,inhibitory:!1,force:!1,from:null};o.t=e,o.target=t,o.g=n,o.inhibitory=r,o.force=i,o.from=a,this.push(o)}push(e){let t=this.heap,n=t.length;for(t.push(e);n>0;){let r=n-1>>1;if(t[r].t<=e.t)break;t[n]=t[r],n=r}t[n]=e}pop(){let e=this.heap,t=e[0],n=e.pop();if(e.length){let t=0;for(;;){let r=2*t+1;if(r>=e.length)break;let i=r+1,a=i<e.length&&e[i].t<e[r].t?i:r;if(e[a].t>=n.t)break;e[t]=e[a],t=a}e[t]=n}return t}},Le=[],Re=9,ze=class{gl;cable;body;entries=[];constructor(e){this.gl=e,this.cable=V(e,J+K,q),this.body=V(e,J+ae,oe)}add(e,t){let n={...H(this.gl,e,16),cell:t};return this.entries.push(n),n}update(e,t){U(this.gl,e,t)}remove(e){G(this.gl,e),this.entries.splice(this.entries.indexOf(e),1)}clear(){for(let e of this.entries)G(this.gl,e);this.entries=[]}draw(e,t,r,i=!1){let a=this.gl,{width:o,height:s}=a.canvas,{point:c,hover:l,age:u}=e,d={size:[o,s],canvas:[r.w,r.h],atlas:i,focus:e.focus,scale:e.scale,ratio:e.ratio,zoom:e.zoom,compact:o/e.ratio<760,time:e.time,dose:e.dose,point:[c.x,c.y,c.z],emission:ue,speed:we,...t};this.cable(d);for(let e of this.entries){if(!e.n)continue;let t=e.cell,{pos:r,trailing:i,distal:o}=t??{pos:n(),trailing:n(),distal:n()};this.cable({origin:[r.x,r.y],z:r.z,lag:[i.x,i.y],tail:[o.x,o.y],age:t?u(t):99,hover:!!t&&t===l,seam:t?.body?.seam??[-2,-1]}),W(a,e)}a.bindVertexArray(null),this.body({...d,grid:Re});for(let{cell:e}of this.entries)e?.body&&(this.body({...e.body,...Be(e,e.body),home:[e.pos.x,e.pos.y,e.pos.z],label:e.label,gain:e.gain,age:u(e),hover:e===l}),a.drawArraysInstanced(a.TRIANGLE_STRIP,0,4,81))}};function Be(e,t){if(!e.moving)return;let r=t.from.slice(),i=t.to.slice();for(let a=0;a<t.count;a++)[r,i].forEach((r,i)=>{let o=e.world({p:n(),s:t.along[2*a+i]});r[4*a]+=o.x-e.pos.x,r[4*a+1]+=o.y-e.pos.y});return{from:r,to:i}}var Ve=`// Unlabelled tissue around the cells: cell bodies the neuropil's glow is missing from,
// myelinated fibres and lipofuscin that glow by themselves.
layout(location=0) in vec4 a;
layout(location=1) in vec4 b;
layout(location=2) in vec4 kind; // displaced, glow, speck, shape seed
uniform vec2 size;
uniform float scale, focus;
uniform vec4 sheet;
flat out vec4 line, profile;
flat out vec4 colour;
void main(){
  vec2 lit=optics(.5*(a.z+b.z)-focus,0.,sheet,.2646);
  float weight=lit.x, sigma=lit.y*scale;
  if(weight<.02){gl_Position=vec4(2,2,2,1);return;}
  float r=max(a.w,b.w)*scale;
  vec2 A=a.xy*scale, B=b.xy*scale;
  float reach=1.2*r+2.8*max(sigma,.6)+.5;
  vec2 dir=B-A;dir=dot(dir,dir)<.0001?vec2(1,0):normalize(dir);
  vec2 uv=corners[gl_VertexID];
  vec2 at=mix(A,B,uv.x)+reach*((uv.x*2.-1.)*dir+uv.y*vec2(dir.y,-dir.x));
  gl_Position=vec4(at/size*2.-1.,0,1);
  line=vec4(A,B);
  profile=vec4(a.w*scale,b.w*scale,sigma,scale);
  colour=vec4(kind.xyz*weight,kind.w);
}
`,He=`flat in vec4 line, profile;
flat in vec4 colour;
uniform vec4 pack;
out vec4 result;
void main(){
  vec2 d=gl_FragCoord.xy-line.xy, axis=line.zw-line.xy;
  float len=length(axis), s=max(profile.z,.6), value;
  if(len<1e-3){
    float R=profile.x, th=atan(d.y,d.x);
    float rho=length(d)*(1.+.08*cos(2.*th+colour.w)+.05*cos(3.*th-colour.w));
    float soft=max(s,.08*R), s2=s*s+.2*R*R;
    float sharp=2.*sqrt(max(0.,R*R-rho*rho)+.35*R*soft)*Phi((R-rho)/soft);
    value=mix(sharp,.667*R*R*R/s2*exp(-.5*rho*rho/s2),smoothstep(.3,.75,s/R));
  }else{
    float along=dot(d,axis)/len, r=mix(profile.x,profile.y,clamp(along/len,0.,1.));
    float across=abs(d.x*axis.y-d.y*axis.x)/len, core=.42*r, w=sqrt(s*s+.0784*r*r), end=sqrt(w*w+.2*r*r);
    float x=max(0.,across-core)/w;
    value=3.14159265*r*r*exp(-.5*x*x)/(2.*core+2.5066283*w)*(Phi(along/end)-Phi((along-len)/end));
  }
  result=vec4(colour.xyz*value/profile.w,0)*pack;
}
`,Ue=`// The unresolved felt of unlabelled axons and dendrites: how much of it each pixel's column holds.
uniform float scale, focus;
uniform vec4 pack;
out vec4 result;
void main(){
  vec2 p=gl_FragCoord.xy/scale;
  mat2 turn=mat2(.8,.6,-.6,.8);
  float felt=.62*noise(vec3(turn*turn*turn*p*.9+.8*noise(vec3(p*.3,focus*.1)),focus*.25))+.50*noise(vec3(turn*p*.45,focus*.14+7.))
    +.40*noise(vec3(turn*turn*p*.19,focus*.07+3.))+.75*noise(vec3(p*.028,focus*.02+5.));
  result=vec4(0,0,0,.25+.661*felt)*pack;
}
`,We=`// Two small sums. Without \`skirt\`: the atlas's blurred tiles into one half-size frame.
// With it: light scattered on its way out of the tissue, a dim skirt about everything bright.
uniform sampler2D image, blurred;
uniform bool skirt;
uniform float haloLod;
uniform vec4 halo;
uniform vec4 tile[6];
in vec2 uv;
out vec4 result;
void main(){
  result=vec4(0);
  if(!skirt){
    vec2 full=vec2(textureSize(image,0));
    for(int i=1;i<6;i++)result+=cubic(image,tile[i].xy+uv*tile[i].zw,tile[i].xy,tile[i].xy+tile[i].zw,full,0.);
    return;
  }
  for(int i=0;i<4;i++){
    float lod=haloLod+1.7*float(i);
    result+=halo[i]*(cubic(image,uv,lod)+cubic(blurred,uv,max(0.,lod-1.)));
  }
}
`,Ge=`// Everything a pixel collects, counted as photons, then mapped straight onto each channel's colour.
uniform sampler2D sharp, blurred, skirt, tissue, closeup;
uniform vec2 size, pixels;
uniform vec4 clearZone, pack, exposure, floorLevel, gains;
uniform vec4 view; // the point zoomed on, and where it is drawn
uniform float zoom, compact, inspect, photons, seed, close, encode, ratio;
uniform bool settle;
uniform vec3 channels[4], hot[2], cleft[4], page;
out vec4 outColor;
// Integer hash (PCG3D): grain with no pattern in it.
uvec3 pcg(uvec3 v){v=v*1664525u+1013904223u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;v^=v>>16u;v.x+=v.y*v.z;v.y+=v.z*v.x;v.z+=v.x*v.y;return v;}
vec3 gauss(vec2 p){uvec3 h=pcg(uvec3(ivec3(p,seed)));return (vec3(h&0xffffu)+vec3(h>>16u)-65535.)/65535.*2.449;}
// Near linear while dim, then a long shoulder, so a thick body still shows its relief.
vec4 clip(vec4 y){y=max(y,0.);return 1.-exp(-y*(.92+.1*y));}
void main(){
  ivec2 px=ivec2(gl_FragCoord.x,pixels.y-gl_FragCoord.y);
  vec2 at=(vec2(px)+.5)/pixels, xy=at*size;
  // The sheet's own light falls off slowly across the field.
  vec2 c=(at-.5)*vec2(size.x/size.y,1.)/max(1.,size.x/size.y);
  float field=(1.-.62*dot(c,c))*(1.03-.12*at.x);
  float inside=outside(xy,clearZone);
  float quiet=mix(1.,mix(.25,.17,compact)+mix(.75,.83,compact)*smoothstep(mix(-70.,-20.,compact),mix(190.,45.,compact),inside),1.-inspect);
  quiet*=mix(mix(.35,1.,smoothstep(20.,120.,xy.y))*mix(.5,1.,smoothstep(12.,95.,size.y-xy.y)),1.,.6*inspect);
  quiet=mix(quiet,1.,smoothstep(0.,.6,zoom));
  vec4 S=(texelFetch(sharp,px,0)+cubic(blurred,at,0.)+cubic(skirt,at,0.)*vec4(1.,1.,0.,0.))/encode*exposure*field*quiet;
  // Neuropil glow, less the unlabelled bodies standing in it.
  vec4 T=texture(tissue,view.xy+(at-view.zw)*exp(-zoom*3.35))/pack;
  float felt=T.w*exp(-T.x*.09);
  vec4 ground=floorLevel*(felt*mix(1.,quiet,.35)+T.y)*field+vec4(1.,.8,0,0)*T.z*quiet;
  S+=ground;
  // Shot noise with a little read noise; grain is as coarse as the camera's pixels.
  vec2 g=vec2(px)/max(1.,ratio*.8);
  vec2 i=floor(g),f=fract(g);
  vec3 n=ratio<1.2?gauss(i):mix(mix(gauss(i),gauss(i+vec2(1,0)),f.x),mix(gauss(i+vec2(0,1)),gauss(i+1.),f.x),f.y)*1.35;
  S+=sqrt(max(S,0.)*photons+3.)/photons*n.xyzz;
  vec4 y=clip(S);
  // Unmixing: where both labels are strong the weaker one cannot be recovered. A haze of one over the other stays.
  float lead=(S.y-S.x)/(S.x+S.y+.01), full=.9*smoothstep(.35,1.3,min(S.x,S.y));
  vec2 win=1.-full*smoothstep(0.,.55,vec2(lead,-lead));
  y.xy*=win;
  vec3 rgb=vec3(.017,.017,.018)+y.x*channels[0]+y.y*channels[1]+y.z*channels[2]+y.w*channels[3];
  // Each colour table is deep through its middle and pure at its top, which only the brightest reach.
  vec2 over=max(S.xy-.6,0.), top=over*over/(over*over+1.4*over+5.)*win;
  rgb+=top.x*(hot[0]-channels[0])+top.y*(hot[1]-channels[1]);
  rgb+=(vec3(0,.13,.10)*win.x*smoothstep(8.,26.,S.x)+vec3(.35,0,.1)*win.y*smoothstep(8.,26.,S.y));
  // On inner pages the field is a band that has to dissolve into the page's own colour.
  if(settle)rgb+=(page-vec3(.05,.045,.045))*mix(.4,1.,smoothstep(0.,.38,at.y));
  if(close>0.){
    // The cleft is another instrument, an electron-microscope-like reconstruction.
    vec4 m=(texelFetch(closeup,px,0)+.25*(.55*textureLod(closeup,at,3.6)+.45*textureLod(closeup,at,5.2)))/encode;
    m+=sqrt(m*540.+16.)/540.*n.xyzx;
    vec4 v=1.-exp(-max(m,0.)*gains*1.56);
    vec3 keep=(1.-v.x*cleft[0])*(1.-v.y*cleft[1])*(1.-v.z*cleft[2])*(1.-v.w*cleft[3]);
    rgb=mix(rgb,vec3(.024),close);
    rgb=rgb+(1.-rgb)*(1.-keep);
  }
  outColor=vec4(rgb+(hash(vec2(px)+.5)-.5)/255.,1.);
}
`,Ke=[1,1,1,1,1,0,1,0,0,1],qe=e=>Ke.map(t=>t*e),X={cells:{stain:ce,density:[1,2.8,2.8,1.6,1],response:qe(5.12),limit:.215,dye:[.8,.95,.5,.4]},sheet:{rest:[22,.12,8,.085],inspect:[9,.05,3,.15]},section:{rest:[13,.32,4,.12],inspect:[4.8,.1,1.5,.3]},shade:{rest:[.2,1.35],inspect:[.1,1.35]},plane:-10,relief:12,halo:[.15,.18,.14,.1],display:{channels:[.62,.016,.042,.19,.52,.465,.34,.34,.6,.6,.36,.44],hot:[1,.045,.055,.42,1,.87],exposure:[1.14,1.16,.5,.5],floorLevel:[.047,.073,0,0],photons:270,cleft:[.66,.035,.1,.3,.7,.64,.56,.51,1,1,.54,.75],gains:[.7,.74,1.1,.9]}},Je={cells:{stain:[1,1,1,1,.5,0,1,0,1,1].flatMap(e=>[e,0,0,0]),density:[.62,1.33,.95,1.27,1.04],response:qe(1.6),limit:.155,dye:[.187,.62,0,0],shade:[0,0],relief:0},depth:{rest:[40],inspect:[17]},display:{channels:[2.3,2.6,3,...se.slice(3,9)].map(e=>e*1.53),photons:16e3}},Z=(e,t)=>e.rest.map((n,r)=>n+(e.inspect[r]-n)*t),Ye=6,Xe=6,Ze=class{gl;targets;cells;tissue;neuropil;gather;display;around;drawn=``;constructor(e,t,n){this.gl=e,this.targets=t,this.cells=n,this.tissue=V(e,Ve,He),this.neuropil=V(e,B,Ue),this.gather=V(e,B,We),this.display=V(e,B,Ge)}load(e){this.around&&G(this.gl,this.around),this.around=H(this.gl,e,12),this.drawn=``}render(e,t){let n=this.gl,{targets:r,around:i}=this,{width:a,height:o}=n.canvas,{focus:s,zoom:c,close:l,scale:u,ratio:d}=e,f=r.float?1:1/6,p=r.float?[1,1,1,1]:[1/24,.25,.5,.5],m=a/d<760,h=Z(X.sheet,e.inspection),g=[0,0,0,0],_=Math.ceil(a/2)+Xe,v=0;for(let e=1;e<Ye;e++){let t=2**e;g.push(e===1?0:_,v,a/t,o/t),e>1&&(v+=Math.ceil(o/t)+Xe)}let y=[Math.ceil(a/2),Math.ceil(o/2)],b=r.get(`sharp`,a,o,!0),x=r.get(`atlas`,_+Math.ceil(a/4),Math.max(y[1],v)),S=r.get(`blurred`,...y,!0),C=r.get(`skirt`,Math.ceil(a/4),Math.ceil(o/4)),w=r.get(`surround`,...y),T={...X.cells,sheet:h,section:Z(X.section,e.inspection),shade:Z(X.shade,e.inspection),tile:g,golgi:0,relief:X.relief*(1-e.inspection)*Math.exp(-(((s-X.plane)/5)**2))*(1-Math.min(1,c*3)),clearZone:e.quiet,transmission:f};n.enable(n.BLEND);for(let t of[b,x])r.into(t),l<1&&this.cells.draw(e,T,t,t===x);let E=[a,o,u,s,...h].map(e=>e.toFixed(2)).join();E!==this.drawn&&i&&(this.drawn=E,r.into(w),this.neuropil({scale:u/2,focus:s,pack:p}),n.drawArrays(n.TRIANGLES,0,3),this.tissue({size:[a/2,o/2],scale:u/2,focus:s,sheet:h,pack:p}),W(n,i));let D=l>0&&r.get(`cleft`,a,o,!0);D?(r.into(D),t(l*f)):r.free(`cleft`),n.disable(n.BLEND),n.bindVertexArray(null);let ee=e=>{n.bindTexture(n.TEXTURE_2D,e.tex),n.generateMipmap(n.TEXTURE_2D)};r.into(S),r.bind(x,b),this.gather({tile:g,image:0,blurred:1,skirt:!1}),n.drawArrays(n.TRIANGLES,0,3);for(let e of D?[b,S,D]:[b,S])ee(e);r.into(C),r.bind(b,S),this.gather({skirt:!0,halo:X.halo,haloLod:Math.log2(2.2*u*Math.exp(c*3.35)/.75)}),n.drawArrays(n.TRIANGLES,0,3),r.into(),r.bind(b,S,C,w,D||C);let O=e.point.x*u/a,k=e.point.y*u/o,A=Math.min(1,c/.51),j=A*A*(3-2*A);this.display({...X.display,sharp:0,blurred:1,skirt:2,tissue:3,closeup:4,size:[a/d,o/d],pixels:[a,o],ratio:d,compact:m,zoom:c,inspect:e.inspection,close:l,encode:f,pack:p,clearZone:e.quiet,view:[O,k,O+(.5-O)*j,k+(.5-k)*j],settle:!!e.page,page:e.page??[0,0,0],seed:(Math.round(s/1.5)%89+89)%89}),n.drawArrays(n.TRIANGLES,0,3)}},Qe=`// The light theme's display: transmitted light through a Golgi-Cox impregnation.
uniform sampler2D image;
uniform vec2 size, pixels;
uniform vec4 clearZone;
uniform float zoom, compact, inspect, frame, photons, encode;
uniform vec3 channels[3];
in vec2 uv;
out vec4 outColor;
vec3 hash3(vec2 p){vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));q+=dot(q,q.yxz+33.33);return fract((q.xxy+q.yzz)*q.zyx);}
void main(){
  vec2 xy=vec2(uv.x,1.-uv.y)*size;
  float shown=besideText(xy,0.,size,clearZone,compact,inspect,zoom);
  ivec2 px=ivec2(gl_FragCoord.x,pixels.y-gl_FragCoord.y);
  vec4 signal=texelFetch(image,px,0)/encode;
  float mottling=noise(xy*.006)*.56+noise(xy*.024)*.27+noise(xy*.073)*.17;
  float field=length(uv-.5);
  // Photon statistics: shot noise on everything the pixel collects, plus ~1.5 e- read noise.
  vec3 g=vec3(0);
  for(int i=0;i<2;i++)g+=hash3(gl_FragCoord.xy+vec2(frame*17.31+float(i)*3.17,frame*7.73-float(i)*11.9));
  g=(g-1.)*2.44949;
  vec3 slide=vec3(.984,.979,.96)-vec3(.049,.067,.036)*mottling;
  // Beer-Lambert through the deposit's optical density (and the cleft's chromogens).
  // A black cell half erased looks wrong, so a cell body fades as a whole, and its stems pass into the fade
  // around them. Until the zoom nears a synapse, whose tags need them, y and z say how much of the deposit
  // here is body, and how much of that shows.
  if(zoom<.38){
    if(signal.y>0.)shown=mix(shown,signal.z/signal.y,smoothstep(0.,.8,signal.y/signal.x));
    signal.yz=vec2(0);
  }
  vec3 od=signal.x*channels[0]+signal.y*channels[1]+signal.z*channels[2];
  vec3 rgb=slide*mix(vec3(1),exp(-od),shown);
  rgb+=sqrt(rgb*photons+2.25)/photons*g;
  outColor=vec4(rgb-field*field*.034,1.);
}
`,$e=class{gl;targets;cells;display;frame=0;constructor(e,t,n){this.gl=e,this.targets=t,this.cells=n,this.display=V(e,B,Qe)}render(e,t){let n=this.gl,{width:r,height:i}=n.canvas,{ratio:a,close:o}=e,s=this.targets.float?1:1/5.8,c=this.targets.get(`absorbance`,r,i);n.enable(n.BLEND),this.targets.into(c),o<1&&this.cells.draw(e,{...Je.cells,clearZone:e.zone,inspect:e.inspection,golgi:Z(Je.depth,e.inspection),transmission:(1-o)*s},c),o>0&&t(o*s),n.disable(n.BLEND),n.bindVertexArray(null),this.targets.into(),this.targets.bind(c),this.display({...Je.display,image:0,size:[r/a,i/a],pixels:[r,i],compact:r/a<760,clearZone:e.zone,zoom:e.zoom,inspect:e.inspection,encode:s,frame:this.frame=(this.frame+1)%997}),n.drawArrays(n.TRIANGLES,0,3)}},et=class{gl;cells;fluorescence;golgi;closeup;cleft;parts=[];zoom=0;release=0;tilt=n();focus=0;inspection=0;light=!1;zone=[0,0,0,0];quiet=[0,0,0,0];page;scale=2;ratio=1;constructor(e){this.gl=e;let t=new ie(e);this.cells=new ze(e),this.fluorescence=new Ze(e,t,this.cells),this.golgi=new $e(e,t,this.cells),this.closeup=V(e,ne,re),e.blendFunc(e.ONE,e.ONE)}get plane(){return this.focus+(this.light?0:X.plane*(1-this.inspection))}get depth(){return Z(Je.depth,this.inspection)[0]}resize(e,t){let{canvas:n}=this.gl;this.ratio=Math.min(devicePixelRatio,1.75,Math.sqrt(26e5/(e*t))),n.width=Math.round(e*this.ratio),n.height=Math.round(t*this.ratio)}project(e){return n(e.x*this.scale,e.y*this.scale,e.z)}ray(e,t){return n(e.x/this.scale,e.y/this.scale,t)}get nanoScale(){return Math.min(this.gl.canvas.width/48,this.gl.canvas.height/45)}open(e){return this.cleft=e,this.release=0,this.parts=[H(this.gl,e.static,16),H(this.gl,[],16)],e.static=[],5*this.nanoScale/this.ratio}close(){for(let e of this.parts)G(this.gl,e);this.parts=[],this.cleft=void 0,this.zoom=0}reconstruct(e,t){let{gl:n,tilt:r}=this,{width:i,height:a}=n.canvas,o=[];e.draw(o,this.release),U(n,this.parts[1],o),this.closeup({size:[i,a],tilt:[r.x,r.y],dyes:this.light?le:ce,zoom:this.zoom,nanoScale:this.nanoScale,transmission:t}),n.blendEquation(n.MAX);for(let e of this.parts)W(n,e);n.blendEquation(n.FUNC_ADD)}render(e,t,r,i){let{cleft:a,zoom:o,zone:s,quiet:c,page:l,ratio:u,inspection:d}=this;(this.light?this.golgi:this.fluorescence).render({time:e,dose:t,age:r,hover:i,zoom:o,zone:s,quiet:c,page:l,ratio:u,inspection:d,focus:this.plane,scale:this.scale*u,point:a?.link.joint??n(),close:a?Math.min(1,Math.max(0,(o-.39)/.43)):0},e=>a&&this.reconstruct(a,e))}},tt=40,nt=5,rt={[f.PV]:[[1.3,.97,.79],[.6,.67,.7]],[f.SST]:[[1.4,.92,.78],[.6,.68,.7]],[f.ChAT]:[[1.34,.95,.79],[.52,.6,.64]]},it=[[1.18,1,.85],[.66,.7,.74]],Q=(e,t)=>e.x*t.x+e.y*t.y+e.z*t.z,at=(e,t)=>n(e.y*t.z-e.z*t.y,e.z*t.x-e.x*t.z,e.x*t.y-e.y*t.x),ot=(e,t)=>{let n=t*(rt[e]?1.5:1.3)+2.2;return[n,n+4]};function st(e,i){let a=t(i*19+7),o=c(n(a.normal(),a.normal(),a.normal())),s=(t,i)=>{for(let a=0;a<24;a++){let a=r(n(),t,.12);for(let n of e)a=r(a,n,Q(n,t));i&&(a=r(a,i,-Q(a,i))),t=c(a)}return t},l=s(o),u=s(c(at(l,c(r(o,l,.4)))),l);return[l,u,at(l,u)]}function ct(e,t){let n=e.turn,r=[0,3,6].map(e=>n[e]*t.x+n[e+1]*t.y+n[e+2]*t.z);return 1/Math.hypot(r[0]/e.radii[0],r[1]/e.radii[1],r[2]/e.radii[2])}function lt(e,u,d,p,m,h=1){let g=t(d*23+3),[_,v]=rt[e]??it,y=ot(e,u),b=st(p,d),x=u*(e===f.PV||e===f.SST?1.12:1.02)*h,S=_.map(e=>e*x*g.range(.94,1.06)),C=c(n(g.normal(),g.normal(),g.normal())),w=[],T=p.slice();for(let e=0;e<nt;e++){let e=n(1),t=2;for(let r=0;r<40;r++){let r=c(n(g.normal(),g.normal(),g.normal())),i=Math.max(-1,...T.map(e=>Q(e,r)));i<t&&(t=i,e=r)}T.push(e);let r=Math.hypot(...b.map((t,n)=>Q(t,e)*S[n]));w.push(e.x,e.y,e.z,r*g.range(.7,.9))}let E={flats:new Float32Array(w),count:0,from:new Float32Array(160),to:new Float32Array(160),along:new Float32Array(80),turn:new Float32Array(b.flatMap(e=>[e.x,e.y,e.z])),radii:S,core:[C.x,C.y,C.z].map(e=>e*u*.09),nucleus:S.map((e,t)=>e*v[t]),seam:y,reach:Math.max(...S),seed:d%97},D=(e,t,n,r,i,s)=>{E.count>=tt||o(e,r)<.1||(E.from.set([e.x,e.y,e.z,t],4*E.count),E.to.set([r.x,r.y,r.z,i],4*E.count),E.along.set([n,s],2*E.count++),E.reach=Math.max(E.reach,a(r)+i))};for(let e of m){let u=e.map(()=>[]);e.forEach((e,t)=>e.parent>=0&&u[e.parent].push(t)),e.forEach((f,p)=>{if(f.parent>=0)return;let m=c(f.p),h=ct(E,m)+1.5,g=Math.min(1,f.rad/1.1),_=p,v=f.p,b=f.s,x=f.rad;for(;a(v)<h&&u[_].length===1;){let t=e[u[_][0]],n=o(v,t.p)||1,r=l((h-a(v))/n);if(v=s(v,t.p,r),b+=(t.s-b)*r,x+=(t.rad-x)*r,r<1)break;_=u[_][0]}if(a(v)<.5)return;let S=ct(E,c(v));D(r(n(),c(v),.26*S),S*(.24+.38*g)*t(d*29+p*7).range(.85,1.12),0,v,x,b);let C=(t,o,d,f)=>{let p=[];for(;;){let m=e[f];if(!p.every(e=>a(i(i(e,t),r(n(),c(i(m.p,t)),Q(i(e,t),c(i(m.p,t))))))<.22)){let n=e[m.parent];D(t,d,o,n.p,n.rad,n.s),t=n.p,o=n.s,d=n.rad,p.length=0}if(m.s>=y[1]||u[f].length!==1){let e=l((y[1]-o)/(m.s-o||1));if(D(t,d,o,s(t,m.p,e),d+(m.rad-d)*e,o+(m.s-o)*e),m.s<y[1])for(let e of u[f])C(m.p,m.s,m.rad,e);return}p.push(m.p),f=u[f][0]}};for(let e of u[_])C(v,b,x,e)})}return E}function ut(e,t,n){let r=n.flatMap(e=>{if(!e.body)return[];let{turn:n,radii:r}=e.body,i=r.map(e=>1/(e*e)),a=(e,t)=>i[0]*n[e]*n[t]+i[1]*n[3+e]*n[3+t]+i[2]*n[6+e]*n[6+t],o=a(2,2);return[{x:e.pos.x-t.x,y:e.pos.y-t.y,z:e.pos.z-t.z,R:Math.max(...r),u:a(0,2)/o,v:a(1,2)/o,xx:a(0,0)-a(0,2)**2/o,xy:a(0,1)-a(0,2)*a(1,2)/o,yy:a(1,1)-a(1,2)**2/o}]}),i=(e,t,n)=>{let i=1;for(let a of r){let r=e-a.x,o=t-a.y;if(Math.abs(r)>a.R||Math.abs(o)>a.R)continue;let s=Math.sqrt(a.xx*r*r+2*a.xy*r*o+a.yy*o*o),c=l((n-a.z+a.u*r+a.v*o+2)/4);i*=1-l((1.05-s)/.25)*(.8+.18*c)}return i};for(let t=0;t<e.length;t+=16){let n=i(e[t],e[t+1],e[t+2]),r=i(e[t+4],e[t+5],e[t+6]);e[t+15]=Math.round((1-n)*250)+(1-r)*.99}}var $=e=>e===f.D1||e===f.D2,dt=(e,t)=>e===f.ChAT?.2:$(e)&&t<40?.34:.23;function ft(e,t){let r=Array(e.n);for(let i=0;i<e.n;i++){let a=e.pos[3*i],o=e.pos[3*i+1],s=e.pos[3*i+2];r[i]=t?n(t[0]*a+t[1]*o+t[2]*s,t[3]*a+t[4]*o+t[5]*s,t[6]*a+t[7]*o+t[8]*s):n(a,o,s)}return r}function pt(e,t,n){let r=new Uint16Array(e.n);for(let t=0;t<e.n;t++)e.parent[t]>=0&&r[e.parent[t]]++;let a=[],o=Array(e.n),s=Array(e.n);for(let l=0;l<e.n;l++){let u=e.parent[l],d=c(u<0?t[l]:i(t[l],t[u])),f={p:t[l],s:e.s[l],rad:e.rad[l],dir:d};if(s[l]=f,u<0||r[u]>1){let e={nodes:u<0?[f]:[s[u],f],axon:n,terminal:!1};a.push(e),o[l]=e}else o[l]=o[u],o[l].nodes.push(f);r[l]||(o[l].terminal=!0)}return{branches:a,at:s}}var mt=(e,t)=>t.map((t,n)=>({p:t,s:e.s[n],rad:e.rad[n],parent:e.parent[n]}));function ht(e,t,n,r,i){for(let a of t){let t=n()*900;for(let n=1;n<a.nodes.length;n++){let o=a.nodes[n-1],c=a.nodes[n],u=i*(r===p.Axon?1:1.04-.17*l(c.s/210)),d=Math.max(1,Math.round((c.s-o.s)/2.2));for(let n=0;n<d;n++){let i=n/d,a=(n+1)/d;m(e.rods,s(o.p,c.p,i),s(o.p,c.p,a),o.rad+(c.rad-o.rad)*i,o.rad+(c.rad-o.rad)*a,e.label,u,o.s+(c.s-o.s)*a,r,t)}}}}function gt(e,t,n,r=1.3){for(let i of t)for(let t=1;t<i.nodes.length;t++){let a=i.nodes[t-1],o=i.nodes[t],s=r*l((o.s-e.radius-18)/28)*(.82+.18*Math.sin(.11*o.s+t)),c=Math.hypot(o.p.x-a.p.x,o.p.y-a.p.y,o.p.z-a.p.z),u=n.poisson(s*c);for(let t=0;t<u;t++)_t(e,a,o,n)}}function _t(e,t,n,i,a){let o=s(t.p,n.p,i()),l=c(r(d(n.dir,i),n.dir,i.range(-.5,.5))),u=r(o,l,t.rad+Math.min(1.7,i.lognormal(.95,.36))),h=Math.min(.48,Math.max(.13,i.lognormal(.26,.34))),g=i.chance(.12)?f.Protein:e.label,_=i(),v=a??(i.chance(.2)?-i()-.01:0);m(e.rods,o,u,.15,.12,e.label,.84,n.s,p.Spine,_,v),m(e.rods,o,u,h,h,g,i.range(.64,1.1),n.s,p.Head,_,v),i.chance(.78)&&m(e.rods,o,r(u,l,.45*h),0,Math.min(.24,i.lognormal(.13,.25)),f.PSD,Math.min(1.6,i.lognormal(.55,.5)),n.s,p.Head,_,v)}function vt(e,t,n){for(let r of t)for(let t=1;t<r.nodes.length;t++){let i=r.nodes[t];i.s<e.radius+10||!n.chance(.1)||h(e.rods,i.p,Math.min(i.rad*n.range(1.08,1.48),i.rad+.28),e.label,n.range(.23,.52),i.s)}}function yt(e,t,a,o){if(!t){let t=o?c(o):u(a);return r(n(),t,e.body?ct(e.body,t):e.radius*.92)}let s=o?c(r(i(o,t.p),d(t.dir,a),.15)):d(t.dir,a);return r(t.p,s,t.rad+.2)}function bt(e,n,i,a){let o=n.type,s=1e3+n.index*37,l=new g(r(n.pos,i),o,s,e.soma);l.record=n,l.template=e;let u=t(s*13+5),d=ft(e,w(n.quat)),m=mt(e,d),_=pt(e,d,!1);l.dend=_.at;let v=t(s*41).range(.61,1.13)*t(s*329+25).lognormal(1.05,.4),y=Math.min(1.06,Math.max(.94,1.08*Math.sqrt(v)))*(o===f.ChAT?.33:1);ht(l,_.branches,u,p.Shaft,o===f.ChAT?.443:.82),$(o)?gt(l,_.branches,u):vt(l,_.branches,u),l.branches.push(..._.branches);let b=ft(n.axon);for(let e=0;e<n.axon.n;e++)n.axon.rad[e]=dt(o,n.axon.s[e]);let x=pt(n.axon,b,!0),S=mt(n.axon,b).slice(0,40).map(t=>({...t,rad:t.rad+.5*Math.exp(-Math.max(0,t.s-e.soma)/2.5)}));l.gain=y,l.body=lt(o,e.soma,s,m.filter(e=>e.parent<0).map(e=>c(e.p)),[m,S]),l.axonAt=x.at,l.branches.push(...x.branches),ht(l,x.branches,u,p.Axon,$(o)?.615:.443);let C=Math.min(1,700/Math.max(1,n.outputs.length));for(let e of n.outputs){let t=x.at[e.node];t&&u.chance(C)&&h(l.rods,t.p,u.range(.32,.55),o,u.range(.49,.73),t.s,p.Axon)}let T=$(o)?.06:.03;for(let e of x.branches)for(let t=1;t<e.nodes.length;t+=1){if(!u.chance(T))continue;let n=e.nodes[t];h(l.rods,n.p,u.range(.3,.48),o,u.range(.35,.6),n.s,p.Axon)}for(let e=9;e<l.rods.length;e+=16)l.rods[e]*=y;return a&&l.plasticSites(),l}function xt(e,n,i){let a=t(e.seed*7+3);for(let t of n){if(t.partner!==255&&i(t.partner)||t.type===f.ChAT)continue;let n=t.node===y?void 0:e.dend[t.node],o=n?r(n.p,d(n.dir,a),n.rad+.05):yt(e,n,a);h(e.rods,o,Math.min(.28,a.lognormal(.16,.25)),f.Contact,Math.min(1.6,a.lognormal(.5,.5)),n?.s??0)}}function St(e,t,n){let r=-30-e.pos.x,i=-30-e.pos.y,a=t+30-e.pos.x,o=n+30-e.pos.y,s=e.rods,c=0;for(let e=0;e<s.length;e+=16)if(!(s[e]<r&&s[e+4]<r||s[e]>a&&s[e+4]>a||s[e+1]<i&&s[e+5]<i||s[e+1]>o&&s[e+5]>o)){for(let t=0;t<16;t++)s[c+t]=s[e+t];c+=16}s.length=c}function Ct(e,t,i,a,o){let s=e.cells[0].pos,c=t===`band`?n(.819*i-s.x,.32*a-s.y):t===`phone`?n(i/2-22,121):n(i/2-17,a/2+14),l=t===`band`?40:t===`phone`?76:110,u=new Map,d=[];for(let t of e.cells){let n=r(t.pos,c);if(Math.hypot(Math.max(0,-n.x,n.x-i),Math.max(0,-n.y,n.y-a))>l)continue;let s=bt(e.templates[t.template],t,c,o);u.set(t.index,s),d.push(s)}return{cells:d,byIndex:u}}var{voxel:wt}=e,Tt=(e,t,n)=>((Math.floor(e/wt)+2048)*4096+Math.floor(t/wt)+2048)*4096+Math.floor(n/wt)+2048,Et=e.pruning;function Dt(t){let{distance:n,radius:r}=e.taper,i=Math.max(1,n.findIndex(e=>t<=e));return t>n.at(-1)?r.at(-1):r[i-1]+(r[i]-r[i-1])*(t-n[i-1])/(n[i]-n[i-1])}var Ot=c(n(...e.main_axon)),kt=24,At=170,jt=300,Mt=2300,Nt=class extends g{plan=[];at=[];spines=[];marks=[];kids=[];kin=[];clock=0;end=0;done=!1;ghosts=0;emitted=new Set;scanned=0;order=[];pairs=new Map;seen=new Set;random;rng;constructor(e,n,r,i,a){let s=t(r);super(e,n,r,s.range(6,7.4)),this.rng=t(r),this.movable=!0,this.random=t(r*31+7),this.dendrites(s,i),this.axon(s);let c=this.plan.map(()=>[]);this.plan.forEach((e,t)=>e.parent>=0&&c[e.parent].push(t)),this.kids=c,this.plan.forEach((e,t)=>this.kin[t]=e.parent>=0&&c[e.parent].length===1?this.kin[e.parent]:t*7.31%900),this.end=Math.max(...this.plan.map(e=>e.t));for(let e=1;e<this.plan.length;e++){let t=this.plan[e],n=t.parent;if(n<0)continue;let r=o(t.p,this.plan[n].p);if(t.axon)s.chance(a.outPerUm*r)&&this.marks.push({node:e,t:t.t+.2,bouton:!0});else{let i=1.3*l((t.s-this.radius-18)/28);for(let a=s.poisson(i*r);a>0;a--)this.spines.push({a:n,b:e,t:t.t+s.range(1.2,3.4),seed:s()*1e6});s.chance(a.inPerUm*r)&&this.marks.push({node:e,t:t.t+s.range(2,5),bouton:!1})}}this.order=this.plan.map((e,t)=>t).sort((e,t)=>this.plan[e].t-this.plan[t].t),this.sectionize()}add(e,t,n,r,i){return this.plan.push({p:e,parent:t,s:n,rad:i?dt(this.label,n):Dt(Math.max(0,n-this.radius))*(.9+.2*this.rng()),t:r,axon:i}),this.plan.length-1}dendrites(e,t){let o=this.radius,s=e.normal()*16+148,l=[];for(;l.length<520;){let i=r(n(),u(e),170*Math.cbrt(e()));e()<.3+.7*t(i)&&l.push(i)}let f=l.map(()=>!0),p=e()<.12?3:e()<.43?4:e()<.79?5:6,m=[];for(let t=0;t<p;t++){let t=n(1),r=-1/0;for(let n=0;n<24;n++){let n=u(e),i=m.reduce((e,t)=>Math.max(e,n.x*t.x+n.y*t.y+n.z*t.z),-1);-i>r&&(r=-i,t=n)}m.push(t)}let h=[.9,.65,.4,.2,.05],g=new Map,_=e=>{let t=[],n=Math.floor(e.x/7),r=Math.floor(e.y/7),i=Math.floor(e.z/7);for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){let s=g.get(((n+e+512)*1024+r+a+512)*1024+i+o+512);s&&t.push(...s)}return t},v=e=>{let t=this.plan[e].p,n=((Math.floor(t.x/7)+512)*1024+Math.floor(t.y/7)+512)*1024+Math.floor(t.z/7)+512,r=g.get(n);r||g.set(n,r=[]),r.push(e)},y=(t,n,r,i)=>{let a=r<h.length&&e()<h[r];return{i:t,d:n,order:r,left:a?Math.max(4,r===0?e.lognormal(9,.35):e.lognormal(15,.55)):Math.min(170,Math.max(20,e.lognormal(78,.38))),fork:a,speed:e.range(.62,1),wait:i,own:[t]}},b=m.map(t=>y(this.add(r(n(),t,o*.85),-1,o*.85,.35,!1),t,0,e.range(0,.5))),x=2/26;for(let t=0,o=.35;b.length&&t<4e3;t++,o+=x){let t=[];for(let p of b){if(p.wait>0){p.wait-=x,t.push(p);continue}if(e()>p.speed){t.push(p);continue}let m=this.plan[p.i],h=n();for(let e=0;e<l.length;e++){if(!f[e])continue;let t=i(l[e],m.p),n=a(t);n<7?f[e]=!1:n<32&&(h=r(h,t,1/n))}let g=n();for(let e of _(m.p)){if(p.own.includes(e))continue;let t=i(m.p,this.plan[e].p),n=a(t);n>.01&&n<7&&(g=r(g,t,(1-n/7)/n))}let b=c(m.p),S=c(r(r(r(r(p.d,u(e),.25),b,.035),c(h),a(h)>0?.05:0),g,.13)),C=r(m.p,S,2);if(p.i=this.add(C,p.i,m.s+2,o,!1),v(p.i),p.own.push(p.i),p.own.length>8&&p.own.shift(),p.d=S,p.left-=2,a(C)>s)continue;if(p.left>0){t.push(p);continue}if(!p.fork)continue;let w=(e.normal()*6+34)*Math.PI/180,T=e.range(.35,.65),E=d(S,e);for(let i of[w*2*T,-w*2*(1-T)])S=c(r(r(n(),p.d,Math.cos(i)),E,Math.sin(i))),t.push(y(p.i,S,p.order+1,e.range(.15,.4)))}b=t}}axon(e){let t=this.radius,o=Math.sqrt(.01),s=t=>d(t,e),l=0,u=(t,n,r=!1)=>({i:t,d:n,main:r,next:this.plan[t].s+Math.max(6,-Math.log(1-e())*kt),F:Math.max(90,e.normal()*35+At),end:this.plan[t].s+jt*e.range(.6,1),speed:r?1:e.range(.55,.9)}),f=c(r(Ot,n(e.normal(),e.normal(),e.normal()),.3)),p=[u(this.add(r(n(),f,t*.9),-1,t*.9,.9,!0),f,!0)];for(let t=0,d=.9;p.length&&t<6e3;t++,d+=.045454545454545456){let t=[];for(let f of p){if(e()>f.speed){t.push(f);continue}let p=this.plan[f.i],m=a(p.p),h=f.d;f.main?h=c(r(r(h,s(h),o*.45),i(Ot,h),.02)):(h=r(h,s(h),o),m>.72*f.F&&(h=r(h,p.p,-.015/m*(m/f.F))),h=c(h));let g=r(p.p,h,2),_=p.s+2;if(f.i=this.add(g,f.i,_,d,!0),f.d=h,l+=2,f.main){if(_>700)continue;if(_<190&&e()<2/36){let e=70*Math.PI/180;t.push(u(f.i,c(r(r(n(),h,Math.cos(e)),s(h),Math.sin(e)))))}t.push(f)}else if(!(_>f.end||a(g)>f.F||l>Mt*1.6)){if(_>=f.next&&l<Mt){let i=(30+e.normal()*6)*Math.PI/180,a=s(h);for(let e of[1,-1])t.push(u(f.i,c(r(r(n(),h,Math.cos(i)),a,e*Math.sin(i)))))}else t.push(f)}}p=t}}fresh(){let e=[];for(;this.scanned<this.order.length&&this.plan[this.order[this.scanned]].t<=this.clock;)e.push(this.order[this.scanned++]);return e}rescan(){this.scanned=0;for(let[e,t]of this.pairs)t.connected||this.pairs.delete(e);this.seen.clear()}touch(e,t,n,i,a){let c=this.plan[e];if(c.parent<0)return[];let l=r(this.plan[c.parent].p,this.pos),u=r(c.p,this.pos),d=c.axon?t:n,f=[],p=Math.max(1,Math.round(o(l,u)));for(let t=0;t<=p;t++){let n=s(l,u,t/p),r=Tt(n.x,n.y,n.z),o=d.get(r);if(o)for(let t=0;t<o.length;t+=3){let s=i[o[t]],l=o[t]+`:`+r+`:`+ +c.axon;if(this.seen.has(l))continue;this.seen.add(l);let u=a(s,o[t+1],!c.axon);if(!u)continue;let d=this.at[e],p=c.axon?{pre:this,post:s,preNode:d,postNode:u,s:o[t+2],at:n}:{pre:s,post:this,preNode:u,postNode:d,s:c.s,at:n};f.push(...this.prune(p,p.pre.label+`-`+p.post.label,(c.axon?`o`:`i`)+o[t]))}}return f}prune(e,t,n){let r=Et[t];if(!r)return[];let i=this.random,a=this.pairs.get(n);a||this.pairs.set(n,a={rule:r,u:i(),keep:i()<r[4],m:0,accepted:[],connected:!1});let[o,s,c,l]=r,u=e.s,d=o===`nac`?1.3*u:u,f=o===`distal`||o===`nac`?1-Math.exp(-((.4*d/60)**2)):o===`proximal`?Math.exp(-((.5*d/60)**2)):1;return i()>f||i()>s||(a.m++,i()>Math.min(1,2*c/((1+Math.exp(-(a.m-c)/5))*a.m)))?[]:(a.accepted.push(e),a.connected?[e]:!a.keep||1/(1+Math.exp(-8/l*(a.accepted.length-l)))<a.u?[]:(a.connected=!0,a.accepted))}embody(e,t){let n=ot(this.label,this.radius)[1]+2.5,r=this.plan,i=[[],[]],a=new Map;r.forEach((t,o)=>{if(t.s>n||t.parent>=0&&(r[t.parent].t>e||!a.has(t.parent)))return;let c=r[t.parent],u=i[+t.axon],d=!c||t.t<=e?1:l((e-c.t)/Math.max(.001,t.t-c.t));a.set(o,u.length),u.push({p:c?s(c.p,t.p,d):t.p,s:c?c.s+(t.s-c.s)*d:t.s,rad:t.rad,parent:c?a.get(t.parent):-1})});let o=r.filter(e=>e.parent<0&&!e.axon).map(e=>c(e.p));this.body=lt(this.label,this.radius,this.seed,o,i,.35+.65*t),this.gain=t}draw(){let e=[],a=this.clock,o=this.plan,u=l((a-.05)/.6);this.embody(a,u);let g=0;for(let t=0;t<o.length;t++){let n=o[t];if(n.parent<0)continue;let r=o[n.parent];if(r.t>a)continue;let i=n.t<=a?1:l((a-r.t)/Math.max(.001,n.t-r.t)),c=i>=1?n.p:s(r.p,n.p,i);m(e,r.p,c,r.rad,n.rad,this.label,n.axon?.75:1,n.s,n.axon?p.Axon:p.Shaft,this.kin[t]),(i<1||!this.kids[t].length&&a-n.t<.5)&&g++<160&&h(e,c,n.axon?.5:.85,f.Protein,.9,n.s,n.axon?p.Axon:p.Bead)}for(let n of this.spines){if(n.t>a)continue;let r=t(n.seed),s=o[n.a],u=o[n.b],d=e=>({p:e.p,s:e.s,rad:e.rad,dir:c(i(u.p,s.p))}),f=this.rods;if(this.rods=e,_t(this,d(s),d(u),r,0),this.rods=f,a-n.t<.6){let t=l((a-n.t)/.6);for(let n=e.length-32;n<e.length;n+=16)e[n+4]=e[n]+(e[n+4]-e[n])*t,e[n+5]=e[n+1]+(e[n+5]-e[n+1])*t,e[n+6]=e[n+2]+(e[n+6]-e[n+2])*t}}let _=t(this.seed*5+1);for(let t of this.marks){let n=o[t.node],s=t.bouton?_.range(.32,.55):_.range(.26,.4),u=t.bouton?n.p:r(n.p,d(c(i(n.p,o[n.parent].p)),_),n.rad+.2);t.t>a||h(e,u,s*l((a-t.t)/.5+.2),t.bouton?this.label:f.Contact,t.bouton?.76:.42,n.s,t.bouton?p.Axon:p.Bead)}return ut(e,n(),[Object.assign(Object.create(this),{pos:n()})]),a>this.end+3.6&&(this.done=!0),e}appeared(e,t=26){let n=[];return this.marks.forEach((r,i)=>{if(this.emitted.has(i)||r.t>this.clock)return;let a=this.at[r.node];!a||Math.abs(this.pos.z+a.p.z-e)>t||(this.emitted.add(i),n.push({node:a,bouton:r.bouton}))}),n}sectionize(){let e=this.plan.length,t={n:e,pos:new Float32Array(3*e),parent:new Int32Array(e),rad:new Float32Array(e),s:new Float32Array(e)};this.plan.forEach((e,n)=>{t.pos.set([e.p.x,e.p.y,e.p.z],3*n),t.parent[n]=e.parent,t.rad[n]=e.rad,t.s[n]=e.s});let{branches:n,at:r}=pt(t,this.plan.map(e=>e.p),!1),i=new Map(r.map((e,t)=>[e,t]));for(let e of n)e.axon=this.plan[i.get(e.nodes.at(-1))].axon;this.branches=n,this.at=r}},Pt=e=>({p:n(),s:0,rad:e.radius,dir:n(1)});function Ft(e,n){let a=[];for(let o of e){let e=t(o.seed*3+11);for(let t of o.record.outputs){let s=t.partner===255?void 0:n.get(t.partner),c=o.axonAt[t.node];if(!s||!c)continue;let l=t.mate===y?void 0:s.dend[t.mate],u=r(o.pos,c.p),d=r(yt(s,l,e,i(u,s.pos)),i(s.pos,o.pos));h(o.rods,d,e.range(.32,.42),f.Contact,1,c.s+.6,p.Axon),a.push({a:o,b:s,pre:c,post:l??Pt(s),seed:t.node,joint:u})}let s=o.record.outputs.filter(e=>e.partner===255&&o.axonAt[e.node]&&Math.abs(o.pos.z+o.axonAt[e.node].p.z)<26),l=Math.max(1,Math.floor(s.length/5));for(let t=0;t<s.length;t+=l){let n=s[t],l=o.axonAt[n.node],d=r(o.pos,l.p),m=new g(r(d,u(e),9),n.type,o.seed*97+t,6.5),_=i(m.pos,d);h(o.rods,r(l.p,c(_),.55),e.range(.3,.4),f.Contact,.9,l.s+.6,p.Axon),a.push({a:o,b:m,pre:l,post:{p:i(d,m.pos),s:40,rad:.6,dir:c(_)},seed:n.node,joint:d})}}return a}var It={[f.D1]:`SPN`,[f.D2]:`SPN`,[f.PV]:`FS`,[f.SST]:`LTS`,[f.ChAT]:`RS`},Lt=class{cells;scope;rates;cap;net=new Ie(731);links=[];shoots=[];seeds=[];entries=new Map;moving;random=t(703);rest;extending=!1;growing=!1;dwell=0;scan=0;carried=new Map;dendHash=new Map;axonHash=new Map;planted=0;constructor(e,t,n,i,a=4){this.cells=e,this.scope=t,this.rates=i,this.cap=a,this.moving=t.cells.add([]);for(let t of e){this.net.add(t,It[t.label]);for(let e of t.branches)!e.terminal||e.axon||this.random()>.16||this.sprout(t,e.nodes.at(-1),!1)}this.links=n;for(let e of n)this.connect(e);e.forEach((e,t)=>{let n=(n,i,a)=>{for(let c=0;c<i.length;c++){let l=a[c];if(l<0||!i[c]||!i[l])continue;let u=r(e.pos,i[l].p),d=r(e.pos,i[c].p),f=Math.max(1,Math.round(o(u,d))),p=-1;for(let e=0;e<=f;e++){let r=s(u,d,e/f),a=Tt(r.x,r.y,r.z);if(a===p)continue;p=a;let o=n.get(a);o||n.set(a,o=[]),o.push(t,c,i[c].s)}}};n(this.dendHash,e.dend,e.template.parent),n(this.axonHash,e.axonAt,e.record.axon.parent)})}connect(e){e.syn=this.net.connect({pre:e.a,post:e.b,length:e.pre.s,evoked:e.reach!==void 0})}field(e){let t=0;for(let n=-2;n<=2;n++)for(let r=-2;r<=2;r++)for(let i=-2;i<=2;i++)t+=(this.axonHash.get(Tt(e.x+3*n,e.y+3*r,e.z+3*i))?.length??0)/3;return 1-Math.exp(-t/14)}plant(e){let t=new Nt(e,this.planted++%2?f.D2:f.D1,9001+this.planted*7919,t=>this.field(r(e,t)),this.rates);for(this.seeds.push(t),this.entries.set(t,this.scope.cells.add([],t)),this.net.add(t,`SPN`);this.seeds.length>this.cap;)this.remove(this.seeds[0]);return t}remove(e){this.seeds.splice(this.seeds.indexOf(e),1),this.scope.cells.remove(this.entries.get(e)),this.entries.delete(e),this.net.remove(e),this.links=this.links.filter(t=>t.a!==e&&t.b!==e),this.shoots=this.shoots.filter(t=>t.cell!==e)}sprout(e,t,n,r){let i=this.random;this.shoots.push({cell:e,base:t,path:[{p:t.p,head:t.p,size:0}],dir:r||t.dir,length:0,budget:n?i.range(16,62):i.range(4,26),rate:n?i.range(6,15):i.range(.055,.39),life:n?8:i.range(12,145),cue:n,retreat:!1})}moved(e,t){this.carried.set(e,t)}age=e=>this.net.time-(this.net.spikes(e).at(-1)??-100);get busy(){return this.net.busy||this.seeds.some(e=>e.moving)||this.links.some(e=>!e.syn)}get all(){return[...this.cells,...this.seeds]}attention(e,t){if(!t||!this.rest||o(t,this.rest)>15){this.dwell=0,this.rest=t;return}if(this.dwell+=e,this.scan-=e,this.dwell<.38||this.scan>0||(this.scan=.68,this.shoots.filter(e=>e.cue&&!e.retreat).length>=11))return;let n=1/0,r,a,s;for(let e of[...this.cells,...this.seeds.filter(e=>e.done)])if(!e.moving){for(let l of e.branches)if(!l.axon)for(let u=1;u<l.nodes.length;u+=3){let d=l.nodes[u];if(d.s<24)continue;let f=e.world(d),p=this.scope.ray(t,f.z),m=o(f,p);if(m>72||m<5)continue;let h=m+.53*Math.abs(f.z-this.scope.plane)+this.random()*9;h>=n||this.shoots.some(t=>t.cell===e&&o(t.base.p,d.p)<15)||(n=h,r=e,a=d,s=c(i(p,f)))}}r&&a&&this.sprout(r,a,!0,s)}grow(e,t,n,a){this.extending=!1,this.attention(e,a);let d=this.random;for(let f=this.shoots.length-1;f>=0;f--){let p=this.shoots[f],{cell:g,path:_,base:v}=p,y=g.world(v),b=i(y,v.p),x=r(_.at(-1).p,b),S=a&&this.dwell>.36?this.scope.ray(a,x.z):void 0,C=S?o(x,S):1/0,w=l(1-C/72)*l(this.dwell-.35)/(1+(x.z-this.scope.plane)**2/1500);p.life-=e,w>.1&&(p.life=Math.max(p.life,7)),p.life<0&&(p.retreat=!0);let T=p.retreat?-(p.cue?3:.46):C<2.1?0:(p.rate+w*7)*(1+t*.63);if(p.cue&&T>0&&p.length<p.budget&&(this.extending=!0),p.length=Math.min(p.budget,p.length+e*T),p.length<0){this.shoots.splice(f,1),p.cue||this.sprout(g,v,!1);continue}for(;_.length<=Math.ceil(p.length/1.35);){let e=_.at(-1).p;S&&w>0&&(p.dir=c(s(p.dir,c(i(S,r(b,e))),.42*w))),p.dir=c(r(p.dir,u(d),.11));let t=r(e,p.dir,1.35);_.push({p:t,head:r(t,u(d),d.range(.83,2.21)),size:d.range(.17,.42)})}let{label:E}=g,D=y;for(let e=1;e<_.length&&e-1<p.length/1.35;e++){let t=l(p.length/1.35-e+1),i=_[e],a=s(D,r(b,i.p),t);m(n,D,a,.3,.24,E,.92,0);let o=l((p.length-e*1.35)/3);if(o>0&&$(E)&&e%2==0){let e=s(a,r(b,i.head),o);m(n,a,e,.12,.12,E,.73,0),h(n,e,i.size*o,E,.88,0)}D=a}p.length>.1&&h(n,D,p.cue?.7:.3,E,.95,0)}}seedlings(e){this.growing=!1;let t=this.cells,n=(e,t,n)=>{let r=e;return n?r.axonAt[t]:t===y?Pt(e):r.dend[t]};for(let r of this.seeds)if(!r.movable&&r.ghosts<4&&this.ghost(r),!r.done){if(this.growing=!0,r.clock+=e,!r.moving){let e=[];for(let i of r.fresh())e.push(...r.touch(i,this.dendHash,this.axonHash,t,n));for(let t of e){let e={a:t.pre,b:t.post,pre:t.preNode,post:t.postNode,seed:Math.round(t.preNode.s),joint:t.at,reach:0};for(let e of this.links)e.syn&&(e.syn.evoked=!1);this.links.unshift(e),r.movable=!1}}this.scope.cells.update(this.entries.get(r),r.draw()),r.done&&(r.movable=!1)}}ghost(e){let t=this.random;for(let n of e.appeared(this.scope.plane)){if(e.ghosts>=4||t()>.4)continue;e.ghosts++;let a=r(e.pos,n.node.p),o=new g(r(a,u(t),9),t()<.5?f.D1:f.D2,e.seed*131+e.ghosts,6.5),s=c(i(o.pos,a)),l={p:i(a,o.pos),s:60,rad:n.bouton?.6:.25,dir:s};this.links.push(n.bouton?{a:e,b:o,pre:n.node,post:l,seed:Math.round(n.node.s),joint:a,reach:0}:{a:o,b:e,pre:l,post:n.node,seed:0,joint:a,reach:0})}}step(e,t,n,i){let a=[];for(let t of this.seeds)t.carry(e);for(let[e,t]of this.carried)e.moving||(e instanceof Nt&&o(e.pos,t)>1&&e.rescan(),this.carried.delete(e));this.seedlings(e),this.grow(e,t,a,n);let c=this.net.time;for(let t of this.links){if(t.reach===void 0)continue;t.reach=Math.min(1,t.reach+e*1.25),t.reach===1&&!t.syn&&this.connect(t);let n=t.syn?c-this.net.lastRelease(t.syn):1/0,l=n<0?0:Math.exp(-n*2.4),u=t.reach*(1+1.4*l)*(i===t.a||i===t.b?1.2:1),d=r(t.a.pos,t.pre.p),m=s(d,r(t.b.pos,t.post.p),Math.min(.5,(t.post.rad+.3)/(o(d,r(t.b.pos,t.post.p))||1)));h(a,d,.62*t.reach,t.a.label,.9*u,0,p.Axon),h(a,m,.4*t.reach,f.Contact,.95*u,0,p.Axon)}this.net.step(e),this.scope.cells.update(this.moving,a)}};function Rt(e,t,n){let r=[];for(let[i,[a,o]]of[[-88,112],[-175,-88],[112,165]].entries())zt(r,e,t,a,o,n,4242+i);return r}function zt(e,i,a,l,d,f,p){let m=t(p),h=(t,n,r,i,a,o,s,c=0)=>e.push(t.x,t.y,t.z,r,n.x,n.y,n.z,i,a,o,s,c),g=()=>n(m.range(-26,i+26),m.range(-26,a+26),m.range(l,d)),_=(i+52)*(a+52)*(d-l),v=new Map,y=e=>`${Math.floor(e.x/12)},${Math.floor(e.y/12)},${Math.floor(e.z/12)}`,b=e=>{let t=y(e),n=v.get(t);n?n.push(e):v.set(t,[e])},x=(e,t)=>{for(let r=-1;r<2;r++)for(let i=-1;i<2;i++)for(let a=-1;a<2;a++)for(let s of v.get(y(n(e.x+r*12,e.y+i*12,e.z+a*12)))??[])if(o(e,s)<t)return!0;return!1},S=f.map(e=>e.pos),C=g();for(let e=0;e<_*15e-5;e++){let e=m.chance(.35)?r(C,u(m),m.range(9.5,13)):g();if(x(e,8.4)||S.some(t=>o(e,t)<13))continue;b(e),C=e;let t=m.range(3.5,5);h(e,e,t,t,1,0,0,m()*60)}for(let e=0;e<_/19e5;e++){let e=g(),t=c(n(m.normal(),m.normal(),m.normal()*.3)),i=6+Math.floor(m()*12);for(let n=0;n<i;n++){let n=r(r(e,u(m),m.range(1,8)),t,m.range(-60,-30)),i=t,a=m.range(.3,.6),o=m.range(.12,.42);for(let e=0;e<14;e++){i=c(s(r(i,u(m),.22),t,.12));let e=r(n,i,7);h(n,e,a,a,0,o,0),n=e}}}for(let e=0;e<_*11e-6;e++){let e=g();for(let t=0;t<1+m()*4;t++){let t=r(e,u(m),m.range(0,2.6)),n=m.range(.2,.42);h(t,t,n,n,0,0,m.range(.3,1.1))}}}var Bt=e=>e<760?Math.max(2.25,Math.min(3,e/162)):Math.min(6.4,Math.max(2.9,e/377));function Vt(e){let a=document.createElement(`canvas`),s=a.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1,powerPreference:`low-power`});if(!s)return O(e);let c;try{c=new et(s)}catch(t){return console.warn(`Microscope unavailable`,t),O(e)}e.append(a);let l=new URLSearchParams(location.search).has(`measure`),u=matchMedia(`(prefers-reduced-motion: reduce)`),d=e.classList.contains(`ground--band`),f=e=>document.querySelector(e),p=f(`.scalebar`),m=f(`.lead`),h,g,v=0,y=0,b=0,x=Number(document.documentElement.dataset.dose||0),S=0,w,T,E,D=new Map,A=0,j=0,M=0,N=0,P=!0,F=!1;function I(){if(F)return;let r=e.getBoundingClientRect(),i=r.width<760,a=(e,t,n,i)=>[(e+n)/2-r.left,(t+i)/2-r.top,(n-e)/2,(i-t)/2],o=f(i?`.who`:`.about`)?.getBoundingClientRect();if(o){let{bottom:e}=f(`.about`)?.getBoundingClientRect()??o;c.zone=a(o.left,o.top,o.right,e);let t=i&&f(`.who h1`)?.getBoundingClientRect();c.quiet=t?a(r.left,t.top,r.right,e):c.zone}else c.quiet=c.zone=[0,r.height*.56,r.width*.58,r.height*.38];if(v===r.width&&y===r.height)return;let s=v===r.width&&i&&y&&Math.abs(y-r.height)<180;if(v=r.width,y=r.height,c.resize(v,y),s)return;W.reset(),c.scale=Bt(v),c.cells.clear(),p?.style.setProperty(`--bar`,c.scale*25+`px`),E=T=void 0;for(let e of D.values())e.remove();D.clear();let l=v/c.scale,u=y/c.scale,{cells:m,byIndex:b}=h?Ct(h,d?`band`:i?`phone`:`desktop`,l,u,!d):{cells:[],byIndex:new Map},x=d?[]:Ft(m,b);for(let e of m)xt(e,e.record.inputs,e=>b.has(e)),ut(e.rods,e.pos,m),St(e,l,u+(i?180/c.scale:0)),c.cells.add(e.rods,e),e.rods=[],d||re(e);let S=_(l,u,t(776));ut(S,n(),m),c.cells.add(S),c.fluorescence.load(Rt(l,u,m));let C=h?.report;g=new Lt(m,c,x,{inPerUm:C?.[`SPN inputs per um dendrite`]??.1,outPerUm:C?.[`SPN outputs per um axon`]??.02},i?2:4)}let L=t=>{let r=e.getBoundingClientRect();return n(t.clientX-r.x,t.clientY-r.y)},R,ne=0;function re(t){let n=document.createElement(`div`);n.className=`soma`,n.style.cssText=`position:absolute;top:0;left:0;pointer-events:auto;touch-action:none;border-radius:50%;user-select:none;width:${Math.max(44,t.radius*c.scale*2.35)}px;aspect-ratio:1`,n.onpointerenter=()=>{T=t,q()},n.onpointerleave=()=>{T=void 0,q()},n.onpointerdown=e=>{if(E||e.button!==0||u.matches)return;e.preventDefault(),n.setPointerCapture(e.pointerId);let r=L(e);E={c:t,id:e.pointerId,from:t.pos,start:r,offset:i(t.pos,c.ray(r,t.pos.z)),changed:!1},w=void 0,q()},n.onpointermove=e=>{if(!E||E.id!==e.pointerId||!t.movable)return;let n=L(e);!E.changed&&o(n,E.start)<4||(E.changed=!0,n.x=Math.max(19,Math.min(v-19,n.x)),n.y=Math.max(22,Math.min(y-22,n.y)),t.target=r(c.ray(n,t.pos.z),E.offset),t.moving=!0)},n.onlostpointercapture=n.onpointercancel=n.onpointerup=e=>{if(!E||E.id!==e.pointerId)return;let n=performance.now();E.changed?(g.moved(t,E.from),R=void 0):e.type===`pointerup`&&R===t&&n-ne<410?(g.net.fire(t),R=void 0,A=n+3500):e.type===`pointerup`&&(R=t,ne=n),E=void 0,q()},e.append(n),D.set(t,n)}let z,B=0,V=e=>!d&&!F&&!u.matches&&!c.cleft&&!!h&&e.isPrimary&&e.button===0&&!e.target.closest(`a,button,input,label,select,textarea,summary,dialog,nav,header,footer,.about,.lead,.who,.soma,.junction,[contenteditable]`);function H(e){let t=g.plant(c.ray(e,c.plane+(Math.random()-.5)*10));return re(t),A=performance.now()+1500,q(),t}window.addEventListener(`pointerdown`,e=>{z=V(e)?{q:L(e),t:performance.now(),id:e.pointerId}:void 0}),window.addEventListener(`pointerup`,e=>{let t=z,n=L(e);z=void 0,t&&t.id===e.pointerId&&V(e)&&(B?(clearTimeout(B),B=0):o(n,t.q)>8||performance.now()-t.t>650||String(getSelection()||``)||(B=window.setTimeout(()=>{B=0,H(n)},300)))}),window.addEventListener(`pointermove`,e=>{c.cleft||e.pointerType!==`mouse`||E||u.matches||d||(w=e.target.closest(`a,button,.about,header,footer`)?void 0:L(e),q())}),document.documentElement.addEventListener(`pointerleave`,()=>w=void 0);let U={exploring:!1,depth:0},W=new te(e,c,()=>g,q),G=p&&m&&!d?k(p,m,U,()=>F||u.matches||!!c.cleft,q):void 0,ie=e=>{if(u.matches||e.x<23||e.x>v-23||e.y<74||e.y>y-57)return!1;if(U.exploring)return!0;let[t,n,r,i]=c.zone;return v<760&&(e.y>n-i-22||e.x<v*.43&&e.y>92)?!1:Math.abs(e.x-t)>=r+22||Math.abs(e.y-n)>=i+22};function K(e){if(F)return;let t=(t,n,r)=>t+(n-t)*(1-Math.exp(-e*r));b+=e,S=t(S,x,.95),c.inspection=t(c.inspection,+U.exploring,5.7),c.focus=t(c.focus,U.depth,7),W.step(e),g.step(e,S,w,T),W.point(ie),c.render(b,S,g.age,T);for(let[e,t]of D){if(e instanceof Nt&&!g.seeds.includes(e)){t.remove(),D.delete(e);continue}t.style.cursor=e.movable?E?.c===e?`grabbing`:`grab`:`pointer`;let n=c.project(e.pos);t.style.transform=`translate(${n.x}px,${n.y}px) translate(-50%,-50%)`,t.style.display=u.matches||Math.abs(n.z-c.plane)>1.35*c.depth?`none`:`block`}}function q(e=!1){e&&(j=performance.now()),clearTimeout(N),F||M||document.hidden||!P||u.matches||(M=requestAnimationFrame(ae))}function ae(e){if(M=0,F||!P||u.matches||document.hidden)return;let t=W.busy||E||e<A||g.busy||Math.abs(U.depth-c.focus)>.12||Math.abs(+U.exploring-c.inspection)>.01,n=W.tilting||Math.abs(x-S)>.03||!c.cleft&&(w&&g.extending||g.growing),r=t?15:n?32:138;e-j>=r&&(K(Math.min(.18,(e-j)/1e3)),j=e),t||n?q():d||c.cleft?j=e:N=window.setTimeout(q,Math.max(1,j+r-performance.now()-8))}function oe(){d&&(c.page=getComputedStyle(document.documentElement).backgroundColor.match(/[\d.]+/g)?.slice(0,3).map(e=>e/255)),c.light=!ee()}a.addEventListener(`webglcontextlost`,()=>{W.reset(),G?.(),F=!0,a.remove();for(let e of D.values())e.remove();O(e)}),document.addEventListener(`nb-theme`,()=>{oe(),K(0)}),document.addEventListener(`visibilitychange`,()=>q(!0)),u.addEventListener(`change`,()=>{u.matches&&(W.reset(),G?.(),c.focus=c.inspection=0,E=T=void 0),w=void 0,K(0),q()}),new IntersectionObserver(([e])=>{P=e.isIntersecting,q()}).observe(e);let J=()=>{I(),K(0)};oe(),J(),q(),new ResizeObserver(J).observe(e),document.fonts.ready.then(J);let se=()=>e.classList.add(`is-ready`);C().then(e=>{h=e,v=0,J(),se(),q()}).catch(e=>{console.warn(`Circuit unavailable`,e),se()}),setTimeout(se,2500),Object.assign(window,{NB_GROUND:{dose:e=>{x=e,q()},somas:()=>g.all.map(e=>c.project(e.pos)),plant:(e,t)=>{let r=H(n(e,t));return()=>({clock:r.clock,done:r.done,locked:!r.movable,links:g.links.filter(e=>e.a===r||e.b===r).length})},fire:e=>g.net.fire(g.all[e]),circuit:()=>h?.report,scope:l?c:void 0,focus:l?e=>{U.depth=c.focus=e-(c.plane-c.focus),q()}:void 0,get tissue(){return l?g:void 0}}})}var Ht=document.getElementById(`ground`);Ht&&Vt(Ht);
const ease=x=>x<0?0:x>1?1:1-Math.pow(1-x,3);
const eio=x=>x<0?0:x>1?1:(x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2);
const cl=x=>x<0?0:x>1?1:x;
const lerp=(a,b,k)=>a+(b-a)*k;
function chrome(o){ // o:{gold,lab,labc,cnt,p,bot,botc,line}
 return `<i class="c tl" style="border-color:${o.gold}"></i><i class="c tr" style="border-color:${o.gold}"></i><i class="c bl" style="border-color:${o.gold}"></i><i class="c br" style="border-color:${o.gold}"></i>
 <div class="top"><div class="lab" style="color:${o.labc}"><i></i>${o.lab}</div><div style="color:${o.gold}">${o.cnt||''}</div></div>
 <div class="prog" style="background:${o.gold}44"><b style="display:block;height:100%;width:${(o.p*100).toFixed(2)}%;background:${o.gold}"></b></div>
 <div class="bot" style="border-top:2px solid ${o.gold}88;color:${o.gold}"><span>@nendy_services</span><span>${o.bot||''}</span></div>`;}
// seeded wobbly path for hand-drawn strokes
function rnd(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
function wob(pts,seed,amp=3){const r=rnd(seed);let d='';pts.forEach((p,i)=>{const x=p[0]+(r()-.5)*amp,y=p[1]+(r()-.5)*amp;d+=(i?' L':'M')+x.toFixed(1)+' '+y.toFixed(1)});return d}
function line(x1,y1,x2,y2,seed,n=8,amp=4){const pts=[];for(let i=0;i<=n;i++)pts.push([lerp(x1,x2,i/n),lerp(y1,y2,i/n)]);return wob(pts,seed,amp)}
function stroke(d,col,w,k,len=2000,extra=''){return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${len}" stroke-dashoffset="${(len*(1-cl(k))).toFixed(1)}" ${extra}/>`}
const LOGO=`__LOGO__`,SPI=`__SPI__`;
const img=s=>'data:image/svg+xml;utf8,'+encodeURIComponent(s);

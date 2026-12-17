import{a as e,c as t,d as n,f as r,g as i,h as a,i as o,l as s,m as c,n as l,o as u,p as d,r as f,s as p,t as m,u as h}from"./three-CO_JtjMW.js";var g=[[[200,423,-65,10],[369,380,-80,133],[483,301,-95,113],[603,188,-130,119],[744,176,-145,108],[923,260,-161,89],[1082,369,-154,106],[1236,490,-109,157],[1185,664,-98,160],[930,839,-72,86],[774,832,-54,113],[576,784,-38,104],[428,660,-22,77],[317,539,-43,105],[206,402,-64,5]],[[1505,62,0,2],[1419,88,9,13],[1278,128,26,31],[1105,191,73,70],[901,260,115,112],[730,354,124,84],[589,424,126,102],[438,426,102,146],[337,450,75,184],[452,608,68,137],[665,779,50,115],[852,835,38,87],[1059,804,25,92],[1211,690,17,130],[1267,525,7,145],[1174,408,-14,87],[1008,359,-15,87],[896,311,5,78],[831,296,0,20]],[[23,886,68,2],[103,848,92,13],[218,814,118,23],[368,774,142,48],[522,711,160,89],[699,710,90,68],[854,691,31,66],[1030,606,-1,105],[1159,481,-17,119],[1014,341,-34,58],[932,321,-56,20]],[[259,461,0,55],[380,357,70,92],[532,362,50,94],[672,352,73,60],[816,297,68,90],[934,305,27,108],[1041,365,8,76],[1142,457,0,51]]];function _(){let e=[],t=[],n=[];for(let r of g){let a=new f(r.map(([e,t,n])=>new i(e-793,496-t,n))),o=new f(r.map(([,,,e],t)=>new i(t,e,0)),!1,`catmullrom`),s=e.length/3;for(let r=0;r<=220;r++){let c=r/220,l=a.getPoint(c),u=a.getTangent(c),d=new i(-u.y,u.x,0).normalize(),f=new i().crossVectors(u,d),p=o.getPoint(c).y;for(let i=0;i<52;i++){let a=i/52*Math.PI*2,o=1+.052*Math.sin(a*3+c*34)+.03*Math.cos(a*5-c*27),u=l.clone().addScaledVector(d,p*Math.cos(a)*o).addScaledVector(f,p*Math.sin(a)*o*.79);if(e.push(u.x,u.y,u.z),t.push(.5+u.x/1586,.5+u.y/992),r<220){let e=s+r*52+i,t=s+r*52+(i+1)%52;n.push(e,t,e+52,t,t+52,e+52)}}}}let r=new l;return r.setAttribute(`position`,new o(e,3)),r.setAttribute(`uv`,new o(t,2)),r.setIndex(n),r.computeVertexNormals(),r}function v(e){let t=new Float32Array(e*3),n=4785;for(let e=0;e<t.length;e++)n=n*16807%0x7fffffff,t[e]=n/0x7fffffff;return new l().setAttribute(`position`,new o(t,3))}function y(e,t,n){let r=e.getContext(`2d`);if(!r)return;let i=new Image;i.src=`/gpt-6-3-astra-frontend-demos/08-frequency/chrome.webp`;let a=0,o=0,s=0,c,l=!0,u=new IntersectionObserver(([e])=>{l=e.isIntersecting});u.observe(e);let d=new ResizeObserver(()=>{let t=Math.min(devicePixelRatio,1.5);e.width=Math.round(e.clientWidth*t),e.height=Math.round(e.clientHeight*t),c=void 0});d.observe(e);let f=u=>{a=requestAnimationFrame(f);let d=n.current;if(!l||d.reduced&&c===d||u-o<33||!i.naturalWidth)return;c=d,d.reduced||(s+=Math.min(u-o,60)*d.motion/45e3),o=u;let{width:p,height:m}=e,h=Math.min(p*.48,m*.54),g=d.reduced?0:t.levels.bass,_=d.reduced?0:t.levels.high,v=d.distortion/100+(d.reduced?0:t.levels.mid*.4),y=.56+d.glow/120+(d.reduced?0:t.levels.amplitude*.3);if(r.fillStyle=`#030303`,r.fillRect(0,0,p,m),r.save(),r.translate(p/2,m/2),!d.mode){let e=Math.min(p*1.44,m*1.55),t=Math.max(e*.6,m*.65);r.drawImage(i,-e/2,-t/2,e,t)}if(r.globalCompositeOperation=`lighter`,d.mode===2){let e=r.createLinearGradient(-h,-h,h,h);e.addColorStop(0,`#3428ff`),e.addColorStop(.4,`#8b00ff`),e.addColorStop(.7,`#cf97ff`),e.addColorStop(1,`#3428ff`),r.strokeStyle=e,r.globalAlpha=.65;for(let e=0;e<48;e++){r.beginPath();for(let t=0;t<=180;t++){let n=t*Math.PI/90,i=h*(.66+.08*g+.25*Math.sin(e*.131+3*n+s*.56)+.23*v*Math.cos(4*n+s));r.lineTo(1.17*i*Math.cos(n),.77*i*Math.sin(n)+.1*h*Math.sin(3*n-s))}r.stroke()}}for(let e=0;e<(d.mode===1?14e3:300);e++){let t=e*.618034%1,n=8*Math.sqrt(t)+s*.37+e%6*Math.PI/3+.19*Math.cos(e)+v*Math.sin(t*5),i=h*(.12+Math.sqrt(t)*(.81+g*.14)+Math.sin(e*.474)*.11),a=d.mode===1?i*1.2*Math.cos(n):(t-.5)*p,o=d.mode===1?i*.73*Math.sin(n)-.2*a+.12*h*Math.sin(n*3+s):Math.sin(e*16+s*.045)*m*.45;r.globalAlpha=.34+.29*Math.cos(e*13)+_*.26,r.fillStyle=e%3==0?`#cf9aff`:`#761dff`;let c=1.5+Math.sin(e*.41)+_*1.4;r.fillRect(a,o,c,c)}r.restore(),e.style.filter=`brightness(`+y+`)`,e.setAttribute(`data-ready`,``)};return a=requestAnimationFrame(f),()=>{cancelAnimationFrame(a),d.disconnect(),u.disconnect()}}var b=`
uniform float time, bass, mid, high, amplitude, distortion, glow, ratio;
uniform vec2 pointer;
float hash(vec2 p) {
  vec3 p3=fract(vec3(p.xyx)*.1031);
  p3+=dot(p3,p3.yzx+33.33);
  return fract((p3.x+p3.y)*p3.z);
}
float noise(vec2 v) {
  vec2 i=floor(v), f=fract(v);
  f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
}
mat2 rot(float a) { return mat2(cos(a),sin(a),-sin(a),cos(a)); }
`,x=b+`
varying vec2 vUv;
varying vec3 vN, vP;
void main(){
  vUv=uv;
  vec3 p=position;
  vec2 q=p.xy*.003;
  float t=time*.52;
  float k=distortion*1.7+mid*.85;
  float h=noise(q*1.65+t)-.5;
  float f=noise(q*1.3-t*.89)-.5;
  p.z+=k*(h*103.+f*51.);
  p.xy+=k*vec2(h*57.,f*56.);
  p.xy=rot((sin(t+q.x*1.6)*.037+cos(t*.81-q.y*2.)*.018)*k)*p.xy;
  p.xz=rot(sin(t*.6)*.025+pointer.x*.09)*p.xz;
  p.yz=rot(sin(t*.8)*.021+pointer.y*.08)*p.yz;
  p.xy*=1.+bass*.072;
  vP=p;
  vN=normalize(normalMatrix*normal);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,ee=b+`
uniform sampler2D lacquer;
varying vec2 vUv;
varying vec3 vN,vP;
void main(){
  vec3 n=normalize(vN);
  vec3 r=reflect(vec3(0.,0.,-1.),n);
  float t=time*.45;
  float intensity=distortion+mid*.63;
  vec2 q=vUv*12.;
  float a=noise(q+t);
  float b=noise(q*1.4+vec2(a,-t));
  vec2 flow=vec2(a-.5,b-.5)*.009*intensity;
  vec3 col=texture2D(lacquer,vUv+flow).rgb;
  float energy=max(max(col.r,col.g),col.b);
  if(energy<.038) discard;
  float band=sin(r.x*5.+r.y*4.+r.z*3.+a+t);
  float clearcoat=pow(max(0.,band),26.)*.19+pow(max(0.,1.-abs(n.z)),4.)*.32;
  float shade=.92+.18*sin(vP.y*.017-vP.x*.009+t*2.+b);
  col*=shade;
  col+=vec3(.52,.22,1.)*clearcoat*smoothstep(.08,.65,energy);
  col+=vec3(.54,.16,.94)*pow(b,5.)*intensity*smoothstep(.06,.65,energy);
  col*=.74+glow*.52+amplitude*.34;
  gl_FragColor=vec4(col,1.);
}`,S=b+`
varying vec3 norm;
void main(){
  norm=normalize(normalMatrix*mat3(instanceMatrix)*normal);
  vec3 p=(instanceMatrix*vec4(position,1.)).xyz;
  p.y+=16.*sin(time*.54+p.x*.02);
  p.x+=12.*cos(time*.42+p.y*.027);
  p.xy+=pointer*15.;
  p.xy*=1.+bass*.06;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,C=b+`
varying vec3 norm;
void main(){
  vec3 n=normalize(norm);
  vec3 r=reflect(vec3(0,0,-1),n);
  float w=sin(r.y*1.36-r.x*.64+.25*r.z+.38+.2*sin(time));
  vec3 c=vec3(.06,.05,.085)+vec3(.88,.9,1.)*pow(max(0.,w),9.);
  c+=vec3(.62,.055,.96)*pow(max(0.,sin(-1.6*r.y+1.2*r.z)),6.);
  c+=vec3(.9,.69,1.)*pow(1.-max(0.,n.z),3.);
  gl_FragColor=vec4(c*(.72+glow*.57+amplitude*.23),1.);
}`,w=b+`
varying vec2 grid;
varying float depth;
void main(){
  vec3 p=position;
  float twist=sin(uv.x*25.1327+time)*.17;
  p.xy+=normal.xy*(46.+45.*mid)*sin(position.z*.025+time)*distortion;
  p.yz=rot(time*.17)*p.yz;
  p.xz=rot(pointer.x*.52+twist)*p.xz;
  p.xy=rot(pointer.y*.25+time*.13)*p.xy;
  depth=smoothstep(-330.,370.,p.z);
  p.xy*=vec2(1.36,.91)*(1.+bass*.19);
  grid=uv*vec2(180.,28.);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,T=b+`
varying vec2 grid;
varying float depth;
void main(){
  vec2 d=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.001));
  float line=1.-smoothstep(.27,1.06,min(d.x,d.y));
  vec3 c=mix(vec3(.13,.05,1.),vec3(.67,.07,1.),depth);
  c=mix(c,vec3(.84,.93,1.),pow(depth,4.));
  gl_FragColor=vec4(c*(.45+depth*.77)*(.6+glow+amplitude*.47),line*.88+.03);
}`,E=b+`
varying float power;
uniform bool vortex;
void main(){
  vec3 s=position;
  vec3 p;
  if(vortex){
    float arm=floor(s.z*6.);
    float turn=sqrt(s.x);
    float theta=turn*7.8+arm*1.0472+time*.34;
    float phase=theta*2.-time*.41;
    float spread=(s.y-.5)*(s.y-.5)*sign(s.y-.5)*3.;
    float ring=52.+turn*492.+(s.z*6.-arm)*42.+spread*165.;
    theta+=(sin(turn*8.+time)*distortion*.52+spread*.12+sin(turn*16.+arm)*.19);
    p=vec3(cos(theta)*ring,sin(theta)*ring,135.*sin(phase)*turn+spread*92.);
    p.xy*=1.+bass*.13;
    p.z+=sin(theta*3.+time)*mid*77.;
    p.yz=rot(.86+pointer.y*.38)*p.yz;
    p.xz=rot(pointer.x*.4)*p.xz;
    p.xy=rot(-.33)*p.xy;
    p.x*=1.18;
    power=(.22+.64*(1.-abs(spread)))*(.87+.29*sin(phase))+.06;
    gl_PointSize=(1.6+s.z*2.25+high*1.35)*ratio;
  }else{
    p=(s-.5)*vec3(1900.,1120.,620.);
    p.xy+=vec2(sin(s.z*30.+time*.31),cos(s.x*48.+time*.45))*32.;
    p.xy+=pointer*p.z*.14;
    power=(.24+s.z*.74)*(.75+.24*sin(time*.7+s.x*41.));
    gl_PointSize=(1.15+2.5*s.y*s.y+high*1.45)*ratio;
  }
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
}`,D=b+`
varying float power;
void main(){
  float alpha=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));
  vec3 c=mix(vec3(.11,.055,.97),vec3(.6,.03,1.),power);
  c+=vec3(.37,.52,.58)*pow(power,6.);
  gl_FragColor=vec4(c,alpha*power*(.67+glow+high*.42+amplitude*.3));
}`;function O(i,o,l){let f=i.getContext(`webgl2`,{alpha:!1,antialias:!0,powerPreference:`high-performance`});if(!f)return y(i,o,l);let g=new m({canvas:i,context:f,alpha:!1,antialias:!0});g.setClearColor(197379);let b=new h,O=new t(-793,793,496,-496,1,4e3);O.position.z=1600;let k=!1,A=!1,j=!0,M=new d().load(`/gpt-6-3-astra-frontend-demos/08-frequency/chrome.webp`,()=>{A||(k=!0,j=!0)}),N=new a,P={time:{value:0},bass:{value:0},mid:{value:0},high:{value:0},amplitude:{value:0},pointer:{value:new a},lacquer:{value:M},glow:{value:.55},distortion:{value:.5},vortex:{value:!1},ratio:{value:1}},F=(e,t)=>new n({vertexShader:e,fragmentShader:t,uniforms:P}),I=new u(_(),F(x,ee));I.material.side=2;let L=new u(new c(266,92,540,64,2,3),F(w,T));L.material.transparent=!0,L.material.depthWrite=!1,L.material.blending=2;let R=new s(v(78e3),F(E,D));R.material.transparent=!0,R.material.blending=2,R.material.depthWrite=!1,R.frustumCulled=!1;let z=[[-425,315,95,24],[-366,263,55,6],[-638,132,113,8],[-475,-329,31,11],[-547,-226,84,5],[570,-184,28,8],[654,-222,75,24],[569,69,111,6],[281,247,100,5],[405,-342,189,4],[-74,351,326,4],[483,152,140,5]],B=new e(new r(1,32,20),F(S,C),z.length),V=new p;z.forEach(([e,t,n,r],i)=>{V.position.set(e,t,n),V.rotation.z=.48*Math.sign(e*t*-1),V.scale.set(r*1.15,r*.71,r),V.updateMatrix(),B.setMatrixAt(i,V.matrix)}),b.add(I,L,R,B);let H=!1,U=()=>{let e=i.clientWidth,t=i.clientHeight;H=e/t<.87;let n=Math.min(devicePixelRatio,1.75,2100/e,Math.sqrt(3e6/(e*t)));g.setPixelRatio(n),g.setSize(e,t,!1),P.ratio.value=n;let r=H?Math.min(1520,1110*e/t+635):Math.max(1618,980*e/t),a=H?Math.max(1510,r*t/e*.68):Math.max(1080,1520*t/e);O.left=-r/2,O.right=r/2,O.top=a/2,O.bottom=-a/2,O.updateProjectionMatrix(),j=!0},W=e=>{let t=i.getBoundingClientRect();N.set((e.clientX-t.left)/t.width-.5,(e.clientY-t.top)/t.height-.5)},G=()=>N.set(0,0),K=i.closest(`section`);K.addEventListener(`pointermove`,W),K.addEventListener(`pointerleave`,G);let q=new ResizeObserver(U);q.observe(i),U();let J=0,Y=0,X,Z=!0;function Q(e){if(!Z||A)return;Y=requestAnimationFrame(Q);let t=l.current;if(t.reduced&&!j&&X===t||!k||e-J<15)return;let n=Math.min((e-J)/1e3,.065);X=t,J=e,j=!1;let r=t.reduced,a=o.levels;r||(P.time.value+=n*t.motion/45),P.bass.value=r?0:a.bass,P.mid.value=r?0:a.mid,P.high.value=r?0:a.high,P.amplitude.value=r?0:a.amplitude,P.glow.value=t.glow/100,P.distortion.value=t.distortion/100,r?P.pointer.value.set(0,0):P.pointer.value.lerp(N,1-Math.exp(-n*4)),I.visible=B.visible=t.mode===0,L.visible=t.mode===2,P.vortex.value=t.mode===1,R.geometry.setDrawRange(0,t.mode===1?H?47e3:78e3:340),g.render(b,O),i.hasAttribute(`data-ready`)||i.setAttribute(`data-ready`,``)}let $=new IntersectionObserver(([e])=>{Z=e.isIntersecting,cancelAnimationFrame(Y),Z&&(Y=requestAnimationFrame(Q))});return $.observe(i),()=>{A=!0,cancelAnimationFrame(Y),$.disconnect(),q.disconnect(),K.removeEventListener(`pointermove`,W),K.removeEventListener(`pointerleave`,G);for(let e of[I,R,L,B])e.geometry.dispose(),e.material.dispose();B.dispose(),M.dispose(),g.dispose()}}export{O as mountVisualizer};
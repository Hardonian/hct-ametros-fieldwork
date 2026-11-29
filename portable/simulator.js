/* A self-contained, depth-buffered 3D voxel campus. Coordinates use metres, Y up. */
window.FieldSimulator=(()=>{
 const ids=['briefing','baseline','placement','debrief','review','leadership'], names=['Briefing dock','Interview studio','Placement quay','Debrief lab','Faculty desk','Council hall'];
 const locations=[[-14,6],[-13,-5],[1,7],[9,-8],[14,4],[0,-10]];
 const arrivals=locations.map(([x,z])=>[x,z+2.8]);
 function mount(canvas,{onSelect,onVisit,persona}){
 const gl=canvas.getContext('webgl',{antialias:true,alpha:false,powerPreference:'low-power'});const ctx=gl?null:canvas.getContext('2d');if(!gl&&!ctx)throw Error('Canvas unavailable');
 const vert='attribute vec3 p;attribute vec3 col;uniform vec3 eye,side,up,front,offset;uniform float ratio,focal;varying vec3 c;void main(){vec3 d=p+offset-eye;float z=dot(d,front);gl_Position=vec4(dot(d,side)*focal/ratio,dot(d,up)*focal,1.002*z-.401,z);c=col;}';
 const frag='precision mediump float;varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}';
 let prog,loc,pp,cc;const shaders=[];if(gl){ prog=gl.createProgram();for(const [type,src] of [[gl.VERTEX_SHADER,vert],[gl.FRAGMENT_SHADER,frag]]){const sh=gl.createShader(type);shaders.push(sh);gl.shaderSource(sh,src);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error('Shader unavailable');gl.attachShader(prog,sh)}gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('3D unavailable');gl.useProgram(prog);gl.enable(gl.DEPTH_TEST);
 loc=Object.fromEntries(['eye','side','up','front','ratio','focal','offset'].map(n=>[n,gl.getUniformLocation(prog,n)]));pp=gl.getAttribLocation(prog,'p');cc=gl.getAttribLocation(prog,'col');gl.enableVertexAttribArray(pp);gl.enableVertexAttribArray(cc);
}
 let shapes=[];let verts=[],seed=33;const rand=()=>((seed=(seed*1664525+1013904223)>>>0)/4294967296);const buffers=[];
 function box(x,y,z,w,h,d,color){if(!gl){shapes.push({x,y,z,w,h,d,color});return}const lo=[x-w/2,y,z-d/2],hi=[x+w/2,y+h,z+d/2],rgb=[color>>16&255,color>>8&255,color&255];const pts=Array.from({length:8},(_,i)=>[i&1?hi[0]:lo[0],i&2?hi[1]:lo[1],i&4?hi[2]:lo[2]]);for(const [a,b,c,e,s] of [[2,3,7,6,1],[0,1,3,2,.81],[4,6,7,5,.93],[0,2,6,4,.78],[1,5,7,3,.87],[0,4,5,1,.68]])for(const i of [a,b,c,a,c,e])verts.push(...pts[i],...rgb.map(v=>v*s/255))}
 function mesh(){if(!gl){const list=shapes;shapes=[];return list}const b=gl.createBuffer(),n=verts.length/6;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);verts=[];buffers.push(b);return {b,n}}
 const walls=[],land=(x,z)=>Math.abs(x)<21&&Math.abs(z)<15&&((Math.abs(x+11)<10&&Math.abs(z-1)<12)||(x>-2&&x<20&&Math.abs(z)<12)||(Math.abs(z)<2.2)||(z< -6&&Math.abs(x)<12)||(z>4&&z<9&&Math.abs(x)<3));
 box(0,-1.05,0,117,.35,85,0x359d9e);
 for(let x=-20;x<=20;x+=2)for(let z=-14;z<=14;z+=2){if(!land(x,z))continue;box(x,-.74,z,2.005,.6,2.005,0xbe9c6c);box(x,-.14,z,2.01,.22,2.01,rand()>.48?0x98ba71:0xa1c178)}
 for(let k=0;k<340;k++){const x=rand()*85-42,z=rand()*57-28;if(!land(x,z))box(x,-.69,z,.3+rand()*1.6,.028,.07,rand()>.6?0x86d7cd:0x56b8b1)}
 for(let x=-18;x<19;x++){box(x,.09,0,1.03,.13,1.7,0xdaca9d);if(x%3===0)box(x,.22,0,.04,.015,1.7,0xbba87c)}
 function path(x1,z1,x2,z2){box((x1+x2)/2,.1,(z1+z2)/2,Math.abs(x1-x2)+1.15,.16,Math.abs(z1-z2)+1.15,0xdccd9d)}
 arrivals.forEach(([x,z])=>path(x,0,x,z));
 function building(i){const [x,z]=locations[i],w=[5.5,5,5,5.3,4.6,6][i],d=3.65,h=[2.3,3.1,2.4,3,3,3.5][i],tile=[0x328580,0xcd7151,0x467c71,0x508ea1,0xc47151,0x419684][i];
 walls.push([x,z,w/2+.2,d/2+.2]);box(x,.1,z,w+.65,.36,d+.65,0xdec79a);box(x,.46,z,w,h,d,0xe5c895);for(let f=0;f<4;f++){const xx=x-w/2+.65+f*(w-1.3)/3;box(xx,.94,z+d/2,.65,1.03,.11,0x366468);box(xx,1.56,z+d/2+.08,.61,.08,.08,0xbad3b3);box(xx,.89,z+d/2+.1,.82,.12,.23,0xf2dcb0)}box(x,.45,z+d/2+.09,.8,1.65,.15,0x525c4c);box(x,.55+h,z,w+.55,.28,d+.58,tile);for(let j=0;j<4;j++)box(x,.82+h+j*.21,z,w+.25-j*.32,.22,d+.05-j*.76,tile);
 if(i===5||i===1){box(x+w*.32,h+.72,z-.4,1.3,1.65,1.35,0xe3c69a);box(x+w*.32,h+2.37,z-.4,1.55,.28,1.62,tile);box(x+w*.32,h+2.65,z-.4,.9,.6,.95,tile);box(x+w*.32,h+3.25,z-.4,.13,.7,.13,0xe1b461)}
 for(const dx of [-1,1])box(x+dx*(w/2-.13),.5,z+d/2+.06,.29,h,.25,0xf3dcae)}
 locations.forEach((_,i)=>building(i));
 function tree(x,z,palm){const h=palm?2.7:1.6;box(x,.18,z,.32,h,.34,0x936a45);if(palm){box(x,h,z,.8,.7,.7,0x608953);for(const [dx,dz] of [[1,0],[0,1],[-1,0],[0,-1]])for(let j=1;j<=3;j++)box(x+dx*j*.4,h+.47-j*.16,z+dz*j*.4,dx?.69:.43,.22,dz?.69:.43,j===2?0x569456:0x397e56)}else{const c=rand()>.66?0xc67a4d:0x598b59;box(x,h-.15,z,1.55,1.38,1.47,c);box(x+.14,h+1.18,z,1.1,.67,1.04,c)}}
 for(let i=0;i<115;i++){const x=rand()*40-20,z=rand()*25-12.5;if(!land(x,z)||Math.abs(z)<1.75||locations.some(([a,b])=>Math.abs(x-a)<3.7&&(Math.abs(z-b)<3.1||Math.abs(x-a)<1.3)))continue;tree(x,z,x>0||rand()>.65)}
 for(let i=0;i<10;i++){const x=-22+i*4.8,z=-22-rand()*3,h=2+rand()*6;box(x,-.76,z,2.25,h,2.35,0x92b8a9);for(let y=1;y<h-1;y+=1.15)box(x,y,z+1.2,1.45,.32,.1,0x77a9a4)}
 for(let x=-7;x<0;x+=.5){box(x,.2,12,.46,.22,2.15,0xab8154);if(x%2===0){box(x,-.7,12.9,.2,1.7,.2,0x866342)}} 
 function robot(x,z){box(x,.16,z,.68,.68,.4,0x48635e);box(x,.82,z,.77,.67,.47,0xe9e1c1);box(x,1.49,z,.66,.53,.55,0x527c75);box(x,1.64,z+.29,.5,.16,.05,0xb5f4a4);for(const a of [-1,1])box(x+a*.5,.8,z,.19,.57,.22,0xb4cbb2)}robot(-10,1.2);robot(14,7.5);
 const ground=mesh();function human(marian){box(-.18,0,0,.27,.65,.32,0x344749);box(.18,0,0,.27,.65,.32,0x344749);box(0,.65,0,.79,.77,.45,marian?0x985b75:0xe8a45b);box(0,1.42,0,.55,.51,.48,0xc49170);box(0,1.9,0,.59,.19,.51,0x483c36);return mesh()}const om=human(false),ma=human(true);box(0,0,0,2.3,.32,.9,0xc5764c);box(-.05,.32,0,1,.47,.72,0xeee0bd);const boat=mesh();
 let px=-14,pz=8.8,sel=0,angle=.48,pitch=.64,dist=42,follow=false,motion=true,last=0,time=0,target=null,disposed=false,raf=0,drag=null,didDrag=false;
 const keys=new Set(),root=canvas.parentNode,layer=document.createElement('div');layer.className='simlayer';root.append(layer);const pins=ids.map((id,i)=>{const b=document.createElement('button');b.type='button';b.className='simpin';b.textContent=String(i+1);b.title=names[i];b.setAttribute('aria-label','Walk to '+names[i]);b.onclick=()=>{if(sel===i&&Math.hypot(px-arrivals[i][0],pz-arrivals[i][1])<1.2){onVisit(id)}else select(id,true)};layer.append(b);return b});
 const handlers=[];function listen(n,t,fn,o){n.addEventListener(t,fn,o);handlers.push(()=>n.removeEventListener(t,fn,o))}
 function select(id,notify=false){let i=ids.indexOf(id);if(i<0)return;sel=i;const [x,z]=arrivals[i];target=route(px,pz,x,z);if(Math.hypot(px-x,pz-z)<.4)target=null;if(notify)onSelect(id);pins.forEach((b,j)=>b.classList.toggle('chosen',i===j))}
 function route(sx,sz,ex,ez){
 const start=[Math.round(sx),Math.round(sz)],end=[Math.round(ex),Math.round(ez)],queue=[start],key=(x,z)=>x+','+z,parents=new Map([[key(...start),null]]);
 for(let n=0;n<queue.length;n++){const v=queue[n];if(v[0]===end[0]&&v[1]===end[1]){const out=[[ex,ez]];let u=v;while(u){out.push(u);u=parents.get(key(...u))}return out.reverse()}
 for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const a=v[0]+dx,b=v[1]+dz,k=key(a,b);if(!parents.has(k)&&!blocked(a,b)){parents.set(k,v);queue.push([a,b])}}}return null}
 function blocked(x,z){return Math.abs(x)>22||Math.abs(z)>15||walls.some(([a,b,w,d])=>Math.abs(a-x)<w&&Math.abs(b-z)<d)}
 function move(dx,dz){if(!blocked(px+dx,pz))px+=dx;if(!blocked(px,pz+dz))pz+=dz}
 listen(canvas,'keydown',e=>{if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','w','a','s','d','W','A','S','D','Enter','q','e'].includes(e.key)){e.preventDefault();keys.add(e.key.toLowerCase());if(e.key==='Enter'&&!e.repeat){const i=arrivals.findIndex(([x,z])=>Math.hypot(px-x,pz-z)<3.7);if(i>=0)onVisit(ids[i])}}});listen(canvas,'keyup',e=>keys.delete(e.key.toLowerCase()));listen(canvas,'blur',()=>keys.clear());
 listen(canvas,'pointerdown',e=>{canvas.focus({preventScroll:true});drag=[e.clientX,e.clientY];didDrag=false;canvas.setPointerCapture(e.pointerId)});listen(canvas,'pointermove',e=>{if(!drag)return;let dx=e.clientX-drag[0],dy=e.clientY-drag[1];didDrag||=Math.abs(dx)+Math.abs(dy)>2;angle-=dx*.008;pitch=Math.min(1.28,Math.max(.19,pitch+dy*.006));drag=[e.clientX,e.clientY]});listen(canvas,'pointerup',()=>{drag=null});listen(canvas,'pointercancel',()=>{drag=null});listen(canvas,'wheel',e=>{if(document.activeElement!==canvas)return;e.preventDefault();dist=Math.min(65,Math.max(7,dist+e.deltaY*.035))},{passive:false});
 function draw(m,x,y,z){gl.uniform3f(loc.offset,x,y,z);gl.bindBuffer(gl.ARRAY_BUFFER,m.b);gl.vertexAttribPointer(pp,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(cc,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,m.n)}

 const palette=new Map();
 function tint(col,shade){const key=col+','+shade;if(!palette.has(key)){const rgb=[col>>16&255,col>>8&255,col&255];palette.set(key,'rgb('+rgb.map(v=>Math.round(v*shade)).join(',')+')')}return palette.get(key)}
 function paintCPU(eye,side,up,front,f,r){
 const w=canvas.width,h=canvas.height,S=w/2*f/r,T=h/2*f;
 ctx.fillStyle='#aad8d6';ctx.fillRect(0,0,w,h);const skyline=h*.5+T*front[1]/up[1];ctx.fillStyle='#429fa0';ctx.fillRect(0,Math.max(0,skyline),w,h);
 const calls=[];function add(list,ox,oy,oz){for(const o of list){if(o.w>100)continue;const x=o.x+ox,y=o.y+oy,z=o.z+oz,l=x-o.w/2,R=x+o.w/2,B=y+o.h,n=z-o.d/2,F=z+o.d/2;
 const cx=x-eye[0],cy=y+o.h/2-eye[1],cz=z-eye[2],dep=cx*front[0]+cy*front[1]+cz*front[2];if(dep<.3)continue;
 const points=[];for(let j=0;j<8;j++){const dx=(j&1?R:l)-eye[0],dy=(j&2?B:y)-eye[1],dz=(j&4?F:n)-eye[2],d=dx*front[0]+dy*front[1]+dz*front[2];points.push(d>.2?[w/2+S*(dx*side[0]+dz*side[2])/d,h/2-T*(dx*up[0]+dy*up[1]+dz*up[2])/d,d]:null)}
 function face(a,b,c,d,shade){let q=[points[a],points[b],points[c],points[d]];if(q.some(p=>!p)||q.every(p=>p[0]<0)||q.every(p=>p[0]>w)||q.every(p=>p[1]<0)||q.every(p=>p[1]>h))return;
 const depth=q.reduce((sum,p)=>sum+p[2],0)/4;calls.push([depth,q,tint(o.color,shade)])}
 if(eye[1]>B)face(2,3,7,6,1);if(eye[2]>F)face(4,6,7,5,.9);if(eye[2]<n)face(0,1,3,2,.82);if(eye[0]>R)face(1,5,7,3,.86);if(eye[0]<l)face(0,2,6,4,.76)
 }}
 add(ground,0,0,0);add(persona==='marian'?ma:om,px,land(px,pz)?.27:-.44,pz);add(boat,-3+Math.sin(time*.2)*4,-.45,14);
 calls.sort((a,b)=>b[0]-a[0]);for(const [,q,color] of calls){ctx.fillStyle=color;ctx.beginPath();ctx.moveTo(...q[0].slice(0,2));for(let i=1;i<4;i++)ctx.lineTo(q[i][0],q[i][1]);ctx.closePath();ctx.fill()}}
 function frame(t){if(disposed)return;raf=requestAnimationFrame(frame);if(document.hidden||canvas.hidden||canvas.offsetParent===null||t-last<32)return;const dt=Math.min((t-last)/1000,.07);last=t;if(motion)time+=dt;
 const sin=Math.sin(angle),cos=Math.cos(angle);let dx=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft')),dz=Number(keys.has('s')||keys.has('arrowdown'))-Number(keys.has('w')||keys.has('arrowup'));if(dx||dz){target=null;const k=dt*6/Math.hypot(dx,dz);move((cos*dx+sin*dz)*k,(-sin*dx+cos*dz)*k)}else if(target?.length){const [x,z]=target[0],d=Math.hypot(x-px,z-pz);if(d<.16)target.shift();else{const k=Math.min(d,dt*10)/d;move((x-px)*k,(z-pz)*k);if(blocked(px+(x-px)*k,pz+(z-pz)*k))target=null}}
 if(keys.has('q'))angle-=dt;if(keys.has('e'))angle+=dt;
 const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const ratio=w/h,res=gl?Math.min(devicePixelRatio||1,1.5):Math.min(1,880/w);if(canvas.width!==Math.round(w*res)||canvas.height!==Math.round(h*res)){canvas.width=Math.round(w*res);canvas.height=Math.round(h*res)}
 const cp=Math.cos(pitch),sp=Math.sin(pitch),tx=follow?px:0,tz=follow?pz:0,dd=follow?Math.min(dist,13):dist,eye=[tx+dd*sin*cp,1.3+dd*sp,tz+dd*cos*cp],side=[cos,0,-sin],up=[-sin*sp,cp,-cos*sp],front=[-sin*cp,-sp,-cos*cp],f=1.83;
 if(gl){ gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.68,.84,.81,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);for(const [n,v] of Object.entries({eye,side,up,front}))gl.uniform3fv(loc[n],v);gl.uniform1f(loc.ratio,ratio);gl.uniform1f(loc.focal,f);
 draw(ground,0,0,0);draw(persona==='marian'?ma:om,px,land(px,pz)?.27:-.44,pz);draw(boat,-3+Math.sin(time*.2)*4,-.45+Math.sin(time*2)*.05,14);
}else paintCPU(eye,side,up,front,f,ratio);
 const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];pins.forEach((b,i)=>{const [x,z]=locations[i],d=[x-eye[0],(i===1||i===5?7.5:5.25)-eye[1],z-eye[2]],dep=dot(d,front),xx=(1+dot(d,side)*f/ratio/dep)*50,yy=(1-dot(d,up)*f/dep)*50;b.hidden=dep<1||xx<2||xx>98||yy<4||yy>95;if(!b.hidden){b.style.left=xx+'%';b.style.top=yy+'%'}})}
 select('briefing');raf=requestAnimationFrame(frame);return {select,setPersona(id){persona=id},setMotion(v){motion=v},camera(){follow=!follow;return follow},zoom(delta){dist=Math.min(65,Math.max(7,dist+delta))},destroy(){disposed=true;cancelAnimationFrame(raf);handlers.forEach(f=>f());layer.remove();buffers.forEach(b=>gl.deleteBuffer(b));shaders.forEach(s=>gl.deleteShader(s));gl?.deleteProgram(prog)}}
 }
 return {mount}
})();

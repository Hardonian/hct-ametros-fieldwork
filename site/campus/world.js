/* Original isometric artwork and keyboard/touch exploration. No external assets. */
(function(){
'use strict';
const W=800,H=400;
const stations=[
 ['briefing','Briefing',[116,119],1],['baseline','Baseline',[246,73],4],['placement','Placement',[410,37],8],
 ['debrief','Debrief',[581,89],11],['review','Faculty review',[556,231],16],['leadership','Leadership',[688,185],19]
].map(([id,name,pin,gate],i)=>({id,name,pin,gate,i}));
const nodes=[[73,205],[154,216],[188,199],[215,212],[262,189],[295,205],[355,234],[391,217],[432,197],[504,232],[561,205],[609,182],[462,252],[511,276],[553,296],[546,311],[573,325],[607,309],[663,283],[709,305],[121,232],[171,237],[206,220],[247,240],[259,247],[293,264],[341,242],[322,224],[639,172]];
const edges=[[0,20],[20,1],[1,2],[2,3],[3,4],[4,5],[5,27],[27,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,28],[9,12],[12,13],[13,14],[14,15],[15,16],[16,17],[17,18],[18,19],[20,21],[21,22],[22,3],[22,23],[23,24],[24,25],[25,26],[26,6],[6,12]];
const main=[[27,185],[64,167],[49,160],[111,130],[135,141],[162,128],[148,121],[214,89],[245,104],[274,90],[310,108],[354,87],[397,108],[435,90],[469,106],[498,92],[553,119],[575,108],[622,131],[642,122],[662,132],[685,121],[744,149],[725,159],[746,169],[703,190],[689,183],[660,197],[673,203],[624,227],[609,220],[565,242],[553,236],[488,267],[471,259],[438,275],[409,261],[391,270],[359,254],[335,267],[304,252],[283,262],[242,242],[210,257],[191,248],[165,261],[129,243],[107,254],[64,233],[79,226],[37,206],[52,199]];
const isle=[[471,302],[553,263],[576,274],[620,253],[648,266],[695,243],[731,260],[744,254],[791,277],[780,283],[808,297],[747,327],[730,319],[671,348],[643,335],[590,361],[564,349],[546,358],[508,339],[487,349],[445,328],[460,320],[446,313]];
const ferry=[[24,311],[72,325],[129,343],[180,352],[220,350],[267,339],[311,324],[354,309],[396,295],[421,298],[417,315],[373,340],[322,355],[270,369],[211,377],[150,375],[88,361],[44,340],[22,326]];
const rnd=Math.round, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]),mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
function random(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);}
function box(c,x,y,w,h,k){if(w<=0||h<=0)return;c.fillStyle=k;c.fillRect(rnd(x),rnd(y),Math.max(1,rnd(w)),Math.max(1,rnd(h)));}
function poly(c,a,k){c.beginPath();a.forEach(([x,y],i)=>i?c.lineTo(rnd(x),rnd(y)):c.moveTo(rnd(x),rnd(y)));c.closePath();c.fillStyle=k;c.fill();}
function line(c,x,y,X,Y,k,n=1){x=rnd(x);y=rnd(y);X=rnd(X);Y=rnd(Y);const dx=Math.abs(X-x),sx=x<X?1:-1,dy=-Math.abs(Y-y),sy=y<Y?1:-1;let e=dx+dy;c.fillStyle=k;for(;;){c.fillRect(x,y,n,n);if(x===X&&y===Y)break;const t=e*2;if(t>=dy){e+=dy;x+=sx;}if(t<=dx){e+=dx;y+=sy;}}}
function oval(c,x,y,rx,ry,k){for(let j=-Math.floor(ry);j<=Math.floor(ry);j++){const d=Math.max(0,rnd(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry)))));box(c,x-d,y+j,d*2+1,1,k);}}
function inside(x,y,P){let b=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],c=P[j];if((a[1]>y)!==(c[1]>y)&&x<(c[0]-a[0])*(y-a[1])/(c[1]-a[1])+a[0])b=!b;}return b;}
const water=(x,y)=>y>100&&![main,isle].some(P=>inside(x,y,P)||inside(x,y-13,P));
function sky(c){
 let g=c.createLinearGradient(0,0,0,110);g.addColorStop(0,'#88d5df');g.addColorStop(.55,'#c4e5d5');g.addColorStop(1,'#ffe1a5');c.fillStyle=g;c.fillRect(0,0,W,115);
 oval(c,667,45,22,22,'#f4e8b5');oval(c,667,45,16,16,'#fff1b9');
 function cloud(x,y,s){const b=(i,j,w,h,k)=>box(c,x+i*s,y+j*s,w*s,h*s,k);b(0,8,53,3,'#c9ded0');b(4,7,49,3,'#f9f0d1');b(11,4,16,5,'#f7efd6');b(18,2,16,6,'#fff4db');b(24,0,7,4,'#fff4db');b(32,4,9,4,'#fff6df');}
 [[8,28,1.3],[131,14,.7],[195,40,1.5],[318,16,.76],[482,30,1.24],[588,12,.75],[733,33,1.14],[73,61,.6]].forEach(a=>cloud(...a));
 poly(c,[[0,104],[0,79],[24,75],[56,80],[83,68],[106,77],[142,65],[185,81],[219,68],[260,84],[302,69],[337,78],[367,65],[392,78],[430,64],[470,79],[503,67],[529,75],[553,66],[600,77],[637,65],[674,78],[708,67],[750,78],[783,70],[800,76],[800,105]],'#a3c9c0');
 const r=random(7231);for(let i=0;i<114;i++){const x=i*7.2,h=6+r()*21,w=4+r()*10;box(c,x,101-h,w,h,i%4?'#87b9b6':'#92c1b8');if(h>18)box(c,x+2,98-h,w-4,3,'#87b9b6');}
 box(c,77,34,1,56,'#8cb2b3');box(c,76,56,3,38,'#78a2ac');box(c,72,54,11,3,'#7ea9af');box(c,75,52,6,3,'#87afb0');
 for(let i=0;i<5;i++)box(c,602+i*2,86-i*8,17-i*3,15+i*8,'#7ba8ae');box(c,611,31,1,24,'#82aeb1');
 poly(c,[[0,103],[0,97],[28,94],[58,96],[90,92],[121,96],[156,93],[183,97],[225,92],[265,97],[291,93],[333,96],[387,91],[430,96],[466,92],[500,96],[533,93],[579,96],[618,91],[658,96],[700,92],[750,96],[800,92],[800,104]],'#7bb4ad');
 g=c.createLinearGradient(0,100,0,H);g.addColorStop(0,'#a8ddc7');g.addColorStop(.15,'#6ed0bd');g.addColorStop(.4,'#35bdb2');g.addColorStop(.75,'#149ba5');g.addColorStop(1,'#117e93');c.fillStyle=g;c.fillRect(0,100,W,H-100);
 box(c,0,100,W,1,'#d7e8c1');for(let i=0;i<1400;i++){const x=r()*W,y=102+r()*298;c.globalAlpha=.18+r()*.37;box(c,x,y,1+r()*(2+(y-97)*.061),1,['#98dfc9','#a3dfca','#48c2b8','#1c899b','#58c5bf'][i%5]);}c.globalAlpha=1;
 for(let i=0;i<85;i++){let y=103+r()*43;box(c,665+(r()-.5)*((147-y)*1.2+11),y,2+r()*8,1,'#b7e2c3');}
 function sail(x,y,s){poly(c,[[x,y-13*s],[x-8*s,y-2*s],[x,y-2*s]],'#fff7d4');poly(c,[[x+2*s,y-11*s],[x+7*s,y-2*s],[x+2*s,y-2*s]],'#eac197');box(c,x,y-14*s,1,14*s,'#6a8f8b');box(c,x-8*s,y,16*s,1,'#518b8b');}
 sail(51,119,.8);sail(755,125,.77);sail(322,106,.45);
}
function island(c,P,h,seed){
 const r=random(seed),offset=n=>P.map(([x,y])=>[x,y+n]);poly(c,offset(h+8),'#67c9b4');poly(c,offset(h+5),'#9adcc1');poly(c,offset(h+3),'#397f84');
 for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];if(a[0]<=b[0])continue;const lit=b[1]<a[1];const shelf=(s,e,k)=>poly(c,[[a[0],a[1]+s],[b[0],b[1]+s],[b[0],b[1]+e],[a[0],a[1]+e]],k);shelf(0,h,lit?'#b49870':'#938371');shelf(h-4,h,lit?'#a99c79':'#80907a');shelf(4,8,lit?'#e2c48b':'#c8ad7d');shelf(0,4,lit?'#799450':'#5f8157');for(let j=0,n=dist(a,b)/6;j<n;j++){const p=mix(a,b,r()),y=4+r()*(h-4),len=2+r()*4;line(c,p[0]-len,p[1]+y+(lit?-len*.48:len*.48),p[0],p[1]+y,lit?'#cfb386':'#b6aa88');if(j%4===0)box(c,p[0],p[1],2,4+r()*7,lit?'#83a058':'#6a875c');}}
 poly(c,P,'#91b967');c.save();c.beginPath();P.forEach((a,i)=>i?c.lineTo(...a):c.moveTo(...a));c.closePath();c.clip();
 let xs=P.map(p=>p[0]),ys=P.map(p=>p[1]),l=Math.min(...xs),t=Math.min(...ys),w=Math.max(...xs)-l,h1=Math.max(...ys)-t;
 for(let i=0;i<120;i++){const x=l+r()*w,y=t+r()*h1,dx=5+r()*20,dy=dx*.48;poly(c,[[x,y],[x+dx,y+dy],[x+dx+9,y+dy-4],[x+9,y-4]],['#98bc69','#86b365','#9dbf6c','#8cb664'][i%4]);}
 for(let i=0;i<1500;i++){let x=l+r()*w,y=t+r()*h1;box(c,x,y,1+r()*2,1,i%3?'#a8c773':'#7da45e');if(i%7===0){box(c,x+1,y-1,1,1,'#b5ce7d');box(c,x-1,y-2,1,2,'#7ba55d');}}
 c.restore();P.forEach((a,i)=>line(c,...a,...P[(i+1)%P.length],'#acd075'));
}
function pave(c,x,y,rx,ry,k='#e8cda0'){poly(c,[[x-rx,y],[x,y-ry],[x+rx,y],[x,y+ry]],'#9b986e');poly(c,[[x-rx+1,y-1],[x,y-ry-1],[x+rx-1,y-1],[x,y+ry-1]],k);}
function roads(c){
 const sites=edges.filter(([i,j])=>i!==12&&i!==13&&!(i===24&&j===25)&&!(i===25&&j===26));c.lineCap='round';c.lineJoin='round';
 for(const [k,w] of [['#809467',12],['#c4ae81',10],['#ead0a3',8]]){c.strokeStyle=k;c.lineWidth=w;c.beginPath();for(const [i,j] of sites){c.moveTo(...nodes[i]);c.lineTo(...nodes[j]);}c.stroke();}
 [[154,216,18,8],[262,189,20,9],[432,197,23,10],[609,182,20,9],[573,325,21,9],[709,305,22,10],[355,234,25,11],[121,231,12,6]].forEach(p=>pave(c,...p));
 const r=random(5324);sites.forEach(([i,j])=>{for(let k=0;k<9;k++){const p=mix(nodes[i],nodes[j],r());box(c,p[0]+r()*5-2,p[1]+r()*5-2,1+r()*2,1,k%2?'#d8bc92':'#f5dcb2');}});
 function bridge(a,b,w,rail){const d=dist(a,b),nx=(b[1]-a[1])/d*w,ny=-(b[0]-a[0])/d*w;const pts=[[a[0]-nx,a[1]-ny],[a[0]+nx,a[1]+ny],[b[0]+nx,b[1]+ny],[b[0]-nx,b[1]-ny]];poly(c,pts.map(p=>[p[0],p[1]+4]),'#776f58');poly(c,pts,'#d1ac7b');for(let i=0;i<d;i+=4){const p=mix(a,b,i/d);line(c,p[0]-nx,p[1]-ny,p[0]+nx,p[1]+ny,'#a98b67');}
 for(let i=12;i<d-6;i+=21){const p=mix(a,b,i/d);box(c,p[0]-nx,p[1]-ny+1,2,11,'#8b7c60');}
 if(rail){for(const s of [-1,1]){const A=[a[0]+s*nx,a[1]+s*ny],B=[b[0]+s*nx,b[1]+s*ny];line(c,A[0],A[1]-6,B[0],B[1]-6,'#8e795f',2);line(c,A[0],A[1]-7,B[0],B[1]-7,'#f1d8aa');for(let j=0;j<=d;j+=11){const p=mix(A,B,j/d);box(c,p[0],p[1]-6,2,7,'#95795b');}}}}
 bridge(nodes[12],nodes[14],6,true);bridge(nodes[24],nodes[25],4,false);bridge(nodes[25],nodes[26],4,false);
}
const iso=(x,y,u,v,z=0)=>[x+u-v,y+(u+v)*.49-z];
const palettes={sand:['#ffe1a6','#e9c48e','#c69b73','#f8d5a2'],ivory:['#f7e6bc','#ebd9ad','#c2bfa3','#fff0cd'],terra:['#efa17d','#c87e64','#ab6b5c','#f2b391'],sea:['#83ceba','#60aaa0','#47888d','#a9ddbd'],glass:['#92cfc0','#5a9997','#407c87','#b0d8ba'],slate:['#658c88','#4c7475','#395f67','#85a592']};
function cube(c,x,y,u,v,h,k,z=0){
 if(typeof k==='string')k=palettes[k];const p=(i,j,t)=>iso(x,y,i,j,t);
 poly(c,[p(0,v,z),p(u,v,z),p(u,v,z+h),p(0,v,z+h)],k[1]);poly(c,[p(u,0,z),p(u,v,z),p(u,v,z+h),p(u,0,z+h)],k[2]);poly(c,[p(0,0,z+h),p(u,0,z+h),p(u,v,z+h),p(0,v,z+h)],k[0]);line(c,...p(0,v,z+h),...p(u,v,z+h),k[3]);line(c,...p(u,v,z+h),...p(u,0,z+h),k[3]);
}
function windows(c,x,y,u,v,side,base,high,wide=6,space=9,arch=false,frame='#e1c49c',glass='#7aaba6',inset='#3e626c'){
 const p=(d,z)=>side==='L'?iso(x,y,d,v,z):iso(x,y,u,d,z),max=side==='L'?u:v;
 for(let d=3;d+wide<max;d+=space){const q=(a,z)=>p(d+a,z),f=(l,r,bt,btp,k)=>poly(c,[q(l,bt),q(r,bt),q(r,btp),q(l,btp)],k);f(-1,wide+1,base-1,base+high+1,frame);
 if(arch)poly(c,[q(0,base),q(wide,base),q(wide,base+high-2),q(wide*.52,base+high+1),q(1,base+high-1),q(0,base+high-3)],inset);else f(0,wide,base,base+high,inset);
 f(1,wide-1,base+2,base+high*.55,glass);if(wide>7)line(c,...q(wide*.52,base),...q(wide*.52,base+high-1),frame);}
}
function roof(c,x,y,u,v,h,rise,pal){
 const p=(i,j,z)=>iso(x,y,i,j,z),mid=v/2;
 poly(c,[p(-2,-2,h),p(u+2,-2,h),p(u+2,mid,h+rise),p(-2,mid,h+rise)],pal[0]);poly(c,[p(u+2,-2,h),p(u+2,v+2,h),p(u+2,mid,h+rise)],pal[2]);poly(c,[p(-2,v+2,h),p(u+2,v+2,h),p(u+2,mid,h+rise),p(-2,mid,h+rise)],pal[1]);
 for(let i=2;i<u;i+=6)line(c,...p(i,v+2,h),...p(i,mid,h+rise),pal[3]);line(c,...p(-2,mid,h+rise),...p(u+2,mid,h+rise),pal[4],2);line(c,...p(-2,v+2,h),...p(u+2,v+2,h),pal[4]);
}
const redRoof=['#eeab83','#d58c6d','#b77060','#e9a085','#ffc098'],blueRoof=['#a3d6bd','#6fb0a5','#558e90','#8dc5b1','#b1dfc0'];
function canopy(c,x,y,v,z,len,ex,color,lip){const p=(i,j,h)=>iso(x,y,i,j,h);poly(c,[p(1,v,z),p(len,v,z),p(len,v+ex,z-2),p(1,v+ex,z-2)],color);line(c,...p(1,v+ex,z-2),...p(len,v+ex,z-2),lip,2);}
function shadow(c,x,y,u,v){poly(c,[[x-v,y+v*.49],[x+u-v+7,y+(u+v)*.49+3],[x+u+12,y+u*.49-3],[x+9,y-3]],'rgba(35,77,71,.26)');}
function dome(c,x,y,rx,hi){
 for(let i=0;i<=hi;i++){const t=i/hi,n=rnd(rx*Math.sqrt(Math.max(0,1-(1-t)*(1-t))));box(c,x-n,y-hi+i,2*n+1,1,'#338c8a');box(c,x-n+1,y-hi+i,n*1.25,1,'#64b5a0');box(c,x-n*.52,y-hi+i,n*.55,1,'#90d0b0');if(i>3&&i%4===0)box(c,x+n*.47,y-hi+i,n*.32,1,'#4a9c92');}
 oval(c,x,y,rx,3,'#4e9288');line(c,x-rx,y,x,y+3,'#acd1aa');line(c,x,y+3,x+rx,y,'#4a827a');box(c,x,y-hi-7,1,7,'#8c7d50');box(c,x-1,y-hi-4,3,2,'#edc269');
}
function welcome(c){const x=116,y=172,u=43,v=27,h=25;shadow(c,x,y,u,v);cube(c,x,y,u,v,h,'ivory');
 windows(c,x,y,u,v,'L',3,15,7,10);windows(c,x,y,u,v,'R',4,11,6,10);roof(c,x,y,u,v,h,12,redRoof);canopy(c,x,y,v,14,35,6,'#7abda6','#a4d5b3');
 for(const i of [2,34])line(c,...iso(x,y,i,v+6,12),...iso(x,y,i,v+6,0),'#e6d6a8',2);
 const a=iso(x,y,14,v+6,15);box(c,...a,12,5,'#365c64');box(c,a[0]+2,a[1]+2,8,1,'#d3e5b8');cube(c,146,177,12,12,12,'sand');roof(c,146,177,12,12,12,5,redRoof);
}
function baseline(c){const x=240,y=129,u=54,v=32,h=35;shadow(c,x,y,u,v);cube(c,x,y,u,v,h,'ivory');
 for(const s of ['L','R'])windows(c,x,y,u,v,s,4,12,7,10);cube(c,x,y,u,v,3,'sea',18);for(const s of ['L','R'])windows(c,x,y,u,v,s,23,8,7,10,false,'#d5d8ae');cube(c,x,y,u,v,3,'slate',h-2);cube(c,x,y,u,v,2,'sea',h+1);cube(c,x+1,y+5,40,21,5,'glass',h+3);roof(c,x+1,y+5,40,21,h+8,7,blueRoof);cube(c,x+42,y+7,6,7,4,'ivory',h+3);canopy(c,x,y,v,8,49,4,'#f2bd8a','#e4a77b');}
function palace(c){const x=397,y=122,u=63,v=39,h=33;shadow(c,x,y,u,v);cube(c,x,y,u,v,h,'sand');
 for(const s of ['L','R'])windows(c,x,y,u,v,s,3,16,8,11,true,'#ead0a0','#9ca17d','#626956');cube(c,x,y,u,v,4,'ivory',h-6);cube(c,x,y,u,v,4,'sand',h-1);
 for(let i=2;i<u-2;i+=7){let p=iso(x,y,i,v,h+3);cube(c,...p,3,3,3,'sand');}for(let i=2;i<v-2;i+=7){let p=iso(x,y,u,i,h+3);cube(c,...p,3,3,3,'sand');}
 const bx=405,by=126;cube(c,bx,by,26,22,11,'ivory',h+2);const d=iso(bx,by,13,11,h+13);oval(c,d[0],d[1],18,8,'#d0b481');oval(c,d[0],d[1]-2,17,7,'#f0d8a2');dome(c,d[0],d[1]-3,16,13);
 for(const [tx,ty] of [[369,145],[451,148]]){cube(c,tx,ty,8,7,36,'sand');cube(c,tx,ty,8,7,3,'ivory',35);const p=iso(tx,ty,4,3,39);dome(c,...p,5,5);}
 canopy(c,x,y,v,14,59,7,'#ebcb94','#f5dda7');for(let i=3;i<60;i+=11)line(c,...iso(x,y,i,v+6,11),...iso(x,y,i,v+6,0),'#e5c999',2);}
function studio(c){const x=578,y=135,u=49,v=33,h=28;shadow(c,x,y,u,v);cube(c,x,y,u,v,h,'ivory');windows(c,x,y,u,v,'L',4,13,7,10,true);windows(c,x,y,u,v,'R',4,11);cube(c,x,y,u,v,3,'terra',h-1);cube(c,x+1,y+3,u-8,v-8,4,'sand',h+2);
 for(let i=0;i<3;i++){const a=iso(x,y,7+i*10,6,h+5);roof(c,...a,8,14,2,5,redRoof);}cube(c,610,152,14,11,27,'sand');cube(c,610,152,14,11,3,'ivory',26);windows(c,610,152,14,11,'L',15,7,5,8,true);
 canopy(c,x,y,v,12,45,5,'#cd8b68','#ecae84');}
function archive(c){const x=554,y=280,u=43,v=29,h=26;shadow(c,x,y,u,v);cube(c,x,y,u,v,h,'terra');windows(c,x,y,u,v,'L',3,15,8,11,true,'#e0af86');windows(c,x,y,u,v,'R',4,11,6,9,false,'#cc997b');roof(c,x,y,u,v,h,9,blueRoof);const p=iso(x,y,26,11,h+8);cube(c,...p,7,8,6,'ivory');canopy(c,x,y,v,12,37,5,'#f1c68e','#e6af7c');}
function forum(c){const x=685,y=253,u=48,v=30,h=39;shadow(c,x,y,u,v);cube(c,x,y,u,v,h,'glass');
 for(const s of ['L','R'])for(const b of [4,15,26])windows(c,x,y,u,v,s,b,7,8,10,false,s==='L'?'#83aba1':'#649294','#76b3a9','#39697a');
 for(const z of [12,23,36])cube(c,x,y,u,v,2,'ivory',z);cube(c,x-1,y-1,u+2,v,3,'slate',h);cube(c,x+1,y+3,u-8,v-6,3,'ivory',h+3);cube(c,x+1,y+5,25,16,6,'sea',h+6);
 const f=iso(x,y,27,9,h+8);line(c,f[0],f[1],f[0],f[1]-11,'#435f67');poly(c,[[f[0]+1,f[1]-11],[f[0]+10,f[1]-10],[f[0]+7,f[1]-7],[f[0]+1,f[1]-8]],'#ed9678');}
function palm(c,x,y,s,flip=1){
 oval(c,x+5*s,y,10*s,2*s,'rgba(47,91,72,.28)');const X=x+3*s*flip,Y=y-20*s;
 line(c,x-1,y-1,X-1,Y,'#786c4d',Math.max(1,rnd(3*s)));line(c,x+1,y-2,X+1,Y+2,'#c8a370',Math.max(1,rnd(s)));
 for(let i=4;i<17*s;i+=4)box(c,x+flip*i*.15,y-i,3*s,1,'#8a7457');
 for(const [dx,dy,dir,col] of [[-12,-5,-1,'#397b67'],[11,-5,1,'#357968'],[-14,3,-1,'#42886a'],[13,3,1,'#4d926b'],[-10,7,-1,'#408367'],[9,8,1,'#398467'],[-4,-9,-1,'#5b9e6d'],[6,-8,1,'#71a96b']]){
  const tx=X+dx*s,ty=Y+dy*s,bx=X+dx*s*.64,by=Y+(dy*.46-3)*s;
  poly(c,[[X,Y],[bx,by-1.5*s],[tx,ty],[tx+dir*s,ty+3*s],[bx,by+2*s],[X,Y+2*s]],col);
  line(c,X,Y-1,bx,by-2*s,'#87b773',Math.max(1,rnd(s)));for(let i=2;i<=5;i++){const t=i/6;const p=mix([X,Y],[tx,ty],t);box(c,p[0],p[1]+(dy>0?0:-1)*s,s,2.2*s,col);}
 }
 box(c,X-2*s,Y,3*s,2*s,'#c4a067');
}
function maple(c,x,y,s,kind){
 const a=kind==='gold'?['#846e44','#ad763e','#d08e43','#e5a14e','#f1b662']:kind==='red'?['#95684c','#b2674e','#cc7757','#e18a62','#efa071']:['#486e52','#558354','#709851','#8eaa59','#acce73'];
 const p=(a,b)=>[x+a*s,y+b*s];oval(c,x+4*s,y+1,10*s,2*s,'rgba(49,87,66,.26)');box(c,x-s,y-12*s,3*s,12*s,'#826c53');line(c,...p(0,-9),...p(5,-15),'#8d7556',Math.max(1,rnd(s)));
 const outline=[[-12,-11],[-12,-16],[-9,-16],[-11,-20],[-8,-19],[-7,-24],[-4,-23],[-2,-27],[0,-25],[3,-29],[6,-23],[9,-24],[9,-21],[12,-21],[11,-17],[14,-16],[11,-13],[12,-10],[6,-8],[4,-9],[1,-7],[-4,-9],[-6,-8],[-8,-11]];
 poly(c,outline.map(q=>p(...q)),a[0]);poly(c,outline.map(([i,j])=>p(i*.91,j-2)),a[2]);
 poly(c,[[-11,-17],[-6,-21],[-7,-23],[-3,-23],[-1,-27],[1,-26],[3,-28],[4,-23],[7,-22],[4,-18],[7,-16],[1,-16],[-2,-13],[-4,-16],[-8,-15]].map(q=>p(...q)),a[3]);
 box(c,x-6*s,y-20*s,4*s,2*s,a[4]);box(c,x,y-23*s,3*s,2*s,a[4]);box(c,x+5*s,y-15*s,5*s,2*s,a[1]);box(c,x-2*s,y-11*s,4*s,s,a[1]);
}
function pine(c,x,y,s){
 oval(c,x+3*s,y+1,8*s,2*s,'rgba(45,83,67,.25)');box(c,x-1*s,y-7*s,3*s,7*s,'#867657');
 for(let i=0;i<3;i++){const h=15-i*3,w=9-i*2,base=y-(3+i*6)*s;poly(c,[[x,base-h*s],[x+w*s,base-2*s],[x+w*s,base],[x+2*s,base+2*s],[x-w*s,base-1*s]],i%2?'#377a67':'#326e60');poly(c,[[x,base-h*s],[x+1*s,base-3*s],[x-3*s,base-2*s],[x-w*s,base-1*s]],i%2?'#6aa16f':'#5c946c');}}
function bench(c,x,y,reverse=1){line(c,x,y-3,x+8*reverse,y+1,'#a8805c',2);line(c,x,y-5,x+8*reverse,y-1,'#e3bd86',2);box(c,x+1*reverse,y-1,1,3,'#6b7463');box(c,x+7*reverse,y+2,1,2,'#6b7463');}
function lamp(c,x,y){oval(c,x+2,y,4,1,'#9ea36e');box(c,x,y-12,2,12,'#50726d');box(c,x-1,y-13,4,4,'#5d7970');box(c,x,y-13,2,2,'#fbe3a1');box(c,x-1,y-15,4,2,'#e2c894');}
function planter(c,x,y){cube(c,x,y,7,4,3,'sand');oval(c,x+1,y-1,5,2,'#5b8c60');for(let i=0;i<3;i++)box(c,x-3+i*3,y-2-i%2,2,2,i%2?'#ffe1a0':'#e58b77');}
function flag(c,x,y,tone){box(c,x,y-20,1,20,'#7c8066');poly(c,[[x+1,y-20],[x+10,y-18],[x+7,y-15],[x+1,y-16]],tone);box(c,x-1,y,3,1,'#c1a57d');}
function kiosk(c,x,y){shadow(c,x,y,14,12);cube(c,x,y,14,12,2,'sand');for(const [u,v] of [[0,0],[13,0],[1,11],[13,11]])line(c,...iso(x,y,u,v,14),...iso(x,y,u,v,2),'#9c8864',2);roof(c,x,y,15,13,15,6,redRoof);}
function fountain(c,x,y){pave(c,x,y,18,8,'#f3dbac');oval(c,x,y,11,4,'#a89f7b');oval(c,x,y-2,11,4,'#e3cca3');oval(c,x,y-2,9,3,'#6ebbad');oval(c,x,y-3,6,2,'#a3d7bc');box(c,x,y-10,1,7,'#c7f0d3');box(c,x-2,y-9,2,2,'#e4f6d6');box(c,x+2,y-7,1,2,'#d2ebcb');}
function lighthouse(c,x,y){shadow(c,x,y,6,6);cube(c,x,y,7,7,16,'ivory');cube(c,x,y,7,7,5,'terra',7);cube(c,x,y,7,7,2,'slate',16);cube(c,x,y,5,5,4,'sand',19);const p=iso(x,y,2,2,25);poly(c,[[p[0]-5,p[1]+4],p,[p[0]+5,p[1]+4]],'#b06959');}
function person(c,x,y,look='omar',step=0,face=1){
 x=rnd(x);y=rnd(y);const robot=look==='robot';oval(c,x+1,y+1,5,1,robot?'#719f8f':'rgba(46,71,65,.40)');
 const b=(dx,dy,w,h,k)=>box(c,face<0?x-dx-w+1:x+dx,y+dy,w,h,k);
 const foot=step?1:0;
 if(robot){b(-3,-5,2,3,'#457879');b(1,-5,2,3,'#4c7b78');b(-3,-2+foot,2,2,'#294d5d');b(1,-2-foot,3,2,'#294d5d');b(-3,-10,7,5,'#dae4ca');b(-3,-9,1,4,'#83aaa0');b(-4,-9,2,4,'#a6c9b8');b(3,-9,2,4,'#a6c9b8');b(-3,-15,7,5,'#e5ecd1');b(-2,-13,6,2,'#365e68');b(0,-13,1,1,'#a6eedc');b(3,-13,1,1,'#a6eedc');b(0,-17,1,2,'#597f81');b(-1,-17,3,1,'#f2bf83');b(-1,-8,3,1,'#63938d');return;}
 const mar=/mari/i.test(look),other=!mar&&look!=='omar';const hair=mar?'#463d52':'#3e3f45',coat=mar?'#99719e':other?(look==='blue'?'#558fa0':'#789679'):'#e89c6d',skin=other?'#d5ac86':mar?'#c18b6a':'#c48f6e';
 b(-2,-6,2,5,'#485965');b(1,-6,2,5,'#394c59');b(-3,-1+foot,3,1,'#2a424e');b(1,-1-foot,3,1,'#263e49');
 b(-3,-10,6,6,coat);b(-3,-9,2,4,'#e2bd98');b(2,-9,2,4,coat);b(2,-5,2,2,skin);b(-3,-8,2,4,mar?'#735e83':other?'#5a817a':'#b87655');
 b(-2,-15,5,6,hair);b(-1,-14,4,4,skin);b(2,-12,1,1,'#45454b');b(-2,-15,5,2,hair);b(-3,-13,2,3,hair);if(mar){b(-3,-12,2,5,hair);b(-2,-9,4,1,'#d9b5b3');}
}
function sceneObjects(){
 const a=[],push=(y,f,x=0,w=800,h=80)=>a.push({y,x,w,h,f});
 push(207,welcome,82,83);push(175,baseline,206,91);push(174,palace,350,114,111);push(176,studio,542,94);push(317,archive,520,83);push(291,forum,648,93,100);
 [[68,185,.78,-1],[139,177,.75,1],[175,173,.73,1],[212,143,.67,-1],[330,137,.88,-1],[342,145,.73,1],[460,165,.98,1],[484,173,.8,-1],[491,139,.77,1],[539,151,.92,-1],[636,157,.86,-1],[672,150,.88,1],[700,167,.72,-1],[650,210,.85,-1],[517,225,.84,1],[416,246,.92,-1],[91,229,.77,-1],[183,249,.63,1],[473,323,.86,-1],[505,326,.72,1],[631,321,.85,-1],[748,301,.8,1],[765,292,.7,-1]].forEach(([x,y,s,d])=>push(y,c=>palm(c,x,y,s,d),x-17,36,37));
 [[151,158,.7,'green'],[180,147,.8,'green'],[191,141,.65,'gold'],[312,161,.76,'red'],[322,166,.64,'gold'],[292,130,.69,'green'],[357,121,.68,'green'],[506,130,.8,'gold'],[519,140,.62,'red'],[673,180,.66,'green'],[611,215,.69,'red'],[580,228,.78,'gold'],[566,234,.52,'red'],[388,248,.61,'gold'],[299,233,.68,'green'],[152,245,.63,'gold'],[107,227,.59,'green'],[612,284,.75,'gold'],[630,285,.72,'red'],[658,328,.61,'red'],[595,342,.67,'green'],[521,306,.53,'gold'],[733,310,.52,'green']].forEach(([x,y,s,k])=>push(y,c=>maple(c,x,y,s,k),x-14,29,34));
 [[96,163,.76],[199,129,.72],[210,126,.62],[283,121,.8],[295,121,.64],[472,123,.66],[480,126,.7],[697,153,.67],[604,275,.6]].forEach(([x,y,s])=>push(y,c=>pine(c,x,y,s),x-10,22,25));
 [[125,225],[179,211],[226,212],[280,201],[343,227],[389,226],[446,211],[487,235],[543,217],[624,186],[579,317],[646,297],[701,314]].forEach(([x,y],i)=>push(y,c=>bench(c,x,y,i%3===0?-1:1),x-9,20,9));
 [[145,224],[271,196],[388,210],[447,209],[608,191],[469,254],[544,293],[566,333],[716,311]].forEach(([x,y])=>push(y,c=>lamp(c,x,y),x-3,8,18));
 [[134,217],[164,206],[248,184],[270,183],[396,188],[440,194],[598,184],[620,179],[552,317],[589,325],[692,300],[719,298]].forEach(([x,y])=>push(y,c=>planter(c,x,y),x-5,14,9));
 push(227,c=>kiosk(c,303,215),289,32,34);push(206,c=>fountain(c,364,200),345,40,21);push(197,c=>lighthouse(c,57,191),49,18,36);
 [[170,213,'#de8b74'],[285,188,'#e8ab74'],[382,187,'#49a3a2'],[448,190,'#e79d79'],[585,193,'#87b69a'],[594,320,'#e2a37d'],[732,298,'#75ada0']].forEach(([x,y,k])=>push(y,c=>flag(c,x,y,k),x-2,15,24));
 [[190,202,'blue'],[217,214,'green'],[277,193,'green'],[388,218,'blue'],[448,205,'green'],[568,200,'blue'],[537,287,'green'],[609,308,'blue'],[704,309,'green']].forEach(([x,y,k])=>push(y,c=>person(c,x,y,k),x-5,12,18));
 return a.sort((p,q)=>p.y-q.y);
}
const digits=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111'];
function pin(c,s,active,hover){
 const x=s.pin[0],y=s.pin[1],k=active?'#ffcb77':hover?'#b7f0da':'#f8ebbf',bg=active?'#985c43':'#244d58';
 poly(c,[[x-10,y-8],[x-7,y-11],[x+7,y-11],[x+10,y-8],[x+10,y+5],[x+6,y+8],[x+3,y+8],[x,y+13],[x-3,y+8],[x-7,y+8],[x-10,y+5]],'#2a5260');
 poly(c,[[x-9,y-8],[x-6,y-10],[x+6,y-10],[x+9,y-7],[x+9,y+4],[x+5,y+7],[x+2,y+7],[x,y+10],[x-2,y+7],[x-6,y+7],[x-9,y+4]],k);
 box(c,x-6,y-7,13,12,bg);box(c,x-7,y-5,15,8,bg);const glyph=digits[s.i+1];for(let i=0;i<15;i++)if(glyph[i]==='1')box(c,x-2+(i%3)*2,y-6+Math.floor(i/3)*2,2,2,k);
}
function skiff(c,x,y,t){
 oval(c,x,y+3,14,2,'#84d1c1');poly(c,[[x-14,y-2],[x-8,y+4],[x+9,y+4],[x+15,y-1],[x+12,y-3],[x-9,y-4]],'#356675');
 poly(c,[[x-13,y-3],[x-7,y+1],[x+8,y+1],[x+14,y-2],[x+8,y-5],[x-6,y-6]],'#efdaa8');box(c,x-8,y+1,17,2,'#d7846d');
 box(c,x-4,y-9,9,5,'#e9ddaf');box(c,x-3,y-8,3,3,'#5f949a');box(c,x+1,y-8,3,3,'#4d808d');box(c,x-5,y-11,12,2,'#70aaa6');box(c,x+2,y-14,1,3,'#c2b68f');
 box(c,x-18,y+3,4,1,'#acf0cc');if(t)box(c,x-23,y+4,4,1,'#88d9c6');
}
function nearest(P,A,B){const dx=B[0]-A[0],dy=B[1]-A[1],t=clamp(((P[0]-A[0])*dx+(P[1]-A[1])*dy)/(dx*dx+dy*dy||1),0,1),p=mix(A,B,t);return {p,d:dist(P,p),t};}
function snap(pos){let result;for(const [i,j] of edges){const n=nearest(pos,nodes[i],nodes[j]);if(!result||n.d<result.d)result={...n,i,j};}return result;}
function route(A,B){const a=snap(A),b=snap(B),N=nodes.concat([a.p,b.p]),start=N.length-2,end=N.length-1;const E=edges.concat([[start,a.i],[start,a.j],[end,b.i],[end,b.j]]);if(a.i===b.i&&a.j===b.j)E.push([start,end]);
 const paths=N.map(()=>[]);E.forEach(([i,j])=>{paths[i].push(j);paths[j].push(i);});const ds=N.map(()=>Infinity),prev=[],done=new Set();ds[start]=0;
 while(done.size<N.length){let min=-1;for(let i=0;i<N.length;i++)if(!done.has(i)&&(min<0||ds[i]<ds[min]))min=i;if(min===end||!Number.isFinite(ds[min]))break;done.add(min);for(const j of paths[min]){const d=ds[min]+dist(N[min],N[j]);if(d<ds[j]){ds[j]=d;prev[j]=min;}}}
 const out=[B,b.p];for(let k=end;prev[k]!==undefined;){k=prev[k];out.push(N[k]);}return out.reverse().filter((p,i,a)=>i===0||dist(p,a[i-1])>.4);
}
function mount(canvas, options={}){
 if(!canvas||typeof canvas.getContext!=='function')throw new TypeError('CampusWorld.mount requires a canvas.');
 if(canvas._campusInstance)canvas._campusInstance.destroy();
 const ctx=canvas.getContext('2d'), doc=canvas.ownerDocument||document;
 if(!ctx)throw new Error('Canvas is unavailable. Use the station list to explore.');
 const make=()=>{const a=doc.createElement('canvas');a.width=W;a.height=H;return a;},base=make(),bc=base.getContext('2d'),frame=make(),fc=frame.getContext('2d');
 sky(bc);island(bc,main,15,521);island(bc,isle,13,7639);roads(bc);const objects=sceneObjects();objects.forEach(q=>q.f(bc));
 const mm=typeof window.matchMedia==='function'?window.matchMedia('(prefers-reduced-motion: reduce)'):null;
 let selected=stations[0],hover=null,persona=options.persona||'omar',position=nodes[selected.gate].slice(),path=[],walkGoal=null,guide=[position[0]-9,position[1]+3],face=1;
 let motion=options.motion===undefined?!(mm&&mm.matches):Boolean(options.motion),manualMotion=options.motion!==undefined;
 let time=0,boatT=4.3,dance=0,ripples=[],lastHover=null,down=null,oldTime=0,clock=0,raf=0,visible=true,destroyed=false;
 let drawScale=1,offX=0,offY=0,keys=new Set(),heldVisit=false;
 const randomWave=random(81742),waves=[];for(let i=0;i<160;i++){const x=6+randomWave()*(W-12),y=108+randomWave()*(H-113);if(water(x,y))waves.push([x,y,randomWave()*7,2+randomWave()*7]);}
 const sr=doc.createElement('span');sr.className='campus-world-sr';sr.setAttribute('role','status');sr.setAttribute('aria-live','polite');
 sr.style.cssText='position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0';
 if(canvas.parentNode)canvas.parentNode.insertBefore(sr,canvas.nextSibling);
 if(!canvas.hasAttribute('tabindex'))canvas.setAttribute('tabindex','0');
 if(!canvas.hasAttribute('aria-label'))canvas.setAttribute('aria-label','Playable campus. Use arrows or W A S D to walk. Select a numbered station, then press Enter to open it. Space makes a splash. A station list also follows the map.');
 canvas.style.imageRendering='pixelated';canvas.style.touchAction='pan-y';
 const announce=(msg)=>{sr.textContent=msg;};
 function resize(){const rect=canvas.getBoundingClientRect();if(rect.width<1||rect.height<1)return;
 const ratio=Math.min(2,window.devicePixelRatio||1);canvas.width=Math.max(1,rnd(rect.width*ratio));canvas.height=Math.max(1,rnd(rect.height*ratio));
 drawScale=Math.min(canvas.width/W,canvas.height/H);offX=(canvas.width-W*drawScale)/2;offY=(canvas.height-H*drawScale)/2;paint();}
 // All landmarks remain visible at every viewport width. Paint water and sky into spare space.
 function paint(){
  if(destroyed)return;fc.clearRect(0,0,W,H);fc.drawImage(base,0,0);
  for(const [x,y,p,len] of waves){const f=Math.sin(time*1.1+p);if(f>.72)box(fc,x+f*1.4,y,len*(f-.65)*2,1,'#a8e4c8');}
  const index=Math.floor(boatT)%ferry.length,boat=mix(ferry[index],ferry[(index+1)%ferry.length],boatT%1);skiff(fc,boat[0],boat[1]+(motion?Math.sin(time*2.5)*.6:0),Math.sin(time*4)>.4);
  for(const r of ripples){const f=motion?clamp(r.age/1.5,0,1):.6;fc.globalAlpha=(1-f)*.95;for(let k=0;k<16;k++){const a=k*Math.PI/8;box(fc,r.x+Math.cos(a)*(4+f*14),r.y+Math.sin(a)*(1.5+f*5),2+(k%3),1,'#eaf8d2');}fc.globalAlpha=1;}
  const target=nodes[selected.gate];oval(fc,target[0],target[1]+2,7,2,'#ae9d75');oval(fc,target[0],target[1]+1,6,2,'#f7df9c');oval(fc,target[0],target[1]+1,4,1,'#c8ae7d');
  const movers=[{p:position,kind:persona},{p:guide,kind:'robot'}].sort((a,b)=>a.p[1]-b.p[1]);for(const m of movers){
   person(fc,...m.p,m.kind,dance%2,face);
   for(const o of objects)if(o.y>m.p[1]+1&&o.y-o.h<m.p[1]+3&&o.x-4<=m.p[0]&&o.x+o.w+4>=m.p[0])o.f(fc);
  }
  for(const s of stations)pin(fc,s,s===selected,s===hover);
  ctx.imageSmoothingEnabled=false;ctx.fillStyle='#138697';ctx.fillRect(0,0,canvas.width,canvas.height);if(offY>0){ctx.fillStyle='#88d5df';ctx.fillRect(0,0,canvas.width,offY+1);}
  ctx.drawImage(frame,rnd(offX),rnd(offY),rnd(W*drawScale),rnd(H*drawScale));
 }
 function trigger(){if(!raf&&!destroyed&&visible&&!doc.hidden)raf=window.requestAnimationFrame(tick);}
 function stopFrame(){if(raf)window.cancelAnimationFrame(raf);raf=0;oldTime=0;clock=0;}
 function nearestStation(p){return stations.reduce((best,s)=>dist(nodes[s.gate],p)<dist(nodes[best.gate],p)?s:best,stations[0]);}
 function activate(s,chosen){if(!s)return;if(typeof options.onVisit==='function')options.onVisit(s.id);announce('Opened '+s.name+'.');if(chosen)paint();}
 function select(id,notify=false){const s=stations.find(v=>v.id===id);if(!s)return false;
  const changed=s!==selected;selected=s;walkGoal=s;
  if(motion){path=route(position,nodes[s.gate]);}else{position=nodes[s.gate].slice();guide=[position[0]-9,position[1]+3];path=[];walkGoal=null;}
  if(notify&&typeof options.onSelect==='function')options.onSelect(id);
  if(changed||notify)announce('Station '+(s.i+1)+', '+s.name+'. Press Enter to open.');
  paint();trigger();return true;
 }
 function go(P){walkGoal=null;let p=snap(P).p;if(motion){path=route(position,p);}else{position=p;guide=[position[0]-9,position[1]+3];path=[];}paint();trigger();}
 function splash(x,y){
  ripples.push({x,y,age:0});if(ripples.length>5)ripples.shift();announce('Ripples spread across the harbor.');paint();trigger();
  if(!motion){window.clearTimeout(splash.timer);splash.timer=window.setTimeout(()=>{ripples=[];paint();},850);}
 }
 function keyboard(dt){
  const ix=Number(keys.has('arrowright')||keys.has('d'))-Number(keys.has('arrowleft')||keys.has('a')),iy=Number(keys.has('arrowdown')||keys.has('s'))-Number(keys.has('arrowup')||keys.has('w'));
  if(!ix&&!iy)return false;path=[];walkGoal=null;const mag=Math.hypot(ix,iy),step=dt*58,goal=[position[0]+ix*step/mag,position[1]+iy*step/mag];
  const nearestEdge=snap(goal);if(nearestEdge.d<=5.5)position=goal;else {const p=nearestEdge.p,nx=goal[0]-p[0],ny=goal[1]-p[1],d=Math.hypot(nx,ny)||1;position=[p[0]+nx*5.5/d,p[1]+ny*5.5/d];}
  if(ix)face=ix>0?1:-1;return true;
 }
 function advance(dt){let moving=keyboard(dt);
  if(!moving&&path.length){let travel=dt*72;while(path.length&&travel>0){const p=path[0],d=dist(position,p);if(Math.abs(p[0]-position[0])>.2)face=p[0]>=position[0]?1:-1;if(d<=travel+.02){position=p.slice();path.shift();travel-=d;}else{position=mix(position,p,travel/d);travel=0;}}moving=true;if(!path.length&&walkGoal){announce('Arrived at '+walkGoal.name+'. Press Enter to open.');walkGoal=null;}}
  if(moving){dance=Math.floor(time*6);const n=nearestStation(position);if(!walkGoal&&keys.size&&n!==selected&&dist(position,nodes[n.gate])<12){selected=n;if(typeof options.onSelect==='function')options.onSelect(n.id);announce(n.name+'. Press Enter to open.');}}
  else dance=0;
  let desired=[position[0]-face*9,position[1]+3];guide=mix(guide,desired,clamp(dt*7,0,1));
 }
 function tick(stamp){raf=0;if(destroyed||!visible||doc.hidden)return;if(!oldTime)oldTime=stamp;const dt=Math.min(.1,(stamp-oldTime)/1000);oldTime=stamp;clock+=dt;
  if(clock>=1/24){const elapsed=clock;clock=0;time+=elapsed;advance(elapsed);if(motion){boatT=(boatT+elapsed*.20)%ferry.length;ripples.forEach(v=>v.age+=elapsed);ripples=ripples.filter(v=>v.age<1.5);}paint();}
  if(motion||keys.size||path.length)trigger();else oldTime=0;
 }
 const mapPoint=e=>{const r=canvas.getBoundingClientRect();return [((e.clientX-r.left)*canvas.width/r.width-offX)/drawScale,((e.clientY-r.top)*canvas.height/r.height-offY)/drawScale];};
 function hit(P){const r=canvas.getBoundingClientRect(),pinRadius=clamp(20/(r.width/(W||1)),17,34);let best=null,dnear=Infinity;stations.forEach(s=>{const d=dist(P,s.pin);if(d<pinRadius&&d<dnear){best=s;dnear=d;}});return best;}
 const events=[];
 function listen(target,name,fn,opts){target.addEventListener(name,fn,opts);events.push(()=>target.removeEventListener(name,fn,opts));}
 listen(canvas,'pointerdown',e=>{if(e.button!==0&&e.pointerType==='mouse')return;down=[e.clientX,e.clientY];});
 listen(canvas,'pointerup',e=>{if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>9){down=null;return;}down=null;const p=mapPoint(e),s=hit(p);if(canvas.focus)canvas.focus({preventScroll:true});if(s){if(s===selected&&lastHover===s.id){activate(s,true);}else{lastHover=s.id;select(s.id,true);}return;}lastHover=null;
 const n=nearestStation(p);if(dist(p,nodes[n.gate])<13){select(n.id,true);return;}
 const road=snap(p);if(road.d<9||inside(...p,main)||inside(...p,isle)){go(p);return;}if(water(...p)&&p[0]>=0&&p[0]<=W&&p[1]<=H)splash(...p);});
 listen(canvas,'pointercancel',()=>{down=null;});listen(canvas,'pointerleave',()=>{hover=null;down=null;canvas.style.cursor='default';paint();});
 listen(canvas,'pointermove',e=>{const p=mapPoint(e),s=hit(p);if(s!==hover){hover=s;canvas.title=s?'Station '+(s.i+1)+' • '+s.name:'Explore the campus';paint();}canvas.style.cursor=s?'pointer':water(...p)?'crosshair':'default';});
 const movement=new Set(['arrowright','arrowdown','arrowleft','arrowup','w','a','s','d']);
 listen(canvas,'keydown',e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;const k=e.key.toLowerCase();if(movement.has(k)){e.preventDefault();keys.add(k);if(!motion&&e.repeat===false){advance(.065);paint();}trigger();return;}
 if(k==='enter'){e.preventDefault();if(!e.repeat&&!heldVisit){heldVisit=true;activate(selected,true);}}else if(k===' '||k==='spacebar'){e.preventDefault();if(!e.repeat)splash(309,324);}else if(k==='escape'){path=[];keys.clear();walkGoal=null;}else if(/^[1-6]$/.test(k)){e.preventDefault();select(stations[Number(k)-1].id,true);}});
 listen(canvas,'keyup',e=>{const k=e.key.toLowerCase();keys.delete(k);if(k==='enter')heldVisit=false;});listen(canvas,'blur',()=>{keys.clear();heldVisit=false;});
 function setMotion(on,manual=true){motion=Boolean(on);if(manual)manualMotion=true;if(!motion&&path.length){position=path[path.length-1].slice();guide=[position[0]-9,position[1]+3];path=[];walkGoal=null;}stopFrame();paint();trigger();}
 if(mm){const cb=e=>{if(!manualMotion)setMotion(!e.matches,false);};if(typeof mm.addEventListener==='function')listen(mm,'change',cb);else if(mm.addListener){mm.addListener(cb);events.push(()=>mm.removeListener(cb));}}
 listen(doc,'visibilitychange',()=>{if(doc.hidden){keys.clear();stopFrame();}else trigger();});
 let resizeObs,intersect;if(typeof ResizeObserver!=='undefined'){resizeObs=new ResizeObserver(resize);resizeObs.observe(canvas);}else listen(window,'resize',resize);
 if(typeof IntersectionObserver!=='undefined'){intersect=new IntersectionObserver(es=>{visible=!!es[0]?.isIntersecting;if(!visible){keys.clear();stopFrame();}else{paint();trigger();}});intersect.observe(canvas);}
 function destroy(){destroyed=true;stopFrame();window.clearTimeout(splash.timer);resizeObs?.disconnect();intersect?.disconnect();events.forEach(fn=>fn());sr.remove();if(canvas._campusInstance===api)delete canvas._campusInstance;canvas.style.cursor='';}
 const api={select:id=>select(id,false),setPersona(id){persona=String(id||'omar');paint();},setMotion:on=>setMotion(on),destroy};canvas._campusInstance=api;resize();trigger();return api;
}
window.CampusWorld={mount,stations:stations.map(({id,name})=>({id,name}))};
})();

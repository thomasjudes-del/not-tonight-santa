/* Six distinct environments for Not Tonight, Santa! v0.8. */
window.NTSLevels=function(api){
const {box,sphere,cyl,wedge,beam,disk,pine,bank,fence,chalet,lamp,sleigh,color,P,mesh,seeded}=api;
const TAU=Math.PI*2;
const rect=(x,z,w,d)=>({x,z,w,d});
const o=(type,x,z,w,d,extra={})=>({type,x,z,w,d,...extra});
const point=(x,z)=>({x,z});
const hazard=(type,x,z,r,power,extra={})=>({type,x,z,r,power,...extra});
const sleeper=(x,z,sx,sz,extra={})=>({x,z,sx,sz,...extra});
const levels=[
{name:"Christmas Eve",kind:"interior",hint:"Leave the presents under the Christmas tree, then return to the front door.",time:95,home:point(0,6.45),gifts:[[5.55,-4.10],[6.35,-4.10],[7.15,-4.10]],giftGroup:{x:6.35,z:-4.10},walls:[rect(-1.75,-6.00,.22,3.00),rect(-1.75,-.55,.22,2.90),rect(-1.75,5.70,.22,3.50),rect(-4.93,-1.50,6.72,.22),rect(1.75,-6.05,.22,2.90),rect(1.75,.45,.22,3.30),rect(1.75,6.35,.22,2.05),rect(4.93,1.55,6.72,.22)],props:[o("bed",-5.65,-5.25,2.20,2.90),o("nightstand",-3.95,-6.0,.70,.75),o("dresser",-7.25,-2.55,1.30,.90),o("counter",-6.45,-.60,3.40,.76),o("table",-5.25,3.30,2.35,1.55),o("chair",-5.25,4.65,.75,.75),o("chair",-5.25,1.95,.75,.75),o("counter",-7.70,4.4,.73,3.0),o("sofa",4.65,.50,3.25,1.30),o("armchair",7.05,-.48,1.20,1.15),o("coffee",4.85,-1.20,1.45,.76),o("tree",6.35,-5.75,1.65,1.65),o("fire",3.55,-6.85,1.95,.75),o("bookcase",7.65,-1.90,.85,1.30),o("dresser",6.65,5.30,1.75,1.05),o("coat",3.30,6.25,.72,.72)],hazards:[],kids:[sleeper(-5.65,-5.25,-4.0,-5.25)],cat:null,rooms:[{x:-4.9,z:-4.5,w:6.7,d:5.9,c:"#b78d72"},{x:-4.9,z:3.0,w:6.7,d:8.8,c:"#bca18a"},{x:4.9,z:-3,w:6.7,d:9.1,c:"#c89c6b"}],rugs:[[0,4.15,1.50,3.0,"#587c72"],[-5.15,-3.2,2.4,1.12,"#8f5f71"],[4.65,-1.35,3.75,2.4,"#a0525d"],[6.35,-4.10,2.9,1.15,"#49756a"],[4.8,4.25,3.2,2.45,"#426b7b"]],kitchen:true},
{name:"The creaky staircase",kind:"interior",hint:"Sneak up the stairs. Two children sleep on the raised landing.",time:83,home:point(0,6.5),gifts:[[4.65,1.15],[3.95,-5.15],[-3.95,-5.25]],walls:[rect(-5.05,-2.45,6.3,.22),rect(5.05,-2.45,6.3,.22),rect(0,-5.5,.20,3.7)],props:[o("bed",-5.8,-5.25,2.3,2.9),o("bed",5.6,-5.15,2.3,2.9),o("tree",6.2,1.15,1.65,1.65),o("sofa",-5.8,1.1,3,1.3),o("dresser",3.35,3.85,1.2,1.75),o("table",-3.8,5.2,2,1.3)],stairs:{x:0,z:-1.35,w:3.1,d:2.2,h:.72},hazards:[hazard("stairs",0,-1.35,1.02,1.45),hazard("creak",-2.7,-4.15,.75,.95),hazard("tree",6.2,1.15,1.5,.85)],kids:[sleeper(-5.8,-5.25,-4.15,-5.25),sleeper(5.6,-5.15,3.95,-5.15)],cat:null,rooms:[{x:0,z:2.5,w:16.4,d:9.1,c:"#d3aa7d"},{x:0,z:-4.95,w:16.4,d:5.0,c:"#a88e77"}],rugs:[[-4,2.8,2.65,2,"#416f80"],[4.2,1.3,2.8,2.4,"#a74f54"]]},
{name:"Snowbound chalet",kind:"garden",hint:"Ice makes you slide. Avoid the bells outside the sleeping child's window.",time:72,home:point(-.8,6.45),gifts:[[-4.90,-2.85],[5.80,-3.7],[4.10,.85]],walls:[],props:[o("house",-4.9,-5.55,6.0,3.45),o("shed",5.8,-5.75,3.5,2.7),o("pine",4.1,-.75,1.55,1.55,{orn:true}),o("pine",-6.8,-.25,1.35,1.35),o("bank",-3.65,2.0,2.5,1.15),o("bank",5.9,3.8,1.85,1.1)],hazards:[hazard("ice",1.25,4.6,1.0,0),hazard("ice",-5.0,1.0,1,0),hazard("bell",-4.0,-3.15,.53,1.5),hazard("tree",4.1,-.75,1.45,.85)],kids:[sleeper(-5,-4.6,-4.9,-3.25,{hidden:true,sleepY:3.4})],cat:null,rugs:[]},
{name:"The cat's Christmas",kind:"interior",hint:"The cat follows you and meows. A cookie distracts it without waking anyone.",time:81,home:point(0,6.5),gifts:[[-2.45,4.80],[5.10,3.50],[-4.25,-5.10],[4.25,-5.5]],walls:[rect(-5.05,-1.6,6.3,.22),rect(5.05,-1.6,6.3,.22),rect(0,-5.1,.22,4.6)],props:[o("bed",-6,-5.1,2.25,2.9),o("bed",6,-5.1,2.25,2.9),o("sofa",-5.9,1.15,3.0,1.35),o("sofa",5.7,.65,2.9,1.35),o("tree",-4.0,4.8,1.65,1.65),o("table",4.85,5.65,2.45,1.4),o("dresser",-3.25,-2.8,1.3,.95)],hazards:[hazard("creak",0,2.1,1,.9),hazard("creak",0,-1.6,.85,1.1),hazard("tree",-4,4.8,1.5,.9),hazard("bell",3.0,1.9,.48,1.15)],kids:[sleeper(-6,-5.1,-4.3,-5.1),sleeper(6,-5.1,4.3,-5.1)],cat:point(-.9,3.3),rooms:[{x:0,z:2.8,w:16.4,d:8.4,c:"#c2a078"},{x:0,z:-4.5,w:16.4,d:5.9,c:"#9f826a"}],rugs:[[-3.75,2.7,3.2,1.9,"#98634f"],[4.7,2.75,3.8,2.2,"#547a7b"]]},
{name:"The snowy estate",kind:"garden",hint:"Find cover behind the snowbanks. One older child is already outside.",time:78,home:point(0,6.5),gifts:[[-5.2,-2.8],[4.8,-2.7],[-5.3,4.7],[6.4,1.65]],walls:[],props:[o("house",-5.2,-5.55,5.5,3.25),o("house",4.8,-5.5,5.7,3.4),o("bank",-3.0,.1,2.7,1.4),o("bank",3.2,2.3,2.8,1.35),o("pine",-6.4,1.0,1.5,1.5),o("pine",6.4,.05,1.5,1.5,{orn:true}),o("car",.0,-4.9,2.15,2.95),o("bank",-2.1,5.1,2.0,1.0)],hazards:[hazard("ice",0,1.5,1.1,0),hazard("ice",4.8,4.6,1.0,0),hazard("bell",-4.3,-3.0,.55,1.35),hazard("tree",6.4,.05,1.45,.9)],kids:[sleeper(-5.2,-4.55,-5.2,-3.3,{hidden:true,sleepY:3.5}),sleeper(4.8,-4.55,4.8,-3.2,{hidden:true,sleepY:3.5}),sleeper(1.1,-1.8,1.1,-1.8,{awake:true})],cat:point(-6,3.1),rugs:[]},
{name:"Christmas manor",kind:"mixed",hint:"Cross the snowy courtyard, enter the manor and escape. All hazards are in play.",time:94,home:point(-5.8,6.45),gifts:[[-5.90,-4.20],[-3.1,2.8],[2.15,2.50],[6.10,5.30],[4.45,-5.25]],walls:[rect(-.55,-4.65,.23,5.6),rect(-.55,4.50,.23,5.7),rect(3.95,-2.2,8.3,.23)],props:[o("pine",-5.9,-5.85,1.55,1.55,{orn:true}),o("bank",-5.35,-.1,2.25,1.35),o("bank",-6.8,3.85,1.65,1.05),o("bed",6.5,-5.15,2.15,2.9),o("dresser",1.35,-5.7,1.4,1.1),o("sofa",5.75,3.6,3.1,1.4),o("tree",2.15,.85,1.5,1.5),o("fire",7.3,5.65,1.3,.8)],hazards:[hazard("ice",-3.1,-.6,1.0,0),hazard("bell",-.95,.15,.58,1.25),hazard("creak",1.0,3.1,.8,1.1),hazard("tree",2.15,.85,1.42,.9),hazard("creak",3.8,-2.2,.8,.95)],kids:[sleeper(6.5,-5.15,4.9,-5.15),sleeper(5.5,-.15,5.5,-.15,{awake:true}),sleeper(-4.3,-4.7,-4.3,-4.7,{awake:true})],cat:point(4.0,5.7),rooms:[{x:3.85,z:0,w:8.7,d:14.8,c:"#c69d6e"}],rugs:[[4.85,.8,3.1,2.1,"#4f7d6d"]]}
];
// Open door between the manor's two indoor rooms.
levels[5].walls.splice(2,1,rect(1.05,-2.2,3.0,.23),rect(6.5,-2.2,3.1,.23));

// Physical floor materials. The same board geometry is used for collision/noise contact.
const worn=[
[rect(0,-2.70,2.65,.59),rect(0,.80,2.65,.54),rect(-3.22,-4.62,.55,1.20)],
[rect(-2.65,-4.18,.55,1.20),rect(2.65,-4.18,.55,1.20)],
[],
[rect(0,-1.6,2.55,.60),rect(-.26,2.13,.55,1.20),rect(3.22,-3.75,.55,1.20)],
[],
[rect(3.80,-2.20,2.48,.60),rect(1.0,3.1,.55,1.20)]
];
for(let i=0;i<levels.length;i++){const l=levels[i];l.boards=worn[i];l.hazards=l.hazards.filter(t=>t.type==="bell"||t.type==="ice");l.trees=l.props.filter(p=>p.type==="tree"||(p.type==="pine"&&p.orn));}
// Surface type is derived from visible geometry, not circular trigger labels.
function surface(l,x,z){const s=l.stairs;
if(s&&Math.abs(x-s.x)<=s.w/2&&z<=s.z+s.d/2&&z>=s.z-s.d/2){return{type:"stairs",id:"stair"+Math.min(5,Math.floor((s.z+s.d/2-z)*6/s.d))}}
if(l.kind==="garden"||(l.kind==="mixed"&&x<-.55))return{type:"snow",id:"snow"};if(l.kitchen&&x<-1.6&&z>-1.35)return{type:"tile",id:"tile"};
for(let r of l.rugs){if(Math.abs(x-r[0])<r[2]/2&&Math.abs(z-r[1])<r[3]/2)return{type:"rug",id:"rug"}}
for(let i=0;i<l.boards.length;i++){let p=l.boards[i];if(Math.abs(x-p.x)<=p.w/2&&Math.abs(z-p.z)<=p.d/2)return{type:"loose",id:"loose"+i}}
return{type:"wood",id:"wood"}
}
function board(b,l,p){let y=heightAt(l,p.x,p.z)+.129;box(b,p.x,y,p.z,p.w,.045,p.d,"#a57b54",0,.004);
// Slightly lifted edge, irregular split and dark nail heads; no warning symbol.
box(b,p.x-p.w*.39,y+.028,p.z,p.w*.20,.026,p.d*.94,"#bc9060",0,.004);
let along=p.w>p.d;const a=along?p.w:p.d;
for(let i=0;i<4;i++){let v=-a*.38+i*a*.21,w=v+a*.19;let side=i%2===0?-.046:.045;
let x1=along?p.x+v:p.x+side,z1=along?p.z+side:p.z+v,x2=along?p.x+w:p.x-side,z2=along?p.z-side:p.z+w;
beam(b,x1,y+.026,z1,x2,y+.026,z2,.021,.014,"#59412e")}
for(let k of [-1,1]){let x=along?p.x+k*p.w*.43:p.x,z=along?p.z:p.z+k*p.d*.43;cyl(b,x,y+.026,z,.023,.023,.01,"#604c42",0,6)}
}
function doorway(b,l){let x=l.home.x,z=7.37,y=heightAt(l,x,z);for(let a of [-1,1])box(b,x+a*.82,y+.78,z,.15,1.57,.22,"#936345",0,.025);box(b,x,y+1.61,z,1.80,.18,.22,"#b68757",0,.025);box(b,x-.76,y+.74,z-.68,.15,1.45,1.38,"#397064",0,.03);sphere(b,x-.67,y+.72,z-1.19,.06,.06,.06,P.gold,0,8)}
function christmasTree(b,snow=false){if(snow){pine(b,0,0,1,true);return}
cyl(b,0,.10,0,.64,.60,.12,"#9e4854",0,14);cyl(b,0,.28,0,.13,.10,.50,"#805447",0,12);
for(let i=0;i<4;i++){let y=.67+i*.43,r=.83-i*.17;for(let j=0;j<2;j++){let h=.86-j*.17;cyl(b,0,y+j*.10,0,r*(1-j*.12),.026,h,["#245c45","#367d5c","#4b9270","#397c60"][i],j*.23,16)}}
for(let i=0;i<22;i++){let a=i*2.4,lev=i%4,r=(.76-lev*.16),y=.57+lev*.43+(i%2)*.12;sphere(b,Math.cos(a)*r,y,Math.sin(a)*r,.083,.083,.083,color([P.red,P.gold,"#83c7c6"][i%3],.15),0,9)}
for(let i=0;i<15;i++){let a=i*2.42,lev=i%3,r=.66-lev*.15;sphere(b,Math.cos(a)*r,.70+lev*.45,Math.sin(a)*r,.042,.045,.042,color("#ffe4a3",.9),0,6)}
sphere(b,0,2.33,0,.13,.19,.13,color(P.gold,.75),0,10)}
function treeModel(snow=false){return mesh(b=>christmasTree(b,snow))}

function heightAt(l,x,z){if(!l.stairs)return 0;const s=l.stairs;if(z<=s.z-s.d/2)return s.h;if(Math.abs(x-s.x)<s.w/2+.08&&z<s.z+s.d/2){return s.h*Math.max(0,Math.min(1,(s.z+s.d/2-z)/s.d))}return 0}
function obstacles(l){return l.walls.concat(l.props.map(p=>rect(p.x,p.z,p.w,p.d)))}
function floorY(l,x,z){return .075+heightAt(l,x,z)}
function wall(b,l,p){const y=heightAt(l,p.x,p.z),h=.88;if(l.stairs&&Math.abs(p.z-(l.stairs.z-l.stairs.d/2))<.3&&y>.1)box(b,p.x,y/2,p.z,p.w,y,p.d,"#946d53",0,.02);box(b,p.x,y+h/2,p.z,p.w,h,p.d,"#ddbf91",0,.025);box(b,p.x,y+.12,p.z,p.w+.045,.19,p.d+.055,"#87583d",0,.015);box(b,p.x,y+h+.02,p.z,p.w+.06,.085,p.d+.06,"#f6e5c4",0,.02)}
function outerWall(b,l,x,z,w,d,back=false){const y=heightAt(l,x,z),h=back?1.65:.42;box(b,x,y+h/2,z,w,h,d,back?"#a95b58":"#d8ba91",0,.035);box(b,x,y+h+.015,z,w+.08,.11,d+.08,"#f2dbad",0,.025);if(back&&w>d){for(let xx=x-w/2+1.7;xx<x+w/2-1;xx+=3.6){box(b,xx,y+1.02,z+.15,1.28,.85,.10,"#754b3f",0,.035);box(b,xx,y+1.02,z+.22,1.10,.68,.075,color("#385d86",.12),0,.025);box(b,xx,y+1.02,z+.27,.055,.73,.045,"#f8e8c8",0,.012);box(b,xx,y+1.02,z+.27,1.13,.055,.045,"#f8e8c8",0,.012)}}}
function rug(b,l,x,z,w,d,c){const y=floorY(l,x,z)+.03;box(b,x,y,z,w,.035,d,c,0,.09);box(b,x,y+.021,z,w-.20,.012,d-.20,"#e4bb86",0,.06);box(b,x,y+.030,z,w-.32,.012,d-.32,c,0,.05);for(let i=-1;i<=1;i++){disk(b,x+i*w*.24,y+.042,z,.19,.12,"#efce93",12)}}
function furniture(b,l,p){let {type,x,z,w,d}=p,y=heightAt(l,x,z);const B=(xx,yy,zz,ww,h,dd,c,r=.06)=>box(b,x+xx,y+yy,z+zz,ww,h,dd,c,0,r),S=(xx,yy,zz,rx,ry,rz,c)=>sphere(b,x+xx,y+yy,z+zz,rx,ry,rz,c,0,10);
if(type==="tree"||(type==="pine"&&p.orn))return;
if(type==="pine"){pine(b,x,z,p.orn?1.0:.86,!!p.orn);return}
if(type==="bank"){bank(b,x,z,w,d);return}
if(type==="house"||type==="shed"){chalet(b,x,z,w,d);return}
if(type==="bed"){B(0,.27,0,w,.45,d,"#86503e");B(0,.52,0,w-.11,.18,d-.13,"#f0d7b3");B(0,.72,-d/2+.12,w,.84,.19,"#9c6446");B(0,.66,-d/2+.52,w-.45,.18,.62,"#fff3da");B(0,.65,.38,w-.17,.17,d-1.02,p.x>0?"#659f94":"#af6572");for(let a of [-1,1])for(let i=0;i<3;i++)S(a*w*.33,.754,-.35+i*.57,.075,.02,.075,"#e2c291");return}
if(type==="sofa"){B(0,.29,0,w,.43,d,"#75434f");B(0,.57,-d*.36,w,.90,.36,"#b65461",.13);B(0,.53,.11,w-.33,.25,d-.46,"#db827d",.12);for(let a of [-1,1]){B(a*(w/2-.13),.49,.03,.26,.54,d,"#b65d68",.1);B(a*w*.23,.75,-.28,.55,.21,.40,a<0?"#efcc8d":"#74b5a5",.08)}return}
if(type==="table"){for(let a of [-1,1])for(let j of [-1,1])B(a*(w/2-.18),.30,j*(d/2-.15),.13,.57,.13,"#784c3b");B(0,.66,0,w,.18,d,"#ac784b",.09);B(0,.77,0,.53,.035,d-.08,"#b65561",.02);disk(b,x,y+.80,z,.32,.23,"#fff0cd",16);for(let i=-1;i<=1;i++)S(i*.13,.83,.03,.076,.035,.08,"#aa6e40");return}
if(type==="dresser"){B(0,.52,0,w,1.02,d,"#9c6043");for(let i=0;i<3;i++){B(0,.24+i*.29,d/2+.025,w-.13,.24,.055,"#c38756",.025);B(0,.25+i*.29,d/2+.07,.29,.045,.04,P.gold,.012)}return}

if(type==="nightstand"){B(0,.31,0,w,.58,d,"#9c6142");B(0,.62,0,w+.08,.10,d+.08,"#c28a59");B(0,.36,d/2+.03,w-.13,.20,.05,"#bd8253");S(0,.36,d/2+.07,.045,.035,.035,P.gold);cyl(b,x,y+.70,z,.11,.11,.08,"#8e6a4d",0,10);cyl(b,x,y+.88,z,.028,.028,.29,"#b79867",0,8);cyl(b,x,y+1.07,z,.24,.13,.25,color("#f4cd84",.38),0,12);return}
if(type==="counter"){B(0,.49,0,w,.93,d,"#7d9690",.035);B(0,.99,0,w+.08,.12,d+.08,"#e8d5b1",.025);let wide=w>d,n=Math.max(1,Math.round(Math.max(w,d)/.65));for(let i=0;i<n;i++){let q=(i+.5)/n-.5;if(wide){B(q*w,.52,d/2+.024,w/n-.055,.77,.045,"#93aba0",.012);B(q*w+.12,.68,d/2+.06,.06,.17,.03,"#dbbb80",.006)}else{B(w/2+.023,.52,q*d,.045,.77,d/n-.055,"#93aba0",.012);B(w/2+.06,.68,q*d+.12,.03,.17,.06,"#dbbb80",.006)}}if(wide){B(0,1.06,0,.58,.035,.48,"#6b8a8d",.035);B(0,1.09,0,.43,.015,.33,"#354e58",.025);cyl(b,x,y+1.18,z-.26,.038,.038,.24,"#b7c6be",0,8);B(0,1.29,-.18,.08,.06,.22,"#c4d0c7",.025)}return}
if(type==="chair"){for(let a of [-1,1])for(let q of [-1,1])B(a*w*.36,.23,q*d*.36,.09,.45,.09,"#876046");B(0,.47,0,w,.12,d,"#b68257");B(0,.73,-d*.40,w,.49,.10,"#9f7150");return}
if(type==="coffee"){for(let a of [-1,1])for(let q of [-1,1])B(a*w*.35,.19,q*d*.34,.12,.37,.12,"#825139");B(0,.40,0,w,.13,d,"#b78050");B(-.29,.49,0,.42,.065,.32,"#456f70",.02);B(.27,.50,.05,.20,.085,.20,"#e2cba1",.035);return}
if(type==="armchair"){B(0,.31,0,w,.42,d,"#426b68",.13);B(0,.59,-d*.35,w,.88,.29,"#548a7e",.13);B(0,.54,.08,w-.35,.19,d-.33,"#77a89a",.10);for(let a of [-1,1])B(a*(w/2-.12),.53,0,.23,.55,d,"#5f9284",.09);return}
if(type==="bookcase"){B(0,.72,0,w,1.40,d,"#83523b",.03);for(let i=0;i<3;i++){let h=.18+i*.43;B(0,h,d*.43,w-.10,.065,.09,"#c6925e",.008);for(let j=0;j<4;j++)B(-w*.30+j*w*.19,h+.17,d*.44,w*.15,.25+(j%2)*.08,.09,["#a55c57","#d8b474","#507d75","#af88a2"][j],.008)}return}
if(type==="coat"){cyl(b,x,y+.08,z,.30,.24,.16,"#a47550",0,12);cyl(b,x,y+.88,z,.064,.064,1.62,"#966440",0,10);for(let i=0;i<3;i++){let a=i*TAU/3;S(Math.cos(a)*.21,1.53,Math.sin(a)*.21,.085,.12,.085,"#c09569")}S(.11,1.07,.03,.25,.39,.18,"#4e7a70");return}

if(type==="fire"){B(0,.63,0,w,1.26,d,"#9c5148");B(0,.49,d*.49,w*.61,.72,.08,"#3e3335");B(0,.24,d*.56,w*.49,.21,.08,"#ae5e45");for(let i=-1;i<=1;i++)S(i*w*.16,.43,d*.56,.13,.25,.09,color(i===0?"#ffe19b":"#ff9a57",.9));B(0,1.28,0,w+.18,.13,d+.18,"#e9c397",.035);return}
if(type==="car"){B(0,.46,0,w,.63,d,"#557b8b",.20);B(0,.92,-.05,w*.84,.55,d*.62,"#abc5cc",.12);B(0,1.24,-.05,w*.87,.11,d*.62,"#edf6fb",.06);for(let a of [-1,1])for(let j of [-1,1])S(a*w*.49,.31,j*d*.32,.18,.29,.29,"#253c4a");for(let a of [-1,1])S(a*w*.28,.46,d*.51,.19,.09,.055,color("#ffe3a4",.7));return}}
function build(l){return mesh(b=>{
box(b,0,-.62,0,18.9,1.15,17,"#57778d",0,.27);
box(b,0,-.15,0,18.65,.45,16.8,l.kind==="interior"?"#b18a62":P.snow,0,.21);
const r=seeded(300+levels.indexOf(l)*11);
if(l.kind!=="interior"){for(let i=0;i<95;i++){let x=(r()-.5)*18,z=(r()-.5)*15.8;if(l.kind==="mixed"&&x>-.55)continue;sphere(b,x,.078,z,.04+r()*.1,.012,.06,i%3===0?"#f3faff":"#c0dce9",0,6)}
if(l.kind==="garden"){fence(b,-8.85,-7.65,-8.85,7.55);fence(b,8.85,-7.65,8.85,7.55);fence(b,-8.85,-7.65,8.85,-7.65);fence(b,-8.85,7.55,-2.1,7.55);fence(b,1.6,7.55,8.85,7.55);lamp(b,-7.5,5.8);lamp(b,7.2,-2.6);for(let x of [-8.3,8.3])pine(b,x,6.9,.53)}
else{fence(b,-8.85,-7.65,-8.85,7.55);fence(b,-8.85,-7.65,-.65,-7.65);lamp(b,-7.7,5.5);fence(b,-8.85,7.55,-7,7.55)}
sleigh(b,l.home.x,8.15);
}
if(l.kind!=="garden"){
const xmin=l.kind==="mixed"?-.45:-8.3,xmax=8.3;
for(let xx=xmin+.29,j=0;xx<xmax;xx+=.58,j++){const ww=Math.min(.565,xmax-xx+.27);if(ww<.06)continue;
for(let z=-7.4+(j%2)*.65;z<7.5;z+=1.3){let start=Math.max(-7.4,z-.64),end=Math.min(7.4,z+.64);if(end-start<.04)continue;let zz=(start+end)/2;let base=heightAt(l,xx,zz);if(l.stairs&&Math.abs(xx)<l.stairs.w/2&&zz>l.stairs.z-l.stairs.d/2&&zz<l.stairs.z+l.stairs.d/2)continue;box(b,xx,base+.055,zz,ww,.11,end-start,["#c69a6a","#cfa677","#b98d62","#d1a576","#ba9166"][(j+Math.floor((z+8)*2))%5],0,0)}}
if(l.kitchen){for(let i=0;i<10;i++)for(let j=0;j<13;j++){let x=-8.0+i*.63,z=-1.08+j*.64;box(b,x,.118,z,.615,.026,.625,(i+j)%2?"#b6b4a1":"#dad3b8",0,0)}}
if(l.stairs){box(b,0,l.stairs.h/2-.01,-5.0,16.4,l.stairs.h,4.8,"#906f57",0,.02);const s=l.stairs;for(let i=0;i<6;i++){let z=s.z+s.d/2-(i+.5)*s.d/6,h=s.h*(i+1)/6;box(b,s.x,h/2+.035,z,s.w,h+.07,s.d/6+.025,"#bd9469",0,.025);box(b,s.x,h+.075,z+s.d/12-.035,s.w,.055,.075,"#edc99a",0,.015)}}
outerWall(b,l,(xmin+xmax)/2,-7.48,xmax-xmin,.20,true);
outerWall(b,l,xmax,0,.20,14.8,false);
if(l.kind==="interior"){outerWall(b,l,xmin,0,.20,14.8,true);outerWall(b,l,-4.75,7.48,7.0,.20,false);outerWall(b,l,4.75,7.48,7.0,.20,false)}
else outerWall(b,l,4.0,7.48,8.5,.20,false);
for(let q of l.rugs)rug(b,l,...q);
}
for(let p of l.boards)board(b,l,p);
if(l.kind==='interior')doorway(b,l);
for(let w of l.walls)wall(b,l,w);
for(let p of l.props)furniture(b,l,p);
// Small Christmas lanterns on the hallway floor provide warm, local pools.
if(l.kind==="interior"){for(let q of [[l.home.x+.95,l.home.z+.42]]){let x=q[0],z=q[1],y=heightAt(l,x,z);box(b,x,y+.19,z,.25,.33,.25,"#735244",0,.025);box(b,x,y+.21,z,.19,.23,.19,color("#ffd58e",.92),0,.02);box(b,x,y+.39,z,.30,.065,.30,"#855d47",0,.015)}}
for(let i=0;i<9;i++){let x=l.kind==="mixed"?1.0+i*.8:-7.1+i*1.75;let y=heightAt(l,x,-7.3);if(l.kind!=="garden")sphere(b,x,y+1.45,-7.25,.07,.075,.07,color([P.red,P.gold,P.green][i%3],.8),0,8)}
})}
function lights(l){let a=[];
for(let p of l.props){if(p.type==="fire")a.push([p.x,heightAt(l,p.x,p.z)+.65,p.z+.5,3.8]);if(p.type==="tree"||p.type==="pine"&&p.orn)a.push([p.x,heightAt(l,p.x,p.z)+.9,p.z,3.4]);if(p.type==="nightstand")a.push([p.x,heightAt(l,p.x,p.z)+1.1,p.z,2.1]);if(p.type==="house"||p.type==="shed")a.push([p.x,1.15,p.z+p.d/2+.5,4.0])}
if(l.kind==="interior")a.push([l.home.x+.95,.30,l.home.z+.42,2.7]);else a.push([-7.5,2.0,5.8,3.5],[7.2,2.0,-2.6,3.5]);
return a.slice(0,6)}
return {levels,build,obstacles,heightAt,surface,treeModel,lights}
};
'use strict';
const $=id=>document.getElementById(id),main=document.querySelector('main'),stage=$('stage')
const symbols={
 spa:'M3 13c-3 10 21 10 18 0M6 14c.3 4 11.7 4 12 0M7 11c3-3-3-4 0-8m5 8c3-3-3-4 0-8m5 8c3-3-3-4 0-8',
 box:'M12 2 3 7v10l9 5 9-5V7L12 2ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 plan:'M3 5 9 3l6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16',
 train:'M5 16V6q0-4 7-4t7 4v10q0 2-2 2H7q-2 0-2-2ZM5 7h14M5 12h14M12 7v5M8 15h.1M16 15h.1M8 18l-3 4M16 18l3 4M7 21h10',
 down:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0ZM11 11h1v6h1m-1-10h.01',
 fold:'M3 4h18v16H3zM9 4v16m7-11-3 3 3 3',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0ZM15 15l6 6',
 extent:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 menu:'M4 5h16M4 12h16M4 19h16',
 layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 house:'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
 plus:'M4 12h16M12 4v16',minus:'M4 12h16',
 full:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',x:'M6 6 18 18M18 6 6 18',
 person:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21c0-9 16-9 16 0Z',
 pin:'M12 22C6 16 4.5 12 4.5 9a7.5 7.5 0 0 1 15 0q0 5-7.5 13ZM14.5 9a2.5 2.5 0 1 0-5 0 2.5 2.5 0 1 0 5 0',
 torii:'M2 4q10 2 20 0M3 7h18M7 7 6 21M17 7l1 14M3 11h18M12 7v4M5 21h3m8 0h3',
 shop:'M4 10v10h16V10M3 10l2-6h14l2 6q-2 4-6 0-3 4-6 0-4 4-6 0ZM9 10l1-6m5 6-1-6m-4 16v-5h4v5',
 tower:'M4 22h16M7 21l2-11h6l2 11M7 10h10M9 10V5h6v5M7 5l5-3 5 3M8 16l8-2M2 6l3 1M22 6l-3 1',
 boat:'M2 19q2 3 5 0 2 3 5 0 2 3 5 0 3 3 5 0M5 17l-2-5 9-3 9 3-2 5M7 10V5h10v5M12 5V2m0 7v7',
 sea:'M2 7q3 3 7 0t7 0q3 3 6 0M2 12q3 3 7 0t7 0q3 3 6 0M2 17q3 3 7 0t7 0q3 3 6 0',
 grain:'M12 22V8m0 0Q7 5 12 1q5 4 0 7ZM12 17Q4 16 4 10q8 1 8 7ZM12 13q8-1 8-7-8 1-8 7ZM12 20q8-1 8-6-8 0-8 6Z',
 tree:'M12 2l-7 9h3l-5 7h18l-5-7h3ZM12 18v4'
}
function icon(n){return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+symbols[n]+'"/></svg>'}
document.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
const mobile=()=>innerWidth<=760
const all=DATA.pins,people=DATA.people,pinMap=new Map(all.map(p=>[p.name,p]))
const find=n=>pinMap.get(n)
const theme={'庭院':['house',''],'温泉':['spa','red'],'渡船':['boat','sea'],'街边小铺':['shop',''],'车站':['train','red'],'神社':['torii','red'],'山间小社':['torii','red'],'集市':['shop',''],'农田':['grain','gold'],'海湾':['boat','sea'],'海岬':['tower','red'],'外岛':['tree',''],'湖泊':['sea','sea'],'河流':['sea','sea'],'铁道':['train','red'],'商铺':['shop',''],'住宅':['house','']}
const scenic=[
 ['全镇鸟瞰','河口半岛与两岸','first',[500,84,534,565,.43,.79]],
 ['买买镇站','木站房与站前广场','station',[500,78,509,75,.51,.64]],
 ['商店街','食堂、钱庄与工坊','village',[499,78,576,134,.49,.75]],
 ['舟屋湾','鱼市、船坞和渡轮','pier',[641,69,586,145,1.05,.78]],
 ['山吹温泉','内汤与露天风吕','spa',[581,91,430,104,.58,.95]],
 ['听雨庭','水庭、朱桥和茶室','court',[409,76,575,57,.88,1.15]],
 ['山脚梯田','六层公共农田','fields',[430,96,384,183,.51,.65]],
 ['卷卷神社','鸟居参道与绘马架','shrine',[535,127,356,102,-.48,.56]],
 ['白砂院','枯山水与东侧茶楼','zen',[457,77,577,58,-1.14,.96]],
 ['蓝染长院','临街染坊与晒布院','dye',[511,74,655,78,3.28,.85]],
 ['潮见丸','可登船的双层渡轮','ship',[662,71,588,73,1.29,.57]],
 ['买买钱庄','四面钟楼','bank',[465,83,516,60,.49,.66]],
 ['潮见灯塔','南岬黑松林','tower',[634,86,707,100,.75,.52]],
 ['入海川铁桥','单线铁路与河谷','river',[306,72,494,120,-.25,.58]],
 ['隘口湖','西岸山间湖泊','lake',[145,90,297,238,.5,.68]],
 ['外海松岛','海上小社','isle',[827,90,764,240,-.4,.6]]
]
const landmarks=new Map(scenic.map(e=>[e[0],e]))
const view={x:500,y:84,z:534,angle:.43,pitch:.79,scale:1}
let mode='3d',renderer=null,selected=null,activeNPC=null,routeKey='',peopleMode=false,homeView=true,worldView=false,raf=0,scrollList=false,noticeTimer
let w=0,h=0,dpr=1
const plane=new Image(),mini=new Image()
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const meters=(x,y,z)=>'X '+x+'　Y '+y+'　Z '+z
const loc=p=>meters(p.x,p.y,p.z)
const mapPt=(x,z)=>clamp(Math.round(z),0,1023)*1024+clamp(Math.round(x),0,1023)
const elev=(x,z,surface=false)=>renderer?.height[(surface?0:1048576)+mapPt(x,z)]??(surface?74:69)
const cn={n:'北',s:'南',w:'西',e:'东'}
const currentName=()=>activeNPC?.name||selected?.name||(homeView?'全镇鸟瞰':'')
function flash(msg){
  $('alert').textContent=msg;$('alert').hidden=false;clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>$('alert').hidden=true,3100)
}
function project(x,y,z){
  const dx=x-view.x,dz=z-view.z
  if(mode==='2d')return [w/2+dx*view.scale,h/2+dz*view.scale]
  let a=view.angle,b=view.pitch
  return [w/2+(dx*Math.cos(a)-dz*Math.sin(a))*view.scale,h/2+((dx*Math.sin(a)+dz*Math.cos(a))*Math.sin(b)-(y-view.y)*Math.cos(b))*view.scale]
}
function groundPoint(u,v,y=view.y){
  let a=mode==='2d'?0:view.angle,b=mode==='2d'?Math.PI/2:view.pitch
  let dx=(u-w/2)/view.scale,dz=((v-h/2)/view.scale+(y-view.y)*Math.cos(b))/Math.sin(b)
  return [view.x+dx*Math.cos(a)+dz*Math.sin(a),view.z-dx*Math.sin(a)+dz*Math.cos(a)]
}
function setPose(x,y,z,span,a,b,bias=0){
  Object.assign(view,{x:x+.5,y,z:z+.5,angle:a,pitch:b,scale:Math.min(w/span,h/(span*.717))})
  if(mode==='2d')view.scale=Math.min(w,h)/span
  if(mobile()&&homeView&&mode==='3d')view.scale*=1.23
  if(bias){
    const [x1,z1]=groundPoint(w/2,h/2+bias)
    view.x=x1;view.z=z1
  }
  update()
}
function sync(){
  document.querySelectorAll('.row').forEach(el=>{
    el.classList.toggle('active',currentName()===el.dataset.key)
    if(currentName()===el.dataset.key&&scrollList)el.scrollIntoView({block:'nearest'})
  })
  scrollList=false
  $('overview').classList.toggle('active',worldView)
}
function makeList(){
  $('places').classList.toggle('active',!peopleMode)
  $('people').classList.toggle('active',peopleMode)
  document.querySelector('.query').hidden=!peopleMode
  let cont=$('list');cont.replaceChildren()
  function row(parent,key,html,click,slim=false){
    const btn=document.createElement('button');btn.className='row'+(slim?' slim':'')
    btn.innerHTML=html;btn.dataset.key=key;btn.onclick=click;parent.append(btn)
  }
  if(!peopleMode){
    for(const [n,desc,img] of scenic){
      row(cont,n,'<img alt="" src="'+PUBLIC.views[img]+'"><span>'+n+'<small>'+desc+'</small></span>',()=>n==='全镇鸟瞰'?home():select(find(n)))
    }
    for(const [title,items] of [['其他地点',all.filter(p=>!landmarks.has(p.name)&&!['山间小社','住宅','商铺','街边小铺'].includes(p.kind))],['店铺和协会',all.filter(p=>p.kind==='商铺')],['街边小铺',all.filter(p=>p.kind==='街边小铺')],['住宅',all.filter(p=>p.kind==='住宅')],['山间小社',all.filter(p=>p.kind==='山间小社')]]){
      const group=document.createElement('details');group.innerHTML='<summary>'+title+'　'+items.length+'</summary>'
      for(let p of items)row(group,p.name,icon((theme[p.kind]||['pin'])[0])+'<span>'+p.name+'</span>',()=>select(p),true)
      cont.append(group)
    }
  }else{
    const q=$('search').value.trim().toLowerCase()
    for(let p of people.filter(p=>(p.name+p.role+p.store).toLowerCase().includes(q))){
      row(cont,p.name,'<em>'+p.name[0]+'</em><span>'+p.name+'<small>'+p.store+(p.store===p.role?'':'　'+p.role)+'</small></span>',()=>npc(p),true)
    }
    if(!cont.children.length)cont.innerHTML='<p class="tip" style="padding:10px">名单里没有匹配的角色。</p>'
  }
  cont.scrollTop=0;sync()
}
function listTab(n){peopleMode=n;if(!n)$('search').value='';makeList()}
$('search').oninput=makeList
$('places').onclick=()=>listTab(false)
$('people').onclick=()=>listTab(true)
function fold(yes){main.classList.toggle('folded',yes);resize()}
function collapse(){if(mobile())fold(true);$('layerMenu').hidden=true;$('layers').classList.remove('open')}
$('fold').onclick=()=>fold(true);$('showList').onclick=()=>fold(false)
function removeCard(){
  if(location.hash&&modelReady)history.replaceState(null,'',location.pathname+location.search)
  view.cut=null;update()
  activeNPC=null;selected=null;routeKey='';$('card').hidden=true
  sync();update(false)
}
function home(){
  collapse();homeView=true;worldView=false;removeCard()
  if(peopleMode)listTab(false)
  $('list').scrollTop=0
  if(mode==='2d')setPose(494,72,521,509,0,1.56)
  else setPose(...scenic[0][3])
}
function fullmap(){
  collapse();homeView=false;worldView=true;removeCard()
  if(mode==='2d')setPose(511.5,75,511.5,1080,0,1.56)
  else setPose(511.5,86,511.5,Math.max(1430,1060*w/h),.29,.79)
}
const destination={'买买镇站':'站厅','商店街':'普尔','山脚梯田':'第4块田','卷卷神社':'神社','舟屋湾':'码头','潮见灯塔':'灯塔','入海川铁桥':'铁桥'}
function routeFor(p){return destination[p.name]||people.find(q=>q.store===p.name)?.name||p.name}
function showCard(){
  const p=selected,a=activeNPC,q=a||p
  let text=a?a.role+'，在'+a.store+'内，面朝'+cn[a.face]+'。':p.desc
  const key=a?a.name:routeFor(p)
  if(routeKey&&DATA.routes[routeKey])text+=' 从站前广场步行 '+(DATA.routes[routeKey].length-1)+' 格。'
  const el=$('card')
  el.innerHTML='<div class="hrow"><h3>'+icon(a?'person':(theme[p.kind]||['pin'])[0])+q.name+'</h3><button class="plain" id="dismiss" aria-label="关闭地点信息">'+icon('x')+'</button></div><div class="meta">'+loc(q)+'</div><p>'+text+'</p><div class="ctas"></div>'
  const share=document.createElement('button')
  share.className='plain copy';share.title='复制此地点的链接';share.setAttribute('aria-label',share.title)
  share.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/></svg>'
  share.onclick=linkToSelection
  el.querySelector('h3').append(share)
  const c=el.querySelector('.ctas')
  function act(n,fn){let btn=document.createElement('button');btn.textContent=n;btn.onclick=fn;c.append(btn)}
  if(DATA.routes[key])act(routeKey?'近看这里':'从广场出发',()=>{
    if(routeKey){routeKey='';closeup(p,a)}
    else {routeKey=key;fitRoute(key)}
    showCard()
  })
  if(inside(p)&&!routeKey&&mode==='3d')act(view.cut?'恢复屋顶':'看室内',()=>{
      if(view.cut)closeup(p,a)
      else{view.cut=inside(p);view.pitch=1.29;update()}
      showCard()
  })
  if(p.name==='山吹温泉'&&!routeKey)act('露天风吕',()=>{view.cut=null;setPose(601,87,432,54,.93,.91,45);showCard()})
  if(p.name==='舟屋湾')act('登上潮见丸',()=>select(find('潮见丸')))
  if(p.name==='商店街'&&!routeKey)act('近看街道',()=>setPose(501,78,574,80,-.34,.62,32))
  if(p.name==='买买镇站')act('逐层图纸',()=>openModal('station'))
  if(!a)for(const person of people.filter(it=>it.store===p.name))act(person.name,()=>npc(person))
  $('dismiss').onclick=removeCard
  el.hidden=false;sync();update(false)
}
function inside(p){
 const bounds={
  '山吹温泉':[548,402,615,456,87],'白砂院':[440,558,476,593,76],'听雨庭':[392,557,427,592,74],'蓝染长院':[485,640,538,671,71],
  '买买镇站':[480,493,520,520,76],'潮见丸':[659,567,673,606,68],'卷卷神社':[503,321,567,385,124],
  '湾口鱼市':[589,576,619,588,68],'海上候船亭':[626,588,648,598,68]
 }
 if(bounds[p.name])return bounds[p.name]
 if(['商铺','住宅','街边小铺'].includes(p.kind)){
   const rx=p.kind==='街边小铺'?6:10
   return [p.x-rx,p.z-rx,p.x+rx,p.z+rx,p.y+1]
 }
}
function closeup(p,a){
  view.cut=null
  const pose=landmarks.get(p.name)?.[3]||[p.x,p.y+3,p.z,p.focus,.39,.65]
  const [x,y,z,span,angle,pitch]=pose
  const f=DATA.buildings.find(b=>b[0]===p.name)?.[5]||DATA.stores.find(b=>b[0]===p.name)?.[4]
  const target=landmarks.has(p.name)?angle:({s:.37,w:-1.18,e:1.95,n:3.48}[f]??angle)
  setPose(x,y,z,span*(mobile()?1.16:1),target,pitch,mobile()?Math.min(h*.14,72):17)
}
function select(p){
  if(!p)return
  collapse();homeView=worldView=false;activeNPC=null;routeKey='';selected=p
  closeup(p);showCard()
}
function npc(person){
  collapse();homeView=worldView=false;activeNPC=person;selected=find(person.store)
  routeKey=person.name;fitRoute(routeKey);showCard()
}
function fitRoute(key){
  view.cut=null
  let pts=DATA.routes[key]
  let ys=pts.map(p=>p[1]),xs=pts.map(p=>p[0]),zs=pts.map(p=>p[2])
  const avg=a=>(Math.min(...a)+Math.max(...a))/2
  Object.assign(view,{x:avg(xs)+.5,z:avg(zs)+.5,y:avg(ys)+2,scale:1,angle:.2,pitch:1.02})
  let xy=pts.map(([x,y,z])=>project(x+.5,y,z+.5))
  let X=xy.map(p=>p[0]),Y=xy.map(p=>p[1])
  const pad=mobile()?Math.min(206,.32*h):Math.min(155,.25*h)
  view.scale=Math.min((w-90)/(Math.max(...X)-Math.min(...X)+24),(h-110-pad)/(Math.max(...Y)-Math.min(...Y)+24),10)
  const pt=groundPoint(w/2,h/2+pad*.38)
  view.x=pt[0];view.z=pt[1];update()
}
function switchMode(m){
  if(m==='2d')requestPlan()
  if(m==='3d'&&!renderer){
    if(!loading3D)initModel()
    if(loading3D){$('load').hidden=false;$('progress').hidden=false}
    else if(failed3D)return
  }else if(m==='3d')$('load').hidden=true
  if(m===mode)return
  mode=m;view.cut=null;collapse()
  $('space').hidden=m!=='3d';$('plane').hidden=m==='3d'
  $('flat').classList.toggle('sel',m==='2d');$('three').classList.toggle('sel',m!=='2d')
  $('north').disabled=mode==='2d'
  $('hint').textContent=m==='2d'?'拖动平移　滚轮缩放':'拖动旋转　右键平移　滚轮缩放'
  if(worldView)fullmap()
  else if(homeView){if(m==='2d')fullmap();else home()}
  else if(routeKey)fitRoute(routeKey)
  else if(selected)closeup(selected,activeNPC)
  else {if(m==='3d'){view.pitch=.79;view.angle=.43}update()}
  if(selected)showCard()
}
$('flat').onclick=()=>switchMode('2d');$('three').onclick=()=>switchMode('3d')
$('home').onclick=home;$('overview').onclick=fullmap
function openModal(kind){
  let pop=$('pop'),el=$('content')
  pop.classList.toggle('wide',kind==='station')
  $('title').textContent={station:'车站详图',info:'关于这张地图',downloads:'导出图纸'}[kind]
  if(kind==='station')el.innerHTML='<iframe title="买买镇站逐层模型" src="station.html?v=8904e6b7bb27"></iframe>'
  else el.replaceChildren($(kind).content.cloneNode(true))
  pop.showModal();pop.scrollTop=0
}
$('station').onclick=()=>openModal('station');$('export').onclick=()=>openModal('downloads');$('about').onclick=()=>openModal('info')
$('close').onclick=()=>$('pop').close()
$('pop').onclose=()=>$('content').replaceChildren()
$('pop').onclick=e=>{if(e.target===$('pop'))$('pop').close()}
const labels=all.map(p=>{
  const el=document.createElement('button')
  const [name,c]=theme[p.kind]||['pin','']
  el.dataset.color=c;el.className='pin';el.hidden=true
  el.innerHTML=icon(name)+p.name
  el.onclick=e=>{e.stopPropagation();scrollList=true;select(p)}
  $('pins').append(el)
  return {p,el}
})
function placeLabels(){
  const taken=[]
  const hand=Boolean(selected)
  const order=labels.slice().sort((a,b)=>Number(b.p===selected)-Number(a.p===selected))
  for(const {p,el} of order){
    const focus=p===selected,small=p.kind==='山间小社'
    const display=focus||(!routeKey&&((small&&$('shrines').checked)||(!small&&$('labels').checked&&
      ((p.major&&(!hand||w/view.scale>150)) || (w/view.scale<=187&&['街边小铺','商铺','庭院','渡船'].includes(p.kind)&&!hand)||p.kind==='铁道'&&view.scale>1.12&&!hand))))
    if(!display||view.cut){el.hidden=true;continue}
    let y=Math.max(p.y,elev(p.x,p.z,true)+1)
    let [x,v]=project(p.x+.5,y,p.z+.5)
    const ww=(mobile()?13:14)*p.name.length+48
    const r=[x-ww/2,v-55,x+ww/2,v+6]
    if((focus&&!routeKey&&w/view.scale<=175&&mode==='3d')||r[0]<3||r[2]>w-3||r[1]<3||r[3]>h-5||r[1]<70&&(r[0]<175||r[2]>w-88)||r[2]>w-149&&r[3]>h-157||r[2]>w-65&&r[3]>h-(mobile()?246:329)||taken.some(a=>r[2]>a[0]&&r[0]<a[2]&&r[1]<a[3]&&r[3]>a[1])){el.hidden=true;continue}
    taken.push(r);el.hidden=false;el.classList.toggle('on',focus)
    el.style.transform='translate('+Math.round(x)+'px,'+Math.round(v-17)+'px) translate(-50%,-100%)'
  }
}
function paintLines(){
 const ctx=$('routes').getContext('2d')
 ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
 ctx.lineCap=ctx.lineJoin='round'
 function line(arr,color,size,dash=[]){
   ctx.beginPath();arr.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
   ctx.setLineDash(dash);ctx.strokeStyle=color;ctx.lineWidth=size;ctx.stroke();ctx.setLineDash([])
 }
 function dot(p,color,r=5){
   ctx.beginPath();ctx.arc(...p,r,0,Math.PI*2);ctx.fillStyle=color;ctx.strokeStyle='#fffef5';ctx.lineWidth=2.5;ctx.fill();ctx.stroke()
 }
 if($('area').checked){
   const [a,b,c,d]=DATA.aabb
   const path=[[a,b],[c+1,b],[c+1,d+1],[a,d+1],[a,b]].map(([x,z])=>project(x,67,z))
   line(path,'#213e35b3',4.7);line(path,'#ffec99',2.6,[10,6])
 }
 if($('roadLayer').checked){
   for(const [name,kind,pts] of DATA.paths){
     if(kind==='foot')continue
     const xy=pts.map(([x,z,y])=>project(x+.5,y+1,z+.5))
     line(xy,'#3d473aa8',4.6);line(xy,kind==='rail'?'#fff':'#ffdf8b',2.9,kind==='rail'?[5,4]:[])
   }
   for(const [a,b] of [[274,336],[480,520]])line([project(a,74,494),project(b,74,494)],'#fff',3,[5,4])
 }
 if(view.cut&&selected){
    for(const p of people.filter(v=>v.store===selected.name)){
      const pt=project(p.x+.5,p.y+1,p.z+.5);dot(pt,'#c84227',5)
      ctx.font='600 14px sans-serif';ctx.textAlign='center';ctx.strokeStyle='#18372c';ctx.lineWidth=4;ctx.fillStyle='#fffef9'
      const mates=people.filter(v=>v.store===p.store).sort((a,b)=>project(a.x,a.y,a.z)[0]-project(b.x,b.y,b.z)[0])
      const u=pt[0]+(mates.length>1?(mates.indexOf(p)===0?-24:24):0)
      const dy=pt[1]-13
      ctx.strokeText(p.name,u,dy);ctx.fillText(p.name,u,dy)
    }
 }
 if(routeKey){
    let xy=DATA.routes[routeKey].map(([x,y,z])=>project(x+.5,y+.5,z+.5))
    line(xy,'#3b322b80',8);line(xy,'#fffaf0',6.5);line(xy,'#db4f2e',3.5)
    dot(xy[0],'#236345',6);dot(xy[xy.length-1],'#d9452b',6)
 }
}
function smallMap(){
 const ctx=$('minimap').getContext('2d'),r=300/1024
 if(!mini.naturalWidth)return
 ctx.drawImage(mini,0,0,300,300)
 const corners=[[0,0],[w,0],[w,h],[0,h]].map(q=>groundPoint(...q))
 ctx.beginPath();ctx.rect(0,0,300,300)
 corners.forEach(([x,z],i)=>i?ctx.lineTo(r*x,r*z):ctx.moveTo(r*x,r*z))
 ctx.closePath();ctx.fillStyle='#092d3890';ctx.fill('evenodd')
 ctx.beginPath()
 corners.forEach(([x,z],i)=>i?ctx.lineTo(r*x,r*z):ctx.moveTo(r*x,r*z))
 ctx.closePath();ctx.strokeStyle='#fff';ctx.lineWidth=4;ctx.stroke()
 ctx.beginPath();ctx.arc(view.x*r,view.z*r,5,0,Math.PI*2);ctx.fillStyle='#d8472e';ctx.fill();ctx.strokeStyle='white';ctx.lineWidth=2;ctx.stroke()
}
function draw(dirty=true){
  if(!w||!h)return
  if(dirty&&mode==='3d'&&renderer)renderer.draw(view,w,h,dpr)
  if(dirty&&mode==='2d'&&plane.naturalWidth){
    const ctx=$('plane').getContext('2d')
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,w,h)
    let [x,v]=project(0,0,0)
    ctx.imageSmoothingEnabled=view.scale<=1.5
    ctx.drawImage(plane,x,v,1024*view.scale,1024*view.scale)
  }
  $('dial').style.transform='rotate('+(mode==='2d'?0:view.angle)+'rad)'
  let range=[1,2,5,10,20,25,50,100,200,400,500].filter(n=>n*view.scale<87).pop()||1
  $('meter').style.width=(view.scale*range)+'px';$('meter').textContent=range+' 格'
  coord(w/2,h/2)
  paintLines();smallMap();placeLabels()
}
function coord(u,v){
 let [x,z]=groundPoint(u,v)
 if(mode==='3d'){
   for(let i=0;i<4;i++)[x,z]=groundPoint(u,v,elev(x,z)+1)
 }
 x=Math.floor(x);z=Math.floor(z)
 $('loc').textContent=(x<0||z<0||x>1023||z>1023)?'地图之外':(mode==='3d'?'约 ':'')+'X '+x+'　Z '+z
}
let repaint=true
function update(dirty=true){
  repaint=repaint||dirty
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;draw(repaint);repaint=false})
}
function resize(){
  w=stage.clientWidth;h=stage.clientHeight;dpr=Math.min(2,devicePixelRatio||1)
  for(let c of [$('plane'),$('routes')]){c.width=w*dpr;c.height=h*dpr}
  if(homeView){if(mode==='3d')setPose(...scenic[0][3]);else setPose(494,72,521,509,0,1.56)}
  else if(worldView)setPose(511.5,86,511.5,mode==='2d'?1080:Math.max(1430,1060*w/h),.29,.79)
  else if(routeKey)fitRoute(routeKey)
  else update()
}
function shift(){homeView=worldView=false;sync()}
function zoom(f,u=w/2,v=h/2){
  shift()
  const old=groundPoint(u,v)
  view.scale=clamp(view.scale*f,Math.min(w,h)/1730,52)
  const now=groundPoint(u,v)
  view.x=clamp(view.x+old[0]-now[0],0,1024);view.z=clamp(view.z+old[1]-now[1],0,1024)
  if(!selected)view.y=elev(view.x,view.z)+4
  update()
}
function pan(dx,dy){
 const [x,z]=groundPoint(w/2-dx,h/2-dy)
 view.x=clamp(x,0,1024);view.z=clamp(z,0,1024)
 if(!selected)view.y=elev(view.x,view.z)+4
}
$('plus').onclick=()=>zoom(1.42)
$('minus').onclick=()=>zoom(1/1.42)
$('full').onclick=async()=>{
 try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 catch{flash('此浏览器不支持网页全屏。')}
}
document.addEventListener('fullscreenchange',()=>{$('full').title=document.fullscreenElement?'退出全屏':'全屏'})
$('north').onclick=()=>{shift();view.angle=0;view.pitch=.88;update()}
$('layers').onclick=()=>{
  $('layerMenu').hidden=!$('layerMenu').hidden;$('layers').classList.toggle('open',!$('layerMenu').hidden)
}
for(let n of ['area','labels','roadLayer','shrines'])$(n).onchange=()=>{
  $('areaText').hidden=!$('area').checked;update(false)
}
$('mini').onclick=e=>{
 const r=$('minimap').getBoundingClientRect()
 shift();removeCard()
 view.x=clamp((e.clientX-r.left)/r.width*1024,0,1024);view.z=clamp((e.clientY-r.top)/r.height*1024,0,1024)
 view.y=elev(view.x,view.z)+4
 view.scale=Math.max(view.scale,Math.min(w,h)/329)
 update()
}
stage.addEventListener('wheel',e=>{
 e.preventDefault()
 const r=stage.getBoundingClientRect()
 zoom(Math.exp(-Math.max(-160,Math.min(160,e.deltaY*(e.deltaMode===1?24:1)))*.0025),e.clientX-r.left,e.clientY-r.top)
},{passive:false})
const pointers=new Map()
stage.oncontextmenu=e=>e.preventDefault()
stage.onpointerdown=e=>{
 if(e.target.closest('button'))return
 collapse();stage.setPointerCapture(e.pointerId)
 pointers.set(e.pointerId,{x:e.clientX,y:e.clientY,pan:e.button!==0||e.shiftKey})
}
stage.onpointermove=e=>{
 const cur=pointers.get(e.pointerId),r=stage.getBoundingClientRect()
 if(!cur){coord(e.clientX-r.left,e.clientY-r.top);return}
 const dx=e.clientX-cur.x,dy=e.clientY-cur.y
 if(!dx&&!dy)return
 shift()
 if(pointers.size>=2){
   const o=[...pointers.values()].find(p=>p!==cur)
   let ratio=Math.hypot(e.clientX-o.x,e.clientY-o.y)/Math.max(1,Math.hypot(cur.x-o.x,cur.y-o.y))
   zoom(ratio,(e.clientX+o.x)/2-r.left,(e.clientY+o.y)/2-r.top);pan(dx*.5,dy*.5)
 }else if(cur.pan||e.shiftKey||mode==='2d')pan(dx,dy)
 else{
   view.angle-=dx*.006;view.pitch=clamp(view.pitch+dy*.005,.22,1.55)
 }
 cur.x=e.clientX;cur.y=e.clientY;update()
}
stage.onpointerup=stage.onpointercancel=stage.onlostpointercapture=e=>pointers.delete(e.pointerId)
stage.onpointerleave=()=>coord(w/2,h/2)
document.addEventListener('keydown',e=>{
 if(e.target.tagName==='INPUT'||$('pop').open)return
 if(e.key==='Escape'){removeCard();collapse();return}
 if(e.key==='+'||e.key==='=')zoom(1.3)
 else if(e.key==='-')zoom(1/1.3)
 else if(e.key==='Home')home()
 else if(e.key.startsWith('Arrow')){
    shift();pan(({ArrowLeft:35,ArrowRight:-35})[e.key]||0,({ArrowUp:35,ArrowDown:-35})[e.key]||0);update();e.preventDefault()
 }
})
let wasMobile=mobile()
window.addEventListener('resize',()=>{if(wasMobile!==mobile()){wasMobile=mobile();fold(wasMobile)}})
// WebGL 模型用三份按列压缩的数据。图纸和高分辨率平面图独立加载。
const entry = new URLSearchParams(location.hash.slice(1))
let bytesRead=0,loading3D=false,failed3D=false,modelReady=false
const expected=PUBLIC.parts.reduce((v,p)=>v+p.bytes,0)
const indicator=$('loadingText')
async function loadBytes(part){
  let increment=0
  for(let round=0;round<2;round++){
    try{
      const response=await fetch(part.url,{cache:round?'reload':'default'})
      if(!response.ok)throw new Error('HTTP '+response.status)
      const bytes=new Uint8Array(part.bytes)
      const reader=response.body.getReader()
      while(true){
        const {done,value}=await reader.read()
        if(done)break
        bytes.set(value,increment)
        increment+=value.length;bytesRead+=value.length
        const pct=Math.min(100,Math.floor(100*bytesRead/expected))
        if(mode==='3d')indicator.textContent=pct<100?'正在载入三维地图　'+pct+'%':'正在绘制小镇…'
        $('progress').value=pct
      }
      if(increment!==bytes.length)throw new Error('Incomplete response')
      const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
      const decoded=new Uint8Array(await new Response(stream).arrayBuffer())
      if(decoded.byteLength!==part.raw)throw new Error('Unexpected array size')
      return decoded
    }catch(e){
      bytesRead-=increment;increment=0
      if(round)throw e
    }
  }
}
async function decodeScene(){
  const [shape,green,change,height]=await Promise.all(PUBLIC.parts.map(loadBytes))
  const N=green.length,voxels=new Uint8Array(N*8)
  voxels.set(shape.subarray(0,N*4));voxels.set(shape.subarray(4*N),7*N)
  let g=0,z=0,y=0
  for(let i=0;i<N;i++){
    z+=voxels[i+N];voxels[i+N]=z
    y+=voxels[i+2*N];voxels[i+2*N]=y
    g+=green[i]
    voxels[i+4*N]=g+change[i]
    voxels[i+5*N]=g
    voxels[i+6*N]=g+change[i+N]
  }
  return {count:PUBLIC.count,voxels,elev:height}
}
function linkToSelection(){
  if(!selected)return
  const params=new URLSearchParams()
  if(activeNPC)params.set('npc',activeNPC.name)
  else params.set('place',selected.name)
  if(mode==='2d')params.set('view','plan')
  if(view.cut)params.set('inside','1')
  if(!activeNPC&&routeKey)params.set('walk','1')
  const url=new URL(location.href)
  url.hash=params.toString()
  history.replaceState(null,'',url)
  navigator.clipboard?.writeText(url.href).then(()=>flash('已复制'+(activeNPC||selected).name+'的链接'))
    .catch(()=>flash('可复制地址栏中的地点链接。'))
  if(!navigator.clipboard)flash('可复制地址栏中的地点链接。')
}
function openSelection(params){
  const a=people.find(p=>p.name===params.get('npc')),p=find(params.get('place'))
  if(a){listTab(true);npc(a)}
  else if(p){select(p)}
  if(!selected)return
  if(params.get('inside')==='1'&&mode==='3d'&&inside(selected)){
    routeKey='';closeup(selected,activeNPC)
    view.cut=inside(selected);view.pitch=1.29;showCard();update()
  }else if(p&&params.get('walk')==='1'&&DATA.routes[routeFor(p)]){
    routeKey=routeFor(p);fitRoute(routeKey);showCard()
  }
}
function requestPlan(){
  if(!plane.getAttribute('src')){
    plane.onload=()=>{if(mode==='2d')$('load').hidden=true;update()}
    plane.onerror=()=>{plane.removeAttribute('src');$('load').hidden=true;flash('平面图未能载入，点击平面图可重试。')}
    plane.src=PUBLIC.plan
  }
  if(!plane.naturalWidth){
    $('load').hidden=false
    $('loadingText').textContent='正在载入平面图…'
    $('progress').hidden=true
  }else $('load').hidden=true
}
async function initModel(){
  if(loading3D||modelReady)return
  loading3D=true;failed3D=false;bytesRead=0
  $('load').hidden=false;$('progress').hidden=false
  $('loadingText').textContent='正在载入三维地图…'
  try{
    if(!window.DecompressionStream||!window.THREE)throw new Error('3D unavailable')
    const rendererData=await decodeScene()
    renderer=await makeRenderer($('space'),rendererData)
    modelReady=true
    if(mode==='3d')$('load').hidden=true
    draw()
  }catch(e){
    console.warn('3D',e);failed3D=true;renderer=null;modelReady=false
    if(mode!=='2d')switchMode('2d')
    requestPlan()
    flash('三维地图暂时无法载入，已切换平面图。')
  }finally{loading3D=false}
}
async function start(){
  main.classList.toggle('folded',mobile())
  mini.onload=()=>update(false);mini.src=PUBLIC.mini
  makeList();resize();new ResizeObserver(resize).observe(stage)
  if(entry.get('view')==='plan'){
    switchMode('2d');openSelection(entry)
  }else{
    openSelection(entry)
    await initModel()
  }
  window.addEventListener('hashchange',()=>{
    const next=new URLSearchParams(location.hash.slice(1))
    const nextMode=next.get('view')==='plan'?'2d':'3d'
    if(nextMode!==mode)switchMode(nextMode)
    if(next.get('place')||next.get('npc'))openSelection(next)
    else home()
  })
}
start()

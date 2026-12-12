'use strict';
const $=id=>document.getElementById(id),main=document.querySelector('main'),stage=$('stage')
const symbols={
 mine:'M3 21 10 7l3-4 8 18h-5v-5a4 4 0 0 0-8 0v5zM6 7l2-3 1 2M2 21h20',
 walk:'M13 5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3ZM6 13l1-4 5-2 4 5h3M12 8l-2 6 5 3 1 5M10 14l-2 5-4 3',
 moon:'M21 13a9 9 0 1 1-10-10A7 7 0 0 0 21 13Z',
 sun:'M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4M19 19l-1.4-1.4M5 19l1.4-1.4M19 5l-1.4 1.4',
 left:'M15 5l-7 7 7 7',right:'M9 5l7 7-7 7',up:'M5 15l7-7 7 7',arrow:'M5 9l7 7 7-7',
 camera:'M4 6h4l2-3h4l2 3h4q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V8q0-2 2-2ZM16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0Z',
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
for(const root of [document,...Array.from(document.querySelectorAll('template'),t=>t.content)]){
  root.querySelectorAll('[data-i]').forEach(e=>e.outerHTML=icon(e.dataset.i))
}
const mobile=()=>innerWidth<=760||(innerWidth<=1080&&innerHeight<=550)
const all=DATA.pins,people=DATA.people,pinMap=new Map(all.map(p=>[p.name,p]))
const find=n=>pinMap.get(n)
const theme={'矿井':['mine','gold'],'街巷':['walk',''],'庭院':['house',''],'温泉':['spa','red'],'渡船':['boat','sea'],'街边小铺':['shop',''],'车站':['train','red'],'神社':['torii','red'],'山间小社':['torii','red'],'集市':['shop',''],'农田':['grain','gold'],'海湾':['boat','sea'],'海岬':['tower','red'],'外岛':['tree',''],'湖泊':['sea','sea'],'河流':['sea','sea'],'铁道':['train','red'],'商铺':['shop',''],'住宅':['house','']}
const scenic=[
 ['全镇鸟瞰','河口半岛与两岸','first',[500,84,534,565,.43,.79]],
 ['买买镇站','木站房与站前广场','station',[500,78,509,75,.51,.64]],
 ['商店街','食堂、钱庄与工坊','village',[499,78,576,134,.49,.75]],
 ['茶庭石阶','沿石灯上坡去白砂院','steps',[465,79,598,72,.93,.61]],
 ['潮见桥','朱栏木桥与两岸的埠头','bridges',[555,70,600,122,.54,.74]],
 ['染布巷','蓝染长院南墙下的晒布架','looms',[501,74,681,79,2.47,.69]],
 ['西岭矿井','过铁桥上山，井下有两层采场','mine',[239,91,520,65,1.17,.51]],
 ['舟屋湾','鱼市、船坞和渡轮','pier',[641,69,586,145,1.05,.78]],
 ['山吹温泉','内汤与露天风吕','spa',[581,91,430,104,.58,.95]],
 ['听雨庭','水庭、朱桥和茶室','court',[404,84,575,57,.88,1.15]],
 ['邮局','两枚海螺的分信格','post',[444,79,518,40,.35,.55]],
 ['夏日号','西站台的单节客车','local',[465,77,494,45,.57,.5]],
 ['风铃坂','通往山脚的石阶','wind',[530,82,477,54,.69,.68]],
 ['山脚梯田','六层公共农田','fields',[426,95,378,201,.48,.68]],
 ['稻穗坂','穿过田埂的折返石阶','rice',[422,94,384,112,.71,.64]],
 ['山脚水磨','水槽、木轮与磨坊','mill',[474,86,421,45,1.15,.62]],
 ['卷卷神社','鸟居参道与绘马架','shrine',[535,127,356,102,-.48,.56]],
 ['白砂院','枯山水与东侧茶楼','zen',[450,86,577,58,-1.14,.96]],
 ['蓝染长院','临街染坊与晒布院','dye',[511,74,655,78,3.28,.85]],
 ['坡窑','沿南坡建起的陶窑','kiln',[459,76,641,55,.47,.60]],
 ['晴海帆船','两片帆上的红日','sail',[666,74,555,53,1.18,.48]],
 ['潮见丸','可登船的双层渡轮','ship',[662,71,588,73,1.29,.57]],
 ['买买钱庄','四面钟楼','bank',[465,83,516,60,.49,.66]],
 ['潮见灯塔','南岬黑松林','tower',[634,86,707,100,.75,.52]],
 ['等鱼亭','三张钓凳与河堤小径','landing',[331,70,550,58,.98,.68]],
 ['入海川铁桥','单线铁路与河谷','river',[306,72,494,120,-.25,.58]],
 ['隘口湖','西岸山间湖泊','lake',[145,90,297,238,.5,.68]],
 ['双瀑','湖岸的两道山泉','falls',[147,101,232,108,.4,.56]],
 ['结绳礁','灯塔以南的两座海礁','reef',[586,71,777,79,.35,.52]],
 ['外海松岛','海上小社','isle',[827,90,764,240,-.4,.6]]
]
const landmarks=new Map(scenic.map(e=>[e[0],e]))
const view={night:false,street:null,x:500,y:84,z:534,angle:.43,pitch:.79,scale:1}
let mode='3d',renderer=null,selected=null,activeNPC=null,routeKey='',peopleMode=false,homeView=true,worldView=false,raf=0,scrollList=false,noticeTimer
let w=0,h=0,dpr=1
const plane=new Image(),mini=new Image()
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n))
const meters=(x,y,z)=>'X '+x+'　Y '+y+'　Z '+z
const loc=p=>meters(p.x,p.y,p.z)
const mapPt=(x,z)=>clamp(Math.round(z),0,1023)*1024+clamp(Math.round(x),0,1023)
const elev=(x,z,surface=false)=>renderer?.height[(surface?0:1048576)+mapPt(x,z)]??(surface?74:69)
const cn={n:'北',s:'南',w:'西',e:'东'}
const currentName=()=>view.street?stroll.listKey:activeNPC?.name||selected?.name||(homeView?'全镇鸟瞰':'')
function flash(msg){
  $('alert').textContent=msg;$('alert').hidden=false;clearTimeout(noticeTimer)
  noticeTimer=setTimeout(()=>$('alert').hidden=true,3100)
}
function lighting(night){
  view.night=!!night
  $('atlas').classList.toggle('evening',view.night&&mode==='3d')
  $('time').setAttribute('aria-pressed',String(view.night))
  $('time').setAttribute('aria-label',view.night?'切换白天':'切换夜景')
  $('time').innerHTML=icon(view.night?'sun':'moon')+'<span>'+(view.night?'白天':'夜景')+'</span>'
  update()
}
$('time').onclick=()=>lighting(!view.night)
function paintMine(c,x0,z0,scale){
  c.save()
  for(const border of [true,false])for(const [x,z,y,run] of DATA.mine.runs){
    const left=x0+x*scale,top=z0+z*scale
    if(left>c.canvas.width+9||left+run*scale< -9||top< -9||top>c.canvas.height+9)continue
    c.fillStyle=border?'#4d6971':y>=64?'#e0c795':y>=52?'#c3c7b9':'#9ab6cb'
    const pad=border?scale*1.38:0
    c.fillRect(left-pad,top-pad,run*scale+pad*2+.65,scale+pad*2+.65)
  }
  c.restore()
}
// 机位按脚下的格子定位。方位角从正北算起，向西为正。最后两项为仰角和视场角。
const stroll=(()=>{
  const spots=[
    ['站前广场','站前广场',500,74,536,0,.155,69],
    ['夏日号车厢','夏日号',473,75,494,1.57,.01,72],
    ['团子摊','站前广场',484,74,532,.34,.14,72],
    ['邮局分信格','邮局',443,74,518,0,-.04,62],
    ['商店街','商店街',500,74,540,3.14,.14,77],
    ['食堂门口','海风食堂',499,73,564,1.33,.22,72],
    ['海风食堂','海风食堂',489,73,561,1.26,-.06,77],
    ['灯下书房','灯下书房',513,70,615,-1.61,-.02,73],
    ['听雨庭朱桥','听雨庭',414,81,579,1.32,.045,76],
    ['白砂院','白砂院',448,84,573,-2.64,-.08,76],
    ['蓝染长院','蓝染长院',511,70,660,-1.1,.06,74],
    ['风铃坂','风铃坂',529,78,476,-.34,.38,79],
    ['山脚水磨','山脚水磨',490,85,424,1.18,.12,76],
    ['山脚梯田','山脚梯田',462,86,410,1.38,.12,71],
    ['山中参道','卷卷神社',535,83,458,0,.40,77],
    ['卷卷神社','卷卷神社',535,122,375,0,.12,74],
    ['山吹温泉','山吹温泉',569,86,453,0,.23,75],
    ['榻榻米客房','山吹温泉',565,91,416,.05,-.105,79],
    ['内汤','山吹温泉',587,86,423,.54,-.18,78],
    ['露天风吕','山吹温泉',610,86,428,.78,-.125,75],
    ['等鱼亭','等鱼亭',323,66,546,.42,.061,67],
    ['湖心鸟居','隘口湖',124,85,330,-.02,.18,69],
    ['晴海帆船','晴海帆船',656,67,563,-1.08,.47,80],
    ['舟屋湾','舟屋湾',655,67,563,3.14,.044,68],
    ['渡轮栈桥','潮见丸',650,67,593,-1.41,.18,73],
    ['潮见灯塔','潮见灯塔',613,74,710,-1.59,.52,72],
    ['望海台','望海台',659,75,710,-1.83,.11,69],
    ['结绳礁','结绳礁',586,64,733,3.14,.17,68],
    ['穿潮岩','穿潮岩',795,69,716,.83,.05,72],
    ['松岛小社','松岛小社',831,115,755,0,.27,76],
    ['潮见丸上层','潮见丸',666,72,590,0,-.065,74],
    ['车站道口','风铃坂',525,73,504,0,.285,74],
    ['入海川铁桥','入海川铁桥',306,73,495,1.55,.12,73],
    ['道具铺阁楼','道具铺',534,79,518,-.47,-.06,79],
    ['听雨茶室','听雨庭',401,81,565,1.2,-.055,77],
    ['灯塔回廊','潮见灯塔',637,98,707,.23,-.164,61],
    ['茶庭石阶','茶庭石阶',487,72,599,1.49,.18,76],
    ['茶庭门','茶庭石阶',427,83,586,0,.11,78],
    ['稻穗坂','稻穗坂',419,88,399,0,.115,81],
    ['潮见桥','潮见桥',543,70,589,-1.57,.165,75],
    ['布屋桥','布屋桥',556,71,631,.055,.06,77],
    ['洗布台','洗布台',545,66,653,.43,.137,81],
    ['晒网台','晒网台',568,68,578,.41,.097,78],
    ['染布巷','染布巷',486,70,680,-1.53,.10,78],
    ['坡窑','坡窑',460,74,648,.2,.22,81],
    ['西岭矿井','西岭矿井',245,88,521,1.59,.23,81],
    ['井口石阶','西岭矿井',167,55,520,-1.57,.52,77],
    ['北回廊','北回廊',191,69,487,1.57,.08,81],
    ['上层采场','上层采场',157,55,521,1.45,.135,80],
    ['下层采场','下层采场',148,42,560,3.12,.12,82],
    ['赤石支巷','下层采场',180,42,571,.61,.07,78],
    ['稻穗坂顶','稻穗坂',427,109,333,3.10,-.158,76],
    ['神社回望','卷卷神社',535,122,388,3.14159,-0.26,61],
    ['银杏街','旧书铺',447,75,530,1.55,0.09,76],
    ['书铺街角','旧书铺',427,76,526,-2.15,0.11,77],
    ['桥下灯影','小船埠',548,66,608,-0.515,0.079,69],
    ['北防波堤','舟屋湾',646,66,536,-2.61,0.13,71],
    ['南防波堤','舟屋湾',678,66,625,0.26,0.08,66]
  ]
  const menu=$('stops'),stick=$('joystick'),thumb=stick.querySelector('span')
  const size=1024*1024,byCell=new Map(),keys=new Set()
  let grid=null,features=null,cursor=0,town=null,who=null,pending=null,frame=0,last=0,vertical=0
  let side=0,forward=0,padId=null,previousCut=null
  const pos=(x,z)=>Math.floor(z)*1024+Math.floor(x)
  const inBounds=(x,z)=>x>=0&&z>=0&&x<1024&&z<1024
  // y 占低八位，其他位分别记录地面高度差、楼梯和第三格净空。
  function surfaces(x,z,floor,maxStep=1){
    if(!inBounds(x,z))return 0
    const i=pos(x,z),base=grid[i]
    let best=0,dist=maxStep+.001
    if(base&&Math.abs(base-floor)<dist){best=base+features[i]*256;dist=Math.abs(base-floor)}
    const more=byCell.get(i)
    if(more&&dist>0)for(const cell of more){
      const d=Math.abs((cell&255)-floor)
      if(d<dist){best=cell;dist=d}
    }
    return best
  }
  function ready(){
    const data=renderer.height
    grid=data.subarray(size*2,size*3);features=data.subarray(size*3,size*4)
    if(features.length!==size||(data.length-4*size)%5)throw Error('街景楼层数据不完整')
    byCell.clear()
    for(let i=4*size;i<data.length;i+=5){
      const key=data[i]+256*data[i+1]+65536*data[i+2]
      if(!byCell.has(key))byCell.set(key,[])
      byCell.get(key).push(data[i+3]+data[i+4]*256)
    }
    if(pending){const args=pending;pending=null;enter(...args)}
  }
  function pointAt(x,y,z,range=9){
    let best=null,score=Infinity
    for(let a=-range;a<=range;a++)for(let b=-range;b<=range;b++){
      let cell=surfaces(x+a,z+b,y,range)
      if(!cell)continue
      const value=a*a+b*b+Math.abs((cell&255)-y)*4
      if(value<score){score=value;best=[Math.floor(x+a)+.5,cell,Math.floor(z+b)+.5]}
    }
    return best
  }
  function angle(x,z){return Math.atan2(-x,-z)}
  function defaultFrame(p,a,interior){
    if(!p)return spots[0]
    const tag=p.name
    const site=DATA.buildings.find(b=>b[0]===tag),shop=DATA.stores.find(b=>b[0]===tag)
    const named=spots.find(s=>s[0]===tag)
    if(!a&&p.kind==='矿井')return named||spots.find(s=>s[0]==='西岭矿井')
    if(!a&&interior){
      if(tag==='买买镇站')return ['候车室',tag,500,75,512,0,0,79]
      if(tag==='山吹温泉')return spots.find(s=>s[0]==='内汤')
      if(tag==='听雨庭')return spots.find(s=>s[0]==='听雨茶室')
      if(tag==='卷卷神社')return ['卷卷神社拜殿',tag,535,122,361,0,.16,75]
      if(tag==='邮局')return spots.find(s=>s[0]==='邮局分信格')
      if(tag==='山脚水磨')return ['磨坊',tag,471,83,423,.15,-.12,79]
      if(tag==='蓝染长院')return ['织布间',tag,506,70,665,1.58,-.09,77]
      if(tag==='白砂院')return ['白砂茶室',tag,450,84,568,1.42,-.06,77]
    }
    if(a?.name==='卷卷卷')return [a.name,tag,555,123,368,0,.14,76]
    if(!a&&!interior){
      if(tag==='买买镇站')return spots[0]
      if(tag==='海风食堂')return spots[5]
      if(tag==='山吹温泉')return spots.find(s=>s[0]==='露天风吕')
      if(tag==='赶海小屋')return [tag,tag,606,67,576,0,.37,81]
      if(tag==='团子屋')return [tag,tag,495,73,574,1.68,.24,80]
      if(tag==='饭团铺')return [tag,tag,594,67,632,-1.57,.18,82]
      if(tag==='棉布铺')return [tag,tag,501,70,680,3.14,.10,82]
      if(tag==='玩具铺')return [tag,tag,381,71,576,1.57,.13,79]
      if(tag==='湾口鱼市')return [tag,tag,604,67,588,0,.12,79]
      if(tag==='茶叶行')return [tag,tag,449,74,534,3.14,.05,72]
      if(tag==='入海川')return spots.find(s=>s[1]==='等鱼亭')
      if(tag==='湖心鸟居'||tag==='双瀑')return spots.find(s=>s[1]==='隘口湖')
      if(tag==='外海松岛')return spots.find(s=>s[0]==='望海台')
      if(named)return named
      const other=spots.find(s=>s[1]===tag)
      if(other&&tag!=='道具铺'&&tag!=='旧书铺')return other
    }
    const heading=a?.face||site?.[5]||shop?.[4]
    const route=DATA.routes[a?.name||routeFor(p)]
    if(a||heading){
      const [u,v]=({s:[0,1],n:[0,-1],e:[1,0],w:[-1,0]})[heading||'s']
      const x=a?.x??p.x,z=a?.z??p.z,y=a?.y??p.y
      const indoor=a||interior
      const d=indoor?(shop?2:3):shop?9:13
      const start=pointAt(x+u*d,y,z+v*d,3) || pointAt(x,y,z,2)
      if(start){
        const [xx,c,zz]=start
        const az=angle(x+.5-xx,z+.5-zz)
        return [a?.name||tag,tag,Math.floor(xx),c&255,Math.floor(zz),az,indoor?-.047:.19,indoor?79:73]
      }
    }
    if(named)return named
    if(route){
      const [x,y,z]=route.at(-1)
      const [a,,b]=route[Math.max(0,route.length-6)]
      return [tag,tag,x,y,z,angle(x-a,z-b),.04,74]
    }
    // 山社与海岸从通道或岸边看向主体，落脚位置另按净空修正。
    if(p.kind==='山间小社')return [tag,tag,p.x,p.y,p.z+6,0,.32,83]
    return [tag,tag,p.x,p.y,p.z+7,0,.1,72]
  }
  function eye(cell,x,z){
    const flag=cell>>8
    const base=(cell&255)+1.62+(flag&16?1/16:0)
    if(!(flag&32))return base-(flag&15)/16
    const dx=x-Math.floor(x),dz=z-Math.floor(z)
    const up=[1-dz,dx,dz,1-dx][flag&3]
    return base-(up<.5?.5:0)
  }
  function refreshPlace(){
    const s=view.street
    $('placeTitle').textContent=s.title
    while(menu.options.length>spots.length)menu.remove(spots.length)
    if(cursor<0)menu.add(new Option(s.title,'-1'))
    menu.value=String(cursor)
    sync()
  }
  function follow(p,a,key){
    const path=DATA.routes[key]
    if(!Array.isArray(path)||path.length<2)return
    const [x,y,z]=path[0],[u,,v]=path[Math.min(path.length-1,6)]
    enter(p,a,['站前广场',p.name,x,y,z,angle(u-x,v-z),.025,73],key)
  }
  function enter(p=selected,a=null,pose=null,route=''){
    if(!renderer||!grid){
      pending=[p,a,pose,route]
      if(mode==='2d'){const params=pending;switchMode('3d');pending=params}
      if(!renderer&&$('load').hidden){pending=null;flash('打开街景需要启用三维绘图。')}
      return
    }
    if(mode==='2d')switchMode('3d')
    let chosen=pose||defaultFrame(p,a,!!view.cut)
    if(!pose&&!view.street&&!a&&routeKey&&routeChoices[p?.name]?.includes(routeKey)){
      const r=DATA.routes[routeKey]
      const [x,y,z]=r.at(-1),[tx,,tz]=r[Math.max(0,r.length-6)]
      const az=routeKey.includes('块田')?1.46:routeKey==='站台'?1.55:routeKey==='足汤'?.61:angle(x-tx,z-tz)
      const facing={'站厅':[0,.06],'站台':[1.54,.02],'足汤':[.38,-.16],'山吹温泉':[.81,.09],'染屋东铺':[1.6,-.06]}
      const [look,tilt]=facing[routeKey]||[az,-.06]
      chosen=spots.find(s=>s[0]===routeKey&&Math.hypot(s[2]-x,s[4]-z)<=2)||[routeKey,p.name,x,y,z,look,tilt,76]
    }
    const [title,place,xx,floor,zz,az,tilt,fov]=chosen
    const point=pointAt(xx,floor,zz,14)
    if(!point){flash('这附近没有能站立的位置。');return}
    let [x,cell,z]=point
    if(Math.floor(xx)===Math.floor(x)&&Math.floor(zz)===Math.floor(z)&&(!Number.isInteger(xx)||!Number.isInteger(zz))){x=xx;z=zz}
    if(!view.street)previousCut=view.cut
    release();collapse();$('alert').hidden=true
    town=find(place)||p;who=a
    view.cut=null
    view.street={x,y:eye(cell,x,z),z,cell,az,tilt,fov,title,route}
    cursor=spots.findIndex(s=>s[0]===title)
    $('atlas').classList.add('walking')
    $('street').classList.add('sel');$('three').classList.remove('sel')
    $('card').hidden=true;$('tour').hidden=$('foot').hidden=false
    $('mini').title=route?'在三维地图查看前往'+route+'的路线':'在三维地图查看当前位置'
    $('mini').setAttribute('aria-label',$('mini').title)
    $('north').title='面向北方';$('north').setAttribute('aria-label','面向北方')
    $('hint').textContent='拖动看四周　W A S D 行走　Esc 返回'
    if(typeof streetMap==='function')streetMap()
    refreshPlace();update()
  }
  function leave(restore=true){
    if(!view.street)return
    release();$('alert').hidden=true
    view.street=null;view.cut=restore?previousCut:null
    $('atlas').classList.remove('walking')
    $('street').classList.remove('sel');$('three').classList.add('sel')
    $('tour').hidden=$('foot').hidden=true
    $('mini').title='点击小地图定位';$('mini').setAttribute('aria-label',$('mini').title)
    $('north').title='正北朝上';$('north').setAttribute('aria-label',$('north').title)
    $('hint').textContent='拖动旋转　右键平移　滚轮缩放'
    if(restore&&selected)showCard()
    if(restore)resize()
    sync();update()
  }
  function onMap(){
    const s=view.street,p=town,person=who
    leave(false)
    if(s.route&&p){
      if(person)npc(person)
      else {select(p);routeKey=s.route;showCard()}
      return
    }
    if(underground(s)){
      select(find('西岭矿井'));openMine();return
    }
    removeCard();shift()
    setPose(s.x,s.y,s.z,78,s.az,.84)
  }
  function go(k){
    const i=(k+spots.length)%spots.length
    if(!Number.isInteger(i))return
    enter(find(spots[i][1]),null,spots[i])
  }
  function canStep(from,to){
    if(!to)return false
    const d=(to&255)-(from&255)
    return Math.abs(d)<=1&&(!d||!((d>0?from:to)&32768))
  }
  function stride(dx,dz){
    const s=view.street
    const margin=.22
    function step(a,b){
      if(!a&&!b)return false
      const x=s.x+a,z=s.z+b,fx=x+Math.sign(a)*margin,fz=z+Math.sign(b)*margin
      const y=s.cell&255
      const front=surfaces(fx,fz,y)
      if(!canStep(s.cell,front))return false
      // 两肩同时检查，防止在拐角从相邻墙体斜穿。
      const l=surfaces(fx+(b?margin:0),fz+(a?margin:0),y)
      const r=surfaces(fx-(b?margin:0),fz-(a?margin:0),y)
      if(!canStep(s.cell,l)||!canStep(s.cell,r))return false
      const at=surfaces(x,z,y)
      if(!canStep(s.cell,at))return false
      s.x=x;s.z=z;s.cell=at
      return true
    }
    const count=Math.max(1,Math.ceil(Math.hypot(dx,dz)/.12))
    let ok=false
    for(let i=0;i<count;i++){
      const a=step(dx/count,0),b=step(0,dz/count)
      ok=ok||a||b
    }
    return ok
  }
  function rung(d){
    const s=view.street
    if(!s||!(s.cell&16384))return 0
    return surfaces(s.x,s.z,(s.cell&255)+d,0)
  }
  function climb(d){
    const next=rung(d)
    if(!next)return
    const s=view.street
    s.x=Math.floor(s.x)+.5;s.z=Math.floor(s.z)+.5;s.cell=next
    animate()
  }
  const has=(a,b)=>Number(keys.has(a)||keys.has(b))
  function motion(t){
    frame=0
    const s=view.street
    if(!s)return
    const dt=Math.min(.075,last?(t-last)*.001:1/60)
    last=t
    const dx=side+has('KeyD','ArrowRight')-has('KeyA','ArrowLeft')
    const dz=forward+has('KeyW','ArrowUp')-has('KeyS','ArrowDown')
    const speed=(keys.has('ShiftLeft')||keys.has('ShiftRight')?8.45:4.55)*dt/Math.max(1,Math.hypot(dx,dz))
    const {sin,cos}=Math,a=s.az
    const moved=(dx||dz)&&stride((dx*cos(a)-dz*sin(a))*speed,(-dx*sin(a)-dz*cos(a))*speed)
    const next=eye(s.cell,s.x,s.z)
    const diff=next-s.y
    s.y+=Math.abs(diff)<.002?diff:diff*Math.min(1,dt*16.5)
    if(s.cell&32768)s.y=Math.min(s.y,next+.13)
    if(moved||diff)update()
    if(dx||dz||Math.abs(diff)>=.002)animate()
    else last=0
  }
  function animate(){if(!frame)frame=requestAnimationFrame(motion)}
  function release(){
    keys.clear();side=forward=0;padId=null;last=0
    thumb.style.transform=''
    if(frame)cancelAnimationFrame(frame)
    frame=0
  }
  function key(e){
    if(e.key==='Escape'){leave();return}
    if(e.ctrlKey||e.metaKey||e.altKey)return
    if(e.key==='+'||e.key==='='){zoom(1.15);return}
    if(e.key==='-'){zoom(1/1.15);return}
    if(e.code==='KeyQ'||e.code==='KeyE'){
      if(!e.repeat||e.timeStamp-vertical>148){climb(e.code==='KeyQ'?-1:1);vertical=e.timeStamp}
      return
    }
    if(!/^(Arrow(Up|Left|Right|Down)|Key[WASD]|Shift(Left|Right))$/.test(e.code))return
    e.preventDefault();keys.add(e.code);animate()
  }
  function pad(e){
    if(e.pointerId!==padId)return
    const r=stick.getBoundingClientRect()
    let u=(e.clientX-r.left-r.width/2)/(r.width*.31),v=(e.clientY-r.top-r.height/2)/(r.width*.31)
    const r1=Math.max(1,Math.hypot(u,v))
    side=u/r1;forward=-v/r1
    thumb.style.transform='translate('+side*r.width*.25+'px,'+(-forward*r.height*.25)+'px)'
    animate()
  }
  stick.onpointerdown=e=>{e.preventDefault();padId=e.pointerId;stick.setPointerCapture(padId);pad(e)}
  stick.onpointermove=pad
  stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{
    if(padId===e.pointerId){side=forward=0;padId=null;thumb.style.transform=''}
  }
  window.addEventListener('keyup',e=>keys.delete(e.code))
  window.addEventListener('blur',release)
  document.addEventListener('visibilitychange',release)
  function look(dx,dy){
    const s=view.street,ratio=s.fov/Math.max(360,h)*Math.PI/180
    s.az+=dx*ratio*1.32
    s.tilt=clamp(s.tilt+dy*ratio*1.18,-1.44,1.44);update()
  }
  function zoom(f){view.street.fov=clamp(view.street.fov/f,32,95);update()}
  function routeGuide(ctx,s,r){
    const path=DATA.routes[s.route]
    const x0=s.x-.5,y0=s.cell&255,z0=s.z-.5
    const dist=([x,y,z])=>(x-x0)**2+(z-z0)**2+2.25*(y-y0)**2
    let i=0,best=Infinity
    for(let k=0;k<path.length;k++){
      const d=dist(path[k])
      if(d<best){best=d;i=k}
    }
    const end=path.at(-1),departed=best>12
    const left=path.length-1-i
    const arrived=dist(end)<1.48
    const destination=who?.name||((routeChoices[town?.name]||[]).includes(s.route)?s.route:town?.name)||s.route
    const name=arrived?'已到达'+destination:departed?'距路线 '+Math.round(Math.sqrt(best))+' 格':destination+'　'+left+' 格'
    if($('placeTitle').textContent!==name)$('placeTitle').textContent=name
    const xy=([x,,z])=>[150+(x-x0)*r,150+(z-z0)*r]
    ctx.save();ctx.lineCap='round';ctx.lineJoin='round'
    function line(from,to,col,width){
      ctx.beginPath();ctx.moveTo(...xy(path[from]))
      for(let k=from+1;k<=to;k++)ctx.lineTo(...xy(path[k]))
      ctx.lineWidth=width;ctx.strokeStyle=col;ctx.stroke()
    }
    line(0,i,'#fffde699',8)
    line(0,i,'#235e4e',4)
    line(i,path.length-1,'#fffdef',11)
    line(i,path.length-1,'#e64a29',6)
    if(departed){
      ctx.setLineDash([8,8])
      ctx.beginPath();ctx.moveTo(150,150);ctx.lineTo(...xy(path[i]));ctx.lineWidth=6;ctx.strokeStyle='#fffdee';ctx.stroke()
    }
    ctx.beginPath();ctx.arc(...xy(end),12,0,Math.PI*2)
    ctx.fillStyle=arrived?'#1a774d':'#d84221';ctx.fill()
    ctx.lineWidth=5;ctx.strokeStyle='#fffcee';ctx.stroke()
    ctx.restore()
  }
  const underground=s=>s.x>=99&&s.x<240&&s.z>456&&s.z<596&&(s.cell&255)<92&&
    DATA.mine.runs.some(([x,z,h,len])=>Math.floor(s.z)===z&&s.x>=x-1&&s.x<x+len+1&&Math.abs(h+1-(s.cell&255))<=2)
  function hud(){
    const s=view.street
    $('dial').style.transform='rotate('+s.az+'rad)'
    $('loc').textContent=meters(Math.floor(s.x),s.cell&255,Math.floor(s.z))
    const up=rung(1),down=rung(-1)
    $('climb').hidden=!(up||down);$('higher').hidden=!up;$('lower').hidden=!down
    const ctx=$('minimap').getContext('2d')
    if(!mini.naturalWidth)return
    ctx.fillStyle='#92b9c8';ctx.fillRect(0,0,300,300)
    const source=plane.naturalWidth?plane:mini,r=source.naturalWidth/1024
    const below=underground(s)
    const span=below?90:s.route?82:160
    if(below){
      const unit=300/span
      ctx.fillStyle='#192e39';ctx.fillRect(0,0,300,300)
      paintMine(ctx,150-s.x*unit,150-s.z*unit,unit)
      for(const p of all.filter(p=>p.kind==='矿井')){
        const x=150+(p.x+.5-s.x)*unit,y=150+(p.z+.5-s.z)*unit
        ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2)
        ctx.fillStyle='#fbb661';ctx.fill()
        ctx.strokeStyle='#222e34';ctx.lineWidth=3;ctx.stroke()
      }
    }else ctx.drawImage(source,(s.x-span/2)*r,(s.z-span/2)*r,span*r,span*r,0,0,300,300)
    if(s.route)routeGuide(ctx,s,300/span)
    ctx.save();ctx.translate(150,150);ctx.rotate(-s.az)
    ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-77,-108);ctx.lineTo(77,-108);ctx.closePath()
    ctx.fillStyle='#fffef88f';ctx.fill()
    ctx.beginPath();ctx.moveTo(0,-24);ctx.lineTo(13,15);ctx.lineTo(0,9);ctx.lineTo(-13,15);ctx.closePath()
    ctx.lineWidth=6;ctx.strokeStyle='white';ctx.stroke();ctx.fillStyle='#c53d24';ctx.fill()
    ctx.restore()
  }
  spots.forEach((s,i)=>menu.add(new Option(s[0],i)))
  menu.onchange=()=>{if(+menu.value>=0)go(+menu.value);menu.blur()}
  $('previous').onclick=()=>go(cursor<0?spots.length-1:cursor-1)
  $('next').onclick=()=>go(cursor+1)
  $('higher').onclick=()=>climb(1)
  $('lower').onclick=()=>climb(-1)
  $('photo').onclick=()=>savePostcard()
  return {ready,enter,leave,release,key,hud,zoom,look,onMap,go,follow,spots,surfaces,stride,climb,cancelPending(){pending=null},
          get listKey(){return who?.name||town?.name||''},get place(){return town}}
})()
new ResizeObserver(()=>{
  if(!$('card').hidden){
    $('atlas').style.setProperty('--cardH',$('card').offsetHeight+'px')
    if(routeKey&&!view.street)fitRoute(routeKey)
  }
}).observe($('card'))

// 保存视窗中的实际模型，不把网页的按钮和定位标签印到图上。
async function savePostcard(){
  const s=view.street
  if(!s||!renderer||$('photo').disabled)return
  stroll.release();$('photo').disabled=true
  const night=view.night
  const origin=stroll.spots.find(q=>q[0]===s.title)
  const nearest=all.map(p=>[Math.hypot(p.x-s.x,p.z-s.z),p]).sort((a,b)=>a[0]-b[0])[0]
  const title=origin&&Math.hypot(s.x-origin[2],s.z-origin[4])<18?s.title:nearest[0]<35?nearest[1].name:'河口半岛'
  try{
    const aspect=w/h
    const imageW=Math.round(Math.min(2080,1950*aspect))
    const imageH=Math.round(imageW/aspect)
    const k=Math.min(1.13,imageW/1730)
    const margin=Math.round(42*k),foot=Math.round(207*k)
    const page=document.createElement('canvas')
    page.width=imageW+2*margin;page.height=imageH+margin+foot
    const c=page.getContext('2d')
    c.fillStyle='#fcf9ef';c.fillRect(0,0,page.width,page.height)
    try{
      renderer.draw(view,imageW,imageH,1)
      c.drawImage($('space'),margin,margin,imageW,imageH)
    }finally{renderer.draw(view,w,h,dpr)}
    c.translate(margin,imageH+margin)
    c.scale(k,k)
    const width=imageW/k
    const serif='"Songti SC","Noto Serif CJK SC",serif',sans='"PingFang SC","Microsoft YaHei",sans-serif'
    c.fillStyle='#184835';c.font='bold 69px '+serif
    c.fillText('买买镇',4,102)
    c.fillStyle='#456255';c.font='600 23px '+sans;c.fillText('M A I M A I   T O W N',7,148)
    c.strokeStyle='#b6c5b6';c.lineWidth=2;c.beginPath();c.moveTo(264,47);c.lineTo(264,154);c.stroke()
    c.font='bold 48px '+serif;c.fillStyle='#263f38';c.fillText(title,310,94,width-910)
    c.font='500 25px '+sans;c.fillStyle='#536c64'
    c.fillText((night?'夜晚':'白天')+'　'+meters(Math.floor(s.x),s.cell&255,Math.floor(s.z)),310,145)
    // 海螺形双圈邮戳，两次夏日活动的年份留在下方。
    c.translate(width-143,72);c.rotate(-.125)
    c.globalAlpha=.9;c.strokeStyle=c.fillStyle='#be4d31';c.lineWidth=4
    for(let j=-1;j<=1;j++){
      c.beginPath()
      for(let x=-446;x<=-123;x++)c.lineTo(x,Math.sin((x+145)*.041)*8+j*22)
      c.stroke()
    }
    c.beginPath();c.arc(0,0,107,0,Math.PI*2);c.stroke()
    c.lineWidth=2;c.beginPath();c.arc(0,0,98,0,Math.PI*2);c.stroke()
    c.lineWidth=4;c.lineCap='round';c.lineJoin='round'
    c.beginPath();c.moveTo(20,17);c.bezierCurveTo(9,25,-6,19,-7,8);c.bezierCurveTo(-8,-11,17,-16,29,-1)
    c.bezierCurveTo(46,20,19,44,-8,34);c.bezierCurveTo(-42,21,-42,-18,-7,-30)
    c.bezierCurveTo(22,-42,58,-18,56,17);c.lineTo(37,35);c.lineTo(-44,35);c.lineTo(-61,18);c.quadraticCurveTo(-63,-13,-38,-23);c.lineTo(-13,-27);c.stroke()
    for(let j=0;j<4;j++){
      c.beginPath();c.moveTo(-59+j*4,15-j*8);c.lineTo(-32+j*2,12-j*7);c.stroke()
    }
    c.textAlign='center';c.font='bold 25px '+serif;c.fillText('夏日邮局',0,-48)
    c.font='bold 22px '+sans;c.fillText('2021   2024',0,68)
    const blob=await new Promise(resolve=>page.toBlob(resolve,'image/png'))
    if(!blob)throw Error('无法保存图片')
    const a=document.createElement('a')
    a.href=URL.createObjectURL(blob);a.download='买买镇_'+title+'_'+(night?'夜晚':'白天')+'.png'
    document.body.append(a);a.click();a.remove()
    setTimeout(()=>URL.revokeObjectURL(a.href),45000)
    flash('已生成'+title+'的明信片')
  }catch(e){console.warn(e);flash('无法保存明信片，请检查浏览器的下载设置。')}
  finally{$('photo').disabled=false}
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
  const search=$('search')
  search.placeholder=peopleMode?'搜索名字、职业或店铺':'搜索地点和店铺'
  search.setAttribute('aria-label',search.placeholder)
  const q=search.value.trim().toLowerCase()
  let cont=$('list');cont.replaceChildren()
  function row(parent,key,html,click,slim=false){
    const btn=document.createElement('button');btn.className='row'+(slim?' slim':'')
    btn.innerHTML=html;btn.dataset.key=key;btn.onclick=click;parent.append(btn)
  }
  if(!peopleMode){
    const matches=p=>!q||(p.name+p.kind+p.desc).toLowerCase().includes(q)
    for(const [n,desc,img] of scenic){
      if(q&&!(n+desc).toLowerCase().includes(q)&&(!find(n)||!matches(find(n))))continue
      row(cont,n,'<img alt="" src="'+PUBLIC.views[img]+'"><span>'+n+'<small>'+desc+'</small></span>',()=>n==='全镇鸟瞰'?home():select(find(n)))
    }
    for(const [title,items] of [['其他地点',all.filter(p=>!landmarks.has(p.name)&&!['山间小社','住宅','商铺','街边小铺'].includes(p.kind))],['店铺和协会',all.filter(p=>p.kind==='商铺'&&!landmarks.has(p.name))],['街边小铺',all.filter(p=>p.kind==='街边小铺'&&!landmarks.has(p.name))],['住宅',all.filter(p=>p.kind==='住宅')],['山间小社',all.filter(p=>p.kind==='山间小社')]]){
      const visible=items.filter(matches)
      if(!visible.length)continue
      const group=document.createElement('details');group.innerHTML='<summary>'+title+'　'+visible.length+'</summary>'
      if(q)group.open=true
      for(let p of visible)row(group,p.name,icon((theme[p.kind]||['pin'])[0])+'<span>'+p.name+'</span>',()=>select(p),true)
      cont.append(group)
    }
    if(!cont.children.length)cont.innerHTML='<p class="tip" style="padding:10px">没有找到这个地点。</p>'
  }else{
    for(let p of people.filter(p=>(p.name+p.role+p.store).toLowerCase().includes(q))){
      row(cont,p.name,'<em>'+p.name[0]+'</em><span>'+p.name+'<small>'+p.store+(p.store===p.role?'':'　'+p.role)+'</small></span>',()=>npc(p),true)
    }
    if(!cont.children.length)cont.innerHTML='<p class="tip" style="padding:10px">名单里没有匹配的角色。</p>'
  }
  cont.scrollTop=0;sync()
}
function listTab(n){if(n!==peopleMode||!n)$('search').value='';peopleMode=n;makeList()}
$('search').oninput=makeList
$('places').onclick=()=>listTab(false)
$('people').onclick=()=>listTab(true)
function fold(yes){main.classList.toggle('folded',yes);resize()}
function collapse(){if(mobile())fold(true);$('layerMenu').hidden=true;$('layers').classList.remove('open')}
$('fold').onclick=()=>fold(true);$('showList').onclick=()=>fold(false)
function removeCard(){
  if(location.hash&&!openingLink)history.replaceState(null,'',location.pathname+location.search)
  if(inMine())setPose(239,91,520,128,1.17,.69)
  view.cut=null;update()
  activeNPC=null;selected=null;routeKey='';$('card').hidden=true
  sync();update(false)
}
function home(){
  if(view.street)stroll.leave(false)
  collapse();homeView=true;worldView=false;removeCard()
  if(peopleMode||$('search').value)listTab(false)
  $('list').scrollTop=0
  if(mode==='2d')setPose(494,72,521,509,0,1.56)
  else setPose(...scenic[0][3])
}
function fullmap(){
  if(view.street)stroll.leave(false)
  collapse();homeView=false;worldView=true;removeCard()
  if(mode==='2d')setPose(511.5,75,511.5,1080,0,1.56)
  else setPose(511.5,86,511.5,Math.max(1430,1060*w/h),.29,.79)
}
const destination={'买买镇站':'站厅','商店街':'普尔','山脚梯田':'第4块田','卷卷神社':'神社','舟屋湾':'码头','潮见灯塔':'灯塔','入海川铁桥':'铁桥'}
const routeChoices={
 '西岭矿井':['西岭矿井','上层采场','北回廊','下层采场','西煤巷','北煤巷','回廊西巷','回廊支巷','赤石支巷','深井西端','深井南端','深井西南巷','深井东支巷'],
 '买买镇站':['站厅','站台','站前广场'],
 '稻穗坂':['稻穗坂','稻穗坂顶'],
 '山脚梯田':['第1块田','第2块田','第3块田','第4块田','第5块田','第6块田'],
 '山吹温泉':['山吹温泉','足汤','内汤','露天风吕'],
 '蓝染长院':['蓝染长院','染屋东铺'],
 '潮见丸':['潮见丸','潮见丸上层']
}
const inMine=()=>view.cut?.[5]==='mine'
function openMine(p=find('西岭矿井')){
  homeView=worldView=false;routeKey='';activeNPC=null
  selected=p;view.cut=[90,445,250,605,256,'mine']
  showCard();mineView(p)
}
function mineView(p=find('西岭矿井')){
  const all=p.name==='西岭矿井'
  view.cut=[90,445,250,605,256,'mine']
  const x=all?172:p.x,z=all?527:p.z,y=all?61:p.y+1
  if(all){
    setPose(x,y,z,mode==='2d'?168:187,mode==='2d'?0:.46,.87)
    const pts=[[99,54,515],[190,68,460],[243,87,519],[147,41,596],[104,41,571],[194,41,570],[131,54,486]].map(v=>project(...v))
    const ax=pts.map(q=>q[0]),az=pts.map(q=>q[1])
    const [mx,mz]=[(Math.max(...ax)+Math.min(...ax))/2,(Math.max(...az)+Math.min(...az))/2]
    const [cx,cy,zoom]=routeFrame((Math.max(...ax)-Math.min(...ax))/view.scale+9,(Math.max(...az)-Math.min(...az))/view.scale+10)
    const focus=groundPoint(mx+(w/2-cx)*view.scale/zoom,mz+(h/2-cy)*view.scale/zoom)
    Object.assign(view,{x:focus[0],z:focus[1],scale:zoom})
    update()
  }else setPose(x,y,z,mobile()?76:79,.52,1.03,mobile()?71:28)
}
function routeFor(p){return destination[p.name]||people.find(q=>q.store===p.name)?.name||p.name}
function showCard(){
  const p=selected,a=activeNPC,q=a||p
  let text=a?a.role+'，在'+a.store+'内，面朝'+cn[a.face]+'。':p.desc
  if(inMine()&&!routeKey&&p.name==='西岭矿井')text='从东侧井口下到上层采场。沿南侧石阶去水潭，或走北回廊返回井口。'
  const key=a?a.name:routeFor(p)
  const end=routeKey&&DATA.routes[routeKey]?.at(-1)
  const locationText=end?meters(...end):loc(q)
  if(routeKey&&DATA.routes[routeKey])text='<span class="routeDesc">'+text+' </span>从站前广场步行 '+(DATA.routes[routeKey].length-1)+' 格。'
  const el=$('card')
  el.innerHTML='<div class="hrow"><h3>'+icon(a?'person':(theme[p.kind]||['pin'])[0])+q.name+'</h3><button class="plain" id="dismiss" aria-label="关闭地点信息">'+icon('x')+'</button></div><div class="meta">'+locationText+'</div><p>'+text+'</p><div class="ctas"></div>'
  const share=document.createElement('button')
  share.className='plain copy';share.title='复制此地点的链接';share.setAttribute('aria-label',share.title)
  share.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/></svg>'
  share.onclick=linkToSelection
  el.querySelector('h3').append(share)
  const c=el.querySelector('.ctas')
  function act(n,fn){let btn=document.createElement('button');btn.textContent=n;btn.onclick=fn;c.append(btn)}
  if(DATA.routes[key])act(routeKey?'近看这里':'从广场出发',()=>{
    if(routeKey){routeKey='';closeup(p,a)}
    else routeKey=key
    showCard()
  })
  if(mode==='3d'){
    act(inMine()&&!routeKey&&p.name==='西岭矿井'?'走进井口':'走到这里',()=>stroll.enter(p,a))
    if(routeKey&&DATA.routes[routeKey].length>2)act('沿线步行',()=>stroll.follow(p,a,routeKey))
  }
  if(routeKey&&!a&&routeChoices[p.name]){
    const el=document.createElement('label'),list=document.createElement('select')
    el.className='routeStop';el.textContent='终点'
    list.setAttribute('aria-label','路线终点')
    for(const name of routeChoices[p.name])list.add(new Option(name,name))
    list.value=routeKey;list.onchange=()=>{routeKey=list.value;showCard()}
    el.append(list);c.prepend(el)
  }
  if(inside(p)&&!routeKey&&mode==='3d')act(view.cut?'恢复屋顶':'看室内',()=>{
      if(view.cut)closeup(p,a)
      else{view.cut=inside(p);view.pitch=1.29;update()}
      showCard()
  })
  if(p.kind==='矿井'&&!routeKey){
    if(inMine()){
      act('回井口',()=>select(find('西岭矿井')))
      if(p.name!=='西岭矿井')act('全部矿道',()=>openMine())
      else if(mode==='3d')act('到井底',()=>stroll.enter(find('下层采场')))
    }else act('看井下',()=>openMine(p))
  }
  if(!routeKey&&mode==='3d'&&!view.cut){
    const scenic={'卷卷神社':['神社回望','回望海湾'],'舟屋湾':['北防波堤','去北防波堤'],'潮见桥':['桥下灯影','从埠头看桥'],'旧书铺':['书铺街角','看银杏街']}[p.name]
    if(scenic&&!a)act(scenic[1],()=>stroll.enter(p,null,stroll.spots.find(s=>s[0]===scenic[0])))
  }
  if(p.name==='稻穗坂'&&!routeKey&&mode==='3d')act('从坂顶俯瞰',()=>stroll.enter(p,null,stroll.spots.find(s=>s[0]==='稻穗坂顶')))
  if(p.name==='山吹温泉'&&!routeKey&&mode==='3d')act('露天风吕',()=>{view.cut=null;setPose(601,87,432,54,.93,.91,45);showCard()})
  if(p.name==='舟屋湾'&&!routeKey)act('登上潮见丸',()=>select(find('潮见丸')))
  if(p.name==='商店街'&&!routeKey&&mode==='3d')act('近看街道',()=>setPose(501,78,574,80,-.34,.62,32))
  if(p.name==='买买镇站'&&!routeKey)act('逐层图纸',()=>openModal('station'))
  if(!a&&!routeKey)for(const person of people.filter(it=>it.store===p.name))act(person.name,()=>npc(person))
  $('dismiss').onclick=removeCard
  el.hidden=false;sync()
  if(routeKey){
    $('atlas').style.setProperty('--cardH',el.offsetHeight+'px')
    fitRoute(routeKey)
  }
  update(false)
}
function inside(p){
 const bounds={
  '邮局':[438,512,450,524,76],'夏日号':[452,492,478,496,76],'山脚水磨':[464,413,477,427,85],'山吹温泉':[548,402,615,456,87],'白砂院':[433,558,469,593,85],'听雨庭':[387,557,422,592,82],'蓝染长院':[485,640,538,671,71],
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
  if(p.kind==='矿井'&&p.name!=='西岭矿井'){mineView(p);return}
  const pose=landmarks.get(p.name)?.[3]||[p.x,p.y+3,p.z,p.focus,.39,.65]
  const [x,y,z,span,angle,pitch]=pose
  const f=DATA.buildings.find(b=>b[0]===p.name)?.[5]||DATA.stores.find(b=>b[0]===p.name)?.[4]
  const target=landmarks.has(p.name)?angle:({s:.37,w:-1.18,e:1.95,n:3.48}[f]??angle)
  setPose(x,y,z,span*(mobile()?1.16:1),target,pitch,mobile()?Math.min(h*.14,72):17)
}
function select(p){
  if(!p)return
  if(view.street){stroll.enter(p,null);return}
  collapse();homeView=worldView=false;activeNPC=null;routeKey='';selected=p
  closeup(p);showCard()
}
function npc(person){
  if(view.street){stroll.enter(find(person.store),person);return}
  collapse();homeView=worldView=false;activeNPC=person;selected=find(person.store)
  routeKey=person.name;showCard()
}
// 从地图视窗减掉正在显示的按钮和地点卡，选出能放下整条路线的最大比例。
function routeFrame(width,height){
  const origin=stage.getBoundingClientRect()
  let spaces=[[1,1,w-1,h-1]]
  for(const e of $('atlas').querySelectorAll('.tools,#north,.zoom,#mini,#card,.status,#hint')){
    if(e.hidden||!e.offsetWidth)continue
    const r=e.getBoundingClientRect()
    const a=r.left-origin.left,b=r.top-origin.top,c=r.right-origin.left,d=r.bottom-origin.top
    const next=[]
    for(const [l,t,u,v] of spaces){
      if(c<=l||d<=t||a>=u||b>=v)next.push([l,t,u,v])
      else {
        if(a-l>=54)next.push([l,t,a,v])
        if(u-c>=54)next.push([c,t,u,v])
        if(b-t>=54)next.push([l,t,u,b])
        if(v-d>=54)next.push([l,d,u,v])
      }
    }
    if(next.length)spaces=next
  }
  let score=-Infinity,result
  for(const [l,t,r,b] of spaces){
    const x=(l+r)*.5,y=(b+t)*.5
    const pad=Math.min(33,.11*(r-l),.11*(b-t))
    const scale=Math.min(10,(r-l-2*pad)/(width+10),(b-t-2*pad)/(height+10))
    const value=scale*(1-.23*Math.hypot(x/w-.5,y/h-.5)+.09*(r-l)*(b-t)/(w*h))
    if(value>score){score=value;result=[x,y,Math.max(.01,scale)]}
  }
  return result
}
function fitRoute(key){
  view.cut=null
  let pts=DATA.routes[key]
  let ys=pts.map(p=>p[1]),xs=pts.map(p=>p[0]),zs=pts.map(p=>p[2])
  const avg=a=>(Math.min(...a)+Math.max(...a))/2
  Object.assign(view,{x:avg(xs)+.5,z:avg(zs)+.5,y:avg(ys)+2,scale:1,angle:.2,pitch:1.02})
  let xy=pts.map(([x,y,z])=>project(x+.5,y,z+.5))
  let X=xy.map(p=>p[0]),Y=xy.map(p=>p[1])
  const [cx,cy,scale]=routeFrame(Math.max(...X)-Math.min(...X),Math.max(...Y)-Math.min(...Y))
  view.scale=scale
  const pt=groundPoint(w-cx+(avg(X)-w/2)*scale,h-cy+(avg(Y)-h/2)*scale)
  view.x=pt[0];view.z=pt[1];update()
}
function switchMode(m){
  if(view.street){stroll.leave(true);if(m==='3d')return}
  stroll.cancelPending()
  if(m==='2d')requestPlan()
  if(m==='3d'&&!renderer){
    if(!loading3D)initModel()
    if(loading3D){$('load').hidden=false;$('progress').hidden=false}
    else if(failed3D)return
  }else if(m==='3d')$('load').hidden=true
  if(m===mode)return
  const keepMine=inMine()&&selected?.kind==='矿井'
  mode=m;if(!keepMine)view.cut=null
  collapse()
  $('time').hidden=m==='2d';lighting(view.night)
  $('space').hidden=m!=='3d';$('plane').hidden=m==='3d'
  $('flat').classList.toggle('sel',m==='2d');$('three').classList.toggle('sel',m!=='2d')
  $('north').disabled=mode==='2d'
  $('hint').textContent=m==='2d'?'拖动平移　滚轮缩放':'拖动旋转　右键平移　滚轮缩放'
  if(worldView)fullmap()
  else if(homeView){if(m==='2d')fullmap();else home()}
  else if(routeKey)fitRoute(routeKey)
  else if(keepMine){openMine(selected);return}
  else if(selected)closeup(selected,activeNPC)
  else {if(m==='3d'){view.pitch=.79;view.angle=.43}update()}
  if(selected)showCard()
}
$('street').onclick=()=>view.street?stroll.leave():stroll.enter(selected,activeNPC)
$('flat').onclick=()=>switchMode('2d');$('three').onclick=()=>switchMode('3d')
$('home').onclick=home;$('overview').onclick=fullmap
function openModal(kind){
  stroll.release()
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
function minePins(){
  const box=stage.getBoundingClientRect(),c=$('routes').getContext('2d')
  const rects=[...$('atlas').querySelectorAll('.tools,#north,.zoom,#mini,#card,.status,#hint')].filter(e=>e.offsetWidth).map(e=>{
    const r=e.getBoundingClientRect()
    return [r.left-box.left,r.top-box.top,r.right-box.left,r.bottom-box.top]
  })
  const nodes=[]
  for(const {p,el} of labels){
    el.hidden=true
    if(p.kind!=='矿井'||!$('labels').checked)continue
    const [x,y]=project(p.x+.5,p.y+1,p.z+.5)
    if(x>6&&x<w-6&&y>6&&y<h-6)nodes.push({p,el,x,y})
  }
  if(!nodes.length)return
  const compact=w<560||h<470
  c.save();c.setTransform(dpr,0,0,dpr,0,0)
  for(const {p,el,x,y} of nodes){
    el.hidden=false
    el.classList.add('underground')
    el.classList.toggle('compact',compact)
    el.classList.toggle('on',p===selected)
    const a=el.offsetWidth/2,b=el.offsetHeight/2
    // 给每个洞口留出空间，让指示线落在矿道上，避开相邻地名和操作按钮。
    const up=p.name!=='下层采场'
    const side=p.name==='上层采场'?-1:p.name==='北回廊'?1:0
    let best=Infinity,pick
    for(let i=-5;i<=5;i++)for(let j=-4;j<=4;j++){
      const u=Math.round(clamp(x+i*15,a+7,w-a-7)),v=Math.round(clamp(y+j*16,b+7,h-b-7))
      if(rects.some(([l,t,r,d])=>u+a+6>l&&u-a-6<r&&v+b+6>t&&v-b-6<d))continue
      if(nodes.some(q=>Math.abs(u-q.x)<a+6&&Math.abs(v-q.y)<b+7))continue
      const gap=Math.hypot(u-x,v-y),dy=(up?-1:1)*(v-y)
      const score=gap+.9*Math.abs(dy-(compact?31:43))+.35*Math.abs(u-x-side*34)
      if(score<best){pick=[u,v];best=score}
    }
    if(!pick){el.hidden=true;continue}
    const [u,v]=pick
    rects.push([u-a,v-b,u+a,v+b])
    const line=()=>{c.beginPath();c.moveTo(u,v);c.lineTo(x,y);c.stroke()}
    c.lineWidth=3.6;c.strokeStyle='#0d2735aa';line()
    c.lineWidth=1.55;c.strokeStyle='#fffaeb';line()
    c.beginPath();c.arc(x,y,3.5,0,Math.PI*2)
    c.fillStyle='#ef9651';c.fill();c.stroke()
    el.style.transform='translate('+u+'px,'+v+'px) translate(-50%,-50%)'
  }
  c.restore()
}
function placeLabels(){
  if(inMine())return minePins()
  const taken=[]
  const hand=Boolean(selected)
  const order=labels.slice().sort((a,b)=>Number(b.p===selected)-Number(a.p===selected))
  for(const {p,el} of order){
    const focus=p===selected,small=p.kind==='山间小社'
    if(p.kind==='矿井'){
      el.classList.remove('underground','compact')
      if(p.name!=='西岭矿井'){el.hidden=true;continue}
    }
    const display=focus||(!routeKey&&((small&&$('shrines').checked)||(!small&&$('labels').checked&&
      ((p.major&&(!hand||w/view.scale>150)) || (w/view.scale<=187&&['街边小铺','商铺','庭院','渡船'].includes(p.kind)&&!hand)||p.kind==='铁道'&&view.scale>1.12&&!hand))))
    if(!display||view.cut||routeKey){el.hidden=true;continue}
    let y=Math.max(p.y,elev(p.x,p.z,true)+1)
    let [x,v]=project(p.x+.5,y,p.z+.5)
    const ww=(mobile()?13:14)*p.name.length+48
    const r=[x-ww/2,v-55,x+ww/2,v+6]
    if((focus&&!routeKey&&w/view.scale<=175&&mode==='3d')||r[0]<3||r[2]>w-3||r[1]<3||r[3]>h-5||r[1]<70&&(r[0]<(main.classList.contains('folded')?309:238)||r[2]>w-88)||r[2]>w-149&&r[3]>h-157||r[2]>w-65&&r[3]>h-(mobile()?246:329)||taken.some(a=>r[2]>a[0]&&r[0]<a[2]&&r[1]<a[3]&&r[3]>a[1])){el.hidden=true;continue}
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
 if($('area').checked&&!inMine()){
   const [a,b,c,d]=DATA.aabb
   const path=[[a,b],[c+1,b],[c+1,d+1],[a,d+1],[a,b]].map(([x,z])=>project(x,67,z))
   line(path,'#213e35b3',4.7);line(path,'#ffec99',2.6,[10,6])
 }
 if($('roadLayer').checked&&!inMine()){
   for(const [name,kind,pts] of DATA.paths){
     if(kind==='foot')continue
     const xy=pts.map(([x,z,y])=>project(x+.5,y+1,z+.5))
     line(xy,'#3d473aa8',4.6);line(xy,kind==='rail'?'#fff':'#ffdf8b',2.9,kind==='rail'?[5,4]:[])
   }
   for(const [a,b] of [[274,336],[480,520]])line([project(a,74,494),project(b,74,494)],'#fff',3,[5,4])
 }
 if($('stairLayer').checked&&(!view.cut||inMine())){
   const underground=!!inMine(),marks=[]
   const sx=Math.sin(view.angle),sz=Math.cos(view.angle),sy=Math.tan(view.pitch)
   // 估算视线经过的屋顶和山体，跳过一格宽的灯笼杆。平面图与井下剖面另行显示。
   function visible(x,y,z){
     if(underground||mode==='2d'||!renderer)return true
     let wall=0
     for(let r=1;r<55&&r*sy<45;r+=.8){
       const top=elev(x+r*sx,z+r*sz,true)
       if(top>y+sy*r+.6){if(++wall>=3)return false}
       else wall=0
     }
     return true
   }
   for(const [x,y,z,dx,dz,n,below] of DATA.treads){
     if(!!below!==underground)continue
     const center=project(x+.5,y,z+.5)
     const m=(n+1)*view.scale
     if(center[0]<-m||center[0]>w+m||center[1]<-m||center[1]>h+m)continue
     const pt=(u,v)=>project(x+.5+u*dz+v*dx,y+.16+v,z+.5-u*dx+v*dz)
     let first=-1
     for(let i=0;i<=n;i++){
       if(i<n&&visible(x+dz*i,y,z-dx*i)){
         if(first<0)first=i
       }else if(first>=0){
         marks.push([pt(first-.46,0),pt(i-.54,0)])
         if(view.scale>=8)marks.push([pt(first-.46,-.39),pt(i-.54,-.39)])
         first=-1
       }
     }
   }
   // 沿真实踏面横向画线。缩远时同一梯段的线自然相接，放大后可看见每一阶。
   for(const [color,thick] of [['#50250bea',4.8],['#fff6ce',3.5],['#e66518',2.15]]){
     ctx.beginPath()
     for(const [[a,b],[u,v]] of marks){ctx.moveTo(a,b);ctx.lineTo(u,v)}
     ctx.strokeStyle=color;ctx.lineWidth=thick;ctx.stroke()
   }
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
    if(inMine()){
      ctx.fillStyle='#1c333b';ctx.fillRect(0,0,w,h)
      paintMine(ctx,x,v,view.scale)
    }else ctx.drawImage(plane,x,v,1024*view.scale,1024*view.scale)
  }
  if(view.street){stroll.hud();return}
  $('dial').style.transform='rotate('+(mode==='2d'?0:view.angle)+'rad)'
  let range=[1,2,5,10,20,25,50,100,200,400,500].filter(n=>n*view.scale<87).pop()||1
  $('meter').style.width=(view.scale*range)+'px';$('meter').textContent=range+' 格'
  coord(w/2,h/2)
  paintLines();smallMap();placeLabels()
}
function coord(u,v){
 if(view.street)return
 let [x,z]=groundPoint(u,v)
 if(mode==='3d'&&!inMine()){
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
  if(view.street){update();return}
  if(homeView){if(mode==='3d')setPose(...scenic[0][3]);else setPose(494,72,521,509,0,1.56)}
  else if(worldView)setPose(511.5,86,511.5,mode==='2d'?1080:Math.max(1430,1060*w/h),.29,.79)
  else if(routeKey)fitRoute(routeKey)
  else if(inMine()&&selected)mineView(selected)
  else update()
}
function shift(){homeView=worldView=false;sync()}
function zoom(f,u=w/2,v=h/2){
  if(view.street){stroll.zoom(f);return}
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
$('north').onclick=()=>{if(view.street){view.street.az=view.street.tilt=0;update();return}shift();view.angle=0;view.pitch=.88;update()}
$('layers').onclick=()=>{
  $('layerMenu').hidden=!$('layerMenu').hidden;$('layers').classList.toggle('open',!$('layerMenu').hidden)
}
for(let n of ['area','labels','roadLayer','stairLayer','shrines'])$(n).onchange=()=>{
  $('areaText').hidden=!$('area').checked;update(false)
}
$('mini').onclick=e=>{
 if(view.street){stroll.onMap();return}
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
 if(view.street){
   if(pointers.size>=2){
     const o=[...pointers.values()].find(p=>p!==cur)
     stroll.zoom(Math.hypot(e.clientX-o.x,e.clientY-o.y)/Math.max(1,Math.hypot(cur.x-o.x,cur.y-o.y)))
   }else stroll.look(dx,dy)
   cur.x=e.clientX;cur.y=e.clientY;return
 }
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
 if(['INPUT','SELECT'].includes(e.target.tagName)||$('pop').open)return
 if(view.street){stroll.key(e);return}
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
function openSelection(params){
  if(view.street)stroll.leave(false)
  lighting(params.get('night')==='1')
  const a=people.find(p=>p.name===params.get('npc')),p=find(params.get('place'))
  if(a){listTab(true);npc(a)}
  else if(p){select(p)}
  if(params.get('view')==='street'){
    const trip=(params.get('at')||'').split(',').map(Number)
    const spot=stroll.spots.find(s=>s[0]===params.get('spot'))
    let frame=spot
    if(trip.length===6&&trip.every(Number.isFinite)){
      const [x,y,z,az,tilt,fov]=trip
      if(x>=0&&z>=0&&x<1024&&z<1024&&y>=32&&y<=220&&Number.isInteger(y)&&Math.abs(tilt)<=1.45&&fov>=32&&fov<=95){
        frame=[spot?.[0]||p?.name||'站前广场',p?.name||spot?.[1]||'站前广场',x,y,z,az%(Math.PI*2),tilt,fov]
      }
    }
    const target=p||find(a?.store)||find('站前广场')
    const key=params.get('route')
    const allowed=[routeFor(target),...(routeChoices[target.name]||[]),...people.filter(q=>q.store===target.name).map(q=>q.name)]
    if(key&&allowed.includes(key)&&Array.isArray(DATA.routes[key])){
      const guide=people.find(q=>q.name===key&&q.store===target.name)||a
      if(frame)stroll.enter(target,guide,frame,key)
      else stroll.follow(target,guide,key)
    }else stroll.enter(target,a,frame)
    return
  }
  if(!selected)return
  if(params.get('inside')==='1'&&selected.kind==='矿井'){
    openMine(selected)
  }else if(params.get('inside')==='1'&&mode==='3d'&&inside(selected)){
    routeKey='';closeup(selected,activeNPC)
    view.cut=inside(selected);view.pitch=1.29;showCard();update()
  }else if(p&&params.get('walk')==='1'&&DATA.routes[routeFor(p)]){
    routeKey=routeChoices[p.name]?.includes(params.get('end'))?params.get('end'):routeFor(p);showCard()
  }
}
// WebGL 模型按列压缩。图纸和高分辨率平面图独立加载。
const entry = new URLSearchParams(location.hash.slice(1))
let openingLink=true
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
  const N=green.length,voxels=new Uint8Array(N*14)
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
  const dest=view.street?stroll.place:selected
  if(!dest)return
  const params=new URLSearchParams()
  if(activeNPC&&!view.street)params.set('npc',activeNPC.name)
  else params.set('place',dest.name)
  if(mode==='2d')params.set('view','plan')
  else if(view.street){
    params.set('view','street')
    const s=view.street
    params.set('spot',s.title)
    if(s.route)params.set('route',s.route)
    params.set('at',[s.x,s.cell&255,s.z,s.az,s.tilt,s.fov].map(v=>Number(v.toFixed(4))).join(','))
  }
  if(view.night)params.set('night','1')
  if($('stairLayer').checked)params.set('stairs','1')
  if(view.cut)params.set('inside','1')
  if(!activeNPC&&routeKey&&!view.street){params.set('walk','1');params.set('end',routeKey)}
  const url=new URL(location.href)
  url.hash=params.toString()
  history.replaceState(null,'',url)
  navigator.clipboard?.writeText(url.href).then(()=>flash('已复制'+(view.street?view.street.title:(activeNPC||selected).name)+'的链接'))
    .catch(()=>flash('可复制地址栏中的地点链接。'))
  if(!navigator.clipboard)flash('可复制地址栏中的地点链接。')
}
function streetMap(){
  if(plane.getAttribute('src'))return
  plane.onload=()=>{if(mode==='2d')$('load').hidden=true;update(false);if(mode==='2d')update()}
  plane.onerror=()=>{plane.removeAttribute('src');if(mode==='2d'){$('load').hidden=true;flash('平面图未能载入。')}}
  plane.src=PUBLIC.plan
}
function requestPlan(){
  streetMap()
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
    modelReady=true;stroll.ready()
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
  const link=document.createElement('button')
  link.title='复制街景链接';link.setAttribute('aria-label',link.title)
  link.innerHTML='<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l2-2"/></svg>'
  link.onclick=linkToSelection;link.id='shareStreet';$('tour').append(link)
  makeList();resize();new ResizeObserver(resize).observe(stage)
  function visit(next){
    openingLink=true
    try{
      stroll.cancelPending()
      $('stairLayer').checked=next.get('stairs')==='1'
      const nextMode=next.get('view')==='plan'?'2d':'3d'
      if(nextMode!==mode)switchMode(nextMode)
      if(next.get('place')||next.get('npc')||next.get('view')==='street')openSelection(next)
      else {
        if(nextMode==='2d')fullmap()
        else home()
        lighting(next.get('night')==='1')
      }
      if(nextMode==='3d'&&!renderer&&!loading3D&&!failed3D)initModel()
    }finally{openingLink=false}
  }
  window.addEventListener('hashchange',()=>visit(new URLSearchParams(location.hash.slice(1))))
  visit(entry)
}
start()

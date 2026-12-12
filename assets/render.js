async function makeRenderer(canvas,cells){
  const [raw,height]=[cells.voxels,cells.elev]
  const N=raw.length/14
  if(N!==cells.count.reduce((a,b)=>a+b,0))throw new Error('模型数据长度不符')
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
  renderer.setClearColor(0x000000,0)
  const scene=new THREE.Scene()
  const ortho=new THREE.OrthographicCamera(-1,1,1,-1,1,4200)
  const walking=new THREE.PerspectiveCamera(65,1,.052,410)
  const unis={mineMode:{value:0},reflectPass:{value:0},tide:{value:0},mirrorMap:{value:null},mirrorMatrix:{value:new THREE.Matrix4()},cut:{value:new THREE.Vector4()},roof:{value:256},dir:{value:new THREE.Vector3()},size:{value:0},target:{value:new THREE.Vector3()},night:{value:0},walk:{value:0},px:{value:1}}
  const clip=`
    uniform float mineMode;
    uniform vec4 cut;
    uniform float roof;
    uniform float night;
    uniform float walk;
    uniform float size;
    uniform vec3 target;
    uniform vec3 dir;
    bool interior(vec3 pos){
      return roof<255.&&pos.x>=cut.x&&pos.x<cut.z+1.&&pos.z>=cut.y&&pos.z<cut.w+1.;
    }
  `
  const mat=new THREE.ShaderMaterial({
    side:THREE.DoubleSide,uniforms:unis,
    vertexShader:clip+`
    attribute vec4 voxel;
    attribute vec4 tone;
    attribute vec4 bounds;
    attribute vec4 ambient;
    varying vec3 rgb;
    varying vec3 coord;
    varying vec3 surf;
    varying vec3 local;
    varying float type;
    varying float amount;
    varying float coolLight;
    varying float dist;
    void main(){
      vec3 foot=voxel.xzy+modelMatrix[3].xyz;
      bool isolated=mineMode>.5;
      if((isolated&&tone.w<128.)||(!isolated&&mod(floor(tone.w/64.),2.)>.5)){gl_Position=vec4(2.,2.,2.,1.);return;}
      bool inside=interior(foot);
      if(inside&&foot.y>roof){gl_Position=vec4(2.,2.,2.,1.);return;}
      vec3 lo=mod(bounds.yzw,16.)/16.;
      vec3 hi=(floor(bounds.yzw/16.)+1.)/16.;
      vec3 mid=foot+(lo+hi)*.5;
      vec3 toCam=walk>.5?target-mid:dir;
      vec3 facing=step(vec3(0.),toCam);
      float side=position.z,u=position.x,v=position.y,flag;
      vec3 corner;
      if(side==0.){
        corner=vec3(u,facing.y,v);surf=vec3(0.,facing.y*2.-1.,0.);flag=mix(32.,1.,facing.y);
      }else if(side==1.){
        corner=vec3(facing.x,v,u);surf=vec3(facing.x*2.-1.,0.,0.);flag=mix(2.,4.,facing.x);
      }else{
        corner=vec3(u,v,facing.z);surf=vec3(0.,0.,facing.z*2.-1.);flag=mix(8.,16.,facing.z);
      }
      if(!(inside&&side==0.&&foot.y==roof)&&mod(floor(tone.w/flag),2.)<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
      local=mix(lo,hi,corner);coord=foot+local;
      float diffuse=side==0.?(surf.y>0.?1.025:.705):.758+.127*dot(surf,vec3(-.8,0.,.65));
      type=mod(voxel.w,64.);
      coolLight=floor(voxel.w/64.)/3.;
      float pair=side==0.?bounds.x:(side==1.?ambient.z:ambient.w);
      amount=mod(floor(pair/(dot(surf,vec3(1.))>0.?16.:1.)),16.)/15.;
      rgb=tone.xyz/255.;
      if(inside&&type!=8.)rgb=min(vec3(1.),rgb*vec3(1.32,1.24,1.18)+.054);
      if(isolated){
        float edge=step(1.,mod(tone.w,2.));
        float lift=.39+amount*.7;
        rgb=rgb*(1.25+lift*.58)+vec3(.065,.055,.047);
        if(type==38.)rgb*=vec3(1.14,1.12,1.10);
      }
      float occ=corner.y>.5?ambient.y:ambient.x;
      float divisor=corner.x>.5?4.:1.;
      if(corner.z>.5)divisor*=16.;
      float occl=mod(floor(occ/divisor),4.);
      if(type==8.||type==9.||type==24.)occl=0.;
      rgb*=diffuse*(1.-.092*occl);
      if(side!=0.)rgb=rgb*vec3(.97,.995,1.02)+vec3(.013,.025,.048);
      if(walk>.5 && night<.5 && type!=8. && type!=9.){
        float bounce=smoothstep(.1,.91,amount)*.8+.1;
        rgb=rgb*vec3(1.066,1.055,1.04)+mix(vec3(.073,.049,.023),vec3(.027,.055,.066),coolLight)*bounce;
        rgb*=1.+mix(vec3(.093,.035,0.),vec3(0.,.046,.052),coolLight)*bounce;
      }
      dist=walk>.5?length(coord-target):dot(target-coord,dir);
      gl_Position=projectionMatrix*viewMatrix*vec4(coord,1.);
    }`,
    fragmentShader:`
    uniform float reflectPass;
    uniform float tide;
    uniform vec3 dir;
    uniform vec3 target;
    uniform sampler2D mirrorMap;
    uniform mat4 mirrorMatrix;
    uniform float walk;
    uniform float night;
    uniform float size;
    varying vec3 rgb;
    varying vec3 coord;
    varying vec3 local;
    varying vec3 surf;
    varying float type;
    varying float amount;
    varying float coolLight;
    varying float dist;
    float hash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float gap(float d,float w){return 1.-step(w,min(fract(d),1.-fract(d)));}
    void main(){
      if(reflectPass>.5 && coord.y<tide+.001)discard;
      vec3 c=rgb;
      vec3 side=abs(surf);
      vec2 uv=side.x>.5?local.zy:(side.z>.5?local.xy:local.xz);
      vec2 p=side.x>.5?coord.zy:(side.z>.5?coord.xy:coord.xz);
      float detail=walk>.5?1.-smoothstep(14.,68.,dist):1.-smoothstep(80.,217.,size);
      float near=walk>.5?1.-smoothstep(6.,35.,dist):1.-smoothstep(22.,104.,size);
      float tex=hash(floor((coord-surf*.002)*16.));
      float rnd=tex-.5;
      float variation=hash(floor(coord-surf*.002));
      bool water=type==8.||type==19.||type==23.||type==24.;
      bool glass=type==9.;
      bool emissive=type==10.||type==30.||type==36.||type==37.;
      bool foliage=type==7.||type==32.;
      // 只在靠近时显出纹理，避免远景的细线闪烁。
      if(water){
        if(reflectPass>.5)discard;
        float phase=coord.z*.72+sin(coord.x*.34)*1.7+sin(coord.x*.077-coord.z*.21)*2.;
        float wave=sin(phase*2.+1.1*sin(phase*.42));
        float foam=smoothstep(.74,1.,wave)*smoothstep(.62,1.,sin(coord.x*.28+coord.z*.38));
        c+=vec3(.055,.085,.077)*foam+wave*.009;
        if(type==24.)c=mix(c,vec3(.88,.96,.99),.11+.32*hash(vec3(floor(coord.x*5.),0.,floor(coord.z*5.))));
        if(near>.02)c+=near*(hash(floor(vec3(coord.x*2.,coord.y*7.,coord.z*6.)))-.48)*.044;
      }else if(type==14.&&surf.y>.5){
        float m=abs(fract(coord.z)-.5);
        if(m>.25&&m<.36)c=vec3(.81,.79,.73);
        else if(fract(coord.x*2.)<.43)c*=.6;
      }else if(detail>.002){
        float edge=max(gap(uv.x,.018),gap(uv.y,.018));
        c+=rnd*.056*detail;
        if(type==38.){
          // 半格踏面沿前缘收一道浅边，正对长阶时也能分清上下两级。
          float course=fract(2.*p.y);
          float lip=smoothstep(.78,.97,course);
          float groove=1.-smoothstep(.018,.14,course);
          if(side.y<.5)c*=1.+near*(lip*.19-groove*.29-.07*edge);
          else c*=1.+near*(.06-edge*.11);
        }else if(type==39.){
          float heat=hash(floor(p*6.).xyx);
          c=mix(vec3(.19,.09,.06),vec3(.99,.42,.11),step(.47,heat));
        }else if(type>=40.&&type<=45.){
          // 自绘矿石斑块。每个方块面的露头和晶粒由世界坐标决定。
          vec3 voxelId=floor(coord-surf*.005);
          vec2 texel=floor(uv*16.);
          float cell=hash(voxelId+vec3(floor(texel/vec2(3.,2.)),type));
          float mineral=hash(voxelId+vec3(texel,9.));
          float coarse=hash(voxelId+vec3(floor((texel+2.)/4.),23.));
          float hit=step(.66,cell*.59+mineral*.27+coarse*.29);
          vec3 ore=type==40.?vec3(.08,.085,.097):
                   type==41.?vec3(.99,.725,.51):
                   type==42.?(cell>.79?vec3(.28,.848,.709):vec3(.94,.48,.239)):
                   type==43.?vec3(1.,.76,.128):
                   type==44.?vec3(.18,.42,.97):vec3(.99,.12,.077);
          float glint=mod(texel.y,2.)*.36+mineral*.28+.56;
          c*=1.+(.115*mineral-.087-.14*edge)*near;
          c=mix(c,ore*glint*(.62+.48*amount),hit*detail);
        }else if(type==5.||type==21.){
          float row=type==21.?8.:4.;
          vec2 grain=floor(vec2(p.x*3.+.2,p.y*16.));
          float plank=floor(p.y*row);
          float cut=gap(p.y*row,.043)+gap(p.x+plank*.5,.012);
          float warm=hash(vec3(floor(p.x+plank*.5),plank,7.))-.5;
          c*=(1.+(hash(vec3(grain,1.))-.51)*.14*detail-.19*min(cut,1.)*near);
          c+=near*warm*vec3(.071,.057,.033);
          if(type==21.){
            float binding=step(.932,max(uv.x,uv.y));
            c*=1.-near*binding*vec3(.46,.26,.22);
          }
        }else if(type==16.){
          vec2 stitch=floor(p*24.);
          float thread=mod(stitch.x+stitch.y,2.)-.5;
          float seam=max(gap(uv.x,.041),gap(uv.y,.033));
          c*=1.+(.071*thread-.066*seam)*near;
        }else if(type==6.||type==27.||type==28.){
          vec3 axis=type==6.?vec3(0.,1.,0.):(type==27.?vec3(1.,0.,0.):vec3(0.,0.,1.));
          if(dot(axis,side)>.5){
            float ring=max(abs(uv.x-.5),abs(uv.y-.5));
            c*=1.+near*(.07-.19*gap(ring*5.,.16));
          }else{
            float r=hash(floor((coord-surf*.002)*(vec3(16.)-axis*14.)));
            c*=1.+(r-.5)*.18*detail;
          }
        }else if(type==3.||type==4.||type==29.){
          float bond=floor(p.y*2.);
          float line=max(gap(p.x+bond*.5,.03),gap(p.y*2.,.05));
          if(type==4.)line=max(gap(p.x*3.,.09),gap(p.y*2.,.045));
          if(type==29.)line=edge;
          c*=1.+(.043-.19*line)*near;
          if(type==4.)c+=.035*near*smoothstep(.66,1.,fract(p.x*3.));
        }else if(type==13.&&side.y<.5){
          vec2 cell=floor(p*vec2(7.,2.));
          float col=hash(vec3(cell,23.));
          vec3 book=mix(vec3(.47,.13,.08),vec3(.15,.37,.39),step(.43,col))+.14*fract(col*3.2);
          if(col>.72)book=vec3(.62,.45,.22);
          if(col<.15)book=vec3(.21,.23,.27);
          if(abs(fract(p.y*2.)-.72)<.045)book+=vec3(.18,.18,.09);
          c=mix(c,book,near*step(.09,fract(p.x*7.))*step(.2,fract(p.y*2.)));
        }else if(type==20.){
          float hoops=step(.34,abs(uv.y-.5));
          if(side.y>.5)hoops=step(.42,max(abs(uv.x-.5),abs(uv.y-.5)));
          c*=1.-.47*hoops*detail-.13*gap(uv.x*5.,.056)*near;
        }else if(type==15.||type==35.){
          float stalk=hash(floor((coord-surf*.015)*vec3(13.,.2,13.)));
          if(near>.38&&local.y>.31+.63*stalk)discard;
          c*=.78+.24*local.y+.18*stalk;
        }else if(type==33.){
          float trim=max(gap(uv.x,.085),gap(uv.y,.085));
          float line=max(gap(uv.x*3.,.036),gap(uv.y*3.,.036));
          c*=1.-.34*trim*detail-.19*line*near;
          if(side.y<.5&&uv.y>.68&&uv.y<.8&&abs(uv.x-.5)<.27)c*=.49;
        }else if(type==34.){
          float rib=step(.64,fract(uv.x*6.));
          c*=1.+(.033-.17*rib-.07*edge)*near;
        }else if(type==18.){
          if((gap(uv.x*4.,.064)+gap(uv.y*3.,.063))<.1&&near>.5)discard;
          c*=1.-.15*edge*detail;
        }else if(foliage){
          c+=(hash(floor(coord*5.))-.5)*.105*detail;
          if(type==32.&&tex>.82)c=mix(c,vec3(.99,.63,.71),.72*detail);
        }else if(type==25.){
          if(side.y<.5&&uv.y<.34+.045*step(.52,fract(uv.x*6.))){
            c*=vec3(.85,.51,.25);
            if(abs(uv.y-.184)<.039)c*=vec3(1.,.55,.42);
          }else if(tex>.91)c=vec3(.9,.12,.09);
        }else if(type==22.||type==11.){
          c*=1.+near*(.08*step(.59,uv.y)+.04*step(.86,fract(.81*uv.x-uv.y))-.12*edge);
        }else if(type==12.){
          c*=1.+near*(.08*step(.7,fract(uv.y*8.))-.06*step(.74,fract(uv.x*4.)));
        }else if(type==1.&&side.y<.5&&uv.y<.74+rnd*.12){
          c=mix(c,vec3(.46,.31,.21)+rnd*.09,.86*near);
        }else if(type==2.||type==0.){
          c*=1.-.089*edge*near;
        }
      }
      if(glass){
        float muntin=max(gap(uv.x,.07),gap(uv.y,.054));
        float reflection=.036*step(.86,fract((uv.x-uv.y)*1.67));
        c=rgb*(1.-.38*muntin*detail)+vec3(.044,.065,.09)+reflection*near;
      }
      // 井下挡住天光。即使外面是白天，也保留灯光的明暗变化。
      if(walk>.5&&coord.x<234. && coord.x>92. && coord.z>453. && coord.z<600. && coord.y<94.){
        float depth=1.-smoothstep(212.,234.,coord.x);
        float tone=smoothstep(.06,1.,amount);
        vec3 litStone=c*mix(vec3(.61,.70,.88),vec3(1.35,1.17,.97),tone)+vec3(.16,.079,.028)*tone;
        c=mix(c,litStone,depth*(1.-night));
      }
      if(night>.001){
        float lamp=smoothstep(.026,1.,amount);
        vec3 moon=rgb*vec3(.242,.328,.52)+vec3(.018,.034,.081);
        vec3 lit=c*mix(vec3(1.19,.922,.60),vec3(.72,1.01,1.04),coolLight)
                +mix(vec3(.16,.076,.026),vec3(.054,.106,.115),coolLight);
        vec3 evening=mix(moon+(c-rgb)*.45,lit,pow(lamp,1.52)*.92);
        if(foliage)evening*=vec3(.81,.94,.91);
        if(glass){
          float bars=detail*max(gap(uv.x,.07),gap(uv.y,.055));
          vec3 paper=mix(vec3(1.,.697,.365),vec3(.66,.921,.948),coolLight);
          // 彩色玻璃保留灯罩颜色，白色窗纸才透出室内灯色。
          float red=smoothstep(.065,.20,rgb.r-max(rgb.g,rgb.b));
          float blue=smoothstep(.335,.50,1.-rgb.r/max(.01,rgb.g));
          paper=mix(paper,vec3(1.,.20,.09),red);
          paper=mix(paper,vec3(.185,.88,.915),blue);
          evening=mix(evening,paper,smoothstep(.095,.84,amount)*(.92-.53*bars));
        }
        if(water){
          float shimmer=hash(floor(vec3(coord.x*1.5,coord.z*6.,coord.y*.5)));
          vec3 gleam=mix(vec3(.94,.559,.242),vec3(.24,.81,.81),coolLight);
          evening=mix(c*vec3(.16,.299,.447)+vec3(.004,.029,.085),gleam,pow(amount,1.9)*(.20+.32*shimmer));
          if(type==24.)evening+=vec3(.07,.11,.12);
        }
        c=mix(c,evening,night);
      }
      if(water && abs(coord.y-tide)<.009 && tide>0. && surf.y>.5 && type==8.){
        vec4 mirror=mirrorMatrix*vec4(coord,1.);
        vec2 uvMirror=mirror.xy/mirror.w*.5+.5;
        vec3 ray=walk>.5?normalize(coord-target):-dir;
        float gap=1.-clamp(-ray.y,0.,1.);
        vec2 grid=floor(coord.xz*16.);
        float ripple=hash(vec3(floor(grid.x*.17),0.,grid.y))-.5;
        float swell=sin(dot(coord.xz,vec2(1.84,3.81))+sin(coord.x*.87)*.79);
        float wobble=walk>.5?min(1.,19./max(1.,dist)):min(.78,25./size);
        uvMirror+=vec2(.004*ripple,.008*swell+.020*ripple)*wobble*(.54+.52*gap);
        vec4 reflected=texture2D(mirrorMap,clamp(uvMirror,.001,.999));
        float bright=smoothstep(.33,.83,max(reflected.r,reflected.g*.92));
        float fresnel=.083+.36*gap*gap+.16*night*gap+.40*bright*night;
        float fade=walk>.5?1.:1.-smoothstep(167.,245.,size);
        float edgeFade=smoothstep(0.,.018,min(min(uvMirror.x,uvMirror.y),min(1.-uvMirror.x,1.-uvMirror.y)));
        float show=fade*edgeFade*reflected.a;
        c=mix(c,reflected.rgb*vec3(.94,.985,1.),clamp(fresnel,0.,.83)*show);
        c+=reflected.rgb*.39*bright*night*show*smoothstep(.14,.53,ripple+.1*swell);
        c+=vec3(.033,.05,.061)*smoothstep(.85,1.,swell+.12*ripple)*gap*fade;
      }
      if(emissive){
        vec3 warm=mix(vec3(.899,.773,.573),vec3(1.,.824,.469),night);
        float shade=mix(1.,.75+.11*surf.y+.055*surf.z,.88*(1.-night));
        if(type==36.){
          float rim=max(gap(uv.x,.094),gap(uv.y,.094));
          c=mix(vec3(.83,.98,.96),vec3(.43,.69,.67),rim*detail*.89);
        }else if(type==37.){
          float rim=max(gap(uv.x,.07),gap(uv.y,.07));
          float fiber=hash(vec3(floor(p*vec2(8.,16.)),.8));
          c=warm*(1.-.17*rim*detail)+vec3(.038,.07,.085)*fiber;
        }else if(type==30.){
          c=vec3(1.,.85,.44);
        }else{
          float lum=.53-abs(uv.x-.5)*2.+.05*tex;
          c=warm+near*lum*vec3(.01,.17,.32);
        }
        c=(c+vec3(.028*tex))*shade;
      }
      vec3 haze=mix(vec3(.83,.905,.922),vec3(.095,.16,.286),night);
      float farFog=.49*smoothstep(54.,374.,dist)+.50*smoothstep(273.,403.,dist);
      float mist=walk>.5?farFog:smoothstep(.16,.82,dist/max(size,95.))*.17;
      c=mix(c,haze,mist);
      float opacity=1.;
      if(glass){
        float trim=max(gap(uv.x,.048),gap(uv.y,.047));
        opacity=mix(.89,.27+.13*night+.46*trim,detail);
      }
      gl_FragColor=vec4(c,opacity);
    }`
  })
  const windowMat=mat.clone()
  windowMat.uniforms=unis
  windowMat.transparent=true
  windowMat.depthWrite=false
  windowMat.forceSinglePass=true
  const sq=[],index=[]
  for(let i=0;i<3;i++){
    for(const [u,v] of [[0,0],[0,1],[1,1],[1,0]])sq.push(u,v,i)
    for(const j of [0,1,2,0,2,3])index.push(j+i*4)
  }
  const quad=new THREE.Float32BufferAttribute(sq,3)
  // 每个小区只记可见水面的数量和标高。根据眼前水面大小选择反射平面。
  const shore=new Uint8Array(128*128),waterCount=new Uint8Array(128*128)
  const state=DATA.blocks
  const idAt=i=>raw[i+3*N]+((raw[i+8*N]>>4)<<8)
  let start=0
  for(let region=0;region<256;region++){
    const len=cells.count[region],g=new THREE.InstancedBufferGeometry()
    g.setAttribute('position',quad);g.setIndex(index)
    let total=0,windows=0
    for(let j=start;j<start+len;j++){
      const parts=state[idAt(j)]
      if(parts[0][3]===9)windows+=parts.length
      else total+=parts.length
    }
    const solid=new Uint8Array(total*16),glass=new Uint8Array(windows*16)
    let sk=0,gk=0,low=256,high=0
    for(let j=start;j<start+len;j++){
      const parts=state[idAt(j)],y=raw[j+2*N],temperature=(raw[j+8*N]&3)<<6
      low=Math.min(low,y);high=Math.max(high,y)
      if(parts[0][3]===8&&(raw[j+7*N]&1)&&y>=63){
        const key=((region>>4)*8+(raw[j+N]>>3))*128+(region%16)*8+(raw[j]>>3)
        if(shore[key]!==y){shore[key]=y;waterCount[key]=0}
        waterCount[key]++
      }
      const windowBlock=parts[0][3]===9
      const data=windowBlock?glass:solid
      let k=windowBlock?gk:sk
      for(let i=0;i<parts.length;i++){
        const piece=parts[i],col=piece[4]
        data[k++]=raw[j];data[k++]=raw[j+N];data[k++]=y;data[k++]=piece[3]|temperature
        if(col<0){
          data[k++]=raw[j+4*N];data[k++]=raw[j+5*N];data[k++]=raw[j+6*N]
        }else{
          data[k++]=col>>16;data[k++]=col>>8;data[k++]=col
        }
        data[k++]=raw[j+7*N];data[k++]=raw[j+11*N]
        data[k++]=piece[0];data[k++]=piece[1];data[k++]=piece[2]
        data[k++]=raw[j+9*N];data[k++]=raw[j+10*N];data[k++]=raw[j+12*N];data[k++]=raw[j+13*N]
      }
      if(windowBlock)gk=k
      else sk=k
    }
    start+=len
    function addParts(data,material,g){
    const buffer=new THREE.InstancedInterleavedBuffer(data,16,1)
    for(const [name,offset] of [['voxel',0],['tone',4],['bounds',8]])g.setAttribute(name,new THREE.InterleavedBufferAttribute(buffer,4,offset))
    g.setAttribute('ambient',new THREE.InterleavedBufferAttribute(buffer,4,12))
    g.instanceCount=data.length/16
    const mesh=new THREE.Mesh(g,material)
    mesh.position.set((region%16)*64,0,(region>>4)*64)
    g.boundingSphere=new THREE.Sphere(new THREE.Vector3(32,(high+low+1)/2,32),Math.hypot(47,(high-low+1)/2))
    scene.add(mesh)
    }
    addParts(solid,mat,g)
    if(windows){
      const glassGeo=new THREE.InstancedBufferGeometry()
      glassGeo.setAttribute('position',quad);glassGeo.setIndex(index)
      addParts(glass,windowMat,glassGeo)
    }
  }
  // 一张图集排印地图中真实的告示牌。每面文字跟随所在方块旋转和剖切。
  const boards=DATA.boards
  const atlas=document.createElement('canvas')
  const cols=12,rows=Math.ceil(boards.length/cols),aw=170,ah=104
  atlas.width=cols*aw;atlas.height=rows*ah
  const ac=atlas.getContext('2d')
  const boardVerts=[],boardUV=[]
  ac.textAlign='center';ac.textBaseline='middle'
  boards.forEach(([x,y,z,f,txt],id)=>{
    const u=id%cols,v=Math.floor(id/cols),cx=(u+.5)*aw,cy=(v+.5)*ah
    ac.fillStyle='#513726';ac.fillRect(u*aw,v*ah,aw,ah)
    ac.fillStyle='#66422b';ac.fillRect(u*aw+4,v*ah+4,aw-8,ah-8)
    ac.fillStyle='#885939';ac.fillRect(u*aw+6,v*ah+7,aw-12,2)
    for(let line=0;line<6;line++){
      ac.fillStyle=line%2?'#fff2ab0a':'#20140814'
      ac.fillRect(u*aw+6+line%3*13,v*ah+11+line*14,aw-12-line%3*15,3)
    }
    for(const dx of [-1,1])for(const dy of [-1,1]){
      ac.fillStyle='#3c2a1e';ac.fillRect(cx+dx*74-2,cy+dy*39-1,4,5)
      ac.fillStyle='#c39b66';ac.fillRect(cx+dx*74-2,cy+dy*39-2,4,3)
    }
    const lines=txt.filter(Boolean)
    ac.fillStyle='#fff7db'
    for(let i=0;i<lines.length;i++){
      const size=Math.min(i===0?34:25,Math.floor(148/lines[i].length),Math.floor(85/lines.length))
      ac.font='bold '+size+'px "PingFang SC","Noto Sans CJK SC",sans-serif'
      ac.fillText(lines[i],cx,cy+2+(i-(lines.length-1)/2)*Math.min(31,84/lines.length),151)
    }
    const [a,b]={east:[1,0],west:[-1,0],north:[0,-1],south:[0,1]}[f]
    for(const [r,t] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
      boardVerts.push(x+.5+b*(r-.5)-a*.372,y+.1875+t*.625,z+.5-a*(r-.5)-b*.372)
      boardUV.push((u+.013+.974*r)/cols,1-(v+.016+.968*(1-t))/rows)
    }
  })
  const signs=new THREE.BufferGeometry()
  signs.setAttribute('position',new THREE.Float32BufferAttribute(boardVerts,3))
  signs.setAttribute('uv',new THREE.Float32BufferAttribute(boardUV,2))
  const ink=new THREE.CanvasTexture(atlas)
  ink.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy())
  const plaques=new THREE.Mesh(signs,new THREE.ShaderMaterial({uniforms:{...unis,ink:{value:ink}},
    polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2,
    vertexShader:clip+`
      varying vec2 tex;
      void main(){
        tex=uv;
        if(interior(position)&&floor(position.y)>roof){gl_Position=vec4(2.,2.,2.,1.);return;}
        gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);
      }`,
    fragmentShader:`
      uniform sampler2D ink;
      varying vec2 tex;
      uniform float night;
      void main(){
        vec3 c=texture2D(ink,tex).rgb;
        gl_FragColor=vec4(c*mix(vec3(1.),vec3(.88,.74,.66),night),1.);
      }`}))
  scene.add(plaques)
  // 局部发光，使用与图纸相同的灯位。深度测试保证实体遮住背后的灯。
  const lights=new THREE.BufferGeometry()
  lights.setAttribute('position',new THREE.Float32BufferAttribute(DATA.lamps.flatMap(([x,y,z,t,h])=>[x+.5,y+h/16,z+.5]),3))
  lights.setAttribute('bulb',new THREE.Float32BufferAttribute(DATA.lamps.flatMap(p=>[p[3],p[4]===8 ? .509 : .204,p[5]]),3))
  const glow=new THREE.Points(lights,new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:unis,
    vertexShader:clip+`
    attribute vec3 bulb;
    uniform float tide,reflectPass;
    uniform float px;
    varying float tint;
    varying float fade;
    void main(){
      vec3 ray=walk>.5?normalize(target-position):dir;
      float d=distance(target,position);
      if((interior(position)&&floor(position.y)>roof)||(walk>.5&&d<.75)||(reflectPass>.5&&position.y<tide)){
        gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;return;
      }
      vec4 v=viewMatrix*vec4(position+ray*(bulb.y/max(abs(ray.x),max(abs(ray.y),abs(ray.z)))),1.);
      gl_Position=projectionMatrix*v;
      float width=px*(walk>.5?1./max(1.,-v.z):1.);
      gl_PointSize=clamp((4.25+2.8*bulb.y)*width,1.7,188.);
      fade=bulb.z*clamp(width*.78,0.,1.)*(walk>.5?smoothstep(1.,5.5,d)*(1.-smoothstep(135.,302.,d)):1.);
      tint=bulb.x;
    }`,
    fragmentShader:`
    varying float tint;
    varying float fade;
    uniform float night;
    void main(){
      float d=length(gl_PointCoord-.5)*2.;
      if(d>=1.)discard;
      float glimmer=exp(-6.*d*d)*.086+exp(-36.*d*d)*.154+exp(-231.*d*d)*.252;
      vec3 c=mix(vec3(1.,.535,.15),vec3(.54,.84,.98),tint);
      gl_FragColor=vec4(c,glimmer*night*fade);
    }`}))
  glow.renderOrder=4;scene.add(glow)
  const skyUniforms={night:unis.night,up:{value:new THREE.Vector3()},right:{value:new THREE.Vector3()},look:{value:new THREE.Vector3()}}
  const sky=new THREE.Mesh(new THREE.PlaneGeometry(2,2),new THREE.ShaderMaterial({
    depthWrite:false,depthTest:false,uniforms:skyUniforms,
    vertexShader:`
      varying vec2 screen;
      void main(){screen=position.xy;gl_Position=vec4(position.xy,1.,1.);}
    `,
    fragmentShader:`
      uniform vec3 look,right,up;
      uniform float night;
      varying vec2 screen;
      float hash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
      float noise(vec2 p){
        vec2 f=fract(p); f=f*f*(3.-2.*f); vec2 a=floor(p);
        return mix(mix(hash(vec3(a,4.)),hash(vec3(a+vec2(1.,0.),4.)),f.x),
                   mix(hash(vec3(a+vec2(0.,1.),4.)),hash(vec3(a+1.,4.)),f.x),f.y);
      }
      void main(){
        vec3 ray=normalize(look+screen.x*right+screen.y*up);
        vec3 orb=normalize(mix(vec3(-.82,.34,.36),vec3(.92,.345,.36),night));
        float h=clamp(ray.y,0.,1.),radius=length(ray-orb);
        vec3 top=mix(vec3(.235,.615,.864),vec3(.022,.049,.137),night);
        vec3 base=mix(vec3(.87,.926,.916),vec3(.144,.215,.36),night);
        vec3 color=mix(base,top,pow(h,.61));
        vec2 pt=ray.xz/max(.04,h)*vec2(1.05,.73);
        float clouds=noise(pt)*.53+noise(pt*2.1)*.27+noise(pt*4.23)*.14+noise(pt*8.7)*.06;
        float mass=smoothstep(.49,.71,clouds-.08*h)*smoothstep(.036,.154,h);
        vec3 cloud=mix(vec3(.997,.996,.957),vec3(.127,.18,.30),night);
        color=mix(color,cloud,mass*(.87-.16*night));
        vec3 stars=ray*206.;
        if(hash(floor(stars))>.993&&length(fract(stars)-.5)<.22)color+=vec3(.8,.85,.96)*night*smoothstep(.07,.55,h)*(1.-mass);
        color+=mix(vec3(.22,.192,.104),vec3(.075,.092,.126),night)*exp(-radius*5.);
        if(radius<.045)color=vec3(1.,.98,.89)-night*step(.55,noise(floor(ray.xz*670.)/10.))*.06;
        if(night>.5)color+=.082*exp(-radius*18.);
        gl_FragColor=vec4(color,1.);
      }`
  }))
  sky.frustumCulled=false;sky.renderOrder=-1;scene.add(sky)
  const target=unis.target.value,dir=unis.dir.value
  const reflectedView=new THREE.PerspectiveCamera()
  const reflectedPlan=new THREE.OrthographicCamera()
  let reflectedImage=null
  function waterLevel(s,eye){
    if(s.tilt>.81)return 0
    const u=Math.floor(s.x/8),v=Math.floor(s.z/8)
    const scored=new Map()
    for(let i=Math.max(0,u-8);i<=Math.min(127,u+8);i++)for(let j=Math.max(0,v-8);j<=Math.min(127,v+8);j++){
      const idx=j*128+i,level=shore[idx]
      if(!level||s.y<=level+.92||s.y-level>62||waterCount[idx]<2)continue
      const dx=i*8+4-s.x,dz=j*8+4-s.z,d2=dx*dx+dz*dz
      if(d2>110&&dx*eye.x+dz*eye.z<.16*Math.sqrt(d2))continue
      scored.set(level,(scored.get(level)||0)+waterCount[idx]/(d2+13))
    }
    let best=.12,level=0
    for(const [h,m] of scored)if(m>best){best=m;level=h}
    return level?level+.9375:0
  }
  // 鸟瞰时优先选择画面内面积最大的水面。远处和室内剖面跳过倒影。
  function planLevel(){
    const span=unis.size.value
    if(span>=245||dir.y>.966||unis.roof.value<255)return 0
    const score=new Map(),a=Math.hypot(dir.x,dir.z),rn=dir.z/a,re=-dir.x/a
    const rise=ortho.top,half=span*.5
    for(let i=0;i<shore.length;i++){
      if(!shore[i]||waterCount[i]<2)continue
      const dx=(i%128)*8+4-target.x,dz=(i>>7)*8+4-target.z
      if(Math.abs(dx*rn+dz*re)>half+4)continue
      if(Math.abs((shore[i]+.9375-target.y)*a+(dx*re-dz*rn)*dir.y)>rise+4)continue
      score.set(shore[i],(score.get(shore[i])||0)+waterCount[i])
    }
    let best=Math.max(14,span*rise*.012),level=0
    for(const [k,n] of score)if(n>best){best=n;level=k}
    return level?level+.9375:0
  }
  function drawReflection(s,w,h,dpr){
    const eye=skyUniforms.look.value,up=skyUniforms.up.value
    const level=s?waterLevel(s,eye):planLevel()
    if(!level)return
    const size=Math.min((s ? .66 : .57)*dpr,1270/w,895/h)
    const rw=Math.max(1,Math.round(w*size)),rh=Math.max(1,Math.round(h*size))
    if(!reflectedImage)reflectedImage=new THREE.WebGLRenderTarget(rw,rh,{generateMipmaps:false})
    else if(reflectedImage.width!==rw||reflectedImage.height!==rh)reflectedImage.setSize(rw,rh)
    const m=s?reflectedView:reflectedPlan
    const oldY=target.y
    m.copy(s?walking:ortho)
    m.position.y=2*level-m.position.y
    target.y=2*level-oldY
    if(s){
      eye.y*=-1;up.x*=-1;up.z*=-1
      m.lookAt(m.position.x+eye.x,m.position.y+eye.y,m.position.z+eye.z)
    }else{
      dir.y*=-1
      m.lookAt(target)
    }
    m.updateMatrixWorld()
    unis.mirrorMatrix.value.multiplyMatrices(m.projectionMatrix,m.matrixWorldInverse)
    unis.tide.value=level;unis.reflectPass.value=1
    renderer.setRenderTarget(reflectedImage)
    try{renderer.render(scene,m)}
    finally{
      renderer.setRenderTarget(null)
      unis.reflectPass.value=0;unis.mirrorMap.value=reflectedImage.texture
      target.y=oldY
      if(s){eye.y*=-1;up.x*=-1;up.z*=-1}
      else dir.y*=-1
    }
  }
  let oldW=0,oldH=0
  return {height,draw(view,w,h,dpr){
    if(oldW!==w*dpr||oldH!==h*dpr){
      oldW=w*dpr;oldH=h*dpr;renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)
    }
    const {x,y,z,angle:a,pitch:b,scale}=view,street=view.street
    const dig=view.cut?.[5]==='mine'&&!street
    unis.mineMode.value=dig?1:0
    renderer.setClearColor(dig?(view.night?0x0f1723:0x1c333b):0x000000,dig?1:0)
    unis.cut.value.fromArray(view.cut||[0,0,0,0])
    unis.roof.value=view.cut?.[4]??256
    unis.night.value=view.night?1:0;glow.visible=!!view.night&&!dig
    unis.walk.value=street?1:0;sky.visible=!!street
    plaques.visible=!dig&&(!!street||scale>7)
    let camera
    if(street){
      camera=walking
      const {x,y,z,az,tilt}=street
      camera.position.set(x,y,z);target.copy(camera.position)
      camera.aspect=w/h
      // 窄屏适当放宽水平视角，分信格的两块牌在竖屏也能一同读到。
      const framing=street.title==='邮局分信格'?Math.min(1.98,Math.max(1,.90/camera.aspect)):Math.min(1.48,Math.max(1,Math.sqrt(.89/camera.aspect)))
      camera.fov=Math.min(109,360/Math.PI*Math.atan(Math.tan((street.fov||65)*Math.PI/360)*framing))
      const eye=skyUniforms.look.value.set(-Math.sin(az)*Math.cos(tilt),Math.sin(tilt),-Math.cos(az)*Math.cos(tilt))
      const delta=Math.tan(camera.fov*Math.PI/360)
      const right=skyUniforms.right.value.set(Math.cos(az),0,-Math.sin(az))
      skyUniforms.up.value.crossVectors(right,eye).multiplyScalar(delta)
      right.multiplyScalar(delta*camera.aspect)
      camera.lookAt(x+eye.x,y+eye.y,z+eye.z)
      unis.size.value=35;unis.px.value=h*dpr*.5/delta
    }else{
      camera=ortho
      const d=w/scale/2
      unis.size.value=2*d;unis.px.value=scale*dpr
      target.set(x,y,z)
      dir.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
      camera.left=-d;camera.right=d;camera.top=h/scale/2;camera.bottom=-camera.top
      camera.position.copy(target).addScaledVector(dir,2000);camera.lookAt(target)
    }
    camera.updateMatrixWorld();camera.updateProjectionMatrix()
    unis.tide.value=0;unis.mirrorMap.value=null
    if(!dig)drawReflection(street,w,h,dpr)
    renderer.render(scene,camera)
  }}
}

async function makeRenderer(canvas,cells){
  const [raw,height]=[cells.voxels,cells.elev]
  const N=raw.length/8
  let renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,preserveDrawingBuffer:true,powerPreference:'high-performance'})
  renderer.setClearColor(0x000000,0)
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,1,4200)
  const mat=new THREE.ShaderMaterial({
    side:THREE.DoubleSide,
    uniforms:{cut:{value:new THREE.Vector4(0,0,0,0)},roof:{value:256},dir:{value:new THREE.Vector3()},size:{value:0},target:{value:new THREE.Vector3()}},
    vertexShader:`
    attribute vec4 voxel;
    attribute vec4 tone;
    uniform vec4 cut;
    uniform float roof;
    uniform vec3 dir;
    uniform vec3 target;
    uniform float size;
    varying vec3 rgb;
    varying vec3 coord;
    varying float type;
    varying float up;
    void main(){
      float g=voxel.w;
      type=g;
      float side=position.z;
      float u=position.x;
      float v=position.y;
      vec3 lo=vec3(0.),hi=vec3(1.);
      vec3 norm;
      vec3 pos;
      float bit;
      if(g==1.)hi.y=.5;
      if(g==2.)lo.y=.5;
      if(g==3.){lo.xz=vec2(.27);hi.xz=vec2(.73);}
      if(g==4.)hi.y=.96;
      if(g==5.)hi.y=.125;
      if(g==6.){lo.z=.41;hi.z=.59;}
      if(g==7.){lo.x=.41;hi.x=.59;}
      if(g==8.){lo.xz=vec2(.26);hi=vec3(.74,.82,.74);lo.y=.13;}
      if(g==9.){lo.xz=vec2(.35);hi=vec3(.65,.52,.65);}
      if(g==10.)hi.y=.76;
      if(g==11.)hi.y=.125;
      if(g>=12.){
        float j=mod(g-12.,8.);
        if(g<20.){if(j<4.)hi.y=.5;else lo.y=.5;}
        else {
          if(j<4.)lo.y=.5;else hi.y=.5;
          j=mod(j,4.);
          if(j==0.)hi.x=.5;
          else if(j==1.)lo.x=.5;
          else if(j==2.)hi.z=.5;
          else lo.z=.5;
        }
      }
      if(side==0.){
        pos=vec3(u,1.,v);norm=vec3(0.,1.,0.);bit=1.;
      }else if(side==1.){
        float s=step(0.,dir.x);
        pos=vec3(s,v,u);norm=vec3(s*2.-1.,0.,0.);bit=mix(2.,4.,s);
      }else{
        float s=step(0.,dir.z);
        pos=vec3(u,v,s);norm=vec3(0.,0.,s*2.-1.);bit=mix(8.,16.,s);
      }
      vec2 foot=(modelMatrix*vec4(voxel.xzy,1.)).xz;
      bool inside=roof<255.&&foot.x>=cut.x&&foot.x<=cut.z&&foot.y>=cut.y&&foot.y<=cut.w;
      if(inside&&voxel.z>roof){gl_Position=vec4(2.,2.,2.,1.);return;}
      if(!(inside&&side==0.&&voxel.z==roof)&&mod(floor(tone.w/bit),2.)<.5){gl_Position=vec4(2.,2.,2.,1.);return;}
      pos=mix(lo,hi,pos);
      vec3 local=voxel.xzy+pos;
      vec4 world=modelMatrix*vec4(local,1.);
      coord=world.xyz;up=norm.y;
      float factor=side==0.?1.025:.735+.125*dot(norm,vec3(-.8,0.,.65));
      rgb=(tone.xyz/255.)*factor;
      if(side!=0.)rgb=rgb*vec3(.97,.995,1.02)+vec3(.013,.025,.048);
      if(inside)rgb=min(vec3(1.),rgb*vec3(1.32,1.24,1.18)+.054);
      float depth=dot(target-world.xyz,dir);
      float mist=smoothstep(.14,.79,depth/max(size,95.))*.21;
      rgb=mix(rgb,vec3(.84,.91,.92),mist);
      gl_Position=projectionMatrix*viewMatrix*world;
    }`,
    fragmentShader:`
    varying vec3 rgb;
    varying vec3 coord;
    varying float type;
    varying float up;
    uniform float size;
    float hash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    void main(){
      vec3 c=rgb;
      if(type==11.&&up>.5){
        float m=abs(fract(coord.z)-.5);
        if(m>.25&&m<.36)c=vec3(.81,.79,.73);
        else if(fract(coord.x*2.)<.43)c*=.6;
      }
      if(size<180.&&type!=4.){
        c+=(hash(floor(coord*8.+.001))-.5)*.061*(1.-smoothstep(75.,180.,size));
      }
      gl_FragColor=vec4(c,1.);
    }`
  })
  // 相机始终在地面上方，每个方块只用朝向观察者的三个面。
  const square=[],index=[]
  for(let i=0;i<3;i++){
    for(let p of [[0,0],[0,1],[1,1],[1,0]])square.push(p[0],p[1],i)
    for(let j of [0,1,2,0,2,3])index.push(j+i*4)
  }
  const quad=new THREE.Float32BufferAttribute(square,3)
  const regions=[]
  let p=0
  for(let r=0;r<256;r++){
    const len=cells.count[r],g=new THREE.InstancedBufferGeometry()
    g.setAttribute('position',quad);g.setIndex(index)
    let extra=0
    for(let j=p;j<p+len;j++)if(raw[j+3*N]>=12)extra++
    const data=new Uint8Array((len+extra)*8)
    let k=0,low=256,high=0
    for(let j=p;j<p+len;j++){
      for(let i=0;i<8;i++)data[k++]=raw[j+i*N]
      const y=data[k-6]
      if(y<low)low=y;if(y>high)high=y
      if(data[k-5]>=12){data.copyWithin(k,k-8,k);k+=8;data[k-5]+=8}
    }
    p+=len
    const v=new THREE.InstancedInterleavedBuffer(data,8,1)
    g.setAttribute('voxel',new THREE.InterleavedBufferAttribute(v,4,0))
    g.setAttribute('tone',new THREE.InterleavedBufferAttribute(v,4,4))
    g.instanceCount=len+extra
    const mesh=new THREE.Mesh(g,mat)
    mesh.position.set((r%16)*64,0,(r>>4)*64)
    g.boundingSphere=new THREE.Sphere(new THREE.Vector3(32,(high+low+1)/2,32),Math.hypot(46,(high-low+1)/2))
    regions.push(mesh);scene.add(mesh)
  }
  const target=mat.uniforms.target.value,dir=mat.uniforms.dir.value
  let oldW=0,oldH=0
  return {height,draw(view,w,h,dpr){
    if(oldW!=w*dpr||oldH!=h*dpr){
      oldW=w*dpr;oldH=h*dpr;renderer.setPixelRatio(dpr);renderer.setSize(w,h,false)
    }
    const {x,y,z,angle:a,pitch:b,scale}=view
    mat.uniforms.cut.value.fromArray(view.cut||[0,0,0,0])
    mat.uniforms.roof.value=view.cut?.[4]??256
    const d=w/scale/2
    mat.uniforms.size.value=2*d
    target.set(x,y,z)
    dir.set(Math.sin(a)*Math.cos(b),Math.sin(b),Math.cos(a)*Math.cos(b))
    camera.left=-d;camera.right=d;camera.top=h/scale/2;camera.bottom=-camera.top
    camera.position.copy(target).addScaledVector(dir,2000);camera.lookAt(target)
    camera.updateMatrixWorld();camera.updateProjectionMatrix()
    renderer.render(scene,camera)
  }}
}

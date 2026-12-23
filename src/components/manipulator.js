import * as T from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

// Simplified illustration in mm, measured from the upper shaft guide.
export function mount(view) {
  const renderer = new T.WebGLRenderer({ alpha:true, antialias:true });
  const scene = new T.Scene();
  const camera = new T.OrthographicCamera(-288,288,207,-207,1,1800);
  const assembly = new T.Group();
  scene.add(assembly);
  const finish = (color,metalness=.24) => new T.MeshStandardMaterial({color,metalness,roughness:.39});
  const blue=finish(0x1753d9), dark=finish(0x263044), steel=finish(0xb6c4d7,.46), black=finish(0x101621), white=finish(0xe4eaf4);
  function add(geometry,material,x,y,z) {
    const mesh=new T.Mesh(geometry,material);
    mesh.position.set(x-198,159-y,z);
    assembly.add(mesh);
    return mesh;
  }
  function box(x,y,z,w,h,d,m,r=1) {
    return add(new RoundedBoxGeometry(w,h,d,2,r),m,x,y,z);
  }
  function pin(x,y,z,r,d,m,n=40) {
    const mesh=add(new T.CylinderGeometry(r,r,d,n),m,x,y,z);
    mesh.rotation.x=Math.PI/2;
    return mesh;
  }
  function bolt(x,y,z,r=6) {
    pin(x,y,z,r+1,2,black);
    pin(x,y,z+1.5,r,3,steel);
    pin(x,y,z+3.1,r*.48,.4,black,6);
  }
  function link(x,y,u,v,z,m) {
    const length=Math.hypot(u-x,v-y);
    const path=new T.Shape();
    path.absarc(0,0,12,Math.PI/2,Math.PI*1.5,false);
    path.absarc(length,0,12,-Math.PI/2,Math.PI/2,false);
    const bar=add(new T.ExtrudeGeometry(path,{depth:7,bevelThickness:.65,bevelSize:.65,bevelSegments:3}),m,x,y,z-3.5);
    bar.rotation.z=Math.atan2(y-v,u-x);
  }
  for(const y of [0,124.5]) {
    for(const z of [-12,12]) link(0,y,325,y,z,blue);
    for(const x of [0,244,325]) {
      pin(x,y,0,9,18,steel);
      bolt(x,y,17);
    }
    for(const x of [121,154]) for(const dy of [-6,6]) bolt(x,y+dy,16,2.7);
    box(325,y,25,20,18,18,steel,3);
    bolt(325,y,34,4);
  }
  for(const y of [0,124.5]) {
    for(const x of [244,325]) {
      link(x,y,x-51,y+62,-5,dark);
      link(x,y,x+51,y+62,5,dark);
      link(x-51,y+62,x,y+124.5,5,dark);
      link(x+51,y+62,x,y+124.5,-5,dark);
      for(const dx of [-51,51]) bolt(x+dx,y+62,14);
    }
    link(193,y+62,274,y+62,11,blue);
    bolt(193,y+62,17);
    bolt(274,y+62,17);
  }
  for(const x of [244,325]) {
    const side=x===244?-1:1;
    box(x,300,0,42,54,54,black,4);
    box(x,276,0,46,6,60,steel);
    box(x,318,0,42.5,3,54.5,dark);
    box(x,301,27,28,16,2,dark);
    for(const dx of [-16,16]) for(const y of [284,319]) bolt(x+dx,y,27,2.4);
    box(x+side*28,270,0,99,9,82,dark);
    box(x+side*74,254,0,8,34,82,dark);
    for(const z of [-34,34]) {
      box(x,257,z,38,28,10,dark);
      pin(x,249,z,19,10,dark);
    }
    pin(x,249,0,14,84,steel);
    pin(x,249,42,12,4,black);
    bolt(x,249,45,8);
    pin(x,249,21,21,9,steel);
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16;
      box(x+21*Math.cos(a),249-21*Math.sin(a),21,4,2.6,10,steel,.3).rotation.z=a;
    }
  }
  pin(0,160,0,3.7,326,steel).rotation.x=0;
  pin(325,60,26,2.4,177,steel).rotation.x=0;
  add(new T.SphereGeometry(9,32,20),blue,0,320,0);
  scene.add(new T.HemisphereLight(0xffffff,0xbac9ed,1.85));
  for(const [x,y,z,power] of [[-3,6,4,2.5],[4,2,-3,3],[4,-2,4,.65]]) {
    const light=new T.DirectionalLight(0xffffff,power);
    light.position.set(x,y,z);
    scene.add(light);
  }
  camera.position.z=900;
  const canvas=renderer.domElement;
  canvas.setAttribute('aria-hidden','true');
  let drag;
  const draw=()=>{
    // Leave room for the shaft tip and motor housings at oblique angles.
    const tilt=Math.abs(Math.sin(assembly.rotation.x)*Math.sin(assembly.rotation.y));
    camera.zoom=1/(1+Math.max(0,tilt-.16)*.85);
    camera.updateProjectionMatrix();
    renderer.render(scene,camera);
  };
  function reset() { assembly.rotation.set(.31,.53,0,'XYZ'); draw(); }
  renderer.setSize(1728,1242,false);
  reset();
  view.prepend(canvas);
  view.classList.add('ready');
  view.querySelector('button').onclick=reset;
  canvas.tabIndex=0;
  canvas.removeAttribute('aria-hidden');
  canvas.setAttribute('aria-label','Rotate the manipulator with the left and right arrow keys');
  canvas.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
    e.preventDefault();
    assembly.rotation.y+=e.key==='ArrowLeft'?-.15:.15;
    draw();
  };
  canvas.onpointerdown=e=>{
    canvas.setPointerCapture(e.pointerId);
    drag=[e.clientX,e.clientY,assembly.rotation.y,assembly.rotation.x];
  };
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onpointermove=e=>{
    if(!drag)return;
    assembly.rotation.y=drag[2]+(e.clientX-drag[0])*.012;
    assembly.rotation.x=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.01,-.45,.45);
    draw();
  };
  return ()=>{
    assembly.children.forEach(mesh=>{mesh.geometry.dispose();mesh.material.dispose()});
    renderer.dispose();
  };
}

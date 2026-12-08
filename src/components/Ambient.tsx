'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/** One instanced draw call for curved 3D petals. Pixel ratio and density are capped. */
export default function Ambient({ paused }: { paused: boolean }) {
 const ref=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  if(paused || !ref.current) return;
  let renderer:THREE.WebGLRenderer;
  try { renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'}); } catch { return; }
  const host=ref.current; host.appendChild(renderer.domElement);
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
  const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(45,1,.1,50); camera.position.z=12;
  const geometry=new THREE.SphereGeometry(.055,8,5,0,Math.PI*1.6,0,Math.PI*.85);
  geometry.scale(1,1.8,.3);
  const count=innerWidth<600?22:52, dummy=new THREE.Object3D();
  const material=new THREE.MeshStandardMaterial({color:'#eddbcd',transparent:true,opacity:.5,roughness:.5,metalness:.15,side:THREE.DoubleSide});
  const petals=new THREE.InstancedMesh(geometry,material,count); scene.add(petals);
  scene.add(new THREE.AmbientLight(0xffffff,2)); const light=new THREE.DirectionalLight(0xfff0d4,3);light.position.set(2,5,5);scene.add(light);
  const data=Array.from({length:count},()=>({x:(Math.random()-.5)*24,y:(Math.random()-.5)*15,z:(Math.random()-.5)*7,s:.5+Math.random(),r:Math.random()*6}));
  const dotsGeo=new THREE.BufferGeometry(),dots=new Float32Array(count*3);
  for(let i=0;i<dots.length;i++)dots[i]=(Math.random()-.5)*20;
  dotsGeo.setAttribute('position',new THREE.BufferAttribute(dots,3));
  const dotsMat=new THREE.PointsMaterial({color:'#c8a86b',size:.023,transparent:true,opacity:.48});const motes=new THREE.Points(dotsGeo,dotsMat);scene.add(motes);
  let frame=0,last=0,elapsed=0,px=0,py=0,velocity=0,scroll=window.scrollY,slow=0;
  const resize=()=>{renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();}; resize();
  const pointer=(e:PointerEvent)=>{px=e.clientX/innerWidth-.5;py=e.clientY/innerHeight-.5;};
  const onScroll=()=>{velocity=Math.min(3,Math.abs(window.scrollY-scroll)/100);scroll=window.scrollY;};
  const orientation=(e:DeviceOrientationEvent)=>{if(e.gamma!==null)px=THREE.MathUtils.clamp(e.gamma/60,-.5,.5);if(e.beta!==null)py=THREE.MathUtils.clamp((e.beta-45)/90,-.5,.5);};
  function draw(time:number){frame=requestAnimationFrame(draw);if(document.hidden){last=time;return;}const dt=Math.min((time-(last||time))/1000,.05);last=time;elapsed+=dt;velocity*=.96;
   // Reduce the active draw count on sustained slow devices rather than force a frame rate.
   if(dt>.026)slow++;else slow=Math.max(0,slow-1);if(slow>80){petals.count=Math.max(12,Math.floor(petals.count*.75));slow=0;}
   data.forEach((p,i)=>{p.y-=dt*(.1+p.s*.12+velocity*.15);if(p.y<-8)p.y=8;dummy.position.set(p.x+Math.sin(elapsed*.16+p.r)*.6+px*(p.z+5)*.12,p.y+py*.3,p.z);dummy.rotation.set(elapsed*.15+p.r,elapsed*.23+p.r,Math.sin(elapsed*.12+p.r));dummy.scale.setScalar(p.s);dummy.updateMatrix();petals.setMatrixAt(i,dummy.matrix);});petals.instanceMatrix.needsUpdate=true;motes.rotation.z=elapsed*.008;renderer.render(scene,camera);
  }
  frame=requestAnimationFrame(draw);window.addEventListener('resize',resize);window.addEventListener('pointermove',pointer,{passive:true});window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('deviceorientation',orientation,{passive:true});
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',pointer);window.removeEventListener('scroll',onScroll);window.removeEventListener('deviceorientation',orientation);geometry.dispose();material.dispose();dotsGeo.dispose();dotsMat.dispose();renderer.dispose();renderer.domElement.remove();};
 },[paused]);
 return <div className="ambient" ref={ref} aria-hidden="true"/>;
}

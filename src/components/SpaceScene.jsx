import React, { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Stars, Float, Sparkles } from '@react-three/drei'
import * as THREE from 'three'

function Galaxy({ position=[0,0,0], tint='#7d68ff', scale=1, onClick }) {
  const group = useRef()
  const points = useMemo(() => {
    const count = 4200, p = new Float32Array(count*3), colors = new Float32Array(count*3)
    const c = new THREE.Color(tint)
    for (let i=0;i<count;i++) {
      const arm = i%4, r = Math.random()*4.2
      const angle = arm*Math.PI/2 + r*1.35 + (Math.random()-.5)*.42
      p[i*3] = Math.cos(angle)*r + (Math.random()-.5)*.25
      p[i*3+1] = (Math.random()-.5)*.22*Math.max(.2,r)
      p[i*3+2] = Math.sin(angle)*r + (Math.random()-.5)*.25
      const mix = .35 + Math.random()*.65
      colors[i*3]=c.r*mix; colors[i*3+1]=c.g*mix; colors[i*3+2]=c.b*mix
    }
    return {p,colors}
  }, [tint])
  useFrame((_,d)=>{ if(group.current) group.current.rotation.y += d*.025 })
  return <group ref={group} position={position} scale={scale} onClick={onClick}>
    <points>
      <bufferGeometry><bufferAttribute attach="attributes-position" count={points.p.length/3} array={points.p} itemSize={3}/><bufferAttribute attach="attributes-color" count={points.colors.length/3} array={points.colors} itemSize={3}/></bufferGeometry>
      <pointsMaterial size={.035} vertexColors transparent opacity={.9} sizeAttenuation depthWrite={false}/>
    </points>
    <mesh><sphereGeometry args={[.22,24,24]}/><meshBasicMaterial color={tint}/></mesh>
  </group>
}

function Planet({ position, color, size, name, onSelect, ring=false }) {
  const ref=useRef()
  useFrame((_,d)=>{if(ref.current) ref.current.rotation.y+=d*.22})
  return <group position={position} onClick={(e)=>{e.stopPropagation();onSelect(name)}}>
    <mesh ref={ref}><sphereGeometry args={[size,36,36]}/><meshStandardMaterial color={color} roughness={.78} metalness={.05}/></mesh>
    {ring && <mesh rotation={[Math.PI/2.3,.1,0]}><ringGeometry args={[size*1.35,size*2.1,64]}/><meshBasicMaterial color="#d8c39c" side={THREE.DoubleSide} transparent opacity={.55}/></mesh>}
    <pointLight color={color} intensity={.2} distance={2.5}/>
  </group>
}

function SceneContent({ onSelect, mode }) {
  const group=useRef()
  useFrame((_,d)=>{if(group.current) group.current.rotation.y += d*.008})
  const bodies = [
    ['Mercury','#aaa39b',.12,[-4.8,.3,-1]],['Venus','#e4b77e',.19,[-3.4,-.4,.8]],['Earth','#4b9dff',.2,[-1.9,.2,-.7]],['Mars','#d96b4c',.16,[.0,-.3,.6]],['Jupiter','#d4a17e',.42,[2.2,.2,-.7]],['Saturn','#d7c39a',.36,[4.3,-.1,.5]],['Uranus','#92d7df',.27,[6.2,.2,-.8]],['Neptune','#4979e8',.26,[7.8,-.3,.6]]
  ]
  return <>
    <color attach="background" args={['#03050d']}/>
    <fog attach="fog" args={['#03050d',18,42]}/>
    <ambientLight intensity={.55}/>
    <pointLight position={[0,4,5]} intensity={2.3} color="#9aaeff"/>
    <Stars radius={100} depth={55} count={6500} factor={3.2} saturation={.35} fade speed={.35}/>
    <Sparkles count={170} scale={24} size={2.1} speed={.18} opacity={.48} color="#9a8cff"/>
    <group ref={group}>
      {mode==='solar' ? <>
        <mesh><sphereGeometry args={[.75,48,48]}/><meshBasicMaterial color="#ffbd5c"/></mesh>
        <pointLight intensity={3.2} distance={22} color="#ffbd76"/>
        {bodies.map(([n,c,s,p],i)=><group key={n}>
          <mesh position={[p[0]*.62,0,0]} rotation={[Math.PI/2,0,0]}><ringGeometry args={[Math.abs(p[0]*.62)-.004,Math.abs(p[0]*.62)+.004,96]}/><meshBasicMaterial color="#65708a" transparent opacity={.22} side={THREE.DoubleSide}/></mesh>
          <Planet name={n} color={c} size={s} position={[p[0]*.62,p[1],p[2]]} onSelect={onSelect} ring={n==='Saturn'}/>
        </group>)}
      </> : <>
        <Galaxy position={[-5,1,-2]} tint="#8d70ff" scale={1.1} onClick={()=>onSelect('Milky Way')}/>
        <Galaxy position={[5,-1,-5]} tint="#49c9e8" scale={.75} onClick={()=>onSelect('Andromeda Galaxy')}/>
        <Galaxy position={[1,4,-11]} tint="#d28aff" scale={.55} onClick={()=>onSelect('Whirlpool Galaxy')}/>
        {bodies.slice(1,6).map(([n,c,s,p])=><Planet key={n} name={n} color={c} size={s*1.15} position={[p[0]*.8,p[1]+1.2,p[2]-4]} onSelect={onSelect} ring={n==='Saturn'}/>)}
      </>}
    </group>
    <Float speed={1.1} rotationIntensity={.08} floatIntensity={.12}><mesh position={[-9,3,-8]}><icosahedronGeometry args={[.18,1]}/><meshStandardMaterial color="#7e73ff" emissive="#392c9c" emissiveIntensity={1.5}/></mesh></Float>
    <OrbitControls makeDefault enableDamping dampingFactor={.06} minDistance={2.5} maxDistance={28} />
  </>
}

export default function SpaceScene({ onSelect, mode='universe' }) {
  return <Canvas camera={{position:[0,2.5,13], fov:52}} dpr={[1,1.7]} gl={{antialias:true, powerPreference:'high-performance'}}>
    <SceneContent onSelect={onSelect} mode={mode}/>
  </Canvas>
}

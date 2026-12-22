import { Canvas, useFrame } from "@react-three/fiber";
import React, { useMemo, useRef } from "react";
import { ConeGeometry, EdgesGeometry, Matrix4, Vector3 } from "three";
import {
  EffectComposer,
  DepthOfField,
  Bloom,
  Noise,
  Vignette,
  ChromaticAberration,
  DotScreen,
} from "@react-three/postprocessing";

import { BlendFunction } from "postprocessing";

import Boid from "../components/boid/boid";
import { Flock } from "../components/boid/flock";
import { OrbitControls, PerspectiveCamera } from "@react-three/drei";

const Home = () => {
  return (
    <div className="App">
      {/* <Canvas
        style={{ height: "700px" }}
        camera={{
          fov: 75,
          position: [-100, 30, 100],
          rotateY: -Math.PI / 4,
          rotateZ: -Math.PI / 16,
          rotateX: -Math.PI / 16,
          type: "PerspectiveCamera",
        }}
      >
        <fog attach="fog" args={["white", 0, 400]} />
        <ambientLight />
        <pointLight position={[0, 100, 0]} intensity={2} />
    
       <Flock count={150} /> 
      
    <Canvas/> */}
      <Canvas style={{ height: "680px" }}>
        <PerspectiveCamera
          // position={[-150, 30, 0]}
          position={[-50, 0, 0]}
          fov={65}
          makeDefault
          // rotateY: -Math.PI / 4,
          // rotateZ: -Math.PI / 16,
          // rotateX: -Math.PI / 16,
        />
        <color attach="background" args={["#2f060d"]} />
        <ambientLight />
        {/* <Boid /> */}
        <Flock count={400} />
        <EffectComposer>
          <DepthOfField
            focusDistance={0}
            focalLength={6}
            bokehScale={2}
            height={480}
          />
          <Bloom
            intensity={0.3}
            luminanceThreshold={0}
            luminanceSmoothing={0.9}
            height={300}
          />
          {/* <Noise opacity={0.1} />
          <Vignette eskil={false} offset={0.1} darkness={0.8} /> */}
          <ChromaticAberration
            blendFunction={BlendFunction.NORMAL} // blend mode
            offset={[0.0006, 0.0005]} // color offset
          />
        </EffectComposer>
        <OrbitControls enablePan={false} />
      </Canvas>
    </div>
  );
};

export default Home;

import React, { useMemo, useRef } from "react";
import { ConeGeometry, EdgesGeometry, Matrix4, Vector3 } from "three";

import { Canvas, useFrame } from "@react-three/fiber";
import { defaultUserData, IUserData } from "./userData";
import { CircularMotion } from "./motion/circular";

type BoidProps = {
  index: number;
  motion: Function;
  position: Vector3;
  userData: IUserData;
}

const Boid = ({ index = 0, motion = CircularMotion, position, userData = defaultUserData }: BoidProps) => {
  const edge = useMemo(
    () => new EdgesGeometry(new ConeGeometry(3, 8, 3), 0),
    []
  );
  const ref = useRef();
  let increment = 0;
  const neighbours: any[] = [];

  useFrame((state, delta) => {
    motion({ ref, increment, index, neighbours })
    increment += 0.03
  })

  return (
    <mesh position={position} userData={userData} ref={ref}>
      <lineSegments
        args={[edge]}
        matrixAutoUpdate={false}
        matrix={new Matrix4()
          .makeTranslation(0, -1, 0)
          .makeRotationX(Math.PI / 2)}
        scale={userData.mass}
      >
        <lineBasicMaterial color="black" />
      </lineSegments>
    </mesh>
  );
}

export default Boid
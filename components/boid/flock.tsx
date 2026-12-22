import { Canvas, useFrame, useThree } from "@react-three/fiber";
import React, { useMemo, useRef, useState, useEffect } from "react";
import { ConeGeometry, EdgesGeometry, Matrix4, Vector3 } from "three";
import Boid from "./boid";

export const Flock = ({ count }: { count: number }) => {
  const group = useRef();

  let increment = 0;
  useFrame(() => {
    increment += 0.01;
  });

  return (
    <group ref={group} name="flock" dispose={null}>
      {[...Array(count)].map((value, index) => {
        const mass = 1 + Math.random() * (Math.random() * 2);
        const visibility = 50 + 10 * mass;
        const velocity = new Vector3(
          1,
          Math.random() - 0.5,
          (Math.random() - 0.5) * 2
        );
        const speed = 1 * mass;
        return (
          <FlockingBoid
            increment={increment}
            key={index}
            index={index}
            position={[-200, Math.random() * 30, 100]}
            userData={{
              mass,
              visibility,
              velocity,
              speed,
            }}
          />
        );
      })}
    </group>
  );
};

function FlockingBoid(props) {
  const edge = useMemo(
    () => new EdgesGeometry(new ConeGeometry(3, 8, 3), 0),
    []
  );
  const ref = useRef();
  const { viewport, mouse } = useThree();
  const { index, increment } = props;
  useFrame(() => {
    const { visibility, velocity, mass, speed } = ref.current.userData;
    const { position } = ref.current;
    const flock = ref.current.parent.children;
    const neighbours = [];

    // Find neighbours
    flock.forEach((boid, i) => {
      if (i !== index) {
        var squareDistance =
          Math.pow(boid.position.x - position.x, 2) +
          Math.pow(boid.position.y - position.y, 2) +
          Math.pow(boid.position.z - position.z, 2);

        if (squareDistance < Math.pow(visibility, 2)) {
          neighbours.push(i);
        }
      }
    });

    const force = new Vector3();
    const cohesion = new Vector3();
    const alignment = new Vector3();
    const separation = new Vector3();

    if (neighbours.length) {
      neighbours.forEach((neighbourIndex) => {
        cohesion.add(flock[neighbourIndex].position);
        alignment.add(flock[neighbourIndex].userData.velocity);

        const distance = position.distanceTo(flock[neighbourIndex].position);

        if (distance <= 40) {
          const offset = new Vector3()
            .add(position)
            .sub(flock[neighbourIndex].position);
          separation.add(offset.divideScalar(Math.max(1, distance / 5)));
        }
      });

      force.add(separation.divideScalar(neighbours.length).clampLength(0, 3));
      force.add(
        cohesion
          .divideScalar(neighbours.length)
          .sub(position)
          .clampLength(0, 0.25)
      );
      force.add(
        alignment
          .divideScalar(neighbours.length)
          .sub(velocity)
          .clampLength(0, 0.15)
      );
    }

    if (Math.abs(velocity.y) > 0) {
      force.add(new Vector3(0, -velocity.y / 2, 0).clampLength(0, 0.05));
    }

    if (Math.abs(velocity.x) > speed) {
      force.add(new Vector3(-velocity.x, 0, 0).clampLength(0, 0.05));
    }

    if (Math.abs(velocity.z) > speed) {
      force.add(new Vector3(0, 0, -velocity.z).clampLength(0, 0.05));
    }

    const point = new Vector3(
      (Math.sin(increment) * 150) / 3,
      Math.sin(increment) * 50,
      (Math.cos(increment) * 150) / 3
    );
    const centre = point.distanceTo(ref.current.position);

    if (centre < visibility * (3 / 2)) {
      force.add(
        // new Vector3(200, (mouse.y * viewport.height) / 2, (mouse.x * viewport.width) / 2)
        point.sub(position).normalize().clampLength(0, 0.2)
      );
    }

    velocity.add(force.divideScalar(mass).clampLength(0, 1 / mass));
    velocity.clampLength(2, speed + 1);

    if (
      Math.abs(ref.current.position.z) > 299 &&
      Math.abs(ref.current.position.z) < 300
    ) {
      ref.current.position.z = -ref.current.position.z;
      // velocity.z = -velocity.z
    }
    if (Math.abs(ref.current.position.y) > 200) {
      // ref.current.position.y = -ref.current.position.y;

      velocity.y = -velocity.y;
    }
    if (
      Math.abs(ref.current.position.x) > 299 &&
      Math.abs(ref.current.position.x) < 300
    ) {
      ref.current.position.x = -ref.current.position.x;

      // velocity.x = -velocity.x
    }

    if (Math.abs(ref.current.position.z) > 350) {
      ref.current.position.z = (Math.random() - 0.5) * 200;
      // velocity.z = -velocity.z
    }

    if (Math.abs(ref.current.position.x) > 350) {
      ref.current.position.x = (Math.random() - 0.5) * 200;
      // velocity.x = -velocity.x
    }
    ref.current.position.x += velocity.x;
    ref.current.position.y += velocity.y;
    ref.current.position.z += velocity.z;
    ref.current.lookAt(
      new Vector3().addVectors(ref.current.position, velocity)
    );
  });

  return (
    <>
      {/* <pointLight ref={light} position={[0, 100, 0]} intensity={2} /> */}
      <mesh {...props} ref={ref}>
        <lineSegments
          args={[edge]}
          matrixAutoUpdate={false}
          matrix={new Matrix4()
            .makeTranslation(0, -1, 0)
            .makeRotationX(Math.PI / 2)}
          scale={props.mass}
        >
          <lineBasicMaterial color="white" />
        </lineSegments>
      </mesh>
    </>
  );
}

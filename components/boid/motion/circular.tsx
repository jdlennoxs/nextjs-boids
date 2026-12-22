import { MutableRefObject } from "react";
import { Vector3 } from "three";

export const CircularMotion =
    ({ radius = 50, ref, increment }: { radius?: number, ref: MutableRefObject<any>, increment: number }) => {
        const getPositionForT = (increment: number) => new Vector3(Math.sin(increment) * radius / (3 / 2), Math.sin(increment) * radius / (3 / 2), Math.cos(increment) * radius)
        // const getPositionForT = (increment: number) => new Vector3(Math.sin(increment) * radius / 2, Math.sin(increment / (5 / 6)) * radius / (3 / 2), Math.cos(increment / (4 / 5)) * radius)


        // const getPositionForT = (increment: number) => new Vector3(0, (Math.cos(increment * 5) * 5), Math.sin(increment) * radius)
        const velocity = getPositionForT(increment)
        const previousPosition = { ...ref.current.position }
        const direction = new Vector3().subVectors(velocity, previousPosition).normalize()
        ref.current.position.x = velocity.x;
        ref.current.position.y = velocity.y;
        ref.current.position.z = velocity.z;
        ref.current.lookAt(
            new Vector3().addVectors(ref.current.position, direction)
        );
    }

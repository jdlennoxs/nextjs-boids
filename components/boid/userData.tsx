import { Vector3 } from "three"

export interface IUserData {
    mass: number;
    visibility: number;
    velocity: Vector3;
    speed: number;
}

export const defaultUserData: IUserData = {
    mass: 1,
    visibility: 50,
    velocity: new Vector3(),
    speed: 1
}
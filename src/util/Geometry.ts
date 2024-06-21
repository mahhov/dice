import {Vector} from './Vector.js';

export class Geometry {
  position: Vector;
  size: Vector;

  constructor(position: Vector = new Vector(0), size: Vector = new Vector(1)) {
    this.position = position;
    this.size = size;
  }
}

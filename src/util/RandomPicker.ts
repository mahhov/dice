import {randInt, randWeightedPick} from '../util/util.js';

export class Pickable<T> {
  readonly core: T;
  readonly min: number;
  readonly max: number;
  readonly cost: number;
  readonly weight: number;

  constructor(core: T, min: number, max: number, cost: number, weight: number = 1) {
    this.core = core;
    this.min = min;
    this.max = max;
    this.cost = cost;
    this.weight = weight;
  }

  static pick<T>(pickables: Pickable<T>[], level: number) {
    let pickedPickables: Picked<T>[] = [];
    let remainingLevel = level;
    for (let i = 0; i < 100; i++) {
      pickables = pickables
          .filter(pickable => pickedPickables.every(picked => picked.core !== pickable.core))
          .filter(pickable => pickable.cost * pickable.min <= remainingLevel);
      if (!pickables.length)
        break;
      let pickable = randWeightedPick(pickables, pickables.map(pickable => pickable.weight));
      let value = randInt(pickable.min, Math.min(pickable.max, remainingLevel / pickable.cost));
      let picked = new Picked<T>(pickable.core, pickable.cost, value);
      remainingLevel -= picked.totalCost;
      pickedPickables.push(picked);
    }
    return pickedPickables.sort((a, b) => b.totalCost - a.totalCost);
  }
}

export class Picked<T> {
  readonly core: T;
  private readonly cost: number;
  readonly value: number;

  constructor(core: T, cost: number, value: number) {
    this.core = core;
    this.cost = cost;
    this.value = value;
  }

  get totalCost() {
    return this.cost * this.value;
  }
}

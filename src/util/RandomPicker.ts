import {randInt, randPick} from '../util/util.js';

export class Pickable<T> {
  readonly core: T;
  readonly min: number;
  readonly max: number;
  readonly cost: number;

  constructor(core: T, min: number, max: number, cost: number) {
    this.core = core;
    this.min = min;
    this.max = max;
    this.cost = cost;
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
      let pickable = randPick(pickables);
      let value = randInt(pickable.min, Math.min(pickable.max, remainingLevel / pickable.cost));
      let picked = new Picked<T>(pickable.core, pickable.cost, value);
      remainingLevel -= picked.totalCost;
      pickedPickables.push(picked);
    }
    return pickedPickables
        .sort((a, b) => b.totalCost - a.totalCost);
    // .map(picked => picked.core);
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

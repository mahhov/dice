import {Effect} from './Effect.js';

export class DiceSide {
  readonly effects: Effect[];

  constructor(effects: Effect[]) {
    this.effects = effects;
  }
}

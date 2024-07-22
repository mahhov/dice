import {EffectKeyword} from './Effect.js';

// todo make enums static class members
export enum StatTarget {
  SELF_OUTGOING,
  SELF_INCOMING,
  ALLY_OUTGOING, // todo
  ALLY_INCOMING, // todo
  ENEMY_OUTGOING,
  ENEMY_INCOMING,
}

export class Stat {
  readonly target: StatTarget;
  readonly effectKeyword: EffectKeyword;
  readonly add: number;
  readonly multiply: number;

  constructor(target: StatTarget, effectKeyword: EffectKeyword, add: number, multiply: number) {
    this.target = target;
    this.effectKeyword = effectKeyword;
    this.add = add;
    this.multiply = multiply;
  }

  scale(multiply: number): Stat {
    return new Stat(this.target, this.effectKeyword, this.add * multiply, this.multiply * multiply);
  }
}

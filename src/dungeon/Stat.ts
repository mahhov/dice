import {EffectKeyword} from './Effect.js';

// todo make enums static class members
export enum StatTarget {
  SELF_OUTGOING,
  SELF_INCOMING,
  ALLY_OUTGOING,
  ALLY_INCOMING,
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

  get isAllyTarget(): boolean {
    return this.target === StatTarget.ALLY_OUTGOING || this.target === StatTarget.ALLY_INCOMING;
  }

  flattenTargetToSelf(): Stat {
    let target =
        this.target === StatTarget.SELF_OUTGOING ||
        this.target === StatTarget.ALLY_OUTGOING ||
        this.target === StatTarget.ENEMY_OUTGOING ?
            StatTarget.SELF_OUTGOING : StatTarget.SELF_INCOMING;
    return new Stat(target, this.effectKeyword, this.add, this.multiply);
  }

  scale(multiply: number): Stat {
    return new Stat(this.target, this.effectKeyword, this.add * multiply, this.multiply * multiply);
  }
}

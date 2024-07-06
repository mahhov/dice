import {EffectKeyword} from './Effect.js';

// todo make enums static class members
export enum StatTarget {
  SELF_OUTGOING,
  SELF_INCOMING,
  ALLY_OUTGOING,
  ALLY_INCOMING,
}

export class Stat {
  private readonly target: StatTarget;
  private readonly effectKeyword: EffectKeyword;
  private readonly add: number;
  private readonly multiply: number;

  constructor(target: StatTarget, effectKeyword: EffectKeyword, add: number, multiply: number) {
    this.target = target;
    this.effectKeyword = effectKeyword;
    this.add = add;
    this.multiply = multiply;
  }
}

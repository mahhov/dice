import {enumEntries} from '../util/util.js';

export enum EffectKeyword {
  // What
  MAX_HEALTH,
  HEALTH,
  DAMAGE,
  SHIELD,
  HEAL,
  POISON,
  PIERCE, // todo
  STUN, // todo
  ENRAGE, // todo

  // Who
  TARGET_SELF,
  TARGET_CLEAVE,
  TARGET_ALL_ENEMIES,
  TARGET_ALL_ALLIES,
  TARGET_ALL,

  // When
  // ON_TURN_END,
  // ON_DAMAGE_RECEIVED,
  // ON_HEALTH_BECOMES,
  // ON_HEALTH_IS,
  ON_NEXT_TURN, // todo
}

export class Effect {
  value: number;
  keywords: EffectKeyword[];

  constructor(value: number, keywords: EffectKeyword[]) {
    this.value = value;
    this.keywords = keywords;
  }



  scale(add: number, multiply: number) {
    return new Effect((this.value + add) * multiply, this.keywords);
  }
}

export class EffectList {
  effects: Effect[];

  constructor(effects: Effect[] = []) {
    this.effects = effects;
  }

  push(effect: Effect) {
    this.effects.push(effect);
  }

  concat(effects: Effect[]) {
    return new EffectList(this.effects.concat(effects));
  }

  containsEvery(keywords: EffectKeyword[]) {
    return new EffectList(this.effects.filter(effect => keywords.every(keyword => effect.keywords.includes(keyword))));
  }

  containsSome(keywords: EffectKeyword[]) {
    return new EffectList(this.effects.filter(effect => keywords.some(keyword => effect.keywords.includes(keyword))));
  }

  excludesEvery(keywords: EffectKeyword[]) {
    return new EffectList(this.effects.filter(effect => !keywords.some(keyword => effect.keywords.includes(keyword))));
  }

  excludesSome(keywords: EffectKeyword[]) {
    return new EffectList(this.effects.filter(effect => !keywords.every(keyword => effect.keywords.includes(keyword))));
  }

  sum() {
    return this.effects.reduce((sum, effect) => sum + effect.value, 0);
  }
}

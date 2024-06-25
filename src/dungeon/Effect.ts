export enum EffectKeyword {
  // What
  MAX_HEALTH,
  HEALTH,
  DAMAGE,
  SHIELD,
  HEAL,
  POISON,

  // Target
  TARGET_SELF,
  TARGET_CLEAVE,
  TARGET_ALL_ENEMIES,
  TARGET_ALL_ALLIES,
  TARGET_ALL,

  // When
  ON_TURN_END,
  ON_DAMAGE_RECEIVED,
  ON_HEALTH_BECOMES,
  ON_HEALTH_IS,
}

export class Effect {
  value: number;
  keywords: EffectKeyword[];

  constructor(value: number, keywords: EffectKeyword[]) {
    this.value = value;
    this.keywords = keywords;
  }
}

export class EffectList {
  effects: Effect[];

  constructor(effects: Effect[] = []) {
    this.effects = effects;
  }

  add(effects: Effect[]) {
    this.effects = this.effects.concat(effects);
  }

  merge(effectsList: EffectList) {
    this.effects = this.effects.concat(effectsList.effects);
    effectsList.effects = [];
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

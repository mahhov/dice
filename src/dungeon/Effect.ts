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
  // TARGET_CLEAVE,
  // TARGET_ALL_ENEMIES,
  // TARGET_ALL_ALLIES,
  // TARGET_ALL,
  //
  // // When
  // ON_TURN_END,
  // ON_DAMAGE_RECEIVED,
  // ON_HEALTH_BECOMES,
  // ON_HEALTH_IS,
}

// todo test:
//   poison
//   heal
//   heal all allies
//   damage & shield self
//   damage cleave
//   poison all allies & enemies
//   enemy that enrages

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

  push(effects: Effect[]) {
    this.effects = this.effects.concat(effects);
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

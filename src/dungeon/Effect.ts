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

  static texturePathValueTuple(effects: Effect[]): [string, string, number] {
    let effectKeywords = effects.flatMap(effect => effect.keywords);
    let value = effects[0]?.value || 0;

    let texturePath;
    if (effectKeywords.includes(EffectKeyword.DAMAGE) && effectKeywords.includes(EffectKeyword.SHIELD))
      texturePath = '../resources/dice/damageAndShield.png';
    else if (effectKeywords.includes(EffectKeyword.SHIELD) && effectKeywords.includes(EffectKeyword.HEAL))
      texturePath = '../resources/dice/shieldAndHeal.png';
    else if (effectKeywords.includes(EffectKeyword.MAX_HEALTH))
      texturePath = '../resources/dice/maxHealth.png';
    else if (effectKeywords.includes(EffectKeyword.HEALTH))
      texturePath = '../resources/dice/health.png';
    else if (effectKeywords.includes(EffectKeyword.DAMAGE))
      texturePath = '../resources/dice/damage.png';
    else if (effectKeywords.includes(EffectKeyword.SHIELD))
      texturePath = '../resources/dice/shield.png';
    else if (effectKeywords.includes(EffectKeyword.HEAL))
      texturePath = '../resources/dice/heal.png';
    else if (effectKeywords.includes(EffectKeyword.POISON))
      texturePath = '../resources/dice/poison.png';
    else if (effectKeywords.includes(EffectKeyword.STUN))
      texturePath = '../resources/dice/stun.png';
    else
      texturePath = '../resources/dice/x.png';

    let targetTexturePath = '';
    if (effectKeywords.includes(EffectKeyword.TARGET_CLEAVE))
      targetTexturePath = '../resources/dice/targetCleave.png';
    else if (effectKeywords.includes(EffectKeyword.TARGET_ALL_ENEMIES))
      targetTexturePath = '../resources/dice/targetAllEnemies.png';
    else if (effectKeywords.includes(EffectKeyword.TARGET_ALL_ALLIES))
      targetTexturePath = '../resources/dice/targetAllAllies.png';
    else if (effectKeywords.includes(EffectKeyword.TARGET_ALL))
      targetTexturePath = '../resources/dice/targetAll.png';

    return [texturePath, targetTexturePath, value];
  }

  static string(keyword: EffectKeyword): string {
    return enumEntries(EffectKeyword)[keyword][0]
        .replaceAll('_', ' ')
        .toLowerCase()
        .replace(/^(.)/, a => a.toUpperCase());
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

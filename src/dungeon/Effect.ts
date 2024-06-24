export enum EffectType {
  MAX_HEALTH,
  HEALTH,
  DAMAGE,
  SHIELD,
  HEAL,
  POISON,
}

export enum EffectTriggerType {
  TURN_END,
  DAMAGE_RECEIVED,
  HEALTH_BECOMES,
  HEALTH_IS,
}

export class Effect {
  effectType: EffectType;
  effectValue: number;
  triggerType: EffectTriggerType;
  triggerValue: number;

  constructor(effectType: EffectType, effectValue: number, triggerType: EffectTriggerType = EffectTriggerType.TURN_END, triggerValue: number = 0) {
    this.effectType = effectType;
    this.effectValue = effectValue;
    this.triggerType = triggerType;
    this.triggerValue = triggerValue;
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

  filterType(effectType: EffectType) {
    return new EffectList(this.effects.filter(effect => effect.effectType === effectType));
  }

  filterTrigger(triggerType: EffectTriggerType, triggerValue: number) {
    return new EffectList(this.effects.filter(effect => effect.triggerType === triggerType && effect.triggerValue === triggerValue));
  }

  removeAllType(effectType: EffectType) {
    this.effects = this.effects.filter(effect => effect.effectType !== effectType);
  }

  sum() {
    return this.effects.reduce((sum, effect) => sum + effect.effectValue, 0);
  }
}

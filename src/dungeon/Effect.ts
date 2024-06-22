export enum EffectType {
  MAX_HEALTH,
  HEALTH,
  DAMAGE,
  SHIELD,
  HEAL,
  POISON,
}

export enum EffectTrigger {
  NONE,
  TURN_END,
}

export class Effect {
  readonly type: EffectType;
  readonly
  readonly amount: number;

  constructor(type: EffectType, amount: number) {
    this.type = type;
    this.amount = amount;
  }
}

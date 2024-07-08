import {Effect} from './Effect.js';
import {TargetType} from './Target.js';

export class DiceSide {
  readonly effects: Effect[];
  readonly targetType: TargetType;

  constructor(effects: Effect[], targetType: TargetType) {
    this.effects = effects;
    this.targetType = targetType;
  }

  get hoverText(): string[] {
    if (!this.effects[0]?.value)
      return [];
    return [
      String(this.effects[0].value),
      ...this.effects.map(effect => effect.keywords.map(Effect.string).join(', ')),
    ];
  }

  scale(multiply: number): DiceSide {
    let effects = this.effects.map(effect => effect.scale(0, multiply));
    return new DiceSide(effects, this.targetType);
  }
}

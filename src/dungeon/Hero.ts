import {Dice} from './Dice.js';
import {EffectType} from './Effect.js';

export class Hero {
  readonly dice: Dice;
  statusEffects: Partial<Record<EffectType, number[]>> = {};
  pendingStatusEffects: Partial<Record<EffectType, number[]>> = {};

  constructor(dice: Dice, maxHealth: number) {
    this.dice = dice;
    this.statusEffects[EffectType.MAX_HEALTH] = [maxHealth];
    this.statusEffects[EffectType.HEALTH] = [maxHealth];
  }

  applyStatusEffects() {



    this.statusEffects = this.statusEffects
        .concat(this.pendingStatusEffects)
        .filter(effect => {
          switch (effect.type) {
            case EffectType.DAMAGE:
              this.onTakeDamage(effect.amount);
              damageReceived++;
          }
          return true;
        });
    this.pendingStatusEffects = [];
  }

  onTakeDamage(amount: number) {
    this.health -= amount;
    if (this.health <= 0)
      this.onDeath();
  }

  onDeath() {
  }
}

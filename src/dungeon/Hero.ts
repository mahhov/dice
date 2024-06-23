import {Dice} from './Dice.js';
import {DiceSide, TargetType} from './DiceSide.js';
import {HeroUi} from './DungeonUi.js';
import {Effect, EffectList, EffectType} from './Effect.js';

export class Hero {
  readonly dice: Dice;
  effects: EffectList = new EffectList();
  pendingEffects: EffectList = new EffectList();

  readonly heroUi: HeroUi = new HeroUi();

  constructor(dice: Dice, maxHealth: number) {
    this.dice = dice;
    this.effects.add(new Effect(EffectType.MAX_HEALTH, maxHealth));
    this.effects.add(new Effect(EffectType.HEALTH, maxHealth));
  }

  static createPeasant() {
    let dice = new Dice([
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
      new DiceSide([], TargetType.NONE),
      new DiceSide([], TargetType.NONE),
    ]);
    return new Hero(dice, 3);
  }

  onTurnEnd() {
    this.effects.merge(this.pendingEffects);

    let maxHealth = this.effects.filterType(EffectType.MAX_HEALTH).sum();
    let health = this.effects.filterType(EffectType.HEALTH).sum();
    let shield = this.effects.filterType(EffectType.SHIELD).sum();
    let heal = this.effects.filterType(EffectType.HEAL).sum();
    let damage = this.effects.filterType(EffectType.DAMAGE).sum();
    let poison = this.effects.filterType(EffectType.POISON).sum();

    health = Math.min(health + heal, maxHealth);
    damage = Math.max(damage - shield, 0);
    health = Math.max(health - damage - poison, 0);

    this.effects.removeAllType(EffectType.HEALTH);
    this.effects.removeAllType(EffectType.SHIELD);
    this.effects.removeAllType(EffectType.HEAL);
    this.effects.removeAllType(EffectType.DAMAGE);

    this.effects.add(new Effect(EffectType.HEALTH, health));
  }
}

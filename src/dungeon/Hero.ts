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
      new DiceSide([], TargetType.NONE),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
    ]);
    let hero = new Hero(dice, 3);
    hero.heroUi.setPortrait('../resources/peasantHero.png');
    hero.updateUi();
    return hero;
  }

  private static mapDiceSideToTexturePath(diceSide: DiceSide) {
    if (!diceSide.effects.length)
      return '../resources/dice/x.png';
    switch (diceSide.effects[0].effectType) {
      case EffectType.MAX_HEALTH:
        return '../resources/dice/maxHealth.png';
      case EffectType.HEALTH:
        return '../resources/dice/health.png';
      case EffectType.DAMAGE:
        return '../resources/dice/damage.png';
      case EffectType.SHIELD:
        return '../resources/dice/shield.png';
      case EffectType.HEAL:
        return '../resources/dice/heal.png';
      case EffectType.POISON:
        return '../resources/dice/poison.png';
    }
  }

  onTurnEnd() {
    this.effects.merge(this.pendingEffects);

    let maxHealth = this.getEffectTypeSum(EffectType.MAX_HEALTH);
    let health = this.getEffectTypeSum(EffectType.HEALTH);
    let shield = this.getEffectTypeSum(EffectType.SHIELD);
    let heal = this.getEffectTypeSum(EffectType.HEAL);
    let damage = this.getEffectTypeSum(EffectType.DAMAGE);
    let poison = this.getEffectTypeSum(EffectType.POISON);

    health = Math.min(health + heal, maxHealth);
    damage = Math.max(damage - shield, 0);
    health = Math.max(health - damage - poison, 0);

    this.effects.removeAllType(EffectType.HEALTH);
    this.effects.removeAllType(EffectType.SHIELD);
    this.effects.removeAllType(EffectType.HEAL);
    this.effects.removeAllType(EffectType.DAMAGE);

    this.effects.add(new Effect(EffectType.HEALTH, health));
  }

  private getEffectTypeSum(effectType: EffectType) {
    return this.effects.filterType(effectType).sum();
  }

  updateUi() {
    this.heroUi.setHearts(this.getEffectTypeSum(EffectType.HEALTH), this.getEffectTypeSum(EffectType.MAX_HEALTH));
    this.heroUi.setDiceSides(this.dice.sides.map(Hero.mapDiceSideToTexturePath));
    this.heroUi.setDice(Hero.mapDiceSideToTexturePath(this.dice.sides[0]));
  }
}

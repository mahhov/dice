import {randInt} from '../util/util.js';
import {Vector} from '../util/Vector.js';
import {DiceSide} from './DiceSide.js';
import {Effect, EffectList, EffectType} from './Effect.js';
import {Target, TargetType} from './Target.js';
import {Team} from './Team.js';
import {HeroUi} from './ui/HeroUi.js';


export class Hero {
  readonly dice: DiceSide[];
  effects: EffectList = new EffectList();
  pendingEffects: EffectList = new EffectList();
  rolled: number = 0;
  target: Target = new Target(TargetType.NONE, 0, 0);
  readonly heroUi: HeroUi = new HeroUi();

  constructor(dice: DiceSide[], maxHealth: number) {
    this.dice = dice;
    this.effects.add(new Effect(EffectType.MAX_HEALTH, maxHealth));
    this.effects.add(new Effect(EffectType.HEALTH, maxHealth));
  }

  static createPeasant() {
    let diceSides = [
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
      new DiceSide([], TargetType.NONE),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(EffectType.DAMAGE, 1)], TargetType.OTHER_TEAM),
    ];
    let hero = new Hero(diceSides, 3);
    hero.heroUi.setPortrait('../resources/peasantHero.png');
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

  roll() {
    this.rolled = randInt(6);
  }

  targetRandom(teams: Team[], selfTeam: number) {
    let targetType = this.dice[this.rolled].targetType;
    switch (targetType) {
      case TargetType.NONE:
      case TargetType.SELF:
        this.target = new Target(targetType, 0, 0);
        break;
      case TargetType.SAME_TEAM:
        this.target = new Target(targetType, selfTeam, randInt(teams[selfTeam].heroes.length));
        break;
      case TargetType.OTHER_TEAM:
        this.target = new Target(targetType, 1 - selfTeam, randInt(teams[1 - selfTeam].heroes.length));
        break;
    }
  }

  addDiceEffects() {
    // todo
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

    this.target = new Target(TargetType.NONE, 0, 0);
  }

  private getEffectTypeSum(effectType: EffectType) {
    return this.effects.filterType(effectType).sum();
  }

  updateUi() {
    this.heroUi.setHearts(this.getEffectTypeSum(EffectType.HEALTH), this.getEffectTypeSum(EffectType.MAX_HEALTH));
    this.heroUi.setDiceSides(this.dice.map(Hero.mapDiceSideToTexturePath));
    this.heroUi.setDice(Hero.mapDiceSideToTexturePath(this.dice[this.rolled]));
    if (this.target.targetType === TargetType.OTHER_TEAM)
        // todo
      this.heroUi.setTargetLine(new Vector(), new Vector(1));
    else
      this.heroUi.clearTargetLine();
  }
}

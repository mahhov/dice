import {randInt} from '../util/util.js';
import {DiceSide} from './DiceSide.js';
import {Effect, EffectKeyword, EffectList} from './Effect.js';
import {Target, TargetType} from './Target.js';
import {Team} from './Team.js';
import {HeroUi} from './ui/HeroUi.js';

export class Hero {
  readonly dice: DiceSide[];
  private effects: EffectList = new EffectList();
  private pendingEffects: EffectList = new EffectList();
  private rolledI: number = 0;
  target: Target = new Target();
  readonly heroUi: HeroUi = new HeroUi();

  constructor(dice: DiceSide[], maxHealth: number) {
    this.dice = dice;
    this.effects.add([
      new Effect(maxHealth, [EffectKeyword.MAX_HEALTH]),
      new Effect(maxHealth, [EffectKeyword.HEALTH]),
    ]);
  }

  get rolled() {
    return this.dice[this.rolledI];
  }

  static createPeasant() {
    let diceSides = [
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM),
      new DiceSide([], TargetType.NONE),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM),
    ];
    let hero = new Hero(diceSides, 3);
    hero.heroUi.setPortrait('../resources/hero/peasant.png');
    return hero;
  }

  // todo test:
  //   shield
  //   poison
  //   heal
  //   heal all allies
  //   damage & shield self
  //   damage cleave
  //   poison all allies & enemies
  //   enemy that enrages

  static createKnight() {
    let diceSides = [
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(3, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(2, [EffectKeyword.SHIELD])], TargetType.SAME_TEAM),
      new DiceSide([new Effect(2, [EffectKeyword.SHIELD])], TargetType.SAME_TEAM),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM),
    ];
    let hero = new Hero(diceSides, 3);
    hero.heroUi.setPortrait('../resources/hero/knight.png');
    return hero;
  }

  private static mapDiceSideToTexturePathValueTuple(diceSide: DiceSide): [string, number] {
    let effectKeywords = diceSide.effects[0]?.keywords || [];
    let value = diceSide.effects[0]?.value || 0;

    if (effectKeywords.includes(EffectKeyword.MAX_HEALTH))
      return ['../resources/dice/maxHealth.png', value];
    if (effectKeywords.includes(EffectKeyword.HEALTH))
      return ['../resources/dice/health.png', value];
    if (effectKeywords.includes(EffectKeyword.DAMAGE))
      return ['../resources/dice/damage.png', value];
    if (effectKeywords.includes(EffectKeyword.SHIELD))
      return ['../resources/dice/shield.png', value];
    if (effectKeywords.includes(EffectKeyword.HEAL))
      return ['../resources/dice/heal.png', value];
    if (effectKeywords.includes(EffectKeyword.POISON))
      return ['../resources/dice/poison.png', value];

    return ['../resources/dice/x.png', 0];
  }

  roll() {
    this.rolledI = randInt(6);
  }

  targetRandom(teams: Team[], selfTeam: number) {
    switch (this.rolled.targetType) {
      case TargetType.NONE:
        this.target = new Target(this.rolled.targetType, 0, 0);
        break;
      case TargetType.SAME_TEAM:
        this.target = new Target(this.rolled.targetType, selfTeam, randInt(teams[selfTeam].heroes.length));
        break;
      case TargetType.OTHER_TEAM:
        this.target = new Target(this.rolled.targetType, 1 - selfTeam, randInt(teams[1 - selfTeam].heroes.length));
        break;
    }
  }

  addDiceEffects(effects: Effect[]) {
    this.pendingEffects.add(effects);
  }

  onTurnEnd() {
    this.effects.merge(this.pendingEffects);

    let maxHealth = this.getEffectSum(EffectKeyword.MAX_HEALTH);
    let health = this.getEffectSum(EffectKeyword.HEALTH);
    let shield = this.getEffectSum(EffectKeyword.SHIELD);
    let heal = this.getEffectSum(EffectKeyword.HEAL);
    let damage = this.getEffectSum(EffectKeyword.DAMAGE);
    let poison = this.getEffectSum(EffectKeyword.POISON);

    health = Math.min(health + heal, maxHealth);
    damage = Math.max(damage - shield, 0);
    health = Math.max(health - damage - poison, 0);

    this.removeEffect(EffectKeyword.HEALTH);
    this.removeEffect(EffectKeyword.SHIELD);
    this.removeEffect(EffectKeyword.HEAL);
    this.removeEffect(EffectKeyword.DAMAGE);

    this.effects.add([new Effect(health, [EffectKeyword.HEALTH])]);

    this.target = new Target();
  }

  private getEffectSum(effectKeyword: EffectKeyword) {
    return this.effects.containsEvery([effectKeyword]).sum();
  }

  private removeEffect(effectKeyword: EffectKeyword) {
    this.effects = this.effects.excludesEvery([effectKeyword]);
  }

  updateUi() {
    this.heroUi.setHearts(this.getEffectSum(EffectKeyword.HEALTH), this.getEffectSum(EffectKeyword.MAX_HEALTH));
    this.heroUi.setDiceSides(this.dice.map(Hero.mapDiceSideToTexturePathValueTuple));
    this.heroUi.setDice(Hero.mapDiceSideToTexturePathValueTuple(this.rolled));
  }
}

import {randInt} from '../util/util.js';
import {DiceSide} from './DiceSide.js';
import {Effect, EffectKeyword, EffectList} from './Effect.js';
import {Target, TargetType} from './Target.js';
import {Team} from './Team.js';
import {Color} from './ui/constants.js';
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
    this.effects.push([
      new Effect(maxHealth, [EffectKeyword.MAX_HEALTH]),
      new Effect(maxHealth, [EffectKeyword.HEALTH]),
    ]);
  }

  get rolled(): DiceSide {
    return this.dice[this.rolledI];
  }

  get rolledWithPendingDiceEffects(): DiceSide {
    let proposal = this.peekPendingDiceEffects();
    if (proposal.disabled)
      return new DiceSide([], TargetType.NONE);
    return this.rolled;
  }

  private get combinedEffects(): EffectList {
    return this.effects.concat(this.pendingEffects.effects);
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

  static createKnight() {
    let diceSides = [
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(3, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(2, [EffectKeyword.SHIELD])], TargetType.SAME_TEAM),
      new DiceSide([new Effect(2, [EffectKeyword.SHIELD])], TargetType.SAME_TEAM),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM),
    ];
    let hero = new Hero(diceSides, 4);
    hero.heroUi.setPortrait('../resources/hero/knight.png');
    return hero;
  }

  static createSnake() {
    let diceSides = [
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.POISON])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.POISON])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.POISON])], TargetType.OTHER_TEAM),
      new DiceSide([], TargetType.NONE),
      new DiceSide([], TargetType.NONE),
    ];
    let hero = new Hero(diceSides, 2);
    hero.heroUi.setPortrait('../resources/hero/snake.png');
    return hero;
  }

  static createBard() {
    let diceSides = [
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_ALL_ALLIES]), new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([new Effect(2, [EffectKeyword.HEAL, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
    ];
    let hero = new Hero(diceSides, 3);
    hero.heroUi.setPortrait('../resources/hero/snake.png');
    return hero;
  }

  static createRock() {
    let diceSides = [
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_ALL])], TargetType.SELF),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_ALL_ENEMIES])], TargetType.SELF),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(3, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.SELF),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_ALL])], TargetType.SELF),
    ];
    let hero = new Hero(diceSides, 5);
    hero.heroUi.setPortrait('../resources/hero/rock.png');
    return hero;
  }

  static createGiant() {
    let enrage = new Effect(1, [EffectKeyword.ENRAGE]);
    let diceSides = [
      new DiceSide([new Effect(1, [EffectKeyword.STUN])], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(3, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE]), enrage], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(3, [EffectKeyword.DAMAGE]), enrage], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), enrage], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), enrage], TargetType.OTHER_TEAM),
      new DiceSide([new Effect(1, [EffectKeyword.STUN]), enrage], TargetType.OTHER_TEAM),
    ];
    let hero = new Hero(diceSides, 5);
    hero.heroUi.setPortrait('../resources/hero/giant.png');
    return hero;
  }

  private static mapDiceSideToTexturePathValueTuple(diceSide: DiceSide): [string, string, number] {
    let effectKeywords = diceSide.effects.flatMap(effect => effect.keywords);
    let value = diceSide.effects[0]?.value || 0;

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

  roll() {
    this.rolledI = randInt(6);
  }

  targetRandom(teams: Team[], selfTeam: number, selfHero: number, cleave: boolean) {
    let cleaveN = cleave ? 1 : 0;
    switch (this.rolled.targetType) {
      case TargetType.NONE:
        this.target = new Target(this.rolled.targetType, 0, 0);
        break;
      case TargetType.SELF:
        this.target = new Target(this.rolled.targetType, selfTeam, selfHero);
        break;
      case TargetType.SAME_TEAM:
        this.target = new Target(this.rolled.targetType, selfTeam, randInt(teams[selfTeam].heroes.length - cleaveN, cleaveN));
        break;
      case TargetType.OTHER_TEAM:
        this.target = new Target(this.rolled.targetType, 1 - selfTeam, randInt(teams[1 - selfTeam].heroes.length - cleaveN, cleaveN));
        break;
    }
  }

  onTurnStart() {
    this.target = new Target();
  }

  clearPendingDiceEffects() {
    this.pendingEffects.effects = [];
  }

  addPendingDiceEffects(effects: Effect[]) {
    this.pendingEffects.push(effects);
  }

  peekPendingDiceEffects() {
    let maxHealth = this.getEffectSum(EffectKeyword.MAX_HEALTH);
    let health = this.getEffectSum(EffectKeyword.HEALTH);
    let shield = this.getEffectSum(EffectKeyword.SHIELD);
    let heal = this.getEffectSum(EffectKeyword.HEAL);
    let damage = this.getEffectSum(EffectKeyword.DAMAGE);
    let poison = this.getEffectSum(EffectKeyword.POISON);

    let applyDangerToProtection = (protection: number, danger: number) => {
      let protectionLost = Math.min(danger, protection);
      let protectionRemaining = protection - protectionLost;
      danger -= protectionLost;
      return {
        protectionLost,
        protectionRemaining,
        dangerRemaining: danger,
      };
    };

    heal = Math.min(heal, maxHealth - health);
    let shieldDamage = applyDangerToProtection(shield, damage);
    let healDamage = applyDangerToProtection(heal, shieldDamage.dangerRemaining);
    let healPoison = applyDangerToProtection(healDamage.protectionRemaining, poison);
    let healthDamage = applyDangerToProtection(health, healDamage.dangerRemaining);
    let healthPoison = applyDangerToProtection(healthDamage.protectionRemaining, healPoison.dangerRemaining);
    let healthHeal = healthPoison.protectionRemaining + healPoison.protectionRemaining;

    return {
      shieldLostDamage: shieldDamage.protectionLost,
      shieldRemaining: shieldDamage.protectionRemaining,

      healLostDamage: healDamage.protectionLost,
      healLostPoison: healPoison.protectionLost,
      healRemaining: healPoison.protectionRemaining,

      healthLostDamage: healthDamage.protectionLost,
      healthLostPoison: healthPoison.protectionLost,
      healthRemaining: healthPoison.protectionRemaining,

      newHealth: healthHeal,
      missingMaxHealth: maxHealth - healthPoison.protectionRemaining - healPoison.protectionRemaining - healthPoison.protectionLost - healPoison.protectionLost - healthDamage.protectionLost - healDamage.protectionLost,

      disabled: healthHeal <= 0 || this.getEffectSum(EffectKeyword.STUN),
    };
  }

  onTurnEnd() {
    let proposal = this.peekPendingDiceEffects();

    this.effects = this.combinedEffects;
    this.clearPendingDiceEffects();

    this.removeEffect(EffectKeyword.HEALTH);
    this.removeEffect(EffectKeyword.SHIELD);
    this.removeEffect(EffectKeyword.HEAL);
    this.removeEffect(EffectKeyword.DAMAGE);
    this.removeEffect(EffectKeyword.STUN);

    this.effects.push([new Effect(proposal.newHealth, [EffectKeyword.HEALTH])]);
  }

  private getEffectSum(effectKeyword: EffectKeyword) {
    return this.combinedEffects.containsEvery([effectKeyword]).sum();
  }

  private removeEffect(effectKeyword: EffectKeyword) {
    this.effects = this.effects.excludesEvery([effectKeyword]);
  }

  updateUi() {
    let proposal = this.peekPendingDiceEffects();

    let total = [
      proposal.healthRemaining,
      proposal.healRemaining,
      proposal.healthLostPoison,
      proposal.healLostPoison,
      proposal.healthLostDamage,
      proposal.healLostDamage,
      proposal.missingMaxHealth,
    ].reduce((sum, v) => sum + v);
    if (total !== this.getEffectSum(EffectKeyword.MAX_HEALTH)) {
      debugger;
      this.peekPendingDiceEffects();
    }

    this.heroUi.setHearts([
      [proposal.healthRemaining, Color.RED_HSL, Color.RED_HSL],
      [proposal.healRemaining, Color.PURPLE_HSL, Color.PURPLE_HSL],
      [proposal.healthLostPoison, Color.GREEN_HSL, Color.GREEN_HSL],
      [proposal.healLostPoison, Color.ORANGE_HSL, Color.ORANGE_HSL],
      [proposal.healthLostDamage, Color.ORANGE_HSL, Color.ORANGE_HSL],
      [proposal.healLostDamage, Color.ORANGE_HSL, Color.ORANGE_HSL],
      [proposal.missingMaxHealth, Color.LIGHT_RED_HSL, Color.NONE],
      [proposal.shieldRemaining, Color.BLUE_HSL, Color.BLUE_HSL],
      [proposal.shieldLostDamage, Color.LIGHT_BLUE_HSL, Color.NONE],
    ]);
    this.heroUi.setSmallDiceSides(this.dice.map(Hero.mapDiceSideToTexturePathValueTuple));
    this.heroUi.setBigDiceSide(Hero.mapDiceSideToTexturePathValueTuple(this.rolled));
  }
}

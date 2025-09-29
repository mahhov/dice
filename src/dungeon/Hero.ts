import {Picked} from '../util/RandomPicker.js';
import {randInt, randPick} from '../util/util.js';
import {DiceSide} from './DiceSide.js';
import {Effect, EffectKeyword, EffectList} from './Effect.js';
import {Item, TitledDiceSide} from './Item.js';
import {Stat, StatTarget} from './Stat.js';
import {Target, TargetType} from './Target.js';
import {Team} from './Team.js';
import {Color} from './ui/constants.js';
import {DiceSideUiData} from './ui/DiceSideUi.js';
import {HeroUi} from './ui/HeroUi.js';
import {HoverImageUiData} from './ui/InteractiveImageUi.js';

export class Hero {
  private readonly baseHealth: number;
  readonly items: (Item | undefined)[];
  mapStats: Stat[];
  private effects!: EffectList;
  private pendingEffects!: EffectList;
  private rolledI!: number;
  target!: Target;
  readonly heroUi: HeroUi = new HeroUi();
  private readonly portraitTexturePath: string;

  constructor(portraitTexturePath: string, baseHealth: number, items: (Item | undefined)[], mapStats: Stat[]) {
    this.portraitTexturePath = portraitTexturePath;
    this.baseHealth = baseHealth;
    this.items = items;
    this.mapStats = mapStats;
    this.reset();
  }

  static get Peasant() {
    let items = [
      new Item(1, [
        new Picked<TitledDiceSide>(TitledDiceSide.Sword, 1, 1),
        new Picked<TitledDiceSide>(TitledDiceSide.Sword, 1, 1),
        new Picked<TitledDiceSide>(TitledDiceSide.Sword, 1, 1),
        new Picked<TitledDiceSide>(TitledDiceSide.Blank, 1, 1),
        new Picked<TitledDiceSide>(TitledDiceSide.Blank, 1, 1),
        new Picked<TitledDiceSide>(TitledDiceSide.Sword, 1, 1),
      ], [])
    ];
    return Hero.createFromItems(items, 3);
  }

  static get Knight() {
    let diceSides = [
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.ENEMY),
      new DiceSide([new Effect(3, [EffectKeyword.DAMAGE])], TargetType.ENEMY),
      new DiceSide([new Effect(2, [EffectKeyword.SHIELD])], TargetType.ALLY),
      new DiceSide([new Effect(2, [EffectKeyword.SHIELD])], TargetType.ALLY),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.ENEMY),
    ];
    return new Hero('../resources/hero/knight.png', 4, [], []);
  }

  static get Snake() {
    let diceSides = [
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), new Effect(2, [EffectKeyword.POISON])], TargetType.ENEMY),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.POISON])], TargetType.ENEMY),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.POISON])], TargetType.ENEMY),
      new DiceSide([], TargetType.NONE),
      new DiceSide([], TargetType.NONE),
    ];
    return new Hero('../resources/hero/snake.png', 2, [], []);
  }

  static get Bard() {
    let diceSides = [
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_ALL_ALLIES]), new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([new Effect(2, [EffectKeyword.HEAL, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
      new DiceSide([], TargetType.NONE),
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_ALL_ALLIES])], TargetType.SELF),
    ];
    return new Hero('../resources/hero/snake.png', 3, [], []);
  }

  static get Rock() {
    let diceSides = [
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_ALL])], TargetType.SELF),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_ALL_ENEMIES])], TargetType.SELF),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE])], TargetType.ENEMY),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE])], TargetType.ENEMY),
      new DiceSide([new Effect(3, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.SELF),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_ALL])], TargetType.SELF),
    ];
    return new Hero('../resources/hero/rock.png', 5, [], []);
  }

  static get Giant() {
    let enrage = new Effect(1, [EffectKeyword.ENRAGE]);
    let diceSides = [
      new DiceSide([new Effect(1, [EffectKeyword.STUN, EffectKeyword.ON_NEXT_TURN])], TargetType.ENEMY),
      new DiceSide([new Effect(3, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE]), enrage], TargetType.ENEMY),
      new DiceSide([new Effect(3, [EffectKeyword.DAMAGE]), enrage], TargetType.ENEMY),
      new DiceSide([new Effect(2, [EffectKeyword.DAMAGE]), enrage], TargetType.ENEMY),
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), enrage], TargetType.ENEMY),
      new DiceSide([new Effect(1, [EffectKeyword.STUN, EffectKeyword.ON_NEXT_TURN]), enrage], TargetType.ENEMY),
    ];
    return new Hero('../resources/hero/giant.png', 5, [], []);
  }

  static Rand(baseHealth: number, itemCount: number, itemLevel: number) {
    let items = [...Array(itemCount)].map(_ => Item.generateItem(itemLevel));
    return Hero.createFromItems(items, baseHealth);
  }

  static Dumb(baseHealth: number) {
    return Hero.createFromItems([], baseHealth);
  }

  static createFromItems(items: (Item | undefined)[], baseHealth: number) {
    return new Hero('../resources/hero/peasant.png', baseHealth, items, []);
  }

  private get stats(): Stat[] {
    return this.items
        .flatMap(item => item?.stats || [])
        .concat(this.mapStats);
  }

  get diceSides(): DiceSide[] {
    return this.items
        .flatMap(item => item?.diceSides || [])
        .concat(Array(6).fill(TitledDiceSide.Blank.diceSide))
        .slice(0, 6)
        .map(diceSide =>
            new DiceSide(diceSide.effects.map(effect => {
              let [add, multiply] = this.getStat(StatTarget.SELF_OUTGOING, effect.keywords);
              return effect.scale(add, multiply);
            }), diceSide.targetType));
  }

  get rolled(): DiceSide {
    return this.diceSides[this.rolledI];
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

  get isDead() {
    return this.getEffectSum(EffectKeyword.HEALTH) <= 0;
  }

  reset() {
    this.effects = new EffectList();
    this.pendingEffects = new EffectList();
    this.rolledI = 0;
    this.target = new Target();

    this.addPendingDiceEffects(new Effect(this.baseHealth, [EffectKeyword.MAX_HEALTH]));
    this.addPendingDiceEffects(new Effect(this.getEffectSum(EffectKeyword.MAX_HEALTH), [EffectKeyword.HEALTH]));
    this.effects = this.combinedEffects;
    this.clearPendingDiceEffects();

    this.heroUi.clearListeners();
  }

  roll() {
    this.rolledI = randInt(6);
  }

  targetRandom(teams: Team[], selfTeam: number, selfHero: number, cleave: boolean) {
    switch (this.rolled.targetType) {
      case TargetType.NONE:
        this.target = new Target(this.rolled.targetType, 0, 0);
        break;
      case TargetType.SELF:
        this.target = new Target(this.rolled.targetType, selfTeam, selfHero);
        break;
      case TargetType.ALLY:
      case TargetType.ENEMY:
        let targetTeam = this.rolled.targetType === TargetType.ALLY ? selfTeam : 1 - selfTeam;
        let targetHeroLives = teams[targetTeam].heroes
            .map((hero, i, a) => {
              if (hero.isDead)
                return [0, i];
              if (!a[i - 1] || a[i - 1].isDead || !a[i + 1] || a[i + 1].isDead)
                return [1, i];
              return [2, i];
            }); // 0 = dead, 1 = alive but edge, 2 = alive
        targetHeroLives = cleave && targetHeroLives.filter(([life]) => life === 2).length ?
            targetHeroLives.filter(([life]) => life === 2) :
            targetHeroLives.filter(([life]) => life !== 0);
        let targetHero = randPick(targetHeroLives)?.[1] || 0;
        this.target = new Target(this.rolled.targetType, targetTeam, targetHero);
        break;
    }
  }

  onTurnStart() {
    this.target = new Target();
  }

  clearPendingDiceEffects() {
    this.pendingEffects.effects = [];
  }

  addPendingDiceEffects(effect: Effect) {
    let [add, multiply] = this.getStat(StatTarget.SELF_INCOMING, effect.keywords);
    effect = effect.scale(add, multiply);
    this.pendingEffects.push(effect);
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

    this.effects.push(new Effect(proposal.newHealth, [EffectKeyword.HEALTH]));
  }

  private getEffectSum(effectKeyword: EffectKeyword) {
    return this.combinedEffects.containsEvery([effectKeyword]).sum();
  }

  private removeEffect(effectKeyword: EffectKeyword) {
    this.effects = this.effects.excludesEvery([effectKeyword]);
  }

  private getStat(target: StatTarget, effectKeywords: EffectKeyword[]): [number, number] {
    let applicableStats = this.stats
        .filter(stat => stat.target === target)
        .filter(stat => effectKeywords.includes(stat.effectKeyword));
    let add = applicableStats.reduce((add, stat) => add + stat.add, 0);
    let multiply = applicableStats.reduce((multiply, stat) => multiply + stat.multiply, 1);
    return [add, multiply];
  }

  updateUi() {
    if (this.isDead)
      this.heroUi.setPortrait('../resources/skull.png');
    else if (this.getEffectSum(EffectKeyword.STUN) > 0)
      this.heroUi.setPortrait('../resources/dice/stun.png');
    else
      this.heroUi.setPortrait(this.portraitTexturePath);

    let proposal = this.peekPendingDiceEffects();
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

    this.heroUi.setSmallDiceSides(this.diceSides.map(DiceSideUiData.createFromDiceSide));
    this.heroUi.setBigDiceSide(DiceSideUiData.createFromDiceSide(this.rolled));

    this.heroUi.setItems(this.items.map(HoverImageUiData.createFromItem));
    this.heroUi.setMapStats(HoverImageUiData.createFromItem(this.mapStats));
  }
}

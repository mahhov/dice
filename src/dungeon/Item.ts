import {Pickable, Picked} from '../util/RandomPicker.js';
import {randInt} from '../util/util.js';
import {DiceSide} from './DiceSide.js';
import {Effect, EffectKeyword} from './Effect.js';
import {Stat, StatTarget} from './Stat.js';
import {TargetType} from './Target.js';

export class TitledDiceSide {
  static Blank = new TitledDiceSide('Blank', 'X', 'Blank',
      new DiceSide([], TargetType.NONE));
  static Sword = new TitledDiceSide('Sword', '🗡️', 'Do N damage',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.ENEMY));
  static Bow = new TitledDiceSide('Bow', '🏹', 'Do N ranged damage',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.ENEMY));
  static Spear = new TitledDiceSide('Spear', '☄️', 'Do N damage, ignore shields',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.PIERCE])], TargetType.ENEMY));
  static Dagger = new TitledDiceSide('Dagger', '☠️', 'Inflict N poison',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.POISON])], TargetType.ENEMY));
  static Axe = new TitledDiceSide('Axe', '🗡️🔱', 'Do N damage, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE])], TargetType.ENEMY));
  static Rapier = new TitledDiceSide('Rapier', '❤️🗡️', 'Do N damage, heal self',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_SELF])], TargetType.ENEMY));
  static Broadsword = new TitledDiceSide('Broadsword', '🛡️🗡️', 'Do N damage, shield self',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.ENEMY));
  static Potion = new TitledDiceSide('Potion', '❤️', 'Heal ally for N',
      new DiceSide([new Effect(1, [EffectKeyword.HEAL])], TargetType.ALLY));
  static SplashPotion = new TitledDiceSide('Splash Potion', '❤️🔱', 'Heal ally for N, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_CLEAVE])], TargetType.ALLY));
  static Shield = new TitledDiceSide('Shield', '🛡️', 'Shield ally for N',
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD])], TargetType.ALLY));
  static LargeShield = new TitledDiceSide('Large shield', '🛡️🔱', 'Shield ally for N, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_CLEAVE])], TargetType.ALLY));
  static Staff = new TitledDiceSide('Staff', '🌀', 'Stun',
      new DiceSide([new Effect(1, [EffectKeyword.STUN])], TargetType.ENEMY));
  static LongStaff = new TitledDiceSide('Long Staff', '🌀🔱', 'Stun, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.STUN, EffectKeyword.TARGET_CLEAVE])], TargetType.ENEMY));

  readonly name: string;
  readonly icon: string;
  readonly text: string;
  readonly diceSide: DiceSide;

  constructor(name: string, icon: string, text: string, diceSide: DiceSide) {
    this.name = name;
    this.icon = icon;
    this.text = text;
    this.diceSide = diceSide;
  }

  static get pickables(): Pickable<TitledDiceSide>[] {
    return [
      new Pickable(TitledDiceSide.Blank, 1, 1, 1),
      new Pickable(TitledDiceSide.Sword, 1, 8, 1, 5),
      new Pickable(TitledDiceSide.Bow, 1, 6, 2),
      new Pickable(TitledDiceSide.Spear, 1, 6, 2),
      new Pickable(TitledDiceSide.Dagger, 1, 3, 3),
      new Pickable(TitledDiceSide.Axe, 1, 4, 2),
      new Pickable(TitledDiceSide.Rapier, 1, 8, 3),
      new Pickable(TitledDiceSide.Broadsword, 1, 8, 3),
      new Pickable(TitledDiceSide.Potion, 1, 6, 2),
      new Pickable(TitledDiceSide.SplashPotion, 1, 3, 3),
      new Pickable(TitledDiceSide.Shield, 1, 6, 2),
      new Pickable(TitledDiceSide.LargeShield, 1, 3, 3),
      new Pickable(TitledDiceSide.Staff, 1, 1, 3),
      new Pickable(TitledDiceSide.LongStaff, 1, 1, 10),
    ];
  }
}

export class TitledStat {
  readonly text: string;
  readonly stat: Stat;

  constructor(text: string, stat: Stat) {
    this.text = text;
    this.stat = stat;
  }

  static get pickables(): Pickable<TitledStat> [] {
    return [
      new Pickable(
          new TitledStat('+N to all attacks',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
          1, 5, 1),
      new Pickable(
          new TitledStat('xN to all attacks',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 0, 1)),
          2, 3, 3),
      new Pickable(
          new TitledStat('+N max health',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.MAX_HEALTH, 1, 0)),
          1, 10, 2, 5),
      new Pickable(
          new TitledStat('xN to all poisons',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.POISON, 0, 1)),
          2, 2, 3),
      new Pickable(
          new TitledStat('+N to all heals',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.HEAL, 1, 0)),
          1, 5, 1),
      new Pickable(
          new TitledStat('xN to all heals',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.HEAL, 0, 1)),
          2, 3, 3),
      new Pickable(
          new TitledStat('+N to all shields',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.SHIELD, 1, 0)),
          1, 5, 1),
      new Pickable(
          new TitledStat('xN to all shields',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.SHIELD, 0, 1)),
          2, 3, 3),

      new Pickable(
          new TitledStat('-N to all incoming attacks',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.DAMAGE, -1, 0)),
          1, 5, 2),
      new Pickable(
          new TitledStat('+N to all incoming heals',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.HEAL, 1, 0)),
          1, 5, 2),
      new Pickable(
          new TitledStat('xN to all incoming heals',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.HEAL, 0, 1)),
          2, 3, 6),
      new Pickable(
          new TitledStat('+N to all incoming shields',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.SHIELD, 1, 0)),
          1, 5, 2),
      new Pickable(
          new TitledStat('xN to all incoming shields',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.SHIELD, 0, 1)),
          2, 3, 6),

      // todo

      // new Pickable(
      //     new TitledStat('+N to all ally attacks',
      //         new Stat(StatTarget.ALLY_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 3, 3),
      // new Pickable(
      //     new TitledStat('xN to all ally attacks',
      //         new Stat(StatTarget.ALLY_OUTGOING, EffectKeyword.DAMAGE, 0, 1)),
      //     2, 2, 6),
      // new Pickable(
      //     new TitledStat('+N max health to all allies',
      //         new Stat(StatTarget.ALLY_INCOMING, EffectKeyword.MAX_HEALTH, 1, 0)),
      //     1, 5, 6),
      // new Pickable(
      //     new TitledStat('+N poison to all ally attacks',
      //         new Stat(StatTarget.ALLY_OUTGOING, EffectKeyword.POISON, 1, 0)),
      //     1, 3, 1),

      // new Pickable(
      //     new TitledStat('Attacks bypass shields; attacks also hurt self',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new TitledStat('Attacks heal self; x0 other sources of healing',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new TitledStat('x2 max health; x0 damage',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new TitledStat('x4 to all attacks, heals, and shields; can only equip 1 ability',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new TitledStat('All attacks cleave; 1 self damage per turn',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
    ];
  }
}

export class Item {
  readonly level: number;
  readonly pickedTitledDiceSides: Picked<TitledDiceSide>[];
  readonly pickedTitledStats: Picked<TitledStat>[];

  constructor(level: number, pickedTitledDiceSides: Picked<TitledDiceSide>[], pickedTitledStats: Picked<TitledStat>[]) {
    this.level = level;
    this.pickedTitledDiceSides = pickedTitledDiceSides;
    this.pickedTitledStats = pickedTitledStats;
  }

  static generateItem(level: number) {
    level = randInt(Math.max(level / 2, 1), 1);
    let pickedTitledDiceSides = Pickable.pick(TitledDiceSide.pickables, level);
    let pickedTitledStats = Pickable.pick(TitledStat.pickables, level);
    return new Item(level * 2, pickedTitledDiceSides, pickedTitledStats);
  }

  get name(): string {
    return this.pickedTitledDiceSides[0]?.core.name || '';
  }

  get icon(): string {
    return this.pickedTitledDiceSides[0]?.core.icon || '';
  }

  get diceSides(): DiceSide[] {
    return this.pickedTitledDiceSides.map(pickedTitledDiceSide => pickedTitledDiceSide.core.diceSide.scale(pickedTitledDiceSide.value));
  }

  get stats(): Stat[] {
    return this.pickedTitledStats.map(pickedTitledStats => pickedTitledStats.core.stat.scale(pickedTitledStats.value));
  }
}

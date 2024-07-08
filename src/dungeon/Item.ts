import {Pickable, Picked} from '../util/RandomPicker.js';
import {randInt} from '../util/util.js';
import {DiceSide} from './DiceSide.js';
import {Effect, EffectKeyword} from './Effect.js';
import {Stat, StatTarget} from './Stat.js';
import {TargetType} from './Target.js';

export class ItemDiceSide {
  static Blank = new ItemDiceSide('Blank', 'X', 'Blank',
      new DiceSide([], TargetType.NONE));
  static Sword = new ItemDiceSide('Sword', '🗡️', 'Do N damage',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM));
  static Bow = new ItemDiceSide('Bow', '🏹', 'Do N ranged damage',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM));
  static Spear = new ItemDiceSide('Spear', '☄️', 'Do N damage, ignore shields',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.PIERCE])], TargetType.OTHER_TEAM));
  static Dagger = new ItemDiceSide('Dagger', '☠️', 'Inflict N poison',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.POISON])], TargetType.OTHER_TEAM));
  static Axe = new ItemDiceSide('Axe', '🗡️🔱', 'Do N damage, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE])], TargetType.OTHER_TEAM));
  static Rapier = new ItemDiceSide('Rapier', '❤️🗡️', 'Do N damage, heal self',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM));
  static Broadsword = new ItemDiceSide('Broadsword', '🛡️🗡️', 'Do N damage, shield self',
      new DiceSide([new Effect(1, [EffectKeyword.DAMAGE]), new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM));
  static Potion = new ItemDiceSide('Potion', '❤️', 'Heal ally for N',
      new DiceSide([new Effect(1, [EffectKeyword.HEAL])], TargetType.SAME_TEAM));
  static SplashPotion = new ItemDiceSide('Splash Potion', '❤️🔱', 'Heal ally for N, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.HEAL, EffectKeyword.TARGET_CLEAVE])], TargetType.SAME_TEAM));
  static Shield = new ItemDiceSide('Shield', '🛡️', 'Shield ally for N',
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD])], TargetType.SAME_TEAM));
  static LargeShield = new ItemDiceSide('Large shield', '🛡️🔱', 'Shield ally for N, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.SHIELD, EffectKeyword.TARGET_CLEAVE])], TargetType.SAME_TEAM));
  static Staff = new ItemDiceSide('Staff', '🌀', 'Stun',
      new DiceSide([new Effect(1, [EffectKeyword.STUN])], TargetType.OTHER_TEAM));
  static LongStaff = new ItemDiceSide('Long Staff', '🌀🔱', 'Stun, cleave',
      new DiceSide([new Effect(1, [EffectKeyword.STUN, EffectKeyword.TARGET_CLEAVE])], TargetType.OTHER_TEAM));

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

  static get pickables(): Pickable<ItemDiceSide>[] {
    return [
      new Pickable(ItemDiceSide.Blank, 1, 1, 1),
      new Pickable(ItemDiceSide.Sword, 1, 8, 1),
      new Pickable(ItemDiceSide.Bow, 1, 6, 2),
      new Pickable(ItemDiceSide.Spear, 1, 6, 2),
      new Pickable(ItemDiceSide.Dagger, 1, 3, 3),
      new Pickable(ItemDiceSide.Axe, 1, 4, 2),
      new Pickable(ItemDiceSide.Rapier, 1, 8, 3),
      new Pickable(ItemDiceSide.Broadsword, 1, 8, 3),
      new Pickable(ItemDiceSide.Potion, 1, 6, 1),
      new Pickable(ItemDiceSide.SplashPotion, 1, 3, 2),
      new Pickable(ItemDiceSide.Shield, 1, 6, 1),
      new Pickable(ItemDiceSide.LargeShield, 1, 3, 2),
      new Pickable(ItemDiceSide.Staff, 1, 1, 3),
      new Pickable(ItemDiceSide.LongStaff, 1, 1, 10),
    ];
  }
}

export class ItemStat {
  readonly text: string;
  readonly stat: Stat;

  constructor(text: string, stat: Stat) {
    this.text = text;
    this.stat = stat;
  }

  static get pickables(): Pickable<ItemStat> [] {
    return [
      new Pickable(
          new ItemStat('+N to all attacks',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
          1, 5, 1),
      new Pickable(
          new ItemStat('xN to all attacks',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 0, 1)),
          2, 3, 3),
      new Pickable(
          new ItemStat('+N max health',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.MAX_HEALTH, 1, 0)),
          1, 10, 2),
      new Pickable(
          new ItemStat('xN to all poisons',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.POISON, 0, 1)),
          2, 2, 3),
      new Pickable(
          new ItemStat('+N to all heals',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.HEAL, 1, 0)),
          1, 5, 1),
      new Pickable(
          new ItemStat('xN to all heals',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.HEAL, 0, 1)),
          2, 3, 3),
      new Pickable(
          new ItemStat('+N to all shields',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.SHIELD, 1, 0)),
          1, 5, 1),
      new Pickable(
          new ItemStat('xN to all shields',
              new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.SHIELD, 0, 1)),
          2, 3, 3),

      new Pickable(
          new ItemStat('-N to all incoming attacks',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.DAMAGE, -1, 0)),
          1, 5, 2),
      new Pickable(
          new ItemStat('/N to all incoming attacks',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.DAMAGE, 0, -1)),
          2, 3, 6),
      new Pickable(
          new ItemStat('+N to all incoming heals',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.HEAL, 1, 0)),
          1, 5, 2),
      new Pickable(
          new ItemStat('xN to all incoming heals',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.HEAL, 0, 1)),
          2, 3, 6),
      new Pickable(
          new ItemStat('+N to all incoming shields',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.SHIELD, 1, 0)),
          1, 5, 2),
      new Pickable(
          new ItemStat('xN to all incoming shields',
              new Stat(StatTarget.SELF_INCOMING, EffectKeyword.SHIELD, 0, 1)),
          2, 3, 6),

      new Pickable(
          new ItemStat('+N to all ally attacks',
              new Stat(StatTarget.ALLY_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
          1, 3, 3),
      new Pickable(
          new ItemStat('xN to all ally attacks',
              new Stat(StatTarget.ALLY_OUTGOING, EffectKeyword.DAMAGE, 0, 1)),
          2, 2, 6),
      new Pickable(
          new ItemStat('+N max health to all allies',
              new Stat(StatTarget.ALLY_INCOMING, EffectKeyword.MAX_HEALTH, 1, 0)),
          1, 5, 6),
      new Pickable(
          new ItemStat('+N poison to all ally attacks',
              new Stat(StatTarget.ALLY_OUTGOING, EffectKeyword.POISON, 1, 0)),
          1, 3, 1),

      // new Pickable(
      //     new ItemStat('Attacks bypass shields; attacks also hurt self',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new ItemStat('Attacks heal self; x0 other sources of healing',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new ItemStat('x2 max health; x0 damage',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new ItemStat('x4 to all attacks, heals, and shields; can only equip 1 ability',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
      // new Pickable(
      //     new ItemStat('All attacks cleave; 1 self damage per turn',
      //         new Stat(StatTarget.SELF_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      //     1, 1, 20),
    ];
  }
}

export class Item {
  readonly level: number;
  private readonly pickedItemDiceSides: Picked<ItemDiceSide>[];
  private readonly pickedItemStats: Picked<ItemStat>[];

  constructor(level: number, pickedItemDiceSides: Picked<ItemDiceSide>[], pickedItemStats: Picked<ItemStat>[]) {
    this.level = level;
    this.pickedItemDiceSides = pickedItemDiceSides;
    this.pickedItemStats = pickedItemStats;
  }

  get name(): string {
    return this.pickedItemDiceSides[0]?.core.name || '';
  }

  get icon(): string {
    return this.pickedItemDiceSides[0]?.core.icon || '';
  }

  get diceSides(): DiceSide[] {
    return this.pickedItemDiceSides.map(pickedItemDiceSide => pickedItemDiceSide.core.diceSide.scale(pickedItemDiceSide.value));
  }

  get stats(): Stat[] {
    return this.pickedItemStats.map(pickedItemStats => pickedItemStats.core.stat.scale(pickedItemStats.value));
  }

  get hoverText(): string[] {
    return [
      `${this.name} ${this.icon}, level ${this.level}`,
      '',
      ...this.pickedItemDiceSides.map(picked => Item.textWithValue(picked.core.text, picked.value)),
      '',
      ...this.pickedItemStats.map(picked => Item.textWithValue(picked.core.text, picked.value)),
    ];
  }

  static textWithValue(text: string, value: number) {
    return text.replace(/N/, String(value));
  }

  static generateItem(level: number) {
    level = randInt(Math.max(level / 2, 1), 1);
    let pickedItemDiceSides = Pickable.pick(ItemDiceSide.pickables, level);
    let pickedItemStats = Pickable.pick(ItemStat.pickables, level);
    return new Item(level * 2, pickedItemDiceSides, pickedItemStats);
  }
}

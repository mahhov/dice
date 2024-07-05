import {Pickable, Picked} from '../util/RandomPicker.js';
import {randInt} from '../util/util.js';
import {DiceSide} from './DiceSide.js';
import {Effect, EffectKeyword} from './Effect.js';
import {TargetType} from './Target.js';

class ItemAbility {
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

  static get pickables(): Pickable<ItemAbility>[] {
    return [
      new Pickable(
          new ItemAbility('Sword', '🗡️', 'Do N damage',
              new DiceSide([new Effect(0, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM)),
          1, 8, 1),
      new Pickable(
          new ItemAbility('Bow', '🏹', 'Do N ranged damage',
              new DiceSide([new Effect(0, [EffectKeyword.DAMAGE])], TargetType.OTHER_TEAM)),
          1, 6, 2),
      new Pickable(
          new ItemAbility('Spear', '☄️', 'Do N damage, ignore shields',
              new DiceSide([new Effect(0, [EffectKeyword.DAMAGE, EffectKeyword.PIERCE])], TargetType.OTHER_TEAM)),
          1, 6, 2),
      new Pickable(
          new ItemAbility('Dagger', '☠️', 'Inflict N poison',
              new DiceSide([new Effect(0, [EffectKeyword.DAMAGE, EffectKeyword.POISON])], TargetType.OTHER_TEAM)),
          1, 3, 3),
      new Pickable(
          new ItemAbility('Axe', '🗡️🔱', 'Do N damage, cleave',
              new DiceSide([new Effect(0, [EffectKeyword.DAMAGE, EffectKeyword.TARGET_CLEAVE])], TargetType.OTHER_TEAM)),
          1, 4, 2),
      new Pickable(
          new ItemAbility('Rapier', '❤️🗡️', 'Do N damage, heal self',
              new DiceSide([new Effect(0, [EffectKeyword.DAMAGE]), new Effect(0, [EffectKeyword.HEAL, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM)),
          1, 8, 3),
      new Pickable(
          new ItemAbility('Broadsword', '🛡️🗡️', 'Do N damage, shield self',
              new DiceSide([new Effect(0, [EffectKeyword.DAMAGE]), new Effect(0, [EffectKeyword.SHIELD, EffectKeyword.TARGET_SELF])], TargetType.OTHER_TEAM)),
          1, 8, 3),
      new Pickable(
          new ItemAbility('Potion', '❤️', 'Heal ally for N',
              new DiceSide([new Effect(0, [EffectKeyword.HEAL])], TargetType.SAME_TEAM)),
          1, 6, 1),
      new Pickable(
          new ItemAbility('Splash Potion', '❤️🔱', 'Heal ally for N, cleave',
              new DiceSide([new Effect(0, [EffectKeyword.HEAL, EffectKeyword.TARGET_CLEAVE])], TargetType.SAME_TEAM)),
          1, 3, 2),
      new Pickable(
          new ItemAbility('Shield', '🛡️', 'Shield ally for N',
              new DiceSide([new Effect(0, [EffectKeyword.SHIELD])], TargetType.SAME_TEAM)),
          1, 6, 1),
      new Pickable(
          new ItemAbility('Large shield', '🛡️🔱', 'Shield ally for N, cleave',
              new DiceSide([new Effect(0, [EffectKeyword.SHIELD, EffectKeyword.TARGET_CLEAVE])], TargetType.SAME_TEAM)),
          1, 3, 2),
      new Pickable(
          new ItemAbility('Staff', '🌀', 'Stun',
              new DiceSide([new Effect(0, [EffectKeyword.STUN])], TargetType.OTHER_TEAM)),
          1, 1, 3),
      new Pickable(
          new ItemAbility('Long Staff', '🌀🔱', 'Stun, cleave',
              new DiceSide([new Effect(0, [EffectKeyword.STUN, EffectKeyword.TARGET_CLEAVE])], TargetType.OTHER_TEAM)),
          1, 1, 10),
    ];
  }
}

class ItemStat {
  readonly text: string;

  constructor(text: string) {
    this.text = text;
  }

  static get pickables(): Pickable<ItemStat> [] {
    return [
      new Pickable(new ItemStat('+N to all attacks'), 1, 5, 1),
      new Pickable(new ItemStat('xN to all attacks'), 2, 3, 3),
      new Pickable(new ItemStat('+N max health'), 1, 10, 2),
      new Pickable(new ItemStat('xN to all poisons'), 2, 2, 3),
      new Pickable(new ItemStat('+N to all heals'), 1, 5, 1),
      new Pickable(new ItemStat('xN to all heals'), 2, 3, 3),
      new Pickable(new ItemStat('+N to all shields'), 1, 5, 1),
      new Pickable(new ItemStat('xN to all shields'), 2, 3, 3),

      new Pickable(new ItemStat('-N to all incoming attacks'), 1, 5, 2),
      new Pickable(new ItemStat('/N to all incoming attacks'), 2, 3, 6),
      new Pickable(new ItemStat('+N to all incoming heals'), 1, 5, 2),
      new Pickable(new ItemStat('xN to all incoming heals'), 2, 3, 6),
      new Pickable(new ItemStat('+N to all incoming shields'), 1, 5, 2),
      new Pickable(new ItemStat('xN to all incoming shields'), 2, 3, 6),

      new Pickable(new ItemStat('+N to all ally attacks'), 1, 3, 3),
      new Pickable(new ItemStat('xN to all ally attacks'), 2, 2, 6),
      new Pickable(new ItemStat('+N max health to all allies'), 1, 5, 6),
      new Pickable(new ItemStat('+N poison to all attacks'), 1, 3, 1),

      new Pickable(new ItemStat('Attacks bypass shields; attacks also hurt self'), 1, 1, 20),
      new Pickable(new ItemStat('Attacks heal self; x0 other sources of healing'), 1, 1, 20),
      new Pickable(new ItemStat('x2 max health; x0 damage'), 1, 1, 20),
      new Pickable(new ItemStat('x4 to all attacks, heals, and shields; can only equip 1 ability'), 1, 1, 20),
      new Pickable(new ItemStat('All attacks cleave; 1 self damage per turn'), 1, 1, 20),
    ];
  }
}

export class Item {
  readonly level: number;
  readonly abilities: Picked<ItemAbility>[];
  readonly stats: Picked<ItemStat>[];

  constructor(level: number, abilities: Picked<ItemAbility>[], stats: Picked<ItemStat>[]) {
    this.level = level;
    this.abilities = abilities;
    this.stats = stats;
  }

  get name() {
    return this.abilities[0]?.core.name || '';
  }

  get icon() {
    return this.abilities[0]?.core.icon || '';
  }

  static textWithValue(text: string, value: number) {
    return text.replace(/N/, String(value));
  }

  static generateItem(level: number) {
    level = randInt(Math.max(level / 2, 1), 1);
    let abilities = Pickable.pick(ItemAbility.pickables, level);
    let stats = Pickable.pick(ItemStat.pickables, level);
    return new Item(level * 2, abilities, stats);
  }
}

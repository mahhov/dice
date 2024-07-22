import {EffectKeyword} from '../dungeon/Effect.js';
import {ItemStat} from '../dungeon/Item.js';
import {Stat, StatTarget} from '../dungeon/Stat.js';
import {Pickable, Picked} from '../util/RandomPicker.js';

const MapRoomItemStatPickables: Pickable<ItemStat>[] = [
  new Pickable(
      new ItemStat('+N to all enemy attacks',
          new Stat(StatTarget.ENEMY_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      1, 3, 1),
  new Pickable(
      new ItemStat('+N to all enemy max health',
          new Stat(StatTarget.ENEMY_INCOMING, EffectKeyword.MAX_HEALTH, 1, 0)),
      1, 5, 2, 5),
  new Pickable(
      new ItemStat('-N to all ally max health',
          new Stat(StatTarget.ALLY_INCOMING, EffectKeyword.MAX_HEALTH, -1, 0)),
      1, 5, 2, 5),
];

export class MapRoom {
  pickedItemStats: Picked<ItemStat>[][] = [];

  // get itemStats(): Item[] {
  //   return this.options_;
  // }

  get isComplete() {
    return this.pickedItemStats.length === 1;
  }

  get isPrepared() {
    return this.pickedItemStats.length === 3;
  }

  get isLocked() {
    return this.pickedItemStats.length === 0;
  }

  // pick(index: number) {
  //   this.options_ = [this.options_[index]];
  // }

  prepare(level: number) {
    this.pickedItemStats = [...Array(3)].map(() => Pickable.pick(MapRoomItemStatPickables, level));
  }
}

export class DungeonMap {
  static readonly size = 5;
  readonly rooms: MapRoom[];

  constructor() {
    this.rooms = [...Array(DungeonMap.size)].map(() => new MapRoom());
    this.rooms[0].prepare(10);
  }
}

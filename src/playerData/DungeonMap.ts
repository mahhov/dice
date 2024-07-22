import {EffectKeyword} from '../dungeon/Effect.js';
import {TitledStat} from '../dungeon/Item.js';
import {Stat, StatTarget} from '../dungeon/Stat.js';
import {Pickable, Picked} from '../util/RandomPicker.js';

const MapRoomTitledStatPickables: Pickable<TitledStat>[] = [
  new Pickable(
      new TitledStat('+N to all enemy attacks',
          new Stat(StatTarget.ENEMY_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      1, 3, 1),
  new Pickable(
      new TitledStat('+N to all enemy max health',
          new Stat(StatTarget.ENEMY_INCOMING, EffectKeyword.MAX_HEALTH, 1, 0)),
      1, 5, 2, 5),
  new Pickable(
      new TitledStat('-N to all ally max health',
          new Stat(StatTarget.ALLY_INCOMING, EffectKeyword.MAX_HEALTH, -1, 0)),
      1, 5, 2, 5),
];

export class MapRoom {
  pickedTitledStats: Picked<TitledStat>[][] = [];

  get isComplete() {
    return this.pickedTitledStats.length === 1;
  }

  get isPrepared() {
    return this.pickedTitledStats.length === 3;
  }

  prepare(level: number) {
    this.pickedTitledStats = [...Array(3)].map(() => Pickable.pick(MapRoomTitledStatPickables, level));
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

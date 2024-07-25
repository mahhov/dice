import {EffectKeyword} from '../dungeon/Effect.js';
import {TitledStat} from '../dungeon/Item.js';
import {Stat, StatTarget} from '../dungeon/Stat.js';
import {Pickable, Picked} from '../util/RandomPicker.js';

const MapRoomTitledStatPickables: Pickable<TitledStat>[] = [
  new Pickable(
      new TitledStat('+N to all enemy attacks',
          new Stat(StatTarget.ENEMY_OUTGOING, EffectKeyword.DAMAGE, 1, 0)),
      1, 3, 1),
  // todo
  // new Pickable(
  //     new TitledStat('+N to all enemy max health',
  //         new Stat(StatTarget.ENEMY_INCOMING, EffectKeyword.MAX_HEALTH, 1, 0)),
  //     1, 5, 2, 5),
  // new Pickable(
  //     new TitledStat('-N to all ally max health',
  //         new Stat(StatTarget.ALLY_INCOMING, EffectKeyword.MAX_HEALTH, -1, 0)),
  //     1, 5, 2, 5),
  // new Pickable(
  //     new TitledStat('Enemies respawn once after death',
  //         new Stat(StatTarget.ALLY_INCOMING, EffectKeyword.MAX_HEALTH, -1, 0)),
  //     1, 5, 2, 5),
  // new Pickable(
  //     new TitledStat('Enemies reflect N damage on hit',
  //         new Stat(StatTarget.ALLY_INCOMING, EffectKeyword.MAX_HEALTH, -1, 0)),
  //     1, 5, 2, 5),
];

enum MapRoomState {
  COMPLETED,
  OPEN,
  LOCKED,
}

export class MapRoomOption {
  readonly pickedTitledStats: Picked<TitledStat>[] = [];

  constructor(pickedTitledStats: Picked<TitledStat>[]) {
    this.pickedTitledStats = pickedTitledStats;
  }
}

export class MapRoom {
  private state: MapRoomState = MapRoomState.LOCKED;
  options: MapRoomOption[] = [];

  get isComplete() {
    return this.state === MapRoomState.COMPLETED;
  }

  get isOpen() {
    return this.state === MapRoomState.OPEN;
  }

  open(level: number) {
    this.state = MapRoomState.OPEN;
    this.options = [...Array(3)].map(() => new MapRoomOption(Pickable.pick(MapRoomTitledStatPickables, level)));
  }

  pick(index: number) {
    this.options = [this.options[index]];
  }

  complete() {
    this.state = MapRoomState.COMPLETED;
  }
}

export class DungeonMap {
  static readonly numRooms = 5;
  static readonly numOptions = 3;
  rooms!: MapRoom[];

  constructor() {
    this.reset();
    this.rooms[0].pick(0);
    this.rooms[0].complete();
    this.rooms[1].open(10);
    this.rooms[1].pick(0);
    this.rooms[1].complete();
    this.rooms[2].open(10);
  }

  get openRoomI(): number {
    return this.rooms.findIndex(room => room.isOpen);
  }

  get openRoom(): MapRoom {
    return this.rooms[this.openRoomI];
  }

  get allStats(): Stat[] {
    return this.rooms
        .filter(room => room.isComplete || room.isOpen)
        .map(room => room.options[0].pickedTitledStats)
        .flat()
        .map(pickedTitledStat => pickedTitledStat.core.stat.scale(pickedTitledStat.value));
  }

  reset() {
    this.rooms = [...Array(DungeonMap.numRooms)].map(() => new MapRoom());
    this.rooms[0].open(10);
  }
}

// todo increment rooms when leaving dungeon. reset options, when abandoning/losing. open next room when winning. get reward when winning last room

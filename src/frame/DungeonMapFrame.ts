import {HoverImageUiData} from '../dungeon/ui/InteractiveImageUi.js';
import {PlayerData} from '../playerData/PlayerData.js';
import {Ui} from '../ui/Ui.js';
import {Frame} from './Frame.js';
import {DungeonMapFrameUi} from './ui/DungeonMapFrameUi.js';

export class DungeonMapFrame extends Frame {
  private readonly playerData: PlayerData;
  private dungeonMapFrameUi?: DungeonMapFrameUi;

  constructor(playerData: PlayerData) {
    super();
    this.playerData = playerData;
  }

  override get ui(): Ui {
    return this.dungeonMapFrameUi!;
  }

  override init(): void {
    let dungeonMap = this.playerData.dungeonMap;
    this.dungeonMapFrameUi = new DungeonMapFrameUi();
    this.dungeonMapFrameUi.addListener('back-character', () => this.emit('back-character'));
    this.dungeonMapFrameUi.addListener('start-dungeon', (mapRoomOptionI: number) => {
      dungeonMap.openRoom.pick(mapRoomOptionI);
      this.emit('start-dungeon');
    });
    this.dungeonMapFrameUi.addListener('reset-dungeon-map', () => {
      dungeonMap.reset();
      this.updateUi();
    });
    this.updateUi();
  }

  private updateUi() {
    let dungeonMap = this.playerData.dungeonMap;
    this.dungeonMapFrameUi!.setDungeonRooms(dungeonMap.rooms
        .map((mapRoom, i) => HoverImageUiData.createFromMapRoom(dungeonMap.rooms.slice(0, i), mapRoom)));
    this.dungeonMapFrameUi!.setOpenRoomOptions(dungeonMap.openRoomI, dungeonMap.openRoom.options
        .map(mapRoomOption => HoverImageUiData.createFromMapRoomOption(dungeonMap.rooms.slice(0, dungeonMap.openRoomI), mapRoomOption)));
  }
}

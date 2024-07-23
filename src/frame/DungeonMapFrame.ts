import {HoverImageUiData} from '../dungeon/ui/HoverImageUi.js';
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
    this.dungeonMapFrameUi = new DungeonMapFrameUi();
    this.dungeonMapFrameUi.addListener('back-character', () => this.emit('back-character'));
    this.dungeonMapFrameUi.addListener('reset-dungeon-map', () => {
      this.playerData.dungeonMap.reset();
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

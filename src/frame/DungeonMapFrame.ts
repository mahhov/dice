import {ItemUiData} from '../dungeon/ui/ItemUi.js';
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

    this.dungeonMapFrameUi.setCompletedDungeons(this.playerData.dungeonMap.rooms.map(ItemUiData.createFromMapRoom));
  }
}

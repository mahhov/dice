import {Item} from '../dungeon/Item.js';
import {Ui} from '../ui/Ui.js';
import {Frame} from './Frame.js';
import {PlayerData} from '../playerData/PlayerData.js';
import {DungeonSelectFrameUi} from './ui/DungeonSelectFrameUi.js';

export class DungeonSelectFrame extends Frame {
  private readonly playerData: PlayerData;
  private dungeonSelectFrameUi?: DungeonSelectFrameUi;

  constructor(playerData: PlayerData) {
    super();
    this.playerData = playerData;
  }

  override get ui(): Ui {
    return this.dungeonSelectFrameUi!;
  }

  override init(): void {
    this.dungeonSelectFrameUi = new DungeonSelectFrameUi();
    this.dungeonSelectFrameUi.addListener('back-character', () => this.emit('back-character'));

    for (let i = 0; i < 5; i++)
      this.dungeonSelectFrameUi.setDungeonStatus(i, Item.generateItem(1));
  }
}

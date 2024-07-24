import {Dungeon} from '../dungeon/Dungeon.js';
import {PlayerData} from '../playerData/PlayerData.js';
import {Frame} from './Frame.js';

export class GameFrame extends Frame {
  private readonly playerData: PlayerData;
  private dungeon?: Dungeon;

  constructor(playerData: PlayerData) {
    super();
    this.playerData = playerData;
  }

  override get ui() {
    return this.dungeon!.dungeonUi;
  }

  override init() {
    this.dungeon = new Dungeon(this.playerData.createDungeonTeams());
    this.dungeon.addListener('leave-dungeon', (victory: boolean) => {
      if (victory)
        this.playerData.reward();
      this.emit('leave-dungeon');
    });
  }
}

import {Dungeon} from '../dungeon/Dungeon.js';
import {Input} from '../input/Input.js';
import {Frame} from './Frame.js';
import {PlayerData} from './PlayerData.js';

export class GameFrame extends Frame {
  private readonly input: Input;
  private readonly playerData: PlayerData;
  private dungeon?: Dungeon;

  constructor(input: Input, playerData: PlayerData) {
    super();
    this.input = input;
    this.playerData = playerData;
  }

  override get ui() {
    return this.dungeon!.dungeonUi;
  }

  override init() {
    this.dungeon = new Dungeon(this.input, this.playerData);
    this.dungeon.addListener('leave-dungeon', () => this.emit('leave-dungeon'));
  }
}

import {Ui} from '../ui/Ui.js';
import {Frame} from './Frame.js';
import {PlayerData} from './PlayerData.js';
import {CharacterFrameUi} from './ui/CharacterFrameUi.js';

export class CharacterFrame extends Frame {
  private readonly playerData: PlayerData;
  private readonly characterFrameUi: CharacterFrameUi;

  constructor(playerData: PlayerData) {
    super();
    this.playerData = playerData;
    this.characterFrameUi = new CharacterFrameUi();
    this.characterFrameUi.addListener('start-dungeon', () => this.emit('start-dungeon'));
  }

  override get ui(): Ui {
    return this.characterFrameUi;
  }

  override init(): void {
  }
}

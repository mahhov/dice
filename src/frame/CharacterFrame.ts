import {ItemUiData} from '../dungeon/ui/ItemUi.js';
import {Ui} from '../ui/Ui.js';
import {Frame} from './Frame.js';
import {PlayerData} from './PlayerData.js';
import {CharacterFrameUi} from './ui/CharacterFrameUi.js';

export class CharacterFrame extends Frame {
  private readonly playerData: PlayerData;
  private characterFrameUi?: CharacterFrameUi;

  constructor(playerData: PlayerData) {
    super();
    this.playerData = playerData;
  }

  override get ui(): Ui {
    return this.characterFrameUi!;
  }

  override init(): void {
    this.characterFrameUi = new CharacterFrameUi();
    this.characterFrameUi.addListener('start-dungeon', () => this.emit('start-dungeon'));

    this.characterFrameUi.setTeamUi(this.playerData.createTeam().teamUi);
    this.characterFrameUi.setItems(this.playerData.items.map(ItemUiData.createFromItem));

    this.playerData.heroes.forEach(hero => hero.updateUi());
  }
}

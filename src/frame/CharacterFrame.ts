import {Team} from '../dungeon/Team.js';
import {ItemUiData} from '../dungeon/ui/ItemUi.js';
import {Ui} from '../ui/Ui.js';
import {Frame} from './Frame.js';
import {PlayerData} from './PlayerData.js';
import {CharacterFrameUi} from './ui/CharacterFrameUi.js';

export class CharacterFrame extends Frame {
  private readonly characterFrameUi: CharacterFrameUi = new CharacterFrameUi();

  constructor(playerData: PlayerData) {
    super();

    let team = new Team();
    playerData.heroes.forEach(hero => team.addHero(hero));

    this.characterFrameUi.addListener('start-dungeon', () => this.emit('start-dungeon'));
    this.characterFrameUi.setTeamUi(team.teamUi);
    this.characterFrameUi.setItems(playerData.items.map(ItemUiData.createFromItem));

    playerData.heroes.forEach(hero => hero.updateUi());
  }

  override get ui(): Ui {
    return this.characterFrameUi;
  }

  override init(): void {
  }
}

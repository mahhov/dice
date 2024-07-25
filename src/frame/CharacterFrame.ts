import {Team} from '../dungeon/Team.js';
import {HoverImageUiData} from '../dungeon/ui/InteractiveImageUi.js';
import {ItemPosition, PlayerData} from '../playerData/PlayerData.js';
import {Ui} from '../ui/Ui.js';
import {Frame} from './Frame.js';
import {CharacterFrameUi} from './ui/CharacterFrameUi.js';

export class CharacterFrame extends Frame {
  private readonly playerData: PlayerData;
  private team?: Team;
  private characterFrameUi?: CharacterFrameUi;

  constructor(playerData: PlayerData) {
    super();
    this.playerData = playerData;
  }

  override get ui(): Ui {
    return this.characterFrameUi!;
  }

  override init(): void {
    this.team = this.playerData.createPlayerTeam(false);

    this.characterFrameUi = new CharacterFrameUi();
    this.characterFrameUi.addListener('start-dungeon-map', () => this.emit('start-dungeon-map'));
    this.characterFrameUi.addListener('move-item', (position1: ItemPosition, position2: ItemPosition) => {
      this.playerData.swapItems(position1, position2);
      this.updateUi();
    });
    this.characterFrameUi!.setTeamUi(this.team.teamUi);
    this.updateUi();
  }

  private updateUi() {
    this.team!.updateUi();
    this.characterFrameUi!.setItems(this.playerData.inventory.map(HoverImageUiData.createFromItem));
  }
}

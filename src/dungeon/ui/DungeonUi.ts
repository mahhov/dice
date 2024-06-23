import {Button} from '../../ui/Button.js';
import {TextUi} from '../../ui/TextUi.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';
import {colors, margin, teamRectSize} from './constants.js';
import {TeamUi} from './TeamUi.js';

export class DungeonUi extends Ui {
  private readonly teamUis: TeamUi[] = [];
  private readonly stageText: TextUi;
  private readonly nextStageButton: Button;

  constructor() {
    super();
    this.stageText = new TextUi('', new Vector(.5, .03), new Vector(.5, 0), {fill: colors.cyan});
    this.container.addChild(this.stageText.container);
    this.nextStageButton = new Button('Next stage', new Vector(.5 - .07, .1), new Vector(.14, .05), {fill: colors.cyan});
    this.nextStageButton.addListener('click', () => this.emit('next-stage'));
    this.container.addChild(this.nextStageButton.container);
  }

  addTeamUi(teamUi: TeamUi) {
    let position = teamRectSize.setX(0).flipY(1).subtract(margin).setX(margin.x);
    if (this.teamUis.length)
      position = position.flipX(1).subtract(teamRectSize.setY(0));

    this.teamUis.push(teamUi);
    teamUi.container.position = position;
    this.container.addChild(teamUi.container);
  }

  setStageText(text: string) {
    this.stageText.string = text;
  }
}

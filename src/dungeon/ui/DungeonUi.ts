import {Ui} from '../../ui/Ui.js';
import {margin, teamRectSize} from './constants.js';
import {TeamUi} from './TeamUi.js';

export class DungeonUi extends Ui {
  private readonly teamUis: TeamUi[] = [];

  addTeamUi(teamUi: TeamUi) {
    let position = teamRectSize.setX(0).flipY(1).subtract(margin).setX(margin.x);
    if (this.teamUis.length)
      position = position.flipX(1).subtract(teamRectSize.setY(0));

    this.teamUis.push(teamUi);
    teamUi.container.position = position;
    this.container.addChild(teamUi.container);
  }
}

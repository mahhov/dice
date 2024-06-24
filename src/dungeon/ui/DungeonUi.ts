import {Button} from '../../ui/Button.js';
import {Line} from '../../ui/Line.js';
import {TextUi} from '../../ui/TextUi.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';
import {Color, margin, teamRectSize} from './constants.js';
import {TeamUi} from './TeamUi.js';

export class DungeonUi extends Ui {
  private readonly teamUis: TeamUi[] = [];
  private readonly stageText: TextUi;
  private readonly nextStageButton: Button;
  private targetLines: Line[] = [];

  constructor() {
    super();
    this.stageText = new TextUi('', new Vector(.5, .03), new Vector(.5, 0), {fill: Color.CYAN});
    this.container.addChild(this.stageText.container);
    this.nextStageButton = new Button('Next stage', new Vector(.5 - .07, .1), new Vector(.14, .05), {fill: Color.CYAN});
    this.nextStageButton.addListener('click', () => this.emit('next-stage'));
    this.container.addChild(this.nextStageButton.container);
  }

  addTeamUi(teamUi: TeamUi) {
    let index = this.teamUis.length;
    teamUi.addListener('click-hero', (heroI: number) => this.emit('click-hero', index, heroI));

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

  enableNextStageButton(enable: boolean) {
    this.nextStageButton.enabled = enable;
  }

  clearTargetLines() {
    this.targetLines.forEach(line => this.container.removeChild(line.container));
    this.targetLines = [];
  }

  addTargetLine(fromTeam: number, fromHero: number, toTeam: number, toHero: number) {
    let fromPoint = this.getHeroPosition(fromTeam, fromHero);
    let toPoint = this.getHeroPosition(toTeam, toHero);
    if (!fromTeam) {
      fromPoint = fromPoint.add(margin.setX(0));
      toPoint = toPoint.add(margin.setX(0));
    }
    let line = new Line(fromPoint, toPoint, fromTeam ? Color.RED : Color.BLUE);
    this.container.addChild(line.container);
    this.targetLines.push(line);
  }

  private getHeroPosition(teamI: number, heroI: number) {
    let teamUi = this.teamUis[teamI];
    let heroUi = teamUi.heroUis[heroI];

    return new Vector(teamUi.container.position.x, teamUi.container.position.y)
        .add(heroUi.container.position as unknown as Vector)
        .add(heroUi.size.multiply(new Vector(1 - teamI, .5)));
  }
}

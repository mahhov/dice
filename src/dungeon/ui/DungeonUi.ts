import {Input} from '../../input/Input.js';
import {Button} from '../../ui/Button.js';
import {FlowGrid} from '../../ui/FlowGrid.js';
import {HoverTextBox} from '../../ui/HoverTextBox.js';
import {Line} from '../../ui/Line.js';
import {Rect2} from '../../ui/Rect2.js';
import {SelectableButton2} from '../../ui/SelectableButton2.js';
import {TextUi} from '../../ui/TextUi.js';
import {Ui} from '../../ui/Ui.js';
import {Vector} from '../../util/Vector.js';
import {buttonSize, Color, heartSize, heroSize, margin, teamRectSize} from './constants.js';
import {TeamUi} from './TeamUi.js';

export class DungeonUi extends Ui {
  private readonly leaveDungeonButton: SelectableButton2;
  private readonly teamUis: TeamUi[] = [];
  private readonly stageText: TextUi;
  private readonly nextStageButtons: Button[] = [];
  private targetLines: Line[] = [];
  private readonly targetIndicator: Rect2;
  private readonly hoverTextBox: HoverTextBox;

  constructor(input: Input) {
    super();

    this.leaveDungeonButton = new SelectableButton2('Leave', buttonSize, Color.CYAN);
    this.leaveDungeonButton.addListener('click', () => this.emit('leave-dungeon'));
    this.leaveDungeonButton.container.position = new Vector(1, 0).subtract(buttonSize.setY(0)).add(margin.multiply(new Vector(-1, 1)));
    this.container.addChild(this.leaveDungeonButton.container);

    let flowGrid = new FlowGrid(margin);
    this.container.addChild(flowGrid.container);

    this.stageText = new TextUi('', new Vector(), new Vector(), {fill: Color.CYAN});
    flowGrid.addUi(this.stageText, buttonSize.multiply(new Vector(2, 1)));

    for (let i = 0; i < 2; i++) {
      let button = new Button('Next stage', new Vector(), buttonSize, {fill: Color.CYAN});
      button.addListener('click', () => this.emit('next-stage'));
      flowGrid.addUi(button, buttonSize);
      this.nextStageButtons.push(button);
    }

    flowGrid.generate();

    this.targetIndicator = new Rect2(heartSize, .003, Color.RED, .004);
    this.hideTargetIndicator();
    this.container.addChild(this.targetIndicator.container);

    this.hoverTextBox = new HoverTextBox(input);
  }

  static panelPosition(right: boolean) {
    let position = teamRectSize.setX(0).flipY(1).subtract(margin).setX(margin.x);
    if (right)
      position = position.flipX(1).subtract(teamRectSize.setY(0));
    return position;
  }

  addTeamUi(teamUi: TeamUi) {
    let teamI = this.teamUis.length;
    teamUi.addListener('hover-hero', (heroI: number) => this.emit('hover-hero', teamI, heroI));
    teamUi.addListener('hover-end-hero', (heroI: number) => this.emit('hover-end-hero', teamI, heroI));
    teamUi.addListener('click-hero', (heroI: number) => this.emit('click-hero', teamI, heroI));

    teamUi.addListener('hover-small-dice-side', (heroI: number, diceI: number) => this.emit('hover-small-dice-side', teamI, heroI, diceI));
    teamUi.addListener('hover-small-dice-side-end', (heroI: number, diceI: number) => this.emit('hover-small-dice-side-end', teamI, heroI, diceI));
    teamUi.addListener('hover-big-dice-side', (heroI: number) => this.emit('hover-big-dice-side', teamI, heroI));
    teamUi.addListener('hover-big-dice-side-end', (heroI: number) => this.emit('hover-big-dice-side-end', teamI, heroI));

    teamUi.addListener('hover-item', (heroI: number, itemI: number) => this.emit('hover-item', teamI, heroI, itemI));
    teamUi.addListener('hover-item-end', (heroI: number, itemI: number) => this.emit('hover-item-end', teamI, heroI, itemI));

    this.teamUis.push(teamUi);
    teamUi.container.position = DungeonUi.panelPosition(teamI > 0);
    this.container.addChild(teamUi.container);
  }

  setStageText(text: string) {
    this.stageText.string = text;
  }

  enableNextStageButton(index: number) {
    this.nextStageButtons.forEach((button, i) => button.container.visible = i === index);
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

  clearTargetLines() {
    this.targetLines.forEach(line => this.container.removeChild(line.container));
    this.targetLines = [];
  }

  showTargetIndicator(team: number, hero: number, sameTeam: boolean) {
    this.targetIndicator.container.position = this.getHeroPosition(team, hero)
        .add(margin.scale(2 - 4 * team).setY(0))
        .subtract(heartSize.scale(.5));
    this.targetIndicator.outlineColor = sameTeam ? Color.BLUE : Color.RED;
    this.targetIndicator.container.visible = true;
  }

  hideTargetIndicator() {
    this.targetIndicator.container.visible = false;
  }

  showHoverTextBox(lines: string[]) {
    if (!lines.length)
      this.hideHoverTextBox();
    else {
      this.container.addChild(this.hoverTextBox.container);
      this.hoverTextBox.show(lines);
    }
  }

  hideHoverTextBox() {
    this.hoverTextBox.hide();
  }

  private getHeroPosition(teamI: number, heroI: number) {
    let teamUi = this.teamUis[teamI];
    let heroUi = teamUi.heroUis[heroI];
    return new Vector(teamUi.container.position.x, teamUi.container.position.y)
        .add(heroUi.container.position as unknown as Vector)
        .add(heroSize.multiply(new Vector(1 - teamI, .5)));
  }
}

import {FlowGrid} from '../ui/FlowGrid.js';
import {ImageButton} from '../ui/ImageButton.js';
import {Rect} from '../ui/Rect.js';
import {Ui} from '../ui/Ui.js';
import {Vector} from '../util/Vector.js';

const colors = {
  blue: '#3ca5de',
  cyan: '#3cdbde',
  red: '#de3c5f',
  lightRed: '#d18093',
  orange: '#de873c',
  none: '#0000',
};

const margin = new Vector(.01);
const heroLargeRectSize = new Vector(.08);
const heroSize = heroLargeRectSize.multiply(new Vector(13 / 3, 1)).add(margin.multiply(new Vector(8, 2)));
const teamRectSize = heroSize.multiply(new Vector(1, 6)).add(margin.multiply(new Vector(2, 5)));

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

export class TeamUi extends FlowGrid {
  private readonly heroUis: HeroUi[] = [];

  constructor() {
    super();
    this.addUi(new Rect(new Vector(), teamRectSize, colors.blue, colors.none), new Vector());
    this.generate();
  }

  addHeroUi(heroUi: HeroUi) {
    this.heroUis.push(heroUi);
    this.addRow(margin.y);
    this.addUi(heroUi, heroUi.size, margin.x);
    this.generate();
  }
}

export class HeroUi extends FlowGrid {
  private readonly portraitImageButton: ImageButton;
  private readonly heartGrid = new FlowGrid();
  private readonly diceSideImageButtons: ImageButton[] = [];
  private readonly diceImageButton: ImageButton;

  constructor() {
    super(margin.setY(0));

    // outline
    this.addUi(new Rect(new Vector(), heroSize, colors.cyan, colors.none), new Vector(), 0);
    this.addRow(margin.y);

    // portrait
    this.portraitImageButton = new ImageButton(new Vector(), heroLargeRectSize, new Vector());
    this.addUi(this.portraitImageButton, new Vector());

    // portrait outline
    this.addUi(new Rect(new Vector(), heroLargeRectSize, colors.red, colors.none), heroLargeRectSize, 0);

    // hearts
    this.setHearts(0, 25);
    this.addUi(this.heartGrid, this.heartGrid.size);
    this.setHearts(0, 0);


    // dice sides
    let diceSideGrid = new FlowGrid();
    let diceSideSize = heroLargeRectSize.scale(1 / 3);
    diceSideGrid.addWhitespace(diceSideSize);
    this.addDiceSideUi(diceSideGrid, diceSideSize);
    diceSideGrid.addRow();
    this.addDiceSideUi(diceSideGrid, diceSideSize);
    this.addDiceSideUi(diceSideGrid, diceSideSize);
    this.addDiceSideUi(diceSideGrid, diceSideSize);
    this.addDiceSideUi(diceSideGrid, diceSideSize);
    diceSideGrid.addRow();
    diceSideGrid.addWhitespace(diceSideSize);
    this.addDiceSideUi(diceSideGrid, diceSideSize);
    diceSideGrid.generate();
    this.addUi(diceSideGrid, diceSideGrid.size, margin.x * 4);

    // dice
    this.diceImageButton = new ImageButton(new Vector(), heroLargeRectSize, new Vector());
    this.addUi(this.diceImageButton, new Vector());
    this.addUi(new Rect(new Vector(), heroLargeRectSize, colors.orange, colors.none), heroLargeRectSize, 0);

    this.generate();
  }

  private addDiceSideUi(diceGrid: FlowGrid, size: Vector) {
    let imageButton = new ImageButton(new Vector(), size, new Vector());
    this.diceSideImageButtons.push(imageButton);
    diceGrid.addUi(imageButton, new Vector(), 0);
    diceGrid.addUi(new Rect(new Vector(), size, colors.orange, colors.none), size);
  }

  setPortrait(texturePath: string) {
    this.portraitImageButton.texturePath = texturePath;
  }

  setHearts(value: number, max: number) {
    this.heartGrid.reset();
    let heartSize = heroLargeRectSize.subtract(margin.scale(4)).scale(1 / 5);
    for (let i = 0; i < max; i++) {
      let x = i % 5;
      let filled = i < value;
      this.heartGrid.addUi(new Rect(new Vector(), heartSize, filled ? colors.red : colors.lightRed, filled ? colors.red : colors.none), heartSize, x ? margin.x : 0);
      if (x === 4)
        this.heartGrid.addRow(margin.y);
    }
    this.heartGrid.generate();
  }

  setDiceSides(texturePaths: string[]) {
    this.diceSideImageButtons.forEach((diceImageButton, i) => diceImageButton.texturePath = texturePaths[i]);
  }

  setDice(texturePath: string) {
    this.diceImageButton.texturePath = texturePath;
  }
}

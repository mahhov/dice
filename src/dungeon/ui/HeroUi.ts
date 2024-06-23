import {FlowGrid} from '../../ui/FlowGrid.js';
import {ImageButton} from '../../ui/ImageButton.js';
import {Line} from '../../ui/Line.js';
import {Rect} from '../../ui/Rect.js';
import {Vector} from '../../util/Vector.js';
import {colors, heroLargeRectSize, heroSize, margin} from './constants.js';

export class HeroUi extends FlowGrid {
  private readonly portraitImageButton: ImageButton;
  private readonly heartGrid = new FlowGrid();
  private readonly diceSideImageButtons: ImageButton[] = [];
  private readonly diceImageButton: ImageButton;
  private readonly targetLine: Line;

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

    // target line
    this.targetLine = new Line(new Vector(), new Vector(), '#fbb');
    this.container.addChild(this.targetLine.container);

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

  clearTargetLine() {
    this.targetLine.container.visible = false;
  }

  setTargetLine(start: Vector, end: Vector) {
    this.targetLine.start = start;
    this.targetLine.end = end;
    this.targetLine.container.visible = true;
  }
}

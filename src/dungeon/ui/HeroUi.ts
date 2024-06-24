import {FlowGrid} from '../../ui/FlowGrid.js';
import {ImageButton} from '../../ui/ImageButton.js';
import {Rect} from '../../ui/Rect.js';
import {Vector} from '../../util/Vector.js';
import {Color, heroLargeRectSize, heroSize, margin} from './constants.js';

export class HeroUi extends FlowGrid {
  private readonly portraitImageButton: ImageButton;
  private readonly heartGrid = new FlowGrid();
  private readonly diceSideImageButtons: ImageButton[] = [];
  private readonly diceImageButton: ImageButton;

  constructor() {
    super(margin.setY(0));

    // outline
    this.addUi(new Rect(new Vector(), heroSize, Color.CYAN, Color.NONE), new Vector(), 0);
    this.addRow(margin.y);

    // portrait
    this.portraitImageButton = new ImageButton(new Vector(), heroLargeRectSize, new Vector());
    this.addUi(this.portraitImageButton, new Vector());

    // portrait outline
    this.addUi(new Rect(new Vector(), heroLargeRectSize, Color.RED, Color.NONE), heroLargeRectSize, 0);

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
    this.addUi(new Rect(new Vector(), heroLargeRectSize, Color.ORANGE, Color.NONE), heroLargeRectSize, 0);

    // end padding
    this.addWhitespace(margin.setY(0));

    this.generate();
  }

  private addDiceSideUi(diceGrid: FlowGrid, size: Vector) {
    let imageButton = new ImageButton(new Vector(), size, new Vector());
    this.diceSideImageButtons.push(imageButton);
    diceGrid.addUi(imageButton, new Vector(), 0);
    diceGrid.addUi(new Rect(new Vector(), size, Color.ORANGE, Color.NONE), size);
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
      this.heartGrid.addUi(new Rect(new Vector(), heartSize, filled ? Color.RED : Color.LIGHT_RED, filled ? Color.RED : Color.NONE), heartSize, x ? margin.x : 0);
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

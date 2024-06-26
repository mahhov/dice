import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect2} from '../../ui/Rect2.js';
import {Vector} from '../../util/Vector.js';
import {Color} from './constants.js';

const margin = .003;
const rectSize = new Vector(.005, .003);
const whiteRectSize = rectSize.multiply(new Vector(1, .5));

export class DiceValueUi extends FlowGrid {
  constructor() {
    super(new Vector(margin, 0));
  }

  set value(value: number) {
    this.container.removeChildren();
    this.addRow(margin);
    for (let i = 0; i < value / 5; i++)
      this.addRect(true);
    for (let i = 0; i < value % 5; i++)
      this.addRect(false);
    this.generate();
  }

  private addRect(dark: boolean) {
    let rect = new Rect2(rectSize);
    rect.fillColor = dark ? Color.BLACK : Color.LIGHT_RED;
    this.addUi(rect, rectSize);
    this.addRow();

    let whiteRect = new Rect2(whiteRectSize);
    whiteRect.fillColor = Color.WHITE;
    this.addUi(whiteRect, whiteRectSize);
    this.addRow();
  }
}

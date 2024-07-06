import {FlowGrid} from '../../ui/FlowGrid.js';
import {Rect2} from '../../ui/Rect2.js';
import {Vector} from '../../util/Vector.js';
import {Color} from './constants.js';

const margin = .003;
const rectSize = new Vector(.005, .005);
const whiteRectSize = rectSize.multiply(new Vector(1, .5));

export class DiceValueUi extends FlowGrid {
  constructor() {
    super(new Vector(margin, 0));
  }

  set value(value: number) {
    this.reset();
    this.addRow(margin);
    for (let i = 0; i < Math.floor(value / 5); i++)
      this.addRect(true);
    for (let i = 0; i < value % 5; i++)
      this.addRect(false);
    this.generate();
  }

  private addRect(high: boolean) {
    let size = high ? rectSize.multiply(new Vector(2, 1)) : rectSize;
    let rect = new Rect2(size);
    rect.fillColor = high ? Color.BLACK : Color.BLACK;
    this.addUi(rect, size);
    this.addRow();

    let whiteRect = new Rect2(whiteRectSize);
    whiteRect.fillColor = Color.WHITE;
    this.addUi(whiteRect, whiteRectSize);
    this.addRow();
  }
}

import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

class Item {
  readonly ui?: Ui;
  readonly size: Vector;

  constructor(ui: Ui | undefined, size: Vector) {
    this.ui = ui;
    this.size = size;
  }
}

export class FlowGrid extends Ui {
  private readonly margin: Vector;
  private items: Item[][] = [];
  size: Vector = new Vector();

  constructor(margin: Vector = new Vector()) {
    super();
    this.margin = margin;
    this.reset();
  }

  addUi(ui: Ui, size: Vector, marginLeft = this.margin.x) {
    this.addWhitespace(new Vector(marginLeft, 0));
    this.items[this.items.length - 1].push(new Item(ui, size));
    this.container.addChild(ui.container);
  }

  addRow(marginAbove = this.margin.y) {
    if (this.items[this.items.length - 1]?.length !== 0)
      this.items.push([]);
    this.addWhitespace(new Vector(0, marginAbove));
    if (marginAbove)
      this.items.push([]);
  }

  addWhitespace(size: Vector) {
    if (!size.zero)
      this.items[this.items.length - 1].push(new Item(undefined, size));
  }

  reset() {
    this.items = [];
    this.container.removeChildren();
    this.addRow();
  }

  generate() {
    let position = new Vector();
    this.items.forEach(row => {
      row.forEach(item => {
        if (item.ui)
          item.ui.container.position = position;
        position = position.add(item.size.setY(0));
      });
      let rowHeight = Math.max(...row.map(item => item.size.y));
      position = position.add(new Vector(0, rowHeight));
      this.size = this.size.clamp(position, new Vector(Infinity));
      position = position.setX(0);
    });
  }
}

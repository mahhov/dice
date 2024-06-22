import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

class Item {
  readonly ui: Ui;
  readonly size: Vector;
  readonly margin: Vector;

  constructor(ui: Ui, size: Vector, margin: Vector) {
    this.ui = ui;
    this.size = size;
    this.margin = margin;
  }
}

export class FlowGrid extends Ui {
  private readonly margin: Vector;
  private readonly outerMargin: Vector;
  private items: Item[][] = [[]];
  size: Vector = new Vector();

  constructor(margin: Vector, outerMargin = margin) {
    super();
    this.margin = margin;
    this.outerMargin = outerMargin;
  }

  addUi(ui: Ui, size: Vector, margin: Vector = this.margin) {
    this.items[this.items.length - 1].push(new Item(ui, size, margin));
    this.container.addChild(ui.container);
  }

  nextRow() {
    this.items.push([]);
  }

  generate() {
    let position = this.outerMargin;

    this.items.forEach((row, y) => {
      let rowHeight = 0;
      row.forEach((item, x) => {
        item.ui.container.position = position;
        position = position.add(item.size.setY(0));
        if (x !== row.length - 1)
          position = position.add(item.margin.setY(0));
        rowHeight = Math.max(item.size.y, rowHeight);
      });
      position = position.add(new Vector(0, rowHeight));
      this.size = this.size.clamp(position.add(this.outerMargin), new Vector(Infinity));
      position = position.setX(0).add(this.outerMargin.setY(0)).add(this.margin.setX(0));
    });
  }
}

import * as PIXI from 'pixi.js';
import {Input} from '../input/Input.js';
import {Vector} from '../util/Vector.js';
import {TextBox} from './TextBox.js';

export class HoverTextBox extends TextBox {
  static singleton: HoverTextBox;
  private readonly input: Input;

  constructor(input: Input) {
    super();
    this.input = input;
    this.hide();
  }

  static initSingleton(parent: PIXI.Container, input: Input) {
    HoverTextBox.singleton = new HoverTextBox(input);
    parent.addChild(HoverTextBox.singleton.container);
  }

  show(lines: string[]) {
    if (!lines.length)
      this.hide();
    else {
      this.lines = lines;
      this.position = this.input.mousePosition.add(new Vector(.008, 0));
      this.container.parent.addChild(this.container);
      this.container.visible = true;
    }
  }

  hide() {
    this.container.visible = false;
  }
}

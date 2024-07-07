import {Input} from '../input/Input.js';
import {Vector} from '../util/Vector.js';
import {TextBox} from './TextBox.js';

export class HoverTextBox extends TextBox {
  private readonly input: Input;

  constructor(input: Input) {
    super();
    this.input = input;
    this.hide();
  }

  show(lines: string[]) {
    this.lines = lines;
    this.position = this.input.mousePosition.add(new Vector(.008, 0));
    this.container.visible = true;
  }

  hide() {
    this.container.visible = false;
  }
}

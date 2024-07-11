import * as PIXI from 'pixi.js';
import {Input} from '../input/Input.js';
import {Vector} from '../util/Vector.js';
import {TextBox} from './TextBox.js';

export class HoverTextBox extends TextBox {
  private static singletonContainer?: PIXI.Container;
  private static singleton?: HoverTextBox;
  private readonly input: Input;

  constructor(input: Input) {
    super();
    this.input = input;
    this.hide();
  }

  static initSingleton(container: PIXI.Container, input: Input) {
    HoverTextBox.singletonContainer = container;
    HoverTextBox.singleton = new HoverTextBox(input);
  }

  static showSingleton(lines: string[]) {
    if (!HoverTextBox.singleton)
      return;
    if (!lines.length)
      HoverTextBox.hideSingleton();
    else {
      HoverTextBox.singleton.show(lines);
      HoverTextBox.singletonContainer!.addChild(HoverTextBox.singleton.container);
    }
  }

  static hideSingleton() {
    HoverTextBox.singleton?.hide();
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

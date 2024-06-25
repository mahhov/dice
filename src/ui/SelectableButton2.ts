import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Rect} from './Rect.js';
import {TextUi} from './TextUi.js';
import {Ui} from './Ui.js';

export enum ButtonState {
  UP,
  HOVER,
  DOWN
}

export class SelectableButton2 extends Ui {
  private static readonly upColor = '#000';
  private static readonly disabledColor = '#222';
  private static readonly hoverColor = '#444';
  private static readonly downColor = '#888';

  protected readonly size: Vector;
  private enabled_: boolean = true;
  private state_!: ButtonState;
  private selected_: boolean = false;
  private readonly bg: Rect;
  private readonly text: TextUi;

  constructor(string: string, size: Vector, outlineColor: PIXI.ColorSource, textStyle: Partial<PIXI.TextStyle> = {fill: '#fff'}) {
    super();
    this.size = size;

    this.bg = new Rect(new Vector(), size, outlineColor, SelectableButton2.upColor);
    this.container.addChild(this.bg.container);

    this.text = new TextUi(string, size.scale(.5), new Vector(.5), textStyle);
    this.container.addChild(this.text.container);

    this.container.eventMode = 'static';
    this.container.hitArea = new PIXI.Rectangle(0, 0, ...size.array);
    this.container.on('pointerdown', () => this.state = ButtonState.DOWN);
    this.container.on('pointerup', e => {
      let clicked = this.state_ === ButtonState.DOWN;
      this.state = ButtonState.HOVER;
      if (clicked)
        this.emit('click', !!e.button);
    });
    this.container.on('pointerover', () => this.state = ButtonState.HOVER);
    this.container.on('pointermove', () => this.emit('hover'));
    this.container.on('pointerout', () => {
      this.state = ButtonState.UP;
      this.emit('hover-end');
    });

    this.state = ButtonState.UP;
  }

  set selected(selected: boolean) {
    this.selected_ = selected;
    this.state = ButtonState.UP;
  }

  set state(state: ButtonState) {
    this.state_ = this.selected_ ? ButtonState.DOWN : state;
    if (this.enabled_) {
      switch (this.state_) {
        case ButtonState.UP:
          this.bg.fillColor = SelectableButton2.upColor;
          break;
        case ButtonState.HOVER:
          this.bg.fillColor = SelectableButton2.hoverColor;
          break;
        case ButtonState.DOWN:
          this.bg.fillColor = SelectableButton2.downColor;
          break;
      }
    } else
      this.bg.fillColor = SelectableButton2.disabledColor;
  }

  set string(string: string) {
    this.text.string = string;
  }

  set enabled(enabled: boolean) {
    this.enabled_ = enabled;
    this.state = ButtonState.UP;
    this.container.eventMode = enabled ? 'static' : 'none';
  }
}

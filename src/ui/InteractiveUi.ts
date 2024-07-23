import * as PIXI from 'pixi.js';
import {Color} from '../dungeon/ui/constants.js';
import {Vector} from '../util/Vector.js';
import {DragHandler} from './DragHandler.js';
import {HoverTextBox} from './HoverTextBox.js';
import {Rect2} from './Rect2.js';
import {Ui} from './Ui.js';

enum ClickState {
  UP,
  HOVER,
  DOWN
}

export class InteractiveUiProperties {
  backgroundColor?: PIXI.ColorSource;
  outlineColor?: PIXI.ColorSource;
  size?: Vector;
  clickable?: boolean;
  hoverLines?: string[];
  draggable?: boolean;
  dropTargetClasses?: any[];
}

export class InteractiveUi extends Ui {
  private static readonly upColor = '#000';
  private static readonly disabledColor = '#222';
  private static readonly hoverColor = '#444';
  private static readonly downColor = '#888';

  private readonly background?: Rect2;

  // For clicking
  private readonly clickable: boolean = false;
  private clickEnabled_: boolean = true;
  private clickState_: ClickState = ClickState.UP;
  private clickSelected_: boolean = false;

  // For hovering
  private readonly hoverable: boolean = false;
  private hoverLines_: string[] = [];

  // For dragging
  private readonly draggable: boolean = false;

  constructor({
                backgroundColor = Color.NONE,
                outlineColor = Color.NONE,
                size = new Vector(),
                clickable = false,
                hoverLines = undefined,
                draggable = false,
                dropTargetClasses = [],
              }: InteractiveUiProperties) {
    super();

    if (backgroundColor || outlineColor) {
      this.background = new Rect2(size, .003, outlineColor, .004, backgroundColor);
      this.container.addChild(this.background.container);
    }

    if (clickable) {
      this.clickable = true;
      this.container.eventMode = 'static';
      this.container.on('pointerdown', () => this.clickState = ClickState.DOWN);
      this.container.on('pointerup', e => {
        let clicked = this.clickState_ === ClickState.DOWN;
        this.clickState = ClickState.HOVER;
        if (clicked)
          this.emit('click', !!e.button);
      });
      this.container.on('pointerover', () => this.clickState = ClickState.HOVER);
      this.container.on('pointermove', () => this.emit('hover'));
      this.container.on('pointerout', () => {
        this.clickState = ClickState.UP;
        this.emit('hover-end');
      });
    }

    if (hoverLines) {
      this.hoverable = true;
      this.hoverLines = hoverLines;
      this.container.eventMode = 'static';
      this.container.on('pointermove', () => HoverTextBox.singleton.show(this.hoverLines_));
      this.container.on('pointerout', () => HoverTextBox.singleton.hide());
    }

    // todo add hover colors like for clicking
    // todo this pointer up doesn't work well with dragging enabled
    if (draggable) {
      this.draggable = true;
      DragHandler.singleton.addDraggable(this);
      DragHandler.singleton.addDropArea(this, target => {
        if (dropTargetClasses.some(dropTargetClass => target instanceof dropTargetClass))
          this.emit('receive-drag', target);
      });
    }
  }

  set clickSelected(selected: boolean) {
    if (!this.clickable)
      return;
    this.clickSelected_ = selected;
    this.clickState = ClickState.UP;
  }

  set clickState(state: ClickState) {
    if (!this.clickable)
      return;
    this.clickState_ = this.clickSelected_ ? ClickState.DOWN : state;
    if (!this.background)
      return;
    if (this.clickEnabled_) {
      switch (this.clickState_) {
        case ClickState.UP:
          this.background.fillColor = InteractiveUi.upColor;
          break;
        case ClickState.HOVER:
          this.background.fillColor = InteractiveUi.hoverColor;
          break;
        case ClickState.DOWN:
          this.background.fillColor = InteractiveUi.downColor;
          break;
      }
    } else
      this.background.fillColor = InteractiveUi.disabledColor;
  }

  set clickEnabled(enabled: boolean) {
    if (!this.clickable)
      return;
    this.clickEnabled_ = enabled;
    this.clickState = ClickState.UP;
    // todo this will disable hover and drag as well
    this.container.eventMode = enabled ? 'static' : 'none';
  }

  set hoverLines(hoverLines: string[]) {
    if (!this.hoverable)
      return;
    this.hoverLines_ = hoverLines;
  }
}

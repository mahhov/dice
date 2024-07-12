import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {HoverTextBox} from './HoverTextBox.js';
import {Ui} from './Ui.js';

type Handler = (target: Ui, dropArea: Ui) => void;

export class DragHandler {
  static singleton: DragHandler;
  private target?: Ui;
  private origin?: Vector;
  private offset?: Vector;
  private handler?: Handler;

  constructor(parent: PIXI.Container) {
    parent.eventMode = 'static';
    parent.on('pointerup', () => this.end());
    parent.on('pointermove', event => this.move(event));
  }

  static initSingleton(parent: PIXI.Container) {
    DragHandler.singleton = new DragHandler(parent);
  }

  addDraggable(ui: Ui, handler?: Handler) {
    ui.container.eventMode = 'static';
    ui.container.on('pointerdown', event => this.start(ui, handler, event));
  }

  addDropArea(ui: Ui, handler?: Handler) {
    ui.container.eventMode = 'static';
    ui.container.on('pointerup', () => {
      if (this.target) {
        this.handler?.(this.target, ui);
        handler?.(this.target, ui);
      }
    });
  }

  private start(target: Ui, handler: Handler | undefined, event: PIXI.FederatedPointerEvent) {
    HoverTextBox.singleton.hide();
    target.container.eventMode = 'none';
    this.target = target;
    this.origin = Vector.fromPixiPosition(target.container.position);
    this.offset = Vector.fromPixiPosition(this.target.container.toLocal(event.global));
    this.handler = handler;
    this.recurseZIndex(1);
    target.container.alpha = .8;
  }

  private move(event: PIXI.FederatedPointerEvent) {
    if (this.target)
      this.target.container.position = Vector.fromPixiPosition(this.target.container.parent.toLocal(event.global)).subtract(this.offset!);
  }

  private end() {
    if (this.target) {
      this.target.container.eventMode = 'static';
      this.target.container.position = this.origin!;
      this.recurseZIndex(0);
      this.target.container.alpha = 1;
      this.target = undefined;
      this.origin = undefined;
    }
  }

  private recurseZIndex(zIndex: number) {
    let container = this.target!.container;
    do {
      container.zIndex = zIndex;
      container = container.parent;
    } while (container);
  }
}

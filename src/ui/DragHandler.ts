import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

export class DragHandler {
  static singleton: DragHandler;
  private readonly parent: PIXI.Container;
  private target?: Ui;
  private origin?: Vector;
  private offset?: Vector;

  constructor(parent: PIXI.Container) {
    this.parent = parent;
    this.parent.eventMode = 'static';
    this.parent.on('pointerup', () => this.endDrag);
    this.parent.on('pointermove', () => this.drag);
  }

  static initSingleton(parent: PIXI.Container) {
    DragHandler.singleton = new DragHandler(parent);
  }

  addDraggable(ui: Ui) {
    ui.container.on('pointerdown', event => this.start(ui, event));
  }

  private start(target: Ui, event: PIXI.FederatedPointerEvent) {
    this.target = target;
    this.origin = Vector.fromPixiPosition(target.container.position);
    this.offset = Vector.fromPixiPosition(this.target.container.toLocal(event.global));
    this.recurseZIndex(1);
    target.container.alpha = .5;
  }

  private drag(event: PIXI.FederatedPointerEvent) {
    if (this.target)
      this.target.container.position = Vector.fromPixiPosition(this.target.container.parent.toLocal(event.global)).subtract(this.offset!);
  }

  private endDrag() {
    if (this.target) {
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

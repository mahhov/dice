import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Ui} from './Ui.js';

export class Draggable extends Ui {
  static target?: Draggable;
  static origin?: Vector;

  constructor() {
    super();
    this.container.on('pointerdown', () => Draggable.startDrag(this));
  }

  static initGlobalListener(container: PIXI.Container) {
    container.eventMode = 'static';
    container.on('pointerup', Draggable.endDrag);
    container.on('pointermove', Draggable.drag);
  }

  static startDrag(target: Draggable) {
    Draggable.target = target;
    Draggable.origin = new Vector(target.container.position.x, target.container.position.y);
    target.container.alpha = .5;
  }

  static endDrag() {
    if (Draggable.target) {
      Draggable.target.container.position = Draggable.origin!;
      Draggable.target.container.alpha = 1;
      Draggable.target = undefined;
      Draggable.origin = undefined;
    }
  }

  static drag(event: PIXI.FederatedPointerEvent) {
    if (Draggable.target) {
      Draggable.target.container.position = Draggable.target.container.parent.toLocal(event.global, undefined, Draggable.target.container.position);
    }
  }
}

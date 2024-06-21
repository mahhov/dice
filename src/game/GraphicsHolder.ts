import * as PIXI from 'pixi.js';
import {Vector} from '../util/Vector.js';
import {Entity} from './Entity.js';
import {Game} from './Game.js';

export class GraphicsHolder extends Entity {
  private readonly entities = new PIXI.Container();
  private readonly tooltips = new PIXI.Container();

  constructor(container: PIXI.Container) {
    super();
    container.addChild(this.entities);
    container.addChild(this.tooltips);
  }

  addEntity(entity: Entity) {
    if (entity.container)
      this.entities.addChild(entity.container);
    if (entity.tooltipContainer)
      this.tooltips.addChild(entity.tooltipContainer);
  }

  removeEntity(entity: Entity) {
    if (entity.container)
      this.entities.removeChild(entity.container);
    if (entity.tooltipContainer)
      this.tooltips.removeChild(entity.tooltipContainer);
  }

  override update(game: Game) {
    this.entities.position = new Vector(0);
    this.entities.scale = new Vector(1);
    this.tooltips.position = new Vector(0);
    this.tooltips.scale = new Vector(1);
  }
}

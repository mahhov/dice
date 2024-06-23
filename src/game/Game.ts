import * as PIXI from 'pixi.js';
import {Dungeon} from '../dungeon/Dungeon.js';
import {DungeonStarter} from '../dungeon/DungeonStarter.js';
import {Input} from '../input/Input.js';
import {Emitter} from '../util/Emitter.js';

export class Game extends Emitter {
  readonly input: Input; // not owned
  // private entities: Entity[] = [];
  // private readonly graphicsHolder: GraphicsHolder;
  private dungeon: Dungeon;

  constructor(input: Input, container: PIXI.Container, dungeonStarter: DungeonStarter) {
    super();
    this.input = input;
    // this.entities = [];
    // this.graphicsHolder = new GraphicsHolder(container);
    // this.addEntity(this.graphicsHolder);
    this.dungeon = new Dungeon();
    // this.addEntity(this.dungeon);
    container.addChild(this.dungeon.dungeonUi.container);
  }

  // addEntity(entity: Entity) {
  //   this.entities.push(entity);
  //   this.graphicsHolder.addEntity(entity);
  // }
  //
  // removeEntity(entity: Entity) {
  //   entity.removed = true;
  //   this.entities = this.entities.filter(e => e !== entity);
  //   this.graphicsHolder.removeEntity(entity);
  // }
  //
  // update() {
  //   this.entities.forEach(e => e.update(this));
  // }
}

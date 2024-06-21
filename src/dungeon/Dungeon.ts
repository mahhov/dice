import {Entity} from '../game/Entity.js';
import {Rect} from '../ui/Rect.js';
import {Geometry} from '../util/Geometry.js';
import {Vector} from '../util/Vector.js';

export class Dungeon extends Entity {
  constructor() {
    super(true, false, new Geometry(new Vector(.25), new Vector(.25)));

    // this.addSpriteAndAdjustSize('../resources/item.png', false);


    // this.container.scale.x = .5;
    // console.log(this.container!.width);

    // let textUi = new TextUi('Dungeon', new Vector(0), new Vector(0), {fill: '#fff'});
    // this.container!.addChild(textUi.container);

    let rect = new Rect(new Vector(0), new Vector(.2), '#fff', '#f00');
    this.container!.addChild(rect.container);
  }

  // override update(game: Game) {
  //   super.update(game);
  //
  //   let graphics = new PIXI.Graphics();
  //   graphics
  //       .clear()
  //       .rect(0, 0, .01, .01)
  //       .stroke('red');
  //   this.container!.addChild(graphics);
  // }
}

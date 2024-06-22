import {Entity} from '../game/Entity.js';
import {Rect} from '../ui/Rect.js';
import {Vector} from '../util/Vector.js';
import {Hero} from './Hero.js';
import {Team} from './Team.js';

export class Dungeon extends Entity {
  playerTeam: Team;
  opponentTeam: Team;

  constructor() {
    super(true, false);

    this.playerTeam = new Team();
    this.playerTeam.addHero(Hero.createPeasant());
    this.playerTeam.addHero(Hero.createPeasant());

    this.opponentTeam = new Team();
    this.opponentTeam.addHero(Hero.createPeasant());

    let margin = new Vector(.01);
    let rectPosition = margin.setY(.3);
    let rectSize = rectPosition.flipY(1).subtract(margin.setX(0)).setX(.4);
    this.container!.addChild(new Rect(rectPosition, rectSize, '#99c', '#0000').container);
    this.container!.addChild(new Rect(rectPosition.flipX(1).subtract(rectSize.setY(0)), rectSize, '#c99', '#0000').container);

    [this.playerTeam, this.opponentTeam].forEach((team, teamI) =>
        team.heroes.forEach((hero, i) => {
          let heroSize = rectSize.subtract(margin.scale(2)).setY(.1);
          let heroPosition = rectPosition.add(margin).add(heroSize.add(margin).setX(0).scale(i));
          if (teamI)
            heroPosition = heroPosition.flipX(1).subtract(heroSize.setY(0));
          this.container!.addChild(new Rect(heroPosition, heroSize, '#99c', '#0000').container);
        }));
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

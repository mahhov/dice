import * as PIXI from 'pixi.js';
import {FlowGrid} from '../ui/FlowGrid.js';
import {ImageButton} from '../ui/ImageButton.js';
import {Rect} from '../ui/Rect.js';
import {Vector} from '../util/Vector.js';
import {Dungeon} from './Dungeon.js';
import {Hero} from './Hero.js';
import {Team} from './Team.js';

let margin = new Vector(.01);
let heroLargeRectSize = new Vector(.08);
let heroSize = heroLargeRectSize.multiply(new Vector(13 / 3, 1)).add(margin.multiply(new Vector(8, 2)));
let teamRectSize = heroSize.multiply(new Vector(1, 6)).add(margin.multiply(new Vector(2, 5)));

export const createDungeonUi = (dungeon: Dungeon) => {
  let container = new PIXI.Container();
  [dungeon.playerTeam, dungeon.opponentTeam].forEach((team, i) =>
      container!.addChild(createTeamUi(team, i)));
  return container;
};

export const createTeamUi = (team: Team, teamI: number) => {
  let container = new PIXI.Container();
  let position = teamRectSize.setX(0).flipY(1).subtract(margin).setX(margin.x);
  if (teamI)
    position = position.flipX(1).subtract(teamRectSize.setY(0));
  container.addChild(new Rect(position, teamRectSize, '#3ca5de', '#0000').container);
  team.heroes.forEach((hero, heroI) => container.addChild(createHeroUi(position, hero, heroI)));
  return container;
};

export const createHeroUi = (teamRectPosition: Vector, hero: Hero, heroI: number) => {
  let grid = new FlowGrid(margin);
  grid.container.position = teamRectPosition.add(margin).add(margin.add(heroSize).setX(0).scale(heroI));

  // outline
  // flowGrid.addItem(new Rect(new Vector(), heroSize, '#3cdbde', '#0000'));

  // portrait
  let portrait = new ImageButton(new Vector(), heroLargeRectSize, new Vector());
  portrait.texturePath = '../resources/peasantHero.png';
  grid.addUi(portrait, new Vector(), new Vector());

  // portrait outline
  grid.addUi(new Rect(new Vector(), heroLargeRectSize, '#de3c5f', '#0000'), heroLargeRectSize);

  // hearts
  let heartGrid = new FlowGrid(margin, new Vector());
  let heartSize = heroLargeRectSize.subtract(margin.scale(4)).scale(1 / 5);
  for (let x = 0; x < 5; x++) {
    for (let y = 0; y < 5; y++)
      heartGrid.addUi(new Rect(new Vector(), heartSize, '#de3c5f', '#0000'), heartSize);
    heartGrid.nextRow();
  }
  heartGrid.generate();
  grid.addUi(heartGrid, heartGrid.size, margin.scale(4));

  // dice sides
  let diceGrid = new FlowGrid(new Vector());
  let diceSize = heroLargeRectSize.scale(1 / 3);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.nextRow();
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.nextRow();
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.generate();
  grid.addUi(diceGrid, diceGrid.size);
  // grid.addUi(new Rect(new Vector(), heroLargeRectSize.multiply(new Vector(4 / 3, 1)), '#de873c', '#0000'), heroLargeRectSize.multiply(new Vector(4 / 3, 1)));

  // dice
  grid.addUi(new Rect(new Vector(), heroLargeRectSize, '#de873c', '#0000'), heroLargeRectSize);

  grid.generate();
  return grid.container;
};

export const createHeroUi2 = (teamRectPosition: Vector, hero: Hero, heroI: number) => {
  let container = new PIXI.Container();
  let position = teamRectPosition.add(margin).add(margin.add(heroSize).setX(0).scale(heroI));
  container.addChild(new Rect(position, heroSize, '#3cdbde', '#0000').container);

  position = position.add(margin);
  let portrait = new ImageButton(position, heroLargeRectSize, new Vector());
  portrait.texturePath = '../resources/peasantHero.png';
  container.addChild(portrait.container);
  container.addChild(new Rect(position, heroLargeRectSize, '#de3c5f', '#0000').container);

  position = position.add(heroLargeRectSize.add(margin).setY(0));

  let heartSize = heroLargeRectSize.subtract(margin.scale(4)).scale(1 / 5);
  for (let x = 0; x < 5; x++)
    for (let y = 0; y < 5; y++)
      container.addChild(new Rect(position.add(heartSize.add(margin).multiply(new Vector(x, y))), heartSize, '#de3c5f', '#0000').container);

  position = position.add(heroLargeRectSize.add(margin.scale(4)).setY(0));
  let diceSize = heroLargeRectSize.scale(1 / 3);
  [
    new Vector(0, 1),
    new Vector(1, 0),
    new Vector(1, 1),
    new Vector(1, 2),
    new Vector(2, 1),
    new Vector(3, 1),
  ].forEach(v =>
      container.addChild(new Rect(position.add(diceSize.multiply(v)), diceSize, '#de873c', '#0000').container));

  position = position.add(diceSize.scale(4).add(margin).setY(0));
  container.addChild(new Rect(position, heroLargeRectSize, '#de873c', '#0000').container);

  return container;
};

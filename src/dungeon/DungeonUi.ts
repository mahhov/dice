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
  let grid = new FlowGrid(margin.setY(0));
  grid.container.position = teamRectPosition.add(margin).add(margin.add(heroSize).setX(0).scale(heroI));

  // outline
  grid.addUi(new Rect(new Vector(), heroSize, '#3cdbde', '#0000'), new Vector(), 0);
  grid.addRow(margin.y);

  // portrait
  let portrait = new ImageButton(new Vector(), heroLargeRectSize, new Vector());
  portrait.texturePath = '../resources/peasantHero.png';
  grid.addUi(portrait, new Vector());

  // portrait outline
  grid.addUi(new Rect(new Vector(), heroLargeRectSize, '#de3c5f', '#0000'), heroLargeRectSize, 0);

  // hearts
  let heartGrid = new FlowGrid(new Vector());
  let heartSize = heroLargeRectSize.subtract(margin.scale(4)).scale(1 / 5);
  for (let y = 0; y < 5; y++) {
    for (let x = 0; x < 5; x++)
      heartGrid.addUi(new Rect(new Vector(), heartSize, '#de3c5f', '#0000'), heartSize, x ? margin.x : 0);
    heartGrid.addRow(margin.y);
  }
  heartGrid.generate();
  grid.addUi(heartGrid, heartGrid.size);


  // dice sides
  let diceGrid = new FlowGrid(new Vector());
  let diceSize = heroLargeRectSize.scale(1 / 3);
  diceGrid.addWhitespace(diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addRow();
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.addRow();
  diceGrid.addWhitespace(diceSize);
  diceGrid.addUi(new Rect(new Vector(), diceSize, '#de873c', '#0000'), diceSize);
  diceGrid.generate();
  grid.addUi(diceGrid, diceGrid.size, margin.x * 4);

  // dice
  grid.addUi(new Rect(new Vector(), heroLargeRectSize, '#de873c', '#0000'), heroLargeRectSize);

  grid.generate();
  return grid.container;
};

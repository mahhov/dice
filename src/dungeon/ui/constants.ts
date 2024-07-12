import {Vector} from '../../util/Vector.js';

export const Color = {
  BLUE: '#3ca5de',
  CYAN: '#3cdbde',
  RED: '#de3c5f',
  LIGHT_RED: '#d18093',
  ORANGE: '#de873c',
  GREEN: '#75de3c',
  NONE: '#0000',
  BLACK: '#000',
  WHITE: '#fff',

  RED_HSL: 'hsl(347,71%,55%)',
  PURPLE_HSL: 'hsl(292,71%,55%)',
  GREEN_HSL: 'hsl(122,71%,38%)',
  ORANGE_HSL: 'hsl(31,71%,55%)',
  LIGHT_RED_HSL: 'hsl(347,71%,80%)',
  BLUE_HSL: 'hsl(219,71%,55%)',
  LIGHT_BLUE_HSL: 'hsl(219,71%,80%)',
};

export const margin = new Vector(.01);
export const heroLargeRectSize = new Vector(.08);
export const heroSmallRectSize = heroLargeRectSize.scale(1 / 3);
export const heartSize = heroLargeRectSize.subtract(margin.scale(4)).scale(1 / 5);
export const heroSize = heroLargeRectSize.multiply(new Vector(13 / 3, 4 / 3)).add(margin.multiply(new Vector(8, 3)));
export const teamRectSize = heroSize.multiply(new Vector(1, 6)).add(margin.multiply(new Vector(2, 5)));

export const buttonSize = new Vector(.14, .05);

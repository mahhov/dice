import {Vector} from '../../util/Vector.js';

export const colors = {
  blue: '#3ca5de',
  cyan: '#3cdbde',
  red: '#de3c5f',
  lightRed: '#d18093',
  orange: '#de873c',
  none: '#0000',
};

export const margin = new Vector(.01);
export const heroLargeRectSize = new Vector(.08);
export const heroSize = heroLargeRectSize.multiply(new Vector(13 / 3, 1)).add(margin.multiply(new Vector(8, 2)));
export const teamRectSize = heroSize.multiply(new Vector(1, 6)).add(margin.multiply(new Vector(2, 5)));

/** Every architecture diagram on the site, by project file. */
import { rusha } from './rusha.mts';
import { tierraviva } from './tierraviva.mts';
import { dremio } from './dremio.mts';
import { taskmaster } from './taskmaster.mts';
import { articles } from './articles.mts';

export const diagrams = [...rusha, ...tierraviva, ...dremio, ...taskmaster, ...articles];

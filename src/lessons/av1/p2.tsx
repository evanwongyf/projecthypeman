import type { AvPack } from './build'
import { DATA } from './data-p2'
import { FIGS } from './figs-p2'
import { TEACH } from './teach-p2'

export const P2: AvPack = {
  data: DATA,
  figs: FIGS,
  teach: TEACH,
  covers: {
    1: ['class', ['cube', 'marble']],
    2: ['toyshop', ['teddy', 'balloon']],
    3: ['farm', ['egg', 'chick']],
    4: ['kitchen', ['tart', 'pear']],
    5: ['market', ['coin', 'bag']],
    6: ['park', ['kite', 'pencil']],
    7: ['garden', ['pumpkin', 'melon']],
    8: ['beach', ['juice', 'cup']],
    9: ['night', ['owl', 'bell']],
    10: ['paper', ['dice', 'crayon']],
    11: ['field', ['soccer', 'trophy']],
  },
}

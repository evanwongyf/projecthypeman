import type { AvPack } from './build'
import { DATA } from './data-p4'
import { FIGS } from './figs-p4'
import { TEACH } from './teach-p4'

export const P4: AvPack = {
  data: DATA,
  figs: FIGS,
  teach: TEACH,
  covers: {
    1: ['class', ['star', 'trophy']],
    2: ['toyshop', ['block', 'marble']],
    3: ['market', ['coin', 'bag']],
    4: ['kitchen', ['cupcake', 'melon']],
    5: ['farm', ['egg', 'hen']],
    6: ['rail', ['tram', 'bus']],
    7: ['market', ['juice', 'coin']],
    8: ['garden', ['flower', 'leaf']],
    9: ['park', ['kite', 'ball']],
    10: ['paper', ['crayon', 'pencil']],
    11: ['pond', ['butterfly', 'duck']],
    12: ['toyshop', ['cube', 'dice']],
    13: ['field', ['soccer', 'trophy']],
  },
}

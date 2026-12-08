import type { AvPack } from './build'
import { DATA } from './data-p6'
import { FIGS } from './figs-p6'
import { TEACH } from './teach-p6'

export const P6: AvPack = {
  data: DATA,
  figs: FIGS,
  teach: TEACH,
  covers: {
    1: ['kitchen', ['melon', 'cupcake']],
    2: ['market', ['bag', 'coin']],
    3: ['farm', ['hen', 'cow']],
    4: ['class', ['book', 'pencil']],
    5: ['park', ['ball', 'kite']],
    6: ['sea', ['cube', 'juice']],
    7: ['paper', ['crayon', 'paintbrush']],
    8: ['field', ['trophy', 'soccer']],
  },
}

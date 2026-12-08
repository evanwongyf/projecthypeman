import type { Extras } from './teach-extra'

/** Extra worked examples and common mistakes for Textbook 6. */
export const EXTRA_6: Extras = {
  'tb6-c1-fxw': {
    ex: ['Share a fraction', '3/4 of a pizza is shared equally by 3 children. How much does each get?', [
      ['kai', '÷ 3 is × 1/3.', '3/4 ÷ 3 = 3/4 × 1/3'],
      ['jessie', 'Multiply and simplify.', '= 3/12 = 1/4'],
    ], 'Each child gets *1/4* of the pizza.'],
  },
  'tb6-c1-fxf': {
    ex: ['How many fit?', '3/4 ÷ 3/8 = ?', [
      ['kai', 'Flip the divisor.', '3/4 × 8/3'],
      ['jessie', 'Cancel and multiply.', '= 2'],
    ], 'Check: two 3/8s make *6/8 = 3/4* ✓'],
  },
  'tb6-c2-ratio': {
    ex: ['Write a ratio', 'A class has 14 boys and 16 girls. Find boys : total.', [
      ['kai', 'Total pupils.', '14 + 16 = 30'],
      ['jessie', 'Boys : total, then simplify.', '14 : 30 = 7 : 15'],
    ]],
  },
  'tb6-c2-equiv': {
    ex: ['Simplify three terms', 'Simplify 18 : 24 : 30.', [
      ['kai', 'HCF of 18, 24, 30 is 6.', '÷ 6'],
      ['jessie', 'Divide every term.', '3 : 4 : 5'],
    ]],
  },
  'tb6-c2-findeq': {
    ex: ['Use a ratio', 'Juice : water = 2 : 7. There is 350 ml of water. How much juice?', [
      ['kai', '7 units = 350 ml.', '1 unit = 50 ml'],
      ['jessie', 'Juice is 2 units.', '2 × 50 = 100 ml'],
    ]],
  },
  'tb6-c2-fracr': {
    ex: ['From ratio to fraction', 'Apples : pears = 3 : 5. What fraction of the fruit is pears?', [
      ['kai', 'Total units.', '3 + 5 = 8'],
      ['jessie', 'Pears out of all.', '5/8'],
    ]],
  },
  'tb6-c3-whole': {
    ex: ['Find the whole', '15% of the pupils are 45. How many pupils are there?', [
      ['kai', '15% → 45, so 5% → 15.', '45 ÷ 3 = 15'],
      ['jessie', '100% is 20 × 5%.', '20 × 15 = 300'],
    ]],
  },
  'tb6-c3-change': {
    ex: ['Percentage increase', 'A price goes from $60 to $75. Find the percentage increase.', [
      ['kai', 'Increase.', '75 − 60 = 15'],
      ['jessie', 'Over the first amount.', '15/60 = 25%'],
    ]],
  },
  'tb6-c5-parts': {
    ex: ['Radius and diameter', 'A circle has a diameter of 26 cm. Find the radius.', [
      ['kai', 'The radius is half the diameter.', '26 ÷ 2'],
      ['jessie', 'Radius.', '= 13 cm'],
    ]],
  },
  'tb6-c5-circum': {
    ex: ['Circumference from radius', 'A wheel has a radius of 21 cm. Find its circumference. (π = 22/7)', [
      ['kai', 'Diameter = 2 × 21.', '42 cm'],
      ['jessie', 'C = π × d.', '22/7 × 42 = 132 cm'],
    ]],
  },
  'tb6-c5-semiper': {
    ex: ['Quarter circle', 'A quarter circle has a radius of 7 cm. Find its perimeter. (π = 22/7)', [
      ['kai', 'Arc: 1/4 of 44.', '11 cm'],
      ['jessie', 'Add two radii.', '11 + 7 + 7 = 25 cm'],
    ]],
  },
  'tb6-c5-area': {
    ex: ['Area from diameter', 'A circle has a diameter of 20 cm. Find its area. (π = 3.14)', [
      ['kai', 'Radius first.', 'r = 10 cm'],
      ['jessie', 'π × r × r.', '3.14 × 10 × 10 = 314 cm²'],
    ]],
  },
  'tb6-c5-semiarea': {
    ex: ['Semicircle area', 'A semicircle has a diameter of 14 cm. Find its area. (π = 22/7)', [
      ['kai', 'Radius 7: circle area.', '22/7 × 7 × 7 = 154'],
      ['jessie', 'Half of it.', '154 ÷ 2 = 77 cm²'],
    ]],
  },
  'tb6-c6-side': {
    ex: ['Find the length', 'A cuboid is 900 cm³. Its breadth is 10 cm and height is 6 cm. Find its length.', [
      ['kai', 'Breadth × height.', '10 × 6 = 60'],
      ['jessie', 'Length = volume ÷ 60.', '900 ÷ 60 = 15 cm'],
    ]],
  },
  'tb6-c6-face': {
    ex: ['Find the base area', 'A tank holds 24 000 cm³ of water, 30 cm deep. Find its base area.', [
      ['kai', 'Base area = volume ÷ height.', '24 000 ÷ 30'],
      ['jessie', 'Base area.', '= 800 cm²'],
    ]],
  },
  'tb6-c7-find': {
    ex: ['Average of money', 'Ali saved $12, $18, $15 and $11. Find the average.', [
      ['kai', 'Total.', '12 + 18 + 15 + 11 = 56'],
      ['jessie', 'Divide by 4.', '56 ÷ 4 = $14'],
    ]],
  },
  'tb6-c7-total': {
    ex: ['Total from an average', '8 pupils have an average of 35 marbles each. How many marbles altogether?', [
      ['kai', 'Total = average × number.', '35 × 8'],
      ['jessie', 'Total.', '= 280'],
    ]],
  },
  'tb6-c7-number': {
    ex: ['How many days?', 'Mei read 180 pages at an average of 15 pages a day. How many days?', [
      ['kai', 'Number = total ÷ average.', '180 ÷ 15'],
      ['jessie', 'Days.', '= 12'],
    ]],
  },
  'tb6-c8-expr': {
    ex: ['Write an expression', 'Ravi has p stickers. He gives away 5, then doubles the rest. Write an expression.', [
      ['kai', 'Give away 5.', 'p − 5'],
      ['jessie', 'Double the rest.', '2 × (p − 5)'],
    ], 'When p = 12: 2 × 7 = *14*.'],
  },
  'tb6-c8-simp': {
    ex: ['Collect like terms', 'Simplify 6a + 9 − 2a − 4.', [
      ['kai', 'a terms: 6a − 2a.', '4a'],
      ['jessie', 'Numbers: 9 − 4.', '4a + 5'],
    ]],
  },
}

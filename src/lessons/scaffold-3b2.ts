import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3B, chapters 11 to 13. */
export const SC_3B2: Scaffolds = {
  'tb3b-c11-mcm/mc-match': ['how: 1 m = 100 cm. Take out the hundreds of centimetres as metres.', '235 cm = 200 cm + 35 cm = *2 m 35 cm*.', '408 cm = 400 cm + 8 cm = *4 m 8 cm*.', '170 cm = 100 cm + 70 cm = *1 m 70 cm*.', '95 cm is less than 100 cm: *0 m 95 cm*.'],
  'tb3b-c11-mcm/mc-chk': [
    [['1 m = 100 cm.', '3 m = 3 × 100 cm.', '= *300 cm*.'], ['30 cm uses 10 cm in a metre.', 'Yes! 3 × 100 = 300.', '3000 cm uses 1000 cm in a metre. That is for km and m.', '3 cm forgets to change the unit.'], 'How many centimetres are in 3 m.'],
    [['5 m = 500 cm.', 'Add the 6 cm: 500 + 6.', '= *506 cm*.'], ['56 cm writes 5 and 6 side by side.', '560 cm puts the 6 in the tens place.', 'Yes! 500 + 6 = 506.', '5006 cm uses 1000 cm in a metre.'], 'How many centimetres are in 5 m 6 cm.'],
    [['200 cm = 2 m.', '60 cm is left over.', '260 cm = *2 m 60 cm*.'], ['Yes! 200 cm + 60 cm.', '26 m is 2600 cm.', '2 m 6 cm is 206 cm.', '20 m 60 cm is 2060 cm.'], 'How to write 260 cm in m and cm.'],
  ],
  'tb3b-c11-kmm/km-chk': [
    [['1 km = 1000 m.', '4 km = 4 × 1000 m.', '= *4000 m*.'], ['40 m is far too short.', '400 m uses 100 m in a km.', 'Yes! 4 × 1000 = 4000.', '4 m forgets to change the unit.'], 'How many metres are in 4 km.'],
    [['1 km = 1000 m.', 'Add the 80 m: 1000 + 80.', '= *1080 m*.'], ['180 m forgets the km is 1000 m.', 'Yes! Metres take three places: 080.', '1800 m is 1 km 800 m.', '1008 m is 1 km 8 m.'], 'How many metres are in 1 km 80 m.'],
    [['6000 m = 6 km.', '300 m is left over.', '6300 m = *6 km 300 m*.'], ['Yes! 6000 m + 300 m.', '63 km is 63 000 m.', '6 km 30 m is 6030 m.', '630 km is far too far.'], 'How to write 6300 m in km and m.'],
  ],
  'tb3b-c11-kgg/kg-tf': [
    [['1 kg = 1000 g.', '3 kg = 3 × 1000 g.', '= 3000 g. True.']],
    [['4 kg = 4000 g.', 'Add the 250 g: 4000 + 250 = 4250.', 'Grams take three places: 250, not 025.'], '4 kg 250 g = *4250 g*'],
    [['1000 g = 1 kg.', '1080 g = 1000 g + 80 g.', '= 1 kg 80 g. True.']],
  ],
  'tb3b-c11-kgg/kg-chk': [
    [['Each small mark is 100 g.', 'The pointer is 2 marks past 3 kg.', '3 kg + 200 g = *3 kg 200 g*.'], ['3 kg 2 g counts each mark as 1 g.', 'Yes! 2 marks of 100 g.', '2 kg 300 g swaps the numbers.', '32 kg reads the digits side by side.'], 'The mass on the scale.'],
    [['4 kg = 4000 g.', 'Add the 250 g.', '4000 + 250 = *4250 g*.'], ['425 g forgets that 4 kg is 4000 g.', 'Yes! Three places for the grams.', '4025 g is 4 kg 25 g.', '4205 g is 4 kg 205 g.'], 'How many grams are in 4 kg 250 g.'],
    [['1000 g = 1 kg.', '80 g is left over.', '1080 g = *1 kg 80 g*.'], ['Yes! 1000 g + 80 g.', '1 kg 800 g is 1800 g.', '10 kg 80 g is 10 080 g.', '108 kg is far too heavy.'], 'How to write 1080 g in kg and g.'],
  ],
  'tb3b-c11-ml/ml-tf': [
    [['A can of drink holds about 330 ml.', 'A cup holds a little less.', 'About 250 ml is right. True.']],
    [['A spoon holds only a little liquid.', 'Small amounts are measured in ml.', 'True.']],
    [['The water level is the *top* of the water.', 'Read the mark it reaches, at eye level.', 'Not the bottom of the beaker.'], 'We read a beaker at the *top* of the water.'],
  ],
  'tb3b-c11-ml/ml-chk': [
    [['Each big mark is 100 ml.', 'The water reaches the 6th big mark.', '6 × 100 = *600 ml*.'], ['6 ml forgets each mark is 100 ml.', '60 ml counts each mark as 10 ml.', 'Yes! 6 big marks of 100 ml.', '650 ml is one small mark too high.'], 'How much water is in the beaker.'],
    [['Each small mark is 50 ml.', 'The water is at 200 ml and one small mark more.', '200 + 50 = *250 ml*.'], ['Yes! 200 ml and 50 ml more.', '200 ml forgets the small mark.', '300 ml is above the water.', '25 ml is far too little.'], 'How much water is in the beaker.'],
  ],
  'tb3b-c11-lml/lm-match': ['how: Which smaller unit goes with each big unit? Remember the one that uses 100.', 'A kilometre is *1000 m*.', 'A kilogram is *1000 g*.', 'A litre is *1000 ml*.', 'A metre is only *100 cm*.'],
  'tb3b-c11-lml/lm-chk': [
    [['1 ℓ = 1000 ml.', '2 ℓ = 2 × 1000 ml.', '= *2000 ml*.'], ['200 ml uses 100 ml in a litre.', 'Yes! 2 × 1000 = 2000.', '20 ml is far too little.', '2100 ml adds 100 ml.'], 'How many millilitres are in 2 ℓ.'],
    [['4 ℓ = 4000 ml.', 'Add the 5 ml. Millilitres take three places: 005.', '= *4005 ml*.'], ['45 ml writes 4 and 5 side by side.', '4500 ml is 4 ℓ 500 ml.', 'Yes! 4000 + 5 = 4005.', '4050 ml is 4 ℓ 50 ml.'], 'How many millilitres are in 4 ℓ 5 ml.'],
    [['1000 ml = 1 ℓ.', '750 ml is left over.', '1750 ml = *1 ℓ 750 ml*.'], ['Yes! 1000 ml + 750 ml.', '17 ℓ 50 ml is 17 050 ml.', '1 ℓ 75 ml is 1075 ml.', '175 ℓ is far too much.'], 'How to write 1750 ml in ℓ and ml.'],
  ],
  'tb3b-c11-word/mw-chk': [
    [['Add km: 2 + 1 = 3 km. Add m: 600 + 700 = 1300 m.', '1300 m = 1 km 300 m.', '3 km + 1 km 300 m = *4 km 300 m*.'], ['3 km 1300 m does not rename the metres.', 'Yes! Rename 1000 m as 1 km.', '4 km 1300 m renames but keeps all 1300 m.', '3 km 300 m forgets the renamed km.'], 'The total distance.'],
    [['3 m = 2 m 100 cm.', 'Subtract: 2 m − 1 m = 1 m. 100 cm − 45 cm = 55 cm.', 'The answer is *1 m 55 cm*.'], ['2 m 45 cm subtracts only 1 m.', 'Yes! Check: 1 m 55 cm + 1 m 45 cm = 3 m.', '1 m 65 cm subtracts the cm wrongly.', '2 m 55 cm forgets to take 1 m.'], 'How much ribbon is left.'],
    [['4 bags at 750 g: 4 × 750 g.', '4 × 750 = 3000 g.', '3000 g = *3 kg*.'], ['Yes! 3000 g is 3 kg.', '2 kg 800 g is 200 g short.', '30 kg is ten times too heavy.', '3 kg 750 g adds an extra bag.'], 'The mass of 4 bags.'],
  ],
  'tb3b-c12-units/ar-tf': [
    [['Area is the flat surface a figure covers.', 'We measure it by counting squares.', 'True.']],
    [['4 whole squares.', '2 half squares make 1 whole square.', '4 + 1 = 5 square units, not 6.'], '4 whole squares and 2 half squares make *5* square units.'],
    [['Arrange 6 squares in a row, or in 2 rows of 3.', 'The shapes are different.', 'Both cover 6 squares: same area. True.']],
  ],
  'tb3b-c12-units/ar-chk': [
    [['Count every square in the figure.', 'Count row by row so none is missed.', 'There are *8* squares: 8 square units.'], ['Yes! 8 squares.', '6 misses some squares.', '12 counts squares outside the figure.', '4 counts only half of them.'], 'The area of the figure.'],
    [['3 whole squares.', '4 half squares make 2 whole squares.', '3 + 2 = *5 square units*.'], ['7 counts each half as a whole.', 'Yes! 3 + 2 = 5.', '4 counts the halves as only 1.', '3 forgets the halves.'], 'The total area.'],
  ],
  'tb3b-c12-cm2/cm2-chk': [
    [['Area is counted in square units.', 'Square centimetres have a little 2: cm².', 'Write *8 cm²*.'], ['8 cm is a length, not an area.', 'Yes! cm² means square centimetres.', 'The 2 goes after cm, not after 8.', 'm² is square metres, much bigger.'], 'How to write 8 square centimetres.'],
    [['Each small square is 1 cm².', 'Count the 1-cm squares: 10.', 'The area is *10 cm²*.'], ['7 cm² misses some squares.', 'Yes! 10 squares.', '10 cm is a length. Area needs cm².', '14 cm² counts the edge, not the squares.'], 'The area of the figure.'],
  ],
  'tb3b-c12-m2/m2-match': ['how: Small things use cm². Big things use m².', 'A stamp is tiny: *cm²*.', 'A classroom floor is big: *m²*.', 'An exercise book fits on a desk: *cm²*.', 'A football field is huge: *m²*.'],
  'tb3b-c12-m2/m2-chk': [
    [['A carpet covers a floor.', 'Floors are big: many big table tops.', 'Use *m²*.'], ['cm² is for small things, like a card.', 'Yes! A carpet is measured in m².'], 'Which unit suits a carpet.'],
    [['A playing card fits in your hand.', 'Small things use square centimetres.', 'Use *cm²*.'], ['Yes! A card is a few cm².', 'm² is far too big for a card.'], 'Which unit suits a playing card.'],
  ],
  'tb3b-c12-pcm/pe-chk': [
    [['A square has 4 equal sides.', 'Add them: 4 + 4 + 4 + 4.', 'The perimeter is *16 cm*.'], ['Yes! 4 × 4 = 16.', '8 cm adds only 2 sides.', '16 cm² is an area unit. Perimeter is a length.', '12 cm adds only 3 sides.'], 'The perimeter of the square.'],
    [['Perimeter: add every side.', '5 + 6 + 7.', '= *18 cm*.'], ['17 cm is 1 short.', 'Yes! 5 + 6 + 7 = 18.', '210 cm multiplies the sides.', '11 cm adds only 2 sides.'], 'The perimeter of the triangle.'],
  ],
  'tb3b-c12-pm/pm-chk': [
    [['A rectangle has 2 lengths and 2 widths.', '40 + 25 + 40 + 25.', '= *130 m*.'], ['65 m adds only 2 sides.', 'Yes! All four sides.', '1000 m multiplies: that is the area.', '105 m adds 3 sides.'], 'The perimeter of the field.'],
    [['A square room has 4 equal sides.', '6 + 6 + 6 + 6 = 24.', 'The perimeter is *24 m*.'], ['Yes! 4 × 6 = 24.', '36 m is 6 × 6: that is the area number.', '12 m adds only 2 sides.', '36 m² is the area, not the perimeter.'], 'The perimeter of the room.'],
  ],
  'tb3b-c12-rect/re-chk': [
    [['Area of a rectangle = length × breadth.', '7 × 5 = 35.', 'The area is *35 cm²*.'], ['Yes! 7 × 5 = 35.', '24 cm² is the perimeter number.', '12 cm² adds 7 and 5.', '35 cm is a length. Area needs cm².'], 'The area of the rectangle.'],
    [['Perimeter: add all four sides.', '7 + 5 + 7 + 5.', '= *24 cm*.'], ['35 cm is the area number.', 'Yes! 7 + 5 + 7 + 5 = 24.', '12 cm adds only 2 sides.', '24 cm² is an area unit.'], 'The perimeter of the rectangle.'],
    [['A square has 4 equal sides: 20 ÷ 4 = 5 m.', 'Area = side × side.', '5 × 5 = *25 m²*.'], ['20 m² uses the perimeter as the area.', '16 m² uses sides of 4 m.', 'Yes! 5 × 5 = 25.', '100 m² multiplies 20 by 5.'], 'The area of the square.'],
  ],
  'tb3b-c13-sec/se-chk': [
    [['1 min = 60 s.', '3 min = 3 × 60 s.', '= *180 s*.'], ['300 s uses 100 s in a minute.', 'Yes! 3 × 60 = 180.', '30 s is far too short.', '160 s is 20 s short.'], 'How many seconds are in 3 minutes.'],
    [['60 s = 1 min.', '100 − 60 = 40 s left over.', '100 s = *1 min 40 s*.'], ['Yes! 60 s + 40 s.', '1 min forgets the 40 s.', '10 min is 600 s.', '1 min 0 s forgets the 40 s.'], 'How to write 100 s in minutes and seconds.'],
    [['5 seconds is very quick: count 1 to 5.', 'Brushing teeth and eating lunch take minutes.', '*Clapping 5 times* takes about 5 seconds.'], ['Brushing your teeth takes about 2 minutes.', 'Yes! Very quick.', 'Eating lunch takes many minutes.'], 'Which takes about 5 seconds.'],
  ],
  'tb3b-c13-h24/h24-match': ['how: Morning hours stay the same. After noon, add 12. Just after midnight is 00.', '4.10 p.m.: 4 + 12 = *16 10*.', '6.45 a.m.: morning, so *06 45*.', '10.30 p.m.: 10 + 12 = *22 30*.', '12.15 a.m. is just after midnight: *00 15*.'],
  'tb3b-c13-h24/h24-chk': [
    [['4.10 p.m. is after noon.', 'Add 12 to the hours: 4 + 12 = 16.', '24-hour time: *16 10*.'], ['04 10 is 4.10 in the morning.', 'Yes! 4 + 12 = 16.', '14 10 adds 10, not 12.', '41 0 is not a time.'], '4.10 p.m. in 24-hour time.'],
    [['06 is less than 12: it is morning.', 'Morning is a.m.', '06 45 = *6.45 a.m.*'], ['Yes! Before noon.', '6.45 p.m. would be 18 45.', '18.45 p.m. is not a 12-hour time.', '4.45 p.m. would be 16 45.'], '06 45 in 12-hour time.'],
    [['22 is 12 or more: it is after noon.', 'Take away 12: 22 − 12 = 10.', '22 30 = *10.30 p.m.*'], ['2.30 p.m. takes away 20.', '10.30 a.m. would be 10 30.', 'Yes! 22 − 12 = 10, and it is p.m.', '12.30 p.m. would be 12 30.'], '22 30 in 12-hour time.'],
  ],
  'tb3b-c13-dur/du-chk': [
    [['09 15 → 10 00 is 45 min.', '10 00 → 11 00 is 1 h.', 'Total: *1 h 45 min*.'], ['Yes! 45 min + 1 h.', '1 h 85 min subtracts like numbers. An hour has 60 min.', '2 h 15 min is too long.', '1 h 15 min counts the first jump wrongly.'], 'How long it is from 09 15 to 11 00.'],
    [['3.50 p.m. → 4.00 p.m. is 10 min.', '30 min more: 4.30 p.m.', 'It ends at *4.30 p.m.*'], ['Yes! 10 min + 30 min = 40 min.', '3.90 p.m. is not a time. An hour has 60 min.', '4.10 p.m. adds only 20 min.', '4.40 p.m. adds 50 min.'], 'When the game ends.'],
    [['Count back from 18 00.', 'Back 2 h: 16 00. Back 15 min: 15 45.', 'It started at *15 45*.'], ['16 15 counts back 15 min the wrong way.', 'Yes! 2 h 15 min before 18 00.', '20 15 counts forward.', '15 15 counts back 2 h 45 min.'], 'When the trip started.'],
  ],
}

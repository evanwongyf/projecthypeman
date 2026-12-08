import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3B, chapters 11 to 13. */
export const SC_3B2: Scaffolds = {
  'tb3b-c11-mcm/mc-match': ['how: 1 m = 100 cm. Take out each 100 cm as 1 m.', '235 cm = 200 cm + 35 cm = *2 m 35 cm*', '408 cm = 400 cm + 8 cm = *4 m 8 cm*', '170 cm = 100 cm + 70 cm = *1 m 70 cm*', '95 cm is less than 100 cm, so 95 cm = *0 m 95 cm*'],
  'tb3b-c11-mcm/mc-chk': [
    [['1 m = 100 cm', '3 m = 3 × 100 cm || 3 metres', '= *300 cm*'], ['30 cm takes 1 m as 10 cm. 1 m = 100 cm.', '3 × 100 cm = 300 cm.', '3000 cm takes 1 m as 1000 cm. 1000 is for km and m.', '3 cm changes the unit but not the number.'], 'How many centimetres are in 3 m.'],
    [['5 m = 5 × 100 cm = 500 cm || 1 m = 100 cm', '500 cm + 6 cm = *506 cm* || add the 6 cm'], ['56 cm writes the 5 and the 6 side by side.', '560 cm puts the 6 in the tens place. It is 6 cm.', '500 cm + 6 cm = 506 cm.', '5006 cm takes 1 m as 1000 cm. 1 m = 100 cm.'], 'How many centimetres are in 5 m 6 cm.'],
    [['260 cm = 200 cm + 60 cm || take out the hundreds of centimetres', '200 cm = 2 m || 1 m = 100 cm', '260 cm = *2 m 60 cm*'], ['200 cm + 60 cm = 2 m 60 cm.', '26 m is 2600 cm.', '2 m 6 cm is 206 cm.', '20 m 60 cm is 2060 cm.'], 'How to write 260 cm in m and cm.'],
  ],
  'tb3b-c11-kmm/km-chk': [
    [['1 km = 1000 m', '4 km = 4 × 1000 m || 4 kilometres', '= *4000 m*'], ['40 m is far too short. 1 km = 1000 m.', '400 m takes 1 km as 100 m. 1 km = 1000 m.', '4 × 1000 m = 4000 m.', '4 m changes the unit but not the number.'], 'How many metres are in 4 km.'],
    [['1 km = 1000 m', '1000 m + 80 m = *1080 m* || add the 80 m'], ['180 m forgets that 1 km is 1000 m.', '1000 m + 80 m = 1080 m. The metres take three places: 080.', '1800 m is 1 km 800 m.', '1008 m is 1 km 8 m.'], 'How many metres are in 1 km 80 m.'],
    [['6300 m = 6000 m + 300 m || take out the thousands of metres', '6000 m = 6 km || 1 km = 1000 m', '6300 m = *6 km 300 m*'], ['6000 m + 300 m = 6 km 300 m.', '63 km is 63 000 m.', '6 km 30 m is 6030 m.', '630 km is 630 000 m.'], 'How to write 6300 m in km and m.'],
  ],
  'tb3b-c11-kgg/kg-tf': [
    [['1 kg = 1000 g', '3 kg = 3 × 1000 g || 3 kilograms', '= *3000 g*']],
    [['4 kg = 4 × 1000 g = 4000 g || 1 kg = 1000 g', '4000 g + 250 g = *4250 g* || add the 250 g', 'The grams take three places: 250, not 025.'], '4 kg 250 g = *4250 g*'],
    [['1080 g = 1000 g + 80 g || take out the thousands of grams', '1000 g = 1 kg', '1080 g = *1 kg 80 g*']],
  ],
  'tb3b-c11-kgg/kg-chk': [
    [['There are 10 small marks between 3 kg and 4 kg, so each small mark is 100 g.', 'The pointer is 2 small marks past 3 kg.', '2 × 100 g = 200 g || 2 marks of 100 g', 'The scale shows *3 kg 200 g*.'], ['3 kg 2 g counts each mark as 1 g. Each mark is 100 g.', 'The pointer is 2 marks of 100 g past 3 kg.', '2 kg 300 g swaps the numbers. The pointer is past 3 kg.', '32 kg reads the digits side by side.'], 'The mass shown on the scale.'],
    [['4 kg = 4 × 1000 g = 4000 g || 1 kg = 1000 g', '4000 g + 250 g = *4250 g* || add the 250 g'], ['425 g forgets that 4 kg is 4000 g.', '4000 g + 250 g = 4250 g.', '4025 g is 4 kg 25 g.', '4205 g is 4 kg 205 g.'], 'How many grams are in 4 kg 250 g.'],
    [['1080 g = 1000 g + 80 g || take out the thousands of grams', '1000 g = 1 kg', '1080 g = *1 kg 80 g*'], ['1000 g + 80 g = 1 kg 80 g.', '1 kg 800 g is 1800 g.', '10 kg 80 g is 10 080 g.', '108 kg is 108 000 g.'], 'How to write 1080 g in kg and g.'],
  ],
  'tb3b-c11-ml/ml-tf': [
    [['A can of drink holds about 330 ml.', 'A cup holds a little less than a can.', 'So *about 250 ml* is right for a cup.']],
    [['A spoon holds only a little liquid.', 'We measure small amounts of liquid in millilitres.', 'So a spoon of medicine is measured in *ml*.']],
    [['The amount of water is shown by the top of the water.', 'Read the mark that the top of the water reaches, with your eyes level with it.', 'We read at the *top* of the water, not the bottom.'], 'We read a beaker at the *top* of the water.'],
  ],
  'tb3b-c11-ml/ml-chk': [
    [['Each big mark on the beaker is 100 ml.', 'The top of the water is at the 6th big mark.', '6 × 100 ml = *600 ml* || 6 big marks of 100 ml'], ['6 ml forgets that each mark is 100 ml.', '60 ml counts each mark as 10 ml. Each big mark is 100 ml.', '6 big marks of 100 ml make 600 ml.', '650 ml is one small mark above the water.'], 'How much water is in the beaker.'],
    [['Each small mark on the beaker is 50 ml.', 'The top of the water is 1 small mark above 200 ml.', '200 ml + 50 ml = *250 ml* || 1 small mark more'], ['200 ml and 1 small mark of 50 ml make 250 ml.', '200 ml forgets the 1 small mark above it.', '300 ml is above the top of the water.', '25 ml is far too little. Each small mark is 50 ml.'], 'How much water is in the beaker.'],
  ],
  'tb3b-c11-lml/lm-match': ['how: Which smaller unit goes with each bigger unit? Remember the one that uses 100.', 'A kilometre is *1000 m*.', 'A kilogram is *1000 g*.', 'A litre is *1000 ml*.', 'A metre is only *100 cm*.'],
  'tb3b-c11-lml/lm-chk': [
    [['1 ℓ = 1000 ml', '2 ℓ = 2 × 1000 ml || 2 litres', '= *2000 ml*'], ['200 ml takes 1 ℓ as 100 ml. 1 ℓ = 1000 ml.', '2 × 1000 ml = 2000 ml.', '20 ml is far too little.', '2100 ml is 2 ℓ 100 ml.'], 'How many millilitres are in 2 ℓ.'],
    [['4 ℓ = 4 × 1000 ml = 4000 ml || 1 ℓ = 1000 ml', '4000 ml + 5 ml = *4005 ml* || add the 5 ml'], ['45 ml writes the 4 and the 5 side by side.', '4500 ml is 4 ℓ 500 ml.', '4000 ml + 5 ml = 4005 ml.', '4050 ml is 4 ℓ 50 ml.'], 'How many millilitres are in 4 ℓ 5 ml.'],
    [['1750 ml = 1000 ml + 750 ml || take out the thousands of millilitres', '1000 ml = 1 ℓ', '1750 ml = *1 ℓ 750 ml*'], ['1000 ml + 750 ml = 1 ℓ 750 ml.', '17 ℓ 50 ml is 17 050 ml.', '1 ℓ 75 ml is 1075 ml.', '175 ℓ is 175 000 ml.'], 'How to write 1750 ml in ℓ and ml.'],
  ],
  'tb3b-c11-word/mw-chk': [
    [['2 km + 1 km = 3 km || add the kilometres', '600 m + 700 m = 1300 m || add the metres', '1300 m = 1 km 300 m || rename 1000 m as 1 km', '3 km + 1 km 300 m = *4 km 300 m*'], ['3 km 1300 m does not rename 1000 m as 1 km.', 'Rename 1000 m as 1 km: 4 km 300 m.', '4 km 1300 m adds the renamed 1 km but keeps all 1300 m.', '3 km 300 m forgets the 1 km renamed from 1300 m.'], 'The total distance.'],
    [['3 m = 2 m 100 cm || rename 1 m as 100 cm', '2 m − 1 m = 1 m || subtract the metres', '100 cm − 45 cm = 55 cm || subtract the centimetres', '*1 m 55 cm* of ribbon is left.'], ['2 m 45 cm takes away only the 1 m, not the 45 cm.', 'Check: 1 m 55 cm + 1 m 45 cm = 3 m.', '1 m 65 cm is not the answer. Check: 1 m 65 cm + 1 m 45 cm = 3 m 10 cm.', '2 m 55 cm takes away only the 45 cm, not the 1 m.'], 'How much ribbon is left.'],
    [['4 bags of 750 g: multiply.', '4 × 750 g = 3000 g || 4 bags of 750 g', '3000 g = *3 kg* || 1000 g = 1 kg'], ['3000 g is 3 kg.', '2 kg 800 g is 200 g short. 4 × 750 = 3000.', '30 kg is 10 times too heavy.', '3 kg 750 g is the mass of 5 bags, not 4.'], 'The mass of 4 bags of flour.'],
  ],
  'tb3b-c12-units/ar-tf': [
    [['Area is the amount of flat surface a figure covers.', 'We measure it by counting the squares that cover the figure.', 'So the statement describes *area*.']],
    [['There are 4 whole squares.', '2 half squares = 1 whole square || 2 halves make 1 whole', '4 + 1 = *5* square units || whole squares + squares from the halves'], '4 whole squares and 2 half squares make *5* square units.'],
    [['Arrange 6 squares in one row, or in 2 rows of 3.', 'The two figures have different shapes.', 'Both cover 6 squares, so they have the *same area*.']],
  ],
  'tb3b-c12-units/ar-chk': [
    [['Count every square in the figure.', 'Count row by row so that no square is missed or counted twice.', 'There are 8 squares, so the area is *8 square units*.'], ['The figure covers 8 squares.', '6 misses some of the squares.', '12 counts squares outside the figure.', '4 counts only half of the squares.'], 'The area of the figure.'],
    [['There are 3 whole squares.', '4 half squares = 2 whole squares || 2 halves make 1 whole', '3 + 2 = *5* square units || whole squares + squares from the halves'], ['7 counts each half square as a whole square.', '3 whole squares and 2 squares from the halves make 5 square units.', '4 counts the 4 halves as only 1 whole square.', '3 forgets the half squares.'], 'The total area.'],
  ],
  'tb3b-c12-cm2/cm2-chk': [
    [['Area is measured in square units.', 'Square centimetres are written with a small 2 after cm: cm².', 'We write *8 cm²*.'], ['8 cm is a length, not an area.', 'cm² means square centimetres.', 'The small 2 goes after cm, not after the 8.', 'm² is square metres, a much bigger unit.'], 'How to write 8 square centimetres.'],
    [['Each small square is 1 cm².', 'Count the 1-cm squares that cover the figure: 10.', 'The area is *10 cm²*.'], ['7 cm² misses some of the squares.', 'The figure covers 10 squares of 1 cm².', '10 cm is a length. Area is measured in cm².', '14 cm² counts squares that are not in the figure.'], 'The area of the figure.'],
  ],
  'tb3b-c12-m2/m2-match': ['how: Small things are measured in cm². Big things are measured in m².', 'A stamp is tiny: *cm²*.', 'A classroom floor is big: *m²*.', 'An exercise book fits on a desk: *cm²*.', 'A football field is huge: *m²*.'],
  'tb3b-c12-m2/m2-chk': [
    [['A carpet covers a floor.', 'A floor is big. Big areas are measured in square metres.', 'Use *m²*.'], ['cm² is for small things, like a card.', 'A carpet covers a big area, so we use m².'], 'Which unit is best for a carpet.'],
    [['A playing card fits in your hand.', 'Small areas are measured in square centimetres.', 'Use *cm²*.'], ['A playing card covers a small area, so we use cm².', 'm² is far too big for a playing card.'], 'Which unit is best for a playing card.'],
  ],
  'tb3b-c12-pcm/pe-chk': [
    [['The perimeter is the total length of all the sides.', 'A square has 4 equal sides.', '4 cm + 4 cm + 4 cm + 4 cm = *16 cm* || add all 4 sides'], ['4 × 4 cm = 16 cm.', '8 cm adds only 2 of the sides.', '16 cm² is a unit of area. Perimeter is a length, in cm.', '12 cm adds only 3 of the sides.'], 'The perimeter of the square.'],
    [['The perimeter is the total length of all the sides.', '5 cm + 6 cm + 7 cm = *18 cm* || add all 3 sides'], ['17 cm is 1 cm short. 5 + 6 + 7 = 18.', '5 + 6 + 7 = 18 cm.', '210 cm multiplies the sides. Perimeter means add.', '11 cm adds only 2 of the sides.'], 'The perimeter of the triangle.'],
  ],
  'tb3b-c12-pm/pm-chk': [
    [['A rectangle has 2 lengths and 2 breadths.', '40 m + 25 m + 40 m + 25 m = *130 m* || add all 4 sides'], ['65 m adds only 1 length and 1 breadth.', '40 + 25 + 40 + 25 = 130 m.', '1000 m multiplies the length and breadth. That is the area, in m².', '105 m adds only 3 of the sides.'], 'The perimeter of the field.'],
    [['A square room has 4 equal sides.', '6 m + 6 m + 6 m + 6 m = *24 m* || add all 4 sides'], ['4 × 6 m = 24 m.', '36 is 6 × 6, the area of the room, not the perimeter.', '12 m adds only 2 of the sides.', '36 m² is the area of the room, not the perimeter.'], 'The perimeter of the room.'],
  ],
  'tb3b-c12-rect/re-chk': [
    [['Area of a rectangle = length × breadth', '7 cm × 5 cm = *35 cm²*'], ['7 × 5 = 35, so the area is 35 cm².', '24 is the perimeter: 7 + 5 + 7 + 5.', '12 adds 7 and 5. Area means multiply.', '35 cm is a length. Area is measured in cm².'], 'The area of the rectangle.'],
    [['The perimeter is the total length of all 4 sides.', '7 cm + 5 cm + 7 cm + 5 cm = *24 cm* || add all 4 sides'], ['35 is the area: 7 × 5.', '7 + 5 + 7 + 5 = 24 cm.', '12 cm adds only 2 of the sides.', '24 cm² is a unit of area. Perimeter is a length, in cm.'], 'The perimeter of the rectangle.'],
    [['A square has 4 equal sides.', '20 m ÷ 4 = 5 m || length of 1 side', 'Area of a square = side × side', '5 m × 5 m = *25 m²*'], ['20 m² uses the perimeter as the area.', '16 m² uses sides of 4 m. Each side is 20 ÷ 4 = 5 m.', 'Each side is 5 m, so the area is 5 × 5 = 25 m².', '100 m² multiplies the perimeter, 20, by the side, 5.'], 'The area of the square.'],
  ],
  'tb3b-c13-sec/se-chk': [
    [['1 min = 60 s', '3 min = 3 × 60 s || 3 minutes', '= *180 s*'], ['300 s takes 1 minute as 100 s. 1 min = 60 s.', '3 × 60 s = 180 s.', '30 s is less than 1 minute.', '160 s is 20 s short. 3 × 60 = 180.'], 'How many seconds are in 3 min.'],
    [['100 s = 60 s + 40 s || take out 60 s', '60 s = 1 min', '100 s = *1 min 40 s*'], ['60 s + 40 s = 1 min 40 s.', '1 min is only 60 s. 40 s are left over.', '10 min is 600 s.', '1 min 0 s forgets the 40 s left over.'], 'How to write 100 s in minutes and seconds.'],
    [['5 seconds is very short: about the time it takes to count from 1 to 5.', 'Brushing your teeth and eating lunch take minutes.', '*Clapping 5 times* takes about 5 seconds.'], ['Brushing your teeth takes about 2 minutes.', 'Clapping 5 times takes about 5 seconds.', 'Eating lunch takes many minutes.'], 'Which activity takes about 5 seconds.'],
  ],
  'tb3b-c13-h24/h24-match': ['how: Morning hours stay the same. After noon, add 12 to the hour. Just after midnight, the hour is 00.', '4.10 p.m.: 4 + 12 = 16, so *16 10*.', '6.45 a.m. is in the morning, so *06 45*.', '10.30 p.m.: 10 + 12 = 22, so *22 30*.', '12.15 a.m. is just after midnight, so *00 15*.'],
  'tb3b-c13-h24/h24-chk': [
    [['4.10 p.m. is after noon.', '4 + 12 = 16 || add 12 to the hour', '4.10 p.m. = *16 10*'], ['04 10 is 4.10 in the morning.', 'After noon, add 12 to the hour: 4 + 12 = 16.', '14 10 adds 10 to the hour. Add 12.', '41 0 is not a 24-hour time. It has 4 digits: 2 for the hour, 2 for the minutes.'], '4.10 p.m. in 24-hour time.'],
    [['The hour, 06, is less than 12, so the time is in the morning.', 'Morning times are a.m.', '06 45 = *6.45 a.m.*'], ['06 45 is before noon, so it is 6.45 a.m.', '6.45 p.m. would be 18 45.', '18.45 p.m. mixes the two clocks. There is no hour 18 in 12-hour time.', '4.45 p.m. would be 16 45.'], '06 45 in 12-hour time.'],
    [['The hour, 22, is more than 12, so the time is after noon.', '22 − 12 = 10 || take 12 from the hour', '22 30 = *10.30 p.m.*'], ['2.30 p.m. takes 20 from the hour. Take away 12.', '10.30 a.m. would be 10 30.', '22 − 12 = 10, and the time is after noon: 10.30 p.m.', '12.30 p.m. would be 12 30.'], '22 30 in 12-hour time.'],
  ],
  'tb3b-c13-dur/du-chk': [
    [['Count on from 09 15 to 11 00 in two jumps.', '09 15 → 10 00 = 45 min || count on to the next hour', '10 00 → 11 00 = 1 h || count on to 11 00', '45 min + 1 h = *1 h 45 min*'], ['45 min + 1 h = 1 h 45 min.', '1 h 85 min subtracts the times like whole numbers. An hour has 60 min, not 100.', '2 h 15 min is too long. It would end at 11 30.', '1 h 15 min is too short. It would end at 10 30.'], 'How long it is from 09 15 to 11 00.'],
    [['Count on 40 min from 3.50 p.m.', '3.50 p.m. → 4.00 p.m. = 10 min || count on to the next hour', '4.00 p.m. → 4.30 p.m. = 30 min || the other 30 min', '10 min + 30 min = 40 min || the whole 40 min', 'The game ends at *4.30 p.m.*'], ['10 min + 30 min = 40 min, so the game ends at 4.30 p.m.', '3.90 p.m. is not a time. An hour has only 60 minutes.', '4.10 p.m. is only 20 min after 3.50 p.m.', '4.40 p.m. is 50 min after 3.50 p.m.'], 'When the game ends.'],
    [['Count back 2 h 15 min from 18 00.', '18 00 → 16 00 || count back 2 h', '16 00 → 15 45 || count back 15 min', 'The trip started at *15 45*.'], ['16 15 counts the 15 min forward instead of back.', '2 h 15 min before 18 00 is 15 45.', '20 15 counts forward. The trip ended at 18 00, so count back.', '15 15 counts back 2 h 45 min.'], 'When the trip started.'],
  ],
}

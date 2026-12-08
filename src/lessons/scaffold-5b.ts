import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 5B, chapters 7 to 12. */
export const SC_5B: Scaffolds = {
  'tb5b-c7-mul10/dm-chk': [
    [['Multiplying by 10 moves every digit 1 place to the left.', '0.7 × 10 = *7* || 7 tenths become 7 ones'], ['7 tenths × 10 = 7 ones = 7.', '0.70 only adds a zero at the end. It is still 0.7.', '70 moves the digit 2 places. That is × 100.'], 'The answer to 0.7 × 10.'],
    [['Multiplying by 100 moves every digit 2 places to the left.', '1.36 × 100 = *136*'], ['Each digit moves 2 places left: 1.36 × 100 = 136.', '13.6 is 1.36 × 10.', '1360 is 1.36 × 1000.'], 'The answer to 1.36 × 100.'],
    [['Multiplying by 1000 moves every digit 3 places to the left.', '0.045 × 1000 = *45*'], ['Each digit moves 3 places left: 0.045 × 1000 = 45.', '4.5 is 0.045 × 100.', '450 is 0.045 × 10 000.'], 'The answer to 0.045 × 1000.'],
  ],
  'tb5b-c7-multens/dt-chk': [
    [['30 = 3 × 10', '0.8 × 3 = 2.4 || multiply by 3', '2.4 × 10 = *24* || then multiply by 10'], ['0.8 × 30 = 0.8 × 3 × 10 = 24.', '2.4 forgets to multiply by 10.', '240 multiplies by 100, not 10.'], 'The answer to 0.8 × 30.'],
    [['500 = 5 × 100', '1.2 × 5 = 6 || multiply by 5', '6 × 100 = *600* || then multiply by 100'], ['1.2 × 500 = 1.2 × 5 × 100 = 600.', '60 multiplies by 10, not 100.', '6000 multiplies by 1000, not 100.'], 'The answer to 1.2 × 500.'],
    [['4000 = 4 × 1000', '0.09 × 4 = 0.36 || multiply by 4', '0.36 × 1000 = *360* || then multiply by 1000'], ['0.09 × 4000 = 0.09 × 4 × 1000 = 360.', '36 is 0.09 × 400, not × 4000.', '3600 is 0.09 × 40 000, not × 4000.'], 'The answer to 0.09 × 4000.'],
  ],
  'tb5b-c7-div10/dd-chk': [
    [['Dividing by 10 moves every digit 1 place to the right.', '6.7 ÷ 10 = *0.67*'], ['Each digit moves 1 place right: 6.7 ÷ 10 = 0.67.', '67 is 6.7 × 10. The question divides.', '0.067 is 6.7 ÷ 100.'], 'The answer to 6.7 ÷ 10.'],
    [['Dividing by 100 moves every digit 2 places to the right.', '52 ÷ 100 = *0.52*'], ['Each digit moves 2 places right: 52 ÷ 100 = 0.52.', '5.2 is 52 ÷ 10.', '0.052 is 52 ÷ 1000.'], 'The answer to 52 ÷ 100.'],
    [['Dividing by 1000 moves every digit 3 places to the right.', '9.4 ÷ 1000 = *0.0094* || fill the empty places with zeros'], ['Each digit moves 3 places right: 9.4 ÷ 1000 = 0.0094.', '0.094 is 9.4 ÷ 100.', '0.94 is 9.4 ÷ 10.'], 'The answer to 9.4 ÷ 1000.'],
  ],
  'tb5b-c7-divtens/dv-chk': [
    [['Dividing by 40 is the same as dividing by 4, then by 10.', '3.6 ÷ 4 = 0.9 || divide by 4', '0.9 ÷ 10 = *0.09* || then divide by 10'], ['3.6 ÷ 40 = 3.6 ÷ 4 ÷ 10 = 0.09.', '0.9 forgets to divide by 10.', '9 is far too big. 3.6 ÷ 40 is less than 1.'], 'The answer to 3.6 ÷ 40.'],
    [['Dividing by 600 is the same as dividing by 6, then by 100.', '48 ÷ 6 = 8 || divide by 6', '8 ÷ 100 = *0.08* || then divide by 100'], ['48 ÷ 600 = 48 ÷ 6 ÷ 100 = 0.08.', '0.8 is 48 ÷ 60, not ÷ 600.', '8 is 48 ÷ 6 only. Divide by 100 as well.'], 'The answer to 48 ÷ 600.'],
    [['Dividing by 300 is the same as dividing by 3, then by 100.', '2.1 ÷ 3 = 0.7 || divide by 3', '0.7 ÷ 100 = *0.007* || then divide by 100'], ['Check: 0.007 × 300 = 2.1.', '0.07 is 2.1 ÷ 30, not ÷ 300.', '0.7 is 2.1 ÷ 3 only. Divide by 100 as well.'], 'The answer to 2.1 ÷ 300.'],
  ],
  'tb5b-c7-convert/cv-chk': [
    [['1 m = 100 cm', '0.54 × 100 = *54 cm* || m to cm: multiply by 100'], ['0.54 × 100 = 54.', '5.4 cm is 0.54 × 10.', '540 cm is 0.54 × 1000.'], '0.54 m in centimetres.'],
    [['1 km = 1000 m', '12.06 × 1000 = *12 060 m* || km to m: multiply by 1000'], ['12.06 × 1000 = 12 060.', '12 600 m reads 0.06 km as 0.6 km.', '1206 m is 12.06 × 100.'], '12.06 km in metres.'],
    [['1 kg = 1000 g', '901 ÷ 1000 = *0.901 kg* || g to kg: divide by 1000'], ['901 ÷ 1000 = 0.901.', '9.01 kg is 901 ÷ 100.', '90.1 kg is 901 ÷ 10.'], '901 g in kilograms.'],
  ],
  'tb5b-c7-word/dw-chk': [
    [['100 stickers cost $85, so divide by 100 to find the cost of 1 sticker.', '$85 ÷ 100 = *$0.85*'], ['$85 ÷ 100 = $0.85, which is 85 cents.', '$8.50 is $85 ÷ 10.', '$0.085 is $85 ÷ 1000.'], 'The cost of 1 sticker.'],
    [['0.03 ℓ × 60 = 1.8 ℓ || water in 60 minutes', '1 ℓ = 1000 ml', '1.8 × 1000 = *1800 ml* || ℓ to ml: multiply by 1000'], ['1.8 ℓ = 1800 ml.', '180 ml is 1.8 × 100. 1 ℓ = 1000 ml.', '18 ml is 1.8 × 10. 1 ℓ = 1000 ml.'], 'How many millilitres drip in 60 minutes.'],
  ],
  'tb5b-c8-rate/rt-chk': [
    [['Rate = amount ÷ time', '12 ℓ ÷ 6 min = *2 ℓ per min*'], ['12 ÷ 6 = 2 ℓ each minute.', '72 comes from multiplying. Rate = amount ÷ time.', '6 comes from subtracting. Rate = amount ÷ time.'], 'How many litres the tap fills in 1 minute.'],
    [['Pay = rate × number of hours', '$11 × 8 = *$88*'], ['8 hours at $11 an hour is $88.', '$19 adds 11 and 8. Multiply the rate by the hours.', '$80 is $10 × 8. The rate is $11.'], 'The pay for 8 hours.'],
    [['Time = number of words ÷ rate', '400 ÷ 80 = *5 min*'], ['Check: 5 × 80 = 400 words.', '320 is 400 − 80. Divide by the rate.', '50 min is 400 ÷ 8, not ÷ 80.'], 'How long it takes to type 400 words.'],
  ],
  'tb5b-c8-word/rw-chk': [
    [['The first hour costs $1.20.', '1 h 30 min − 1 h = 30 min || 1 extra half hour', '$1.20 + $0.60 = *$1.80* || first hour + 1 half hour'], ['First hour plus one half hour: $1.20 + $0.60 = $1.80.', '$1.20 forgets the extra half hour.', '$2.40 charges for two extra half hours. There is only one.'], 'The parking charge for 1 h 30 min.'],
    [['The first hour costs $40.', '3 h − 1 h = 2 h || extra hours', '2 × $25 = $50 || charge for the extra hours', '$40 + $50 = *$90*'], ['$40 + $50 = $90.', '$75 charges $25 for every hour, including the first.', '$120 charges $40 for every hour.'], 'The charge for 3 hours.'],
  ],
  'tb5b-c9-percent/pc-chk': [
    [['Per cent means out of 100.', '48 out of 100 = *48%*'], ['48 out of 100 squares are shaded: 48%.', '52% is the part not shaded.', '4.8% divides by 10. 48 out of 100 is 48%.'], 'The percentage of the squares shaded.'],
    [['The whole is 100%.', '100% − 48% = *52%* || whole − shaded part'], ['100% − 48% = 52%.', '48% is the shaded part.', '62% is not the answer. 100 − 48 = 52.'], 'The percentage not shaded.'],
    [['9% means 9 out of 100.', '9% = *9/100*'], ['9 out of 100 is 9/100.', '9/10 is 90%.', '1/9 is about 11%.'], '9% as a fraction.'],
  ],
  'tb5b-c9-convert/pv-match': ['how: Make each one out of 100, then read it as a percentage.', '9/25 = (9 × 4)/(25 × 4) = 36/100 = *36%*', '0.04 = 4/100 = *4%*', '13/20 = (13 × 5)/(20 × 5) = 65/100 = *65%*', '0.3 = 30/100 = *30%*'],
  'tb5b-c9-part/pp-chk': [
    [['12 out of 20 = 12/20', '12/20 = (12 × 5)/(20 × 5) = 60/100 || make the denominator 100', '60/100 = *60%*'], ['12/20 = 60/100 = 60%.', '12% forgets to make the denominator 100.', '40% is the other part: 8 out of 20.'], '12 out of 20 as a percentage.'],
    [['15% of 200 = 15/100 × 200', '= 15 × 2 || 200 ÷ 100 = 2', '= *30*'], ['15/100 × 200 = 15 × 2 = 30.', '15 forgets to multiply by 200 ÷ 100 = 2.', '300 is 15 × 20. 200 ÷ 100 = 2.'], 'The value of 15% of 200.'],
    [['42 out of 50 = 42/50', '42/50 = (42 × 2)/(50 × 2) = 84/100 || make the denominator 100', '84/100 = *84%*'], ['42/50 = 84/100 = 84%.', '42% forgets to make the denominator 100.', '92% is not the answer. 42 × 2 = 84.'], '42 out of 50 as a percentage.'],
  ],
  'tb5b-c9-pie/pi-tf': [
    [['The car sector is 25% of the circle.', '25% of 200 = 25/100 × 200 || 200 pupils', '= *50*']],
    [['50% of 200 = 100 || bus', '15% of 200 = 30 || walk', '100 − 30 = *70* || bus − walk']],
    [['40% + 35% = 75% || the two slices', '100% − 75% = *25%* || what is left'], 'Slices of 40% and 35% leave *25%*.'],
  ],
  'tb5b-c9-gst/gs-chk': [
    [['GST = 9% of $50', '9/100 × $50 = $450/100 || 9 × 50 = 450', '= *$4.50*'], ['9/100 × $50 = $4.50.', '$45 is 90% of $50, not 9%.', '$0.45 is 0.9% of $50, not 9%.'], 'The GST on a $50 dinner.'],
    [['10% of $200 = 10/100 × $200 = $20 || the discount', '$200 − $20 = *$180* || sale price = price − discount'], ['$200 − $20 = $180.', '$20 is the discount, not the sale price.', '$190 takes off only $10, which is 5%.'], 'The sale price of the bike.'],
    [['3% of $1000 = 3/100 × $1000 = $30 || interest for 1 year', '$1000 + $30 = *$1030* || add the interest'], ['$1000 + $30 = $1030.', '$1300 adds 30%, not 3%.', '$1003 adds 0.3%, not 3%.'], 'How much money there is after 1 year.'],
  ],
  'tb5b-c10-line/al-chk': [
    [['180° − 65° = *115°* || angles on a straight line add up to 180°'], ['Check: 65° + 115° = 180°.', '295° is 360° − 65°. These angles are on a straight line, so use 180°.', '25° is 90° − 65°. These angles are on a straight line, so use 180°.'], 'The other angle.'],
    [['30° + 90° = 120° || add the angles we know', '180° − 120° = *60°* || angles on a straight line add up to 180°'], ['Check: 30° + 90° + 60° = 180°.', '240° is 360° − 120°. The angles are on a straight line, so use 180°.', '120° is the sum of the two angles we know.'], 'The missing angle.'],
  ],
  'tb5b-c10-vert/av-chk': [
    [['The two angles are opposite each other where two straight lines cross.', 'The angle = *48°* || vertically opposite angles are equal'], ['Vertically opposite angles are equal, so the angle is 48°.', '132° is the angle next to 48°, not the opposite one.', '312° is 360° − 48°. Vertically opposite angles are equal.'], 'The angle vertically opposite 48°.'],
    [['The angle next to 48° is on the same straight line.', '180° − 48° = *132°* || angles on a straight line add up to 180°'], ['Check: 48° + 132° = 180°.', '48° is the vertically opposite angle, not the angle next to it.', '42° is 90° − 48°. The angles are on a straight line, so use 180°.'], 'The angle next to the 48° angle.'],
  ],
  'tb5b-c10-point/ap-chk': [
    [['150° + 120° = 270° || add the angles we know', '360° − 270° = *90°* || angles at a point add up to 360°'], ['Check: 150° + 120° + 90° = 360°.', '270° is the sum of the two angles we know.', '30° is 180° − 150°. Angles at a point add up to 360°.'], 'The missing angle.'],
    [['The four equal angles make a full turn.', '360° ÷ 4 = *90°* || angles at a point add up to 360°'], ['360° ÷ 4 = 90°: four right angles.', '45° is 360° ÷ 8. There are 4 angles.', '120° is 360° ÷ 3. There are 4 angles.'], 'The size of each angle.'],
  ],
  'tb5b-c11-types/tt-chk': [
    [['Look at each angle: 80°, 47° and 53°.', 'All three angles are less than 90°.', 'So the triangle is *acute-angled*.'], ['All three angles are less than 90°, so it is acute-angled.', 'An obtuse-angled triangle has one angle greater than 90°.', 'A right-angled triangle has one angle of exactly 90°.'], 'The type of triangle.'],
    [['The sides are 5 cm, 5 cm and 7 cm.', 'Two of the sides are equal.', 'A triangle with two equal sides is *isosceles*.'], ['Two equal sides make an isosceles triangle.', 'An equilateral triangle has all 3 sides equal.', 'The sides do not tell us there is a 90° angle.'], 'The type of triangle.'],
    [['A right-angled triangle has one angle of 90°.', 'An isosceles triangle has two equal angles.', 'Only *90°, 45°, 45°* has both a right angle and two equal angles.'], ['90°, 45°, 45° has a right angle and two equal angles.', '90°, 60°, 30° has a right angle, but no two angles are equal.', '60°, 60°, 60° is equilateral, with no right angle.'], 'Which set of angles is a right-angled isosceles triangle.'],
  ],
  'tb5b-c11-sum/ts-chk': [
    [['105° + 48° = 153° || add the angles we know', '180° − 153° = *27°* || angles in a triangle add up to 180°'], ['Check: 105° + 48° + 27° = 180°.', '207° is 360° − 153°. Angles in a triangle add up to 180°.', '37° is not the answer. Check: 105° + 48° + 37° = 190°.'], 'The third angle.'],
    [['90° + 55° = 145° || the right angle and the angle we know', '180° − 145° = *35°* || angles in a triangle add up to 180°'], ['Check: 90° + 55° + 35° = 180°.', '125° is 180° − 55°. Take away the right angle as well.', '45° is not the answer. Check: 90° + 55° + 45° = 190°.'], 'The third angle.'],
  ],
  'tb5b-c11-unknown/tu-chk': [
    [['180° − 40° = 140° || angles in a triangle add up to 180°', '140° ÷ 2 = *70°* || base angles of an isosceles triangle are equal'], ['Check: 40° + 70° + 70° = 180°.', '140° is both base angles together. Halve it.', '40° is the top angle, not a base angle.'], 'The size of each base angle.'],
    [['2 × 35° = 70° || base angles of an isosceles triangle are equal', '180° − 70° = *110°* || angles in a triangle add up to 180°'], ['Check: 35° + 35° + 110° = 180°.', '145° is 180° − 35°. There are two base angles of 35°.', '70° is the two base angles together, not the top angle.'], 'The size of the top angle.'],
  ],
  'tb5b-c11-draw/td-chk': [
    [['70° + 60° = 130° || add the angles we know', '∠R = 180° − 130° = *50°* || angles in a triangle add up to 180°'], ['Check: 70° + 60° + 50° = 180°.', '130° is ∠P + ∠Q, not ∠R.', '60° copies ∠Q. Use the angle sum of a triangle.'], 'The size of ∠R.'],
    [['A set square has a 90° corner built in.', 'Line one edge up with the line and draw along the other edge.', 'Use a *set square*: it is the quickest.'], ['The corner of a set square is exactly 90°.', 'A protractor can draw 90°, but it takes longer.', 'A compass draws circles and arcs, not right angles.'], 'The quickest tool for drawing a right angle.'],
  ],
  'tb5b-c12-para/pg-chk': [
    [['180° − 70° = 110° || adjacent angles of a parallelogram add up to 180°', 'Angle opposite 70° = 70° || opposite angles of a parallelogram are equal', 'The other three angles are *110°, 70°, 110°*.'], ['Adjacent angles add up to 180°, and opposite angles are equal.', 'Four angles of 70° add up to only 280°. The angles of a four-sided figure add up to 360°.', '20° is 90° − 70°. Adjacent angles add up to 180°.'], 'The other three angles.'],
    [['PQ and SR are opposite sides.', 'SR = PQ = *8 cm* || opposite sides of a parallelogram are equal'], ['Opposite sides of a parallelogram are equal, so SR = 8 cm.', '4 cm halves PQ. Opposite sides are equal.', '16 cm doubles PQ. Opposite sides are equal.'], 'The length of SR.'],
  ],
  'tb5b-c12-rhombus/rh-chk': [
    [['A rhombus has 4 equal sides.', '4 × 6 cm = *24 cm* || perimeter = 4 sides'], ['4 sides of 6 cm make 24 cm.', '12 cm counts only 2 of the sides.', '36 is 6 × 6. Perimeter adds the 4 sides.'], 'The perimeter of the rhombus.'],
    [['A rhombus is a parallelogram with 4 equal sides.', '180° − 50° = 130° || adjacent angles of a rhombus add up to 180°', 'Angle opposite 50° = 50° || opposite angles of a rhombus are equal', 'The other three angles are *130°, 50°, 130°*.'], ['Adjacent angles add up to 180°, and opposite angles are equal.', 'Four angles of 50° add up to only 200°. The angles of a four-sided figure add up to 360°.', '40° is 90° − 50°. Adjacent angles add up to 180°.'], 'The other three angles.'],
  ],
  'tb5b-c12-trap/tz-chk': [
    [['∠P and ∠S are between the parallel sides PQ and SR.', '∠P = 180° − 72° = *108°* || interior angles between parallel sides add up to 180°'], ['Check: 72° + 108° = 180°.', '72° copies ∠S. ∠P and ∠S add up to 180°.', '288° is 360° − 72°. ∠P and ∠S add up to 180°.'], 'The size of ∠P.'],
    [['A trapezium has parallel sides.', 'A four-sided figure with 2 pairs of parallel sides is a parallelogram.', 'So a trapezium has exactly *one* pair of parallel sides.'], ['A trapezium has exactly one pair of parallel sides.', 'Two pairs of parallel sides make a parallelogram.', 'A trapezium does have parallel sides: exactly one pair.'], 'How many pairs of parallel sides a trapezium has.'],
  ],
  'tb5b-c12-unknown/qu-chk': [
    [['180° − 98° = *82°* || adjacent angles of a parallelogram add up to 180°'], ['Check: 98° + 82° = 180°.', '98° is the opposite angle, not the next one.', '262° is 360° − 98°. Adjacent angles add up to 180°.'], 'The size of the next angle.'],
    [['∠Q and ∠R are between the parallel sides PQ and SR.', '∠Q = 180° − 50° = *130°* || interior angles between parallel sides add up to 180°'], ['Check: 50° + 130° = 180°.', '50° copies ∠R. ∠Q and ∠R add up to 180°.', '40° is 90° − 50°. ∠Q and ∠R add up to 180°.'], 'The size of ∠Q.'],
  ],
  'tb5b-c12-draw/qd-tf': [
    [['A rhombus has 4 equal sides and 2 pairs of parallel sides.', 'A square has 4 equal sides and 2 pairs of parallel sides.', 'So *every square is a rhombus*.']],
    [['A parallelogram has 2 pairs of parallel sides.', 'A trapezium has only 1 pair of parallel sides.', 'So a trapezium is *not* a parallelogram.'], 'A trapezium is *not* a parallelogram: it has *one* pair of parallel sides.'],
    [['All 4 sides of a rhombus are equal.', 'One side is 5 cm.', 'So *all 4 sides* are 5 cm.']],
  ],
}

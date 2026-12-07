import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 5B, chapters 7 to 12. */
export const SC_5B: Scaffolds = {
  'tb5b-c7-mul10/dm-chk': [
    [['× 10: every digit moves 1 place left.', '7 tenths become 7 ones.', '0.7 × 10 = *7*.'], ['Yes! 7 tenths × 10 = 7.', '0.70 just adds a zero. It is still 0.7.', '70 moves two places.'], 'The answer to 0.7 × 10.'],
    [['× 100: two places left.', '1.36 → 136.', 'The answer is *136*.'], ['Yes! Two places left.', '13.6 is × 10.', '1360 is × 1000.'], 'The answer to 1.36 × 100.'],
    [['× 1000: three places left.', '0.045 → 45.', 'The answer is *45*.'], ['Yes! Three places left.', '4.5 is × 100.', '450 is × 10 000.'], 'The answer to 0.045 × 1000.'],
  ],
  'tb5b-c7-multens/dt-chk': [
    [['30 = 3 × 10.', '0.8 × 3 = 2.4.', '2.4 × 10 = *24*.'], ['Yes! × 3, then × 10.', '2.4 forgets the × 10.', '240 is × 100.'], 'The answer to 0.8 × 30.'],
    [['500 = 5 × 100.', '1.2 × 5 = 6.', '6 × 100 = *600*.'], ['Yes! × 5, then × 100.', '60 is × 10.', '6000 is × 1000.'], 'The answer to 1.2 × 500.'],
    [['4000 = 4 × 1000.', '0.09 × 4 = 0.36.', '0.36 × 1000 = *360*.'], ['Yes! Three places left.', '36 is × 100.', '3600 is × 10 000.'], 'The answer to 0.09 × 4000.'],
  ],
  'tb5b-c7-div10/dd-chk': [
    [['÷ 10: every digit moves 1 place right.', '6.7 → 0.67.', 'The answer is *0.67*.'], ['Yes! One place right.', '67 multiplies.', '0.067 is ÷ 100.'], 'The answer to 6.7 ÷ 10.'],
    [['÷ 100: two places right.', '52 → 0.52.', 'The answer is *0.52*.'], ['Yes! Two places right.', '5.2 is ÷ 10.', '0.052 is ÷ 1000.'], 'The answer to 52 ÷ 100.'],
    [['÷ 1000: three places right.', '9.4 → 0.0094. Keep every place.', 'The answer is *0.0094*.'], ['Yes! Three places right.', '0.094 is ÷ 100.', '0.94 is ÷ 10.'], 'The answer to 9.4 ÷ 1000.'],
  ],
  'tb5b-c7-divtens/dv-chk': [
    [['÷ 40 = ÷ 4, then ÷ 10.', '3.6 ÷ 4 = 0.9.', '0.9 ÷ 10 = *0.09*.'], ['Yes! ÷ 4, then ÷ 10.', '0.9 forgets the ÷ 10.', '9 multiplies.'], 'The answer to 3.6 ÷ 40.'],
    [['÷ 600 = ÷ 6, then ÷ 100.', '48 ÷ 6 = 8.', '8 ÷ 100 = *0.08*.'], ['Yes! Two places right.', '0.8 is ÷ 60.', '8 is ÷ 6 only.'], 'The answer to 48 ÷ 600.'],
    [['÷ 300 = ÷ 3, then ÷ 100.', '2.1 ÷ 3 = 0.7.', '0.7 ÷ 100 = *0.007*.'], ['Yes! Check: 0.007 × 300 = 2.1.', '0.07 is ÷ 30.', '0.7 is ÷ 3 only.'], 'The answer to 2.1 ÷ 300.'],
  ],
  'tb5b-c7-convert/cv-chk': [
    [['1 m = 100 cm.', 'm to cm: × 100.', '0.54 × 100 = *54 cm*.'], ['Yes! 54 cm.', '5.4 cm is × 10.', '540 cm is × 1000.'], '0.54 m in centimetres.'],
    [['1 km = 1000 m.', 'km to m: × 1000.', '12.06 × 1000 = *12 060 m*.'], ['Yes! 12 060 m.', '12 600 m reads 0.06 as 0.6.', '1206 m is × 100.'], '12.06 km in metres.'],
    [['1 kg = 1000 g.', 'g to kg: ÷ 1000.', '901 ÷ 1000 = *0.901 kg*.'], ['Yes! 0.901 kg.', '9.01 kg is ÷ 100.', '90.1 kg is ÷ 10.'], '901 g in kilograms.'],
  ],
  'tb5b-c7-word/dw-chk': [
    [['100 stickers cost $85.', '1 sticker: $85 ÷ 100.', '= *$0.85*.'], ['Yes! 85 cents.', '$8.50 is ÷ 10.', '$0.085 is ÷ 1000.'], 'How much one sticker costs.'],
    [['60 min: 0.03 × 60 = 1.8 ℓ.', '1 ℓ = 1000 ml.', '1.8 × 1000 = *1800 ml*.'], ['Yes! 1800 ml.', '180 ml is × 100.', '18 ml is × 10.'], 'How many ml drip in 60 minutes.'],
  ],
  'tb5b-c8-rate/rt-chk': [
    [['Rate = amount ÷ time.', '12 ℓ ÷ 6 min.', '= *2 ℓ per min*.'], ['Yes! 2 ℓ each minute.', '72 multiplies.', '6 ℓ subtracts.'], 'How many litres a minute.'],
    [['Pay = rate × hours.', '$11 × 8.', '= *$88*.'], ['Yes! 8 hours of $11.', '$19 adds.', '$80 forgets the $1 in each hour.'], 'How much 8 hours pay.'],
    [['Time = words ÷ rate.', '400 ÷ 80.', '= *5 min*.'], ['Yes! 5 × 80 = 400.', '320 subtracts.', '50 min divides by 8.'], 'How long 400 words take.'],
  ],
  'tb5b-c8-word/rw-chk': [
    [['First hour: $1.20.', '30 min left = 1 extra half hour: $0.60.', '$1.20 + $0.60 = *$1.80*.'], ['Yes! First hour plus one step.', '$1.20 forgets the extra half hour.', '$2.40 counts two half hours.'], 'The parking charge for 1 h 30 min.'],
    [['First hour: $40.', '2 extra hours: 2 × $25 = $50.', '$40 + $50 = *$90*.'], ['Yes! $40 + $50.', '$75 charges $25 for every hour.', '$120 charges $40 for every hour.'], 'The charge for 3 hours.'],
  ],
  'tb5b-c9-percent/pc-chk': [
    [['Per cent means out of 100.', '48 of 100 shaded.', '= *48%*.'], ['Yes! 48 out of 100.', '52% is the part not shaded.', '4.8% divides by 10.'], 'The percentage shaded.'],
    [['The whole is 100%.', '100% − 48%.', '= *52%* not shaded.'], ['Yes! 52%.', '48% is the shaded part.', '62% subtracts wrongly.'], 'The percentage not shaded.'],
    [['9% means 9 out of 100.', 'Write it over 100.', '= *9/100*.'], ['Yes! 9 hundredths.', '9/10 is 90%.', '1/9 is about 11%.'], '9% as a fraction.'],
  ],
  'tb5b-c9-convert/pv-match': ['how: Make each one out of 100, then read it as a percentage.', '9/25: × 4 = 36/100 = *36%*.', '0.04 = 4 hundredths = *4%*.', '13/20: × 5 = 65/100 = *65%*.', '0.3 = 0.30 = 30 hundredths = *30%*.'],
  'tb5b-c9-part/pp-chk': [
    [['12/20: × 5 to make 100.', '12/20 = 60/100.', '= *60%*.'], ['Yes! 60 out of 100.', '12% forgets to rename.', '40% is the other part.'], '12 out of 20 as a percentage.'],
    [['15% of 200 = 15/100 × 200.', '200 ÷ 100 = 2.', '15 × 2 = *30*.'], ['Yes! 15 × 2.', '15 forgets the × 2.', '300 multiplies by 20.'], '15% of 200.'],
    [['42/50: × 2 to make 100.', '42/50 = 84/100.', '= *84%*.'], ['Yes! 84 out of 100.', '42% forgets to rename.', '92% renames wrongly.'], '42 out of 50 as a percentage.'],
  ],
  'tb5b-c9-pie/pi-tf': [
    [['Car is 25% of the circle.', '25% of 200 = 200 ÷ 4.', '= 50. True.']],
    [['Bus: 50% of 200 = 100. Walk: 15% of 200 = 30.', '100 − 30 = 70.', 'True.']],
    [['40% + 35% = 75%.', '100% − 75% = 25%.', 'The rest is 25%, not 35%. False.'], 'Slices of 40% and 35% leave *25%*.'],
  ],
  'tb5b-c9-gst/gs-chk': [
    [['GST = 9% of $50.', '9/100 × 50 = 450/100.', '= *$4.50*.'], ['Yes! $4.50.', '$45 forgets to divide by 10.', '$0.45 divides too much.'], 'The GST on $50.'],
    [['10% of $200 = $20 off.', 'Sale price = $200 − $20.', '= *$180*.'], ['Yes! Take the discount off.', '$20 is the discount, not the price.', '$190 takes off only $10.'], 'The sale price of the bike.'],
    [['Interest: 3% of $1000 = $30.', 'Add it on.', '$1000 + $30 = *$1030*.'], ['Yes! $30 interest.', '$1300 adds 30%.', '$1003 adds 0.3%.'], 'How much there is after a year.'],
  ],
  'tb5b-c10-line/al-chk': [
    [['Angles on a straight line add to 180°.', '180° − 65°.', '= *115°*.'], ['Yes! 65 + 115 = 180.', '295° uses 360°.', '25° uses 90°.'], 'The other angle.'],
    [['Add the known angles: 30° + 90° = 120°.', 'A straight line is 180°.', '180° − 120° = *60°*.'], ['Yes! 30 + 90 + 60 = 180.', '240° uses 360°.', '120° is the two known angles.'], 'The missing angle.'],
  ],
  'tb5b-c10-vert/av-chk': [
    [['Vertically opposite angles sit across from each other.', 'They are always equal.', 'So it is *48°*.'], ['Yes! They are equal.', '132° is the angle next to it.', '312° uses 360°.'], 'The vertically opposite angle.'],
    [['The angle next to 48° is on a straight line with it.', '180° − 48°.', '= *132°*.'], ['Yes! They add to 180°.', '48° is the opposite angle.', '42° uses 90°.'], 'The angle next to 48°.'],
  ],
  'tb5b-c10-point/ap-chk': [
    [['Angles at a point add to 360°.', '150° + 120° = 270°.', '360° − 270° = *90°*.'], ['Yes! 360 − 270.', '270° is the two known angles.', '30° uses 180°.'], 'The missing angle.'],
    [['A whole turn is 360°.', 'Four equal angles.', '360° ÷ 4 = *90°*.'], ['Yes! Four right angles.', '45° divides by 8.', '120° divides by 3.'], 'The size of each angle.'],
  ],
  'tb5b-c11-types/tt-chk': [
    [['Look at each angle: 80°, 47°, 53°.', 'All are under 90°.', 'So it is *acute-angled*.'], ['Yes! All angles under 90°.', 'Obtuse needs one angle over 90°.', 'Right-angled needs a 90° angle.'], 'The type of triangle.'],
    [['Sides 5, 5, 7: two are equal.', 'Two equal sides: isosceles.', 'So it is *isosceles*.'], ['Yes! 2 equal sides.', 'Equilateral needs all 3 equal.', 'Nothing says there is a 90° angle.'], 'The type of triangle.'],
    [['Right-angled: one angle is 90°.', 'Isosceles: two angles are equal.', 'Only *90°, 45°, 45°* has both.'], ['Yes! A right angle and two 45°.', '90°, 60°, 30° has no equal angles.', '60°, 60°, 60° is equilateral.'], 'Which set of angles is right-angled isosceles.'],
  ],
  'tb5b-c11-sum/ts-chk': [
    [['The angles of a triangle add to 180°.', '105° + 48° = 153°.', '180° − 153° = *27°*.'], ['Yes! 180 − 153.', '207° adds the angles.', '37° subtracts wrongly.'], 'The third angle.'],
    [['A right angle is 90°.', 'The other two add to 90°.', '90° − 55° = *35°*.'], ['Yes! 90 − 55.', '125° is 180° − 55°. Take the right angle too.', '45° subtracts wrongly.'], 'The third angle.'],
  ],
  'tb5b-c11-unknown/tu-chk': [
    [['180° − 40° = 140° for both base angles.', 'Base angles are equal.', '140° ÷ 2 = *70°*.'], ['Yes! Halve what is left.', '140° forgets to halve.', '40° is the top angle.'], 'Each base angle.'],
    [['Both base angles: 2 × 35° = 70°.', 'Angle sum: 180°.', 'Top angle = 180° − 70° = *110°*.'], ['Yes! 180 − 70.', '145° takes only one base angle.', '70° is the two base angles.'], 'The top angle.'],
  ],
  'tb5b-c11-draw/td-chk': [
    [['Angle sum: 180°.', '70° + 60° = 130°.', '∠R = 180° − 130° = *50°*.'], ['Yes! 180 − 130.', '130° is ∠P + ∠Q.', '60° copies ∠Q.'], 'The size of ∠R.'],
    [['A set square has a 90° corner built in.', 'Line it up along the line.', 'So use a *set square*.'], ['Yes! Its corner is 90°.', 'A protractor works, but takes longer.', 'A compass draws circles.'], 'The quickest tool for a right angle.'],
  ],
  'tb5b-c12-para/pg-chk': [
    [['Next angles add to 180°: 180° − 70° = 110°.', 'Opposite angles are equal.', 'So *110°, 70°, 110°*.'], ['Yes! Next angles add to 180°.', 'All 70° would only add to 280°.', '20° uses 90°.'], 'The other three angles.'],
    [['PQ and SR are opposite sides.', 'Opposite sides of a parallelogram are equal.', 'SR = *8 cm*.'], ['Yes! Opposite sides are equal.', '4 cm halves it.', '16 cm doubles it.'], 'The length of SR.'],
  ],
  'tb5b-c12-rhombus/rh-chk': [
    [['A rhombus has 4 equal sides.', '4 × 6 cm.', '= *24 cm*.'], ['Yes! 4 sides of 6 cm.', '12 cm counts only 2 sides.', '36 cm is 6 × 6.'], 'The perimeter of the rhombus.'],
    [['A rhombus is a parallelogram.', 'Next angles: 180° − 50° = 130°.', 'So *130°, 50°, 130°*.'], ['Yes! Like a parallelogram.', 'All 50° would add to only 200°.', '40° uses 90°.'], 'The other three angles.'],
  ],
  'tb5b-c12-trap/tz-chk': [
    [['∠P and ∠S sit between the parallel sides.', 'They add to 180°.', '∠P = 180° − 72° = *108°*.'], ['Yes! 72 + 108 = 180.', '72° copies ∠S.', '288° uses 360°.'], 'The size of ∠P.'],
    [['A trapezium has parallel sides.', 'Two pairs would make a parallelogram.', 'So exactly *one* pair.'], ['Yes! Exactly one pair.', 'Two pairs is a parallelogram.', 'A trapezium has one pair.'], 'How many pairs of parallel sides.'],
  ],
  'tb5b-c12-unknown/qu-chk': [
    [['Next angles in a parallelogram add to 180°.', '180° − 98°.', '= *82°*.'], ['Yes! 98 + 82 = 180.', '98° is the opposite angle.', '262° uses 360°.'], 'The next angle.'],
    [['∠Q and ∠R sit between the parallel sides PQ and SR.', 'They add to 180°.', '∠Q = 180° − 50° = *130°*.'], ['Yes! 50 + 130 = 180.', '50° copies ∠R.', '40° uses 90°.'], 'The size of ∠Q.'],
  ],
  'tb5b-c12-draw/qd-tf': [
    [['A rhombus: 4 equal sides, 2 pairs of parallel sides.', 'A square has both.', 'So every square is a rhombus. True.']],
    [['A parallelogram needs 2 pairs of parallel sides.', 'A trapezium has only 1 pair.', 'False.'], 'A trapezium is *not* a parallelogram: it has *one* pair of parallel sides.'],
    [['All 4 sides of a rhombus are equal.', 'One side is 5 cm.', 'So all are 5 cm. True.']],
  ],
}

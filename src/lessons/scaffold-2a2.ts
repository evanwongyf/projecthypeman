import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 2A, chapters 5 to 7 (the times tables are in scaffold-tables). */
export const SC_2A2: Scaffolds = {
  'tb2a-c5-count/sk-chk': [
    [['4 × 5 means 4 groups of 5.', '5, 10, 15, 20 || count in fives, 4 times', '4 × 5 = *20*'], ['9 adds 4 and 5. We need 4 groups of 5.', '4 fives make 20.', '45 writes the 4 and the 5 side by side. We must find the total.'], 'The answer to 4 × 5.'],
    [['7 × 2 means 7 groups of 2.', '2, 4, 6, 8, 10, 12, 14 || count in twos, 7 times', '7 × 2 = *14*'], ['7 twos make 14.', '9 adds 7 and 2. We need 7 groups of 2.', '72 writes the 7 and the 2 side by side. We must find the total.'], 'The answer to 7 × 2.'],
  ],
  'tb2a-c5-double/db-chk': [
    [['Double a number means 2 times the number.', 'Double 7 = 7 + 7 || add 7 to itself', '7 + 7 = *14*'], ['9 is 7 + 2. Double 7 means 7 + 7.', '7 + 7 = 14.', '77 writes 7 twice. Double means add the number to itself.'], 'Double 7.'],
    [['Double 50 = 50 + 50 || add 50 to itself', '5 tens + 5 tens = 10 tens || add the tens', '10 tens = *100*'], ['50 + 50 = 100.', '52 is 50 + 2. Double 50 means 50 + 50.', '25 is half of 50, not double.'], 'Double 50.'],
  ],
  'tb2a-c6-mass/ms-chk': [
    [['Look at the balance.', 'The heavier side goes down.', 'The pumpkin side is down, so *the pumpkin* is heavier.'], ['The pumpkin side of the balance is lower, so the pumpkin is heavier.', 'The apple side is up, so the apple is lighter.'], 'Which thing is heavier.'],
    [['On a balance, the heavier side goes down.', 'The lighter side goes the other way.', 'The lighter side goes *up*.'], ['The lighter side rises, so it goes up.', 'The heavier side goes down, not the lighter side.'], 'Which way the lighter side moves.'],
  ],
  'tb2a-c6-kg/kg-chk': [
    [['Find where the pointer is on the scale.', 'The pointer points to 4.', 'The scale shows *4 kg*.'], ['The pointer is on 4, so the scale shows 4 kg.', '5 kg is one mark after the pointer.', '3 kg is one mark before the pointer.'], 'The mass shown on the scale.'],
    [['A dog is heavy. We cannot hold it in one hand.', 'We measure heavy things in kilograms.', 'Use *kg*.'], ['A dog has a mass of many kilograms, so we use kg.', 'g is for light things, like a sweet.'], 'Which unit is best for a dog.'],
  ],
  'tb2a-c6-g/gm-chk': [
    [['A strawberry is very light.', 'We measure light things in grams.', 'Use *g*.'], ['A strawberry has a mass of a few grams, so we use g.', 'kg is for heavy things. 1 kg is far heavier than a strawberry.'], 'Which unit is best for a strawberry.'],
    [['Each small mark on the scale is 10 g.', '200 g, 210 g, 220 g, 230 g, 240 g, 250 g || start at 200 g and count on 5 marks', 'The scale shows *250 g*.'], ['200 g and 5 marks of 10 g make 250 g.', '205 g counts each mark as 1 g. Each mark is 10 g.', '300 g is past the pointer.'], 'The mass shown on the scale.'],
  ],
  'tb2a-c6-compare/mc-chk': [
    [['Both masses are in kg, so compare the numbers.', '8 is greater than 6.', 'So *8 kg* is heavier.'], ['8 is more than 6, so 8 kg is heavier.', '6 kg is less than 8 kg, so it is lighter.'], 'Which mass is heavier.'],
    [['*How much lighter* means compare the two masses, so we subtract.', '15 kg − 9 kg = *6 kg* || heavier − lighter', 'Check: 9 + 6 = 15.'], ['15 − 9 = 6. Check: 9 + 6 = 15.', '24 kg comes from adding. How much lighter means compare, so we subtract.', '9 kg is the mass of the bag, not the difference.'], 'How much lighter the bag is than the box.'],
  ],
  'tb2a-c6-wordas/mw-chk': [
    [['*Total* means add.', '2 kg + 3 kg = 5 kg || melon + pineapple', 'The total mass is *5 kg*.'], ['2 + 3 = 5.', '1 kg comes from subtracting. Total means add.', '6 kg comes from multiplying. Total means add.'], 'The total mass of the two fruits.'],
    [['The box and the toy together are 600 g. Take away the box to find the toy.', '600 g − 150 g = 450 g || box and toy − box', 'The mass of the toy is *450 g*.'], ['600 − 150 = 450. Check: 450 + 150 = 600.', '750 g adds the box again. Take the box away.', '550 g takes away only 50 g. The box is 150 g.'], 'The mass of the toy.'],
  ],
  'tb2a-c6-wordmd/mm-chk': [
    [['Each brick is 3 kg. 4 bricks are 4 groups of 3 kg.', '4 × 3 kg = 12 kg || 4 groups of 3', 'The mass of 4 bricks is *12 kg*.'], ['7 kg adds 4 and 3. We need 4 groups of 3 kg.', '4 × 3 = 12, so 4 bricks are 12 kg.', '1 kg comes from subtracting. We need 4 groups of 3 kg.'], 'The mass of 4 bricks.'],
    [['Share 20 kg equally into 5 bags.', '5 × 4 = 20 || think: 5 times what makes 20?', '20 kg ÷ 5 = 4 kg', 'Each bag is *4 kg*.'], ['20 ÷ 5 = 4, so each bag is 4 kg.', '15 kg is 20 − 5. We share, so we divide.', '100 kg comes from multiplying. We share, so we divide.'], 'The mass of each bag.'],
  ],
  'tb2a-c7-minute/tm-chk': [
    [['The hour hand has passed 9, so the hour is 9.', '5, 10, … 35, 36, 37, 38 || count the minute hand in fives, then in ones', 'The time is *9.38*.'], ['The hour is 9 and the minute hand shows 38 minutes.', 'The hour hand has passed 9, not 8.', '7.45 is a different time. Read the hour hand first, then count the minutes.'], 'The time on the clock.'],
    [['*Quarter to* means 15 minutes before the hour.', 'We want 15 minutes before 3 o’clock.', '3.00 − 15 min = *2.45* || 15 minutes before 3.00'], ['3.15 is quarter past 3, which is 15 minutes after 3 o’clock.', 'Quarter to 3 is 15 minutes before 3.00, which is 2.45.', '3.45 is quarter to 4, not quarter to 3.'], 'The time at quarter to 3.'],
  ],
  'tb2a-c7-hm/du-chk': [
    [['Start at 6.00 and count the hours to 8.00.', '6.00 → 7.00 → 8.00 || 1 h, then 1 h more', '1 h + 1 h = *2 h*'], ['From 6.00 to 8.00 is 2 hours.', '8 h comes from the end time. The film ends at 8.00; it is not 8 hours long.', '14 h adds 6 and 8. Count the hours from 6.00 to 8.00.'], 'How long the film is.'],
    [['The hour stays at 10, so count the minutes.', '55 min − 10 min = *45 min* || from 10 past to 55 past'], ['From 10.10 to 10.55 is 45 minutes.', '55 min comes from the end time. The lesson started at 10 past, not at 10.00.', '1 h after 10.10 is 11.10. The lesson ends at 10.55.'], 'How long the lesson is.'],
  ],
  'tb2a-c7-convert/cv-tf': [
    [['1 h = 60 min.', '2 h = 60 min + 60 min || 2 hours', '= *120 min*']],
    [['70 min is more than 1 hour, so take out 60 min for 1 h.', '70 min = 60 min + 10 min || split 70', '= *1 h 10 min*'], '70 min = *1 h 10 min*'],
    [['1 h = 60 min.', 'Compare 60 min and 50 min. 60 is greater than 50.', 'So *1 h is longer* than 50 min.']],
  ],
  'tb2a-c7-convert/cv-chk': [
    [['1 h = 60 min.', '1 h 20 min = 60 min + 20 min || change the hour to minutes, then add', '= *80 min*'], ['120 min is 2 hours.', '60 + 20 = 80 minutes.', '70 min adds only 10 minutes to the hour.'], 'How many minutes are in 1 h 20 min.'],
    [['70 min is more than 60 min, so take out 60 min for 1 h.', '70 min = 60 min + 10 min || split 70', '= *1 h 10 min*'], ['60 min + 10 min = 70 min.', '7 h is 420 minutes, far too long.', '1 h 70 min would be 130 min.'], 'How to write 70 min in hours and minutes.'],
  ],
}

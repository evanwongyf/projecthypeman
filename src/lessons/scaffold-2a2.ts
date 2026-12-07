import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 2A, chapters 5 to 7 (the times tables are in scaffold-tables). */
export const SC_2A2: Scaffolds = {
  'tb2a-c5-count/sk-chk': [
    [['4 × 5 means four 5s.', 'Count in 5s, four times: 5, 10, 15, 20.', '4 × 5 = *20*.'], ['9 adds 4 and 5.', 'Yes! Four 5s make 20.', '45 writes the digits side by side.'], 'The answer to 4 × 5.'],
    [['7 × 2 means seven 2s.', 'Count in 2s, seven times: 2, 4, 6, 8, 10, 12, 14.', '7 × 2 = *14*.'], ['Yes! Seven 2s make 14.', '9 adds 7 and 2.', '72 writes the digits side by side.'], 'The answer to 7 × 2.'],
  ],
  'tb2a-c5-double/db-chk': [
    [['Double means 2 times as many.', 'Double 7 = 7 + 7.', '7 + 7 = *14*.'], ['9 adds 2, not 7.', 'Yes! 7 + 7 = 14.', '77 writes 7 twice. Double means add it to itself.'], 'Double 7.'],
    [['Double 50 = 50 + 50.', '5 tens and 5 tens make 10 tens.', '10 tens is *100*.'], ['Yes! 50 + 50 = 100.', '52 adds 2, not 50.', '25 is half of 50, not double.'], 'Double 50.'],
  ],
  'tb2a-c6-mass/ms-chk': [
    [['Look at the balance.', 'The heavier side goes *down*.', 'The pumpkin side is down, so the pumpkin is heavier.'], ['Yes! Its side of the balance is lower.', 'The apple side is up. It is lighter.'], 'Which thing is heavier.'],
    [['The heavier side goes down.', 'So the lighter side goes the other way.', 'The lighter side goes *up*.'], ['Yes! The lighter side rises.', 'Down is the heavier side.'], 'Which way the lighter side moves.'],
  ],
  'tb2a-c6-kg/kg-chk': [
    [['Find the pointer on the scale.', 'Read the number it points to: 4.', 'The scale shows *4 kg*.'], ['Yes! The pointer is on 4.', '5 kg is one mark past the pointer.', '3 kg is one mark before the pointer.'], 'The mass shown on the scale.'],
    [['A dog is heavy. You cannot hold it in one hand.', 'Heavy things are measured in *kilograms*.', 'Use *kg*.'], ['Yes! A dog is many kilograms.', 'g is for light things, like a sweet.'], 'Which unit suits a dog.'],
  ],
  'tb2a-c6-g/gm-chk': [
    [['A strawberry is very light.', 'Light things are measured in *grams*.', 'Use *g*.'], ['Yes! A strawberry is a few grams.', 'kg is for heavy things. 1 kg is far heavier than a strawberry.'], 'Which unit suits a strawberry.'],
    [['Each small mark is worth *10 g*.', 'Start at 200 g. Count on 5 marks: 210, 220, 230, 240, 250.', 'The scale shows *250 g*.'], ['Yes! 200 g and 5 marks of 10 g.', '205 g counts each mark as 1 g. Each mark is 10 g.', '300 g is past the pointer.'], 'The mass shown on the scale.'],
  ],
  'tb2a-c6-compare/mc-chk': [
    [['Both masses are in kg.', 'Compare 8 and 6.', '8 > 6, so *8 kg* is heavier.'], ['Yes! 8 is more than 6.', '6 kg is lighter.'], 'Which mass is heavier.'],
    [['*How much lighter* means compare: subtract.', '15 − 9 = 6.', 'The bag is *6 kg* lighter.'], ['Yes! Check: 9 + 6 = 15.', '24 kg adds. We compare, so subtract.', '9 kg is the mass of the bag.'], 'How much lighter the bag is.'],
  ],
  'tb2a-c6-wordas/mw-chk': [
    [['*Total* means add.', '2 kg + 3 kg = 5 kg.', 'The total mass is *5 kg*.'], ['Yes! 2 + 3 = 5.', '1 kg subtracts. Total means add.', '6 kg multiplies. Total means add.'], 'The total mass of the fruit.'],
    [['The box and the toy together are 600 g.', 'Take away the box: 600 − 150.', 'The toy is *450 g*.'], ['Yes! Check: 450 + 150 = 600.', '750 g adds the box again.', '550 g takes away only 50 g.'], 'The mass of the toy.'],
  ],
  'tb2a-c6-wordmd/mm-chk': [
    [['Each brick is 3 kg: equal groups of 3.', '4 bricks is 4 groups of 3.', '4 × 3 = *12 kg*.'], ['7 kg adds 4 and 3.', 'Yes! 4 × 3 = 12.', '1 kg subtracts.'], 'The mass of 4 bricks.'],
    [['Share 20 kg into 5 equal bags.', '5 × ? = 20. 5 × 4 = 20.', 'Each bag is *4 kg*.'], ['Yes! 20 ÷ 5 = 4.', '15 kg takes 5 away. We share.', '100 kg multiplies. We share.'], 'The mass of each bag.'],
  ],
  'tb2a-c7-minute/tm-chk': [
    [['The hour hand has passed *9*.', 'Count the minute hand in fives to 35, then ones: 36, 37, 38.', 'It is *9.38*.'], ['Yes! Past 9, and 38 minutes.', 'The hour hand has passed 9, not 8.', '7.45 is a different time. Count the marks again.'], 'The time on the clock.'],
    [['*Quarter to* means 15 minutes before the hour.', '15 minutes before 3 o’clock.', '3.00 − 15 min = *2.45*.'], ['3.15 is quarter *past* 3.', 'Yes! 15 minutes before 3.', '3.45 is quarter to 4.'], 'The time quarter to 3.'],
  ],
  'tb2a-c7-hm/du-chk': [
    [['Start at 6.00. Count the hours to 8.00.', '6.00 to 7.00 is 1 h. 7.00 to 8.00 is 1 h.', 'The film is *2 h* long.'], ['Yes! 2 hours.', '8 h is the end time, not how long.', '14 h adds 6 and 8.'], 'How long the film is.'],
    [['Start at 10.10. The hour stays 10.', 'Count the minutes: 55 − 10 = 45.', 'The lesson is *45 min*.'], ['Yes! From 10 past to 55 past is 45 minutes.', '55 min is the end time, not how long.', '1 h would end at 11.10.'], 'How long the lesson is.'],
  ],
  'tb2a-c7-convert/cv-tf': [
    [['1 h = 60 min.', '2 h = 60 + 60.', '60 + 60 = 120. True.']],
    [['70 min is more than 1 hour.', 'Take out 60 min: 70 = 60 + 10.', '70 min = 1 h *10* min.'], '70 min = *1 h 10 min*'],
    [['1 h = 60 min.', 'Compare 60 min and 50 min.', '60 > 50, so 1 h is longer. True.']],
  ],
  'tb2a-c7-convert/cv-chk': [
    [['1 h = 60 min.', 'Add the 20 min: 60 + 20.', '1 h 20 min = *80 min*.'], ['120 is 2 hours.', 'Yes! 60 + 20 = 80.', '70 adds only 10 to the hour.'], 'How many minutes are in 1 h 20 min.'],
    [['70 min is more than 60 min.', 'Take out 60 min for 1 h. 10 min is left.', '70 min = *1 h 10 min*.'], ['Yes! 60 + 10 = 70.', '7 h is far too long.', '1 h 70 min would be 130 min.'], 'How to write 70 min in hours and minutes.'],
  ],
}

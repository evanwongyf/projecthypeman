import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3A, chapters 4 to 7 (the times tables are in scaffold-tables). */
export const SC_3A2: Scaffolds = {
  'tb3a-c4-word/u-tf': [
    [['“4 times as many as 5” means 4 units of 5.', '4 × 5 = *20* || 4 units of 5', 'Times as many means multiply, not add.'], '“4 times as many as 5” is *20*.'],
    [['7 units make 56.', 'To find 1 unit, divide by the number of units.', '1 unit = 56 ÷ 7 = *8*']],
    [['Each box of 8 pens is 1 unit. 7 boxes are 7 units of 8.', '7 × 8 = *56* || 7 units of 8 pens']],
  ],
  'tb3a-c4-word/u-chk': [
    [['Each box is 1 unit of 8 pens. 7 boxes are 7 units.', '7 × 8 = 56 || 7 units of 8', 'There are *56* pens in 7 boxes.'], ['15 adds 7 and 8. 7 boxes of 8 means multiply.', '7 × 8 = 56 pens.', '54 is 2 short. 7 × 8 = 56.', '63 is 7 × 9. Each box holds 8 pens, not 9.'], 'How many pens are in 7 boxes.'],
    [['Nurul has 1 unit of 5 stamps. Omar has 4 times as many: 4 units.', '4 × 5 = 20 || 4 units of 5', 'Omar has *20* stamps.'], ['9 adds 4 and 5. Times as many means multiply.', '4 units of 5 stamps make 20 stamps.', '25 is 5 units of 5. That adds Nurul’s unit as well.', '1 is 5 − 4. Times as many means multiply.'], 'How many stamps Omar has.'],
    [['9 children share 63 cards equally: 9 equal units make 63.', '63 ÷ 9 = 7 || 1 unit: 9 × 7 = 63', 'Each child gets *7* cards.'], ['63 ÷ 9 = 7. Check: 9 × 7 = 63.', '8 cards each would need 9 × 8 = 72 cards.', '54 is 63 − 9. We share, so we divide.', '72 is 63 + 9. We share, so we divide.'], 'How many cards each child gets.'],
  ],
  'tb3a-c5-mult/ml-match': ['how: Estimate each product first. Then check the ones digit.', '52 × 4 ≈ 50 × 4 = 200. Exactly *208*.', '129 × 5 ≈ 130 × 5 = 650. Exactly *645*.', '306 × 7 ≈ 300 × 7 = 2100. Exactly *2142*.', '46 × 3 ≈ 50 × 3 = 150. Exactly *138*.'],
  'tb3a-c5-mult/ml-chk': [
    [['2 × 4 = 8 || multiply the ones', '5 tens × 4 = 20 tens = 200 || multiply the tens', '200 + 8 = *208*', 'Check: 52 × 4 ≈ 50 × 4 = 200.'], ['20 tens and 8 ones make 208.', '200 forgets the 8 ones: 2 × 4 = 8.', '218 is 10 too many. 50 × 4 = 200 and 2 × 4 = 8.', '2008 writes 200 and 8 side by side. Add them: 208.'], 'The answer to 52 × 4.'],
    [['9 × 5 = 45 || multiply the ones: write 5, carry 4 tens', '2 × 5 + 4 = 14 || multiply the tens and add the 4 carried: write 4, carry 1 hundred', '1 × 5 + 1 = 6 || multiply the hundreds and add the 1 carried', '129 × 5 = *645*'], ['545 forgets the 1 hundred carried from the tens.', '129 × 5 = 645. Check: 129 × 5 ≈ 130 × 5 = 650.', '605 forgets the 4 tens carried from the ones.', '6045 is far too big. 129 × 5 ≈ 130 × 5 = 650.'], 'The answer to 129 × 5.'],
    [['6 × 7 = 42 || multiply the ones: write 2, carry 4 tens', '0 × 7 + 4 = 4 || multiply the tens and add the 4 carried', '3 × 7 = 21 || multiply the hundreds', '306 × 7 = *2142*'], ['2102 forgets the 4 tens carried from the ones.', '306 × 7 = 2142. Check: 306 × 7 ≈ 300 × 7 = 2100.', '2442 is too big. 306 × 7 ≈ 300 × 7 = 2100.', '2140 forgets the 2 ones: 6 × 7 = 42.'], 'The answer to 306 × 7.'],
  ],
  'tb3a-c5-div/dv-tf': [
    [['8 tens ÷ 4 = 2 tens || divide the tens', '4 ones ÷ 4 = 1 one || divide the ones', '84 ÷ 4 = *21*']],
    [['6 hundreds ÷ 6 = 1 hundred || divide the hundreds', '1 ten ÷ 6 = 0 tens || write 0 in the tens place, rename 1 ten as 10 ones', '18 ones ÷ 6 = 3 ones || 10 + 8 = 18 ones', '618 ÷ 6 = *103*, not 13'], '618 ÷ 6 = *103*'],
    [['Division and multiplication undo each other.', 'Quotient × divisor = the number we divided.', '123 × 6 = *738* || this checks the division']],
  ],
  'tb3a-c5-div/dv-chk': [
    [['9 tens ÷ 4 = 2 tens remainder 1 ten || divide the tens', '16 ones ÷ 4 = 4 ones || rename 1 ten as 10 ones: 10 + 6 = 16 ones', '96 ÷ 4 = *24*', 'Check: 24 × 4 = 96.'], ['Check: 24 × 4 = 96.', '23 is not the answer. Check: 23 × 4 = 92.', '26 is not the answer. Check: 26 × 4 = 104.', '21 forgets to rename the 1 ten that is left over.'], 'The answer to 96 ÷ 4.'],
    [['7 hundreds ÷ 6 = 1 hundred remainder 1 hundred || divide the hundreds', '13 tens ÷ 6 = 2 tens remainder 1 ten || rename 1 hundred as 10 tens: 10 + 3 = 13 tens', '18 ones ÷ 6 = 3 ones || rename 1 ten as 10 ones: 10 + 8 = 18 ones', '738 ÷ 6 = *123*'], ['113 is not the answer. Check: 113 × 6 = 678, not 738.', 'Check: 123 × 6 = 738.', '132 swaps the tens and the ones.', '103 is not the answer. Check: 103 × 6 = 618, not 738.'], 'The answer to 738 ÷ 6.'],
    [['6 hundreds ÷ 6 = 1 hundred || divide the hundreds', '1 ten ÷ 6 = 0 tens || write 0 in the tens place, rename 1 ten as 10 ones', '18 ones ÷ 6 = 3 ones || 10 + 8 = 18 ones', '618 ÷ 6 = *103*'], ['13 leaves out the 0 in the tens place.', 'Check: 103 × 6 = 618.', '130 puts the 3 in the tens place. The 3 is ones.', '113 puts 1 in the tens place, but 1 ten ÷ 6 = 0 tens.'], 'The answer to 618 ÷ 6.'],
  ],
  'tb3a-c5-rem/r-chk': [
    [['Find the multiple of 4 that is just below 29.', '7 × 4 = 28 || 8 × 4 = 32 is too big', '29 − 28 = 1 || the remainder', '29 ÷ 4 = *7 R 1*'], ['7 × 4 + 1 = 29.', 'A remainder of 5 is too big. It must be less than 4, so each group gets 1 more.', '7 × 4 + 2 = 30, not 29.', '8 × 4 + 1 = 33, not 29.'], 'The answer to 29 ÷ 4.'],
    [['Find the multiple of 7 that is just below 100.', '14 × 7 = 98 || 15 × 7 = 105 is too big', '100 − 98 = 2 || the remainder', '100 ÷ 7 = *14 R 2*'], ['14 × 7 + 2 = 100.', 'A remainder of 9 is too big. It must be less than 7, so each group gets 1 more.', '14 forgets the remainder. 14 × 7 = 98, not 100.', '15 × 7 + 2 = 107, not 100.'], 'The answer to 100 ÷ 7.'],
    [['Each team has 6 children, so divide 52 by 6.', '8 × 6 = 48 || 9 × 6 = 54 is too big', '52 − 48 = 4 || 4 children are left over', '52 ÷ 6 = 8 R 4', 'Only *8* full teams can be made.'], ['9 teams would need 9 × 6 = 54 children. There are only 52.', '52 ÷ 6 = 8 R 4: 8 full teams and 4 children left over.', '7 teams use only 42 children. 1 more full team fits.', '46 is 52 − 6. We make teams of 6, so we divide.'], 'How many full teams can be made.'],
  ],
  'tb3a-c6-addsub/ws-tf': [
    [['Buying 240 added 240.', 'To undo adding, we do the opposite: subtract.', 'So we *subtract 240*.']],
    [['Giving away 125 took 125 away.', 'To undo taking away, we do the opposite: add.', 'So we *add 125* back. We do not subtract.'], 'To undo “gave away 125”, we *add* 125.'],
    [['Work from left to right.', '2350 − 870 = 1480 || subtract first', '1480 + 415 = *1895* || then add']],
  ],
  'tb3a-c6-addsub/ws-chk': [
    [['Lent out means the books went away: subtract.', '2350 − 870 = 1480 || books at first − books lent out', 'Got back means the books came back: add.', '1480 + 415 = 1895 || + books returned', 'The library has *1895* books now.'], ['2350 − 870 + 415 = 1895 books.', '3635 adds the books lent out. Lent out means subtract.', '1065 subtracts the books returned. Got back means add.', '1480 stops after step 1. Add the 415 books that came back.'], 'How many books the library has now.'],
    [['Work backwards from $100, undoing each step.', '$100 − $30 = $70 || undo “got $30”: subtract', '$70 + $45 = $115 || undo “spent $45”: add', 'Yuna had *$115* at first.', 'Check: $115 − $45 + $30 = $100.'], ['Check: $115 − $45 + $30 = $100.', '$85 does the same steps again instead of undoing them.', '$175 adds both amounts. Undo “got $30” by subtracting.', '$25 subtracts both amounts. Undo “spent $45” by adding.'], 'How much money Yuna had at first.'],
  ],
  'tb3a-c6-four/wf-match': ['how: Picture what happens in the story.', 'Sharing equally splits a total into equal parts: *÷*.', 'Altogether puts things together: *+*.', 'Times as many makes equal groups: *×*.', 'How many more compares two amounts: *−*.'],
  'tb3a-c6-four/wf-chk': [
    [['Step 1: Find the number of pencils.', '4 × 8 = 32 || 4 boxes of 8 pencils', 'Step 2: Share the pencils equally between the 2 friends.', '32 ÷ 2 = 16 || pencils ÷ friends', 'Each friend gets *16* pencils.'], ['4 × 8 = 32, and 32 ÷ 2 = 16.', '32 stops after step 1. The pencils are then shared equally.', '14 is not the answer. Check: 14 × 2 = 28, not 32.', '64 is 32 × 2. Sharing means divide.'], 'How many pencils each friend gets.'],
    [['Step 1: Find the number of bags left.', '9 − 4 = 5 || bags at first − bags sold', 'Step 2: Find the mass of the bags left.', '5 × 5 kg = 25 kg || 5 bags of 5 kg', '*25 kg* of rice is left.'], ['20 kg is the mass of the 4 bags sold, not the bags left.', '5 bags × 5 kg = 25 kg.', '45 kg is the mass of all 9 bags. 4 bags were sold.', '5 kg is the mass of only 1 bag.'], 'How many kilograms of rice are left.'],
  ],
  'tb3a-c7-bars/bg-chk': [
    [['On a scale of 10, the bar stops between the lines for 30 and 40.', '30 + 5 = 35 || halfway from 30 to 40 is 5 more', 'The bar shows *35*.'], ['33 is not halfway between 30 and 40.', 'Halfway between 30 and 40 is 35.', '34 is not halfway between 30 and 40.', '40 is the line above the end of the bar.'], 'The value the bar shows.'],
    [['For each day, compare the pear bar with the apple bar.', 'The pear bar is taller than the apple bar on only one day.', 'On *Wednesday*, more pears than apples were sold.'], ['On Monday the apple bar is taller, so more apples were sold.', 'On Tuesday the apple bar is taller, so more apples were sold.', 'On Wednesday the pear bar is taller than the apple bar.'], 'The day when more pears than apples were sold.'],
    [['Read the two bars for Tuesday: 45 apples and 35 pears.', '45 + 35 = 80 || apples + pears', '*80* fruit were sold on Tuesday.'], ['45 is only the apples. Add the pears too.', '35 is only the pears. Add the apples too.', '45 + 35 = 80 fruit.', '10 is the difference between the bars, not the total.'], 'How many fruit were sold on Tuesday.'],
  ],
}

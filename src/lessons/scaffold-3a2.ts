import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 3A, chapters 4 to 7 (the times tables are in scaffold-tables). */
export const SC_3A2: Scaffolds = {
  'tb3a-c4-word/u-tf': [
    [['“4 times as many as 5” is 4 units of 5.', '4 × 5 = 20.', '9 adds 4 and 5. Times as many means multiply.'], '“4 times as many as 5” is *20*.'],
    [['7 units make 56.', 'Find 1 unit: divide by the number of units.', '56 ÷ 7 = 8. True.']],
    [['7 boxes of 8 pens: 7 units of 8.', '7 × 8 = 56.', 'True.']],
  ],
  'tb3a-c4-word/u-chk': [
    [['Each box is a unit of 8 pens.', '7 boxes is 7 units of 8.', '7 × 8 = *56* pens.'], ['15 adds 7 and 8.', 'Yes! 7 × 8 = 56.', '54 is 2 short. 7 × 8 = 56.', '63 is 7 × 9.'], 'How many pens are in 7 boxes.'],
    [['Nurul: 1 unit of 5. Omar: 4 units.', '4 times as many: multiply.', '4 × 5 = *20*.'], ['9 adds 4 and 5. Times as many means multiply.', 'Yes! 4 units of 5.', '25 is 5 units of 5: that counts Nurul too.', '1 subtracts.'], 'How many stamps Omar has.'],
    [['9 children: 9 equal units make 63.', 'Find 1 unit: 63 ÷ 9.', '9 × 7 = 63, so each gets *7*.'], ['Yes! 63 ÷ 9 = 7.', '8 × 9 = 72, too many.', '54 subtracts 9.', '72 adds 9.'], 'How many cards each child gets.'],
  ],
  'tb3a-c5-mult/ml-match': ['how: Estimate each one first, then check the ones digit.', '52 × 4 ≈ 50 × 4 = 200. Exactly *208*.', '129 × 5 ≈ 130 × 5 = 650. Exactly *645*.', '306 × 7 ≈ 300 × 7 = 2100. Exactly *2142*.', '46 × 3 ≈ 50 × 3 = 150. Exactly *138*.'],
  'tb3a-c5-mult/ml-chk': [
    [['Ones: 2 × 4 = 8.', 'Tens: 5 × 4 = 20 tens = 200.', '200 + 8 = *208*.'], ['Yes! 20 tens and 8 ones.', '200 forgets the ones.', '218 adds 1 ten that was never carried.', '2008 writes 200 and 8 side by side.'], 'The answer to 52 × 4.'],
    [['Ones: 9 × 5 = 45. Write 5, carry 4.', 'Tens: 2 × 5 = 10, + 4 = 14. Write 4, carry 1.', 'Hundreds: 1 × 5 = 5, + 1 = 6. *645*.'], ['545 forgets the carried hundred.', 'Yes! 645.', '605 forgets the carried 4 tens.', '6045 writes 10 in the tens instead of carrying.'], 'The answer to 129 × 5.'],
    [['Ones: 6 × 7 = 42. Write 2, carry 4.', 'Tens: 0 × 7 = 0, + 4 = 4.', 'Hundreds: 3 × 7 = 21. *2142*.'], ['2102 forgets the carried 4.', 'Yes! 2142.', '2442 adds the carry twice.', '2140 forgets the 2 ones.'], 'The answer to 306 × 7.'],
  ],
  'tb3a-c5-div/dv-tf': [
    [['Tens: 8 ÷ 4 = 2.', 'Ones: 4 ÷ 4 = 1.', '84 ÷ 4 = 21. True.']],
    [['Hundreds: 6 ÷ 6 = 1.', 'Tens: 1 ÷ 6 = 0. Write *0*, rename 1 ten as 10 ones.', 'Ones: 18 ÷ 6 = 3. The answer is 103.'], '618 ÷ 6 = *103*'],
    [['Division and multiplication undo each other.', 'Quotient × divisor = the number we divided.', '123 × 6 = 738. True.']],
  ],
  'tb3a-c5-div/dv-chk': [
    [['Tens: 9 ÷ 4 = 2, with 1 ten left.', 'Rename: 10 + 6 = 16 ones.', '16 ÷ 4 = 4. *24*.'], ['Yes! Check: 24 × 4 = 96.', '23 × 4 = 92.', '26 × 4 = 104.', '21 forgets the renamed ten.'], 'The answer to 96 ÷ 4.'],
    [['Hundreds: 7 ÷ 6 = 1, 1 hundred left.', 'Tens: 13 ÷ 6 = 2, 1 ten left.', 'Ones: 18 ÷ 6 = 3. *123*.'], ['113 forgets a renamed hundred.', 'Yes! Check: 123 × 6 = 738.', '132 swaps the tens and ones.', '103 forgets the renamed hundred.'], 'The answer to 738 ÷ 6.'],
    [['Hundreds: 6 ÷ 6 = 1.', 'Tens: 1 ÷ 6 = 0. Write 0. Rename: 18 ones.', 'Ones: 18 ÷ 6 = 3. *103*.'], ['13 forgets the 0 in the tens.', 'Yes! Check: 103 × 6 = 618.', '130 puts the 3 in the tens place.', '113 puts a 1 in the tens. 1 ÷ 6 = 0.'], 'The answer to 618 ÷ 6.'],
  ],
  'tb3a-c5-rem/r-chk': [
    [['Which 4s-fact is just below 29? 7 × 4 = 28.', '29 − 28 = 1 left over.', '29 ÷ 4 = *7 R 1*.'], ['Yes! 7 × 4 + 1 = 29.', '6 R 5: a remainder of 5 is more than 4. Share one more each.', '7 R 2 makes 30.', '8 R 1 makes 33.'], 'The answer to 29 ÷ 4.'],
    [['Which 7s-fact is just below 100? 14 × 7 = 98.', '100 − 98 = 2 left over.', '100 ÷ 7 = *14 R 2*.'], ['Yes! 14 × 7 + 2 = 100.', '13 R 9: 9 is more than 7. Share one more each.', '14 forgets the remainder. 14 × 7 = 98.', '15 R 2 makes 107.'], 'The answer to 100 ÷ 7.'],
    [['52 ÷ 6: which 6s-fact is just below 52? 8 × 6 = 48.', '4 children are left over.', 'Only *8* full teams.'], ['9 teams need 54 children.', 'Yes! 8 full teams, 4 left over.', '7 teams use only 42 children. One more team fits.', '46 subtracts 6.'], 'How many full teams can be made.'],
  ],
  'tb3a-c6-addsub/ws-tf': [
    [['Buying 240 added 240.', 'Undo adding with the opposite: subtract.', 'True.']],
    [['Giving away 125 took 125 away.', 'Undo taking away with the opposite: *add*.', 'So add 125 back, do not subtract.'], 'To undo “gave away 125”, we *add* 125.'],
    [['Work from left to right.', '2350 − 870 = 1480.', '1480 + 415 = 1895. True.']],
  ],
  'tb3a-c6-addsub/ws-chk': [
    [['Lent out: subtract. 2350 − 870 = 1480.', 'Got back: add. 1480 + 415.', '= *1895* books.'], ['Yes! 2350 − 870 + 415 = 1895.', '3635 adds the lent books.', '1065 subtracts the returned books.', '1480 stops after step 1.'], 'How many books there are now.'],
    [['Work backwards from $100.', 'Undo “got $30”: 100 − 30 = 70.', 'Undo “spent $45”: 70 + 45 = *$115*.'], ['Yes! Check: 115 − 45 + 30 = 100.', '$85 does the steps the wrong way.', '$175 adds both amounts.', '$25 subtracts both amounts.'], 'How much money Yuna had at first.'],
  ],
  'tb3a-c6-four/wf-match': ['how: Picture what happens in the story.', 'Sharing equally splits a total: *÷*.', 'Altogether puts things together: *+*.', 'Times as many makes equal groups: *×*.', 'How many more compares two amounts: *−*.'],
  'tb3a-c6-four/wf-chk': [
    [['Step 1: pencils = 4 × 8 = 32.', 'Step 2: share the 32 equally between the 2 friends: 32 ÷ 2 = 16.', 'Each gets *16*.'], ['Yes! 4 × 8 = 32, and 32 ÷ 2 = 16.', '32 stops after step 1.', '14 adds and subtracts the wrong numbers.', '64 multiplies instead of dividing.'], 'How many pencils each friend gets.'],
    [['Step 1: bags left = 9 − 4 = 5.', 'Step 2: each bag is 5 kg: 5 × 5.', '= *25 kg*.'], ['20 kg is 4 bags, the ones sold.', 'Yes! 5 bags × 5 kg = 25 kg.', '45 kg is all 9 bags.', '5 kg is just one bag.'], 'How many kilograms of rice are left.'],
  ],
  'tb3a-c7-bars/bg-chk': [
    [['On a scale of 10, the lines are 30 and 40.', 'Halfway between 30 and 40 is 35.', 'The bar shows *35*.'], ['33 is not halfway.', 'Yes! 35 is halfway.', '34 is not halfway.', '40 is the line above.'], 'The value the bar shows.'],
    [['For each day, compare the pear bar with the apple bar.', 'Only on one day is the pear bar taller.', 'That day is *Wed*.'], ['On Monday the apple bar is taller.', 'On Tuesday the apple bar is taller.', 'Yes! The pear bar is taller on Wednesday.'], 'The day more pears than apples were sold.'],
    [['Read Tuesday’s two bars: apples and pears.', 'Add them: 45 + 35.', '= *80* fruit.'], ['45 is only the apples.', '35 is only the pears.', 'Yes! 45 + 35 = 80.', '10 is the difference, not the total.'], 'How many fruit were sold on Tuesday.'],
  ],
}

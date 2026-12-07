import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 2B, chapters 8 to 11. */
export const SC_2B: Scaffolds = {
  'tb2b-c8-word/w-chk': [
    [['Ben has *fewer*: his bar is shorter.', 'Take the gap from Ali’s: 320 − 145.', 'Rename: 320 − 145 = *175*.'], ['Yes! Check: 175 + 145 = 320.', '465 adds. Fewer means subtract.', '185 forgets a renamed ten.'], 'How many cards Ben has.'],
    [['Ben has 175 (from the last question).', '*Altogether*: add Ali’s and Ben’s.', '320 + 175 = *495*.'], ['465 adds 145, the gap, not Ben’s cards.', 'Yes! 320 + 175 = 495.', '320 is only Ali’s cards.'], 'How many cards they have altogether.'],
  ],
  'tb2b-c8-more/m-chk': [
    [['Step 1: fish sold = 120 + 80 = 200.', 'Step 2: left = 500 − 200.', '500 − 200 = *300* fish.'], ['Yes! 500 − 120 − 80 = 300.', '200 is how many were sold, not how many are left.', '700 adds. Sold means subtract.'], 'How many fish are left.'],
  ],
  'tb2b-c10-dc/dc-chk': [
    [['Dollars go before the dot: $12.', 'Cents take *two places* after the dot: 40.', '12 dollars and 40 cents = *$12.40*.'], ['$12.04 is 12 dollars and 4 cents.', 'Yes! Two places for 40 cents.', '$1240 is one thousand two hundred and forty dollars.'], 'How to write 12 dollars and 40 cents.'],
    [['Dollars before the dot: $9.', '8 cents needs two places: *08*.', '9 dollars and 8 cents = *$9.08*.'], ['$9.8 reads as 9 dollars 80 cents.', 'Yes! 8 cents is written 08.', '$98 is ninety-eight dollars.'], 'How to write 9 dollars and 8 cents.'],
    [['Notes first: $5 + $2 = $7.', 'Then coins: 20¢ + 10¢ = 30¢.', '$7 and 30¢ = *$7.30*.'], ['Yes! $7 and 30 cents.', '$7.03 is only 3 cents.', '$730 is seven hundred and thirty dollars.'], 'How much money there is.'],
  ],
  'tb2b-c10-convert/cv-match': ['how: $1 = 100¢. Change the dollars to cents, then add the cents.', '$5 = 500¢. 500 + 25 = *525¢*.', '$2 = 200¢. 200 + 50 = *250¢*.', '$0 and 9 cents is *9¢*.', '$4 = 400¢. 400 + 30 = *430¢*.'],
  'tb2b-c10-convert/cv-chk': [
    [['$1 = 100¢.', '$8 = 8 × 100¢.', '$8 = *800¢*.'], ['8¢ is not even one dollar.', '80¢ is less than $1.', 'Yes! 8 hundreds of cents.'], 'How many cents are in $8.'],
    [['400¢ = $4.', '30¢ is left over.', '430¢ = *$4.30*.'], ['$43.0 is forty-three dollars.', 'Yes! $4 and 30 cents.', '$0.43 is only 43 cents.'], 'How to write 430¢ in dollars.'],
  ],
  'tb2b-c10-compare/mc-tf': [
    [['Both have 5 dollars.', 'Compare the cents: 05 and 50.', '5¢ < 50¢, so $5.05 is *less*.'], '$5.05 is *less* than $5.50.'],
    [['Compare the dollars first.', '10 dollars > 9 dollars.', 'So $10.00 is more. True.']],
    [['$0.80 is 0 dollars and 80 cents.', 'That is just 80¢.', 'True.']],
  ],
  'tb2b-c10-compare/mc-chk': [
    [['Compare the dollars first.', '$6 and $7.', '7 dollars is more, so *$7.06* is more.'], ['$6.70 has more cents, but fewer dollars.', 'Yes! 7 dollars beat 6 dollars.'], 'The greater amount.'],
    [['*Cheaper* means less money.', 'Both have $2. Compare the cents: 45 and 54.', '45¢ < 54¢, so *$2.45* is cheaper.'], ['Yes! 45 cents is less than 54 cents.', '$2.54 has more cents. It costs more.'], 'The cheaper amount.'],
  ],
  'tb2b-c10-wordas/ms-chk': [
    [['Dollars with dollars: $4 + $3 = $7.', 'Cents with cents: 25¢ + 50¢ = 75¢.', 'The total is *$7.75*.'], ['Yes! $7 and 75 cents.', '$7.57 swaps the cent digits.', '$1.25 subtracts.'], 'The total of $4.25 and $3.50.'],
    [['Count up from $1.20 to $5.', '$1.20 + 80¢ = $2. Then $2 + $3 = $5.', '80¢ + $3 = *$3.80*.'], ['$4.20 takes only $1 away.', 'Yes! Check: $3.80 + $1.20 = $5.', '$6.20 adds. − means take away.'], 'What is left when $1.20 is taken from $5.'],
  ],
  'tb2b-c10-wordmd/mmd-chk': [
    [['3 bags at $5 each: equal groups.', '3 × $5 = $15.', 'The total is *$15*.'], ['$8 adds 3 and 5.', 'Yes! 3 × $5 = $15.', '$35 writes the digits side by side.'], 'The total cost.'],
    [['Share $40 among 4 children.', '4 × ? = 40. 4 × 10 = 40.', 'Each gets *$10*.'], ['Yes! $40 ÷ 4 = $10.', '$36 takes 4 away. We share.', '$44 adds 4.'], 'How much each child gets.'],
    [['How many $2 drinks fit in $16?', 'Count in 2s to 16: 2, 4, … 16. That is 8 twos.', '$16 ÷ $2 = *8* drinks.'], ['Yes! 8 × $2 = $16.', '14 takes 2 away.', '18 adds 2.'], 'How many drinks $16 buys.'],
  ],
  'tb2b-c11-hq/hq-chk': [
    [['Count all the equal parts: 4.', '1 part is shaded.', '1 of 4 equal parts is *1/4*.'], ['1/2 would be 1 of 2 parts.', 'Yes! One quarter.', '1/3 would be 1 of 3 parts.'], 'The shaded fraction.'],
    [['A quarter is 1 of *4* equal parts.', 'All 4 parts make the whole.', '*4* quarters make 1 whole.'], ['2 quarters make a half.', 'Yes! 4/4 = 1 whole.', '1 quarter is only part of the whole.'], 'How many quarters make 1 whole.'],
  ],
  'tb2b-c11-more/fm-match': ['how: Count the shaded parts for the top. Count all the parts for the bottom.', '3 of 4 parts shaded: *3/4*.', '1 of 3 parts shaded: *1/3*.', '5 of 6 parts shaded: *5/6*.', '2 of 5 parts shaded: *2/5*.'],
  'tb2b-c11-more/fm-chk': [
    [['Count all the parts: 6. That is the denominator.', 'Count the shaded parts: 2. That is the numerator.', 'The fraction is *2/6*.'], ['Yes! 2 shaded out of 6.', '2/4 counts only some of the parts.', '4/6 counts the parts that are not shaded.'], 'The shaded fraction.'],
    [['The denominator is the number *below* the line.', 'In 5/7, the number below is 7.', 'The denominator is *7*.'], ['5 is the numerator, on top.', 'Yes! 7 is below the line.', '12 adds the two numbers.'], 'The denominator of 5/7.'],
  ],
  'tb2b-c11-compare/fc-chk': [
    [['Both are sevenths: same-sized parts.', 'Compare the numerators: 4 and 6.', '6 parts > 4 parts, so *6/7* is greater.'], ['4/7 has fewer parts.', 'Yes! More sevenths.'], 'The greater fraction.'],
    [['Both have numerator 1: one part each.', 'Thirds are bigger pieces than fifths.', 'So *1/3* is greater.'], ['5 > 3, but fifths are smaller pieces.', 'Yes! Fewer parts means bigger parts.'], 'The greater fraction.'],
  ],
  'tb2b-c11-addsub/fa-chk': [
    [['Both are sevenths.', 'Add the numerators: 2 + 4 = 6.', 'The parts stay sevenths: *6/7*.'], ['6/14 adds the denominators. The parts are still sevenths.', 'Yes! 6 sevenths.', '2/7 subtracts.'], 'The total of 2/7 and 4/7.'],
    [['Both are sixths.', 'Subtract the numerators: 5 − 1 = 4.', 'The parts stay sixths: *4/6*.'], ['Yes! 4 sixths are left.', '4/0 subtracts the denominators. The parts are still sixths.', '6/6 adds.'], 'What is left when 1/6 is taken from 5/6.'],
    [['1 whole = 4/4.', '4/4 − 1/4 = 3/4.', 'The answer is *3/4*.'], ['Yes! 4 quarters take away 1 quarter.', '1/3 changes the parts to thirds.', '0/4 takes away everything.'], 'What is left when 1/4 is taken from 1 whole.'],
  ],
}

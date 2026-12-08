import type { Scaffolds } from './teach-scaffold'

/** Find out more for Textbook 2B, chapters 8 to 11. */
export const SC_2B: Scaffolds = {
  'tb2b-c8-word/w-chk': [
    [['Ben has 145 *fewer* than Ali, so his bar is shorter than Ali’s.', '320 − 145 = 175 || Ali’s cards − 145: rename 1 ten, then 1 hundred', 'Check: 175 + 145 = 320.', 'Ben has *175* cards.'], ['320 − 145 = 175. Check: 175 + 145 = 320.', '465 comes from adding. Ben has fewer, so we subtract.', '185 forgets that 1 ten was renamed. Check: 185 + 145 = 330, not 320.'], 'How many cards Ben has.'],
    [['Ben has 175 cards, from the last question.', '*Altogether* means add Ali’s cards and Ben’s cards.', '320 + 175 = *495* || Ali’s cards + Ben’s cards'], ['465 is 320 + 145. 145 is the difference, not the number of Ben’s cards.', '320 + 175 = 495 cards.', '320 is only Ali’s cards. Add Ben’s cards too.'], 'How many cards Ali and Ben have altogether.'],
  ],
  'tb2b-c8-more/m-chk': [
    [['Step 1: Find the number of fish sold.', '120 + 80 = 200 || fish sold on Monday + fish sold on Tuesday', 'Step 2: Find the number of fish left.', '500 − 200 = *300* || fish at first − fish sold', '*300* fish are left.'], ['500 − 120 − 80 = 300.', '200 is the number of fish sold, not the number left.', '700 comes from adding. Sold means subtract.'], 'How many fish are left.'],
  ],
  'tb2b-c10-dc/dc-chk': [
    [['Write the dollars before the dot: $12.', 'Write the cents with two digits after the dot: 40.', '12 dollars and 40 cents = *$12.40*'], ['$12.04 is 12 dollars and 4 cents.', 'The cents take two places after the dot: $12.40.', '$1240 is one thousand two hundred and forty dollars.'], 'How to write 12 dollars and 40 cents.'],
    [['Write the dollars before the dot: $9.', 'The cents always take two digits, so 8 cents is written 08.', '9 dollars and 8 cents = *$9.08*'], ['$9.8 is read as 9 dollars and 80 cents.', '8 cents is written 08, so the amount is $9.08.', '$98 is ninety-eight dollars.'], 'How to write 9 dollars and 8 cents.'],
    [['$5 + $2 = $7 || count the notes first', '20¢ + 10¢ = 30¢ || then count the coins', '$7 and 30¢ = *$7.30*'], ['$7 and 30 cents is $7.30.', '$7.03 is 7 dollars and only 3 cents.', '$730 is seven hundred and thirty dollars.'], 'How much money there is.'],
  ],
  'tb2b-c10-convert/cv-match': ['how: $1 = 100¢. Change the dollars to cents, then add the cents.', '$5 = 500¢, and 500¢ + 25¢ = *525¢*.', '$2 = 200¢, and 200¢ + 50¢ = *250¢*.', '$0.09 is 0 dollars and 9 cents: *9¢*.', '$4 = 400¢, and 400¢ + 30¢ = *430¢*.'],
  'tb2b-c10-convert/cv-chk': [
    [['$1 = 100¢', '$8 = 8 × 100¢ || 8 dollars', '= *800¢*'], ['8¢ is not even 1 dollar.', '80¢ is less than $1.', '$8 = 8 × 100¢ = 800¢.'], 'How many cents are in $8.'],
    [['430¢ = 400¢ + 30¢ || split into hundreds of cents and cents', '400¢ = $4 || 100¢ = $1', '430¢ = *$4.30* || 4 dollars and 30 cents'], ['$43.0 is forty-three dollars.', '400¢ is $4 and 30¢ is left, so 430¢ = $4.30.', '$0.43 is only 43 cents.'], 'How to write 430¢ in dollars.'],
  ],
  'tb2b-c10-compare/mc-tf': [
    [['Both amounts have 5 dollars, so compare the cents.', '$5.05 has 5 cents. $5.50 has 50 cents.', '5 cents is less than 50 cents, so $5.05 is *less* than $5.50.'], '$5.05 is *less* than $5.50.'],
    [['Compare the dollars first.', '10 dollars is more than 9 dollars.', 'So *$10.00 is more* than $9.99.']],
    [['$0.80 is 0 dollars and 80 cents.', '0 dollars and 80 cents is just *80¢*.']],
  ],
  'tb2b-c10-compare/mc-chk': [
    [['Compare the dollars first.', '$6.70 has 6 dollars. $7.06 has 7 dollars.', '7 dollars is more than 6 dollars, so *$7.06* is more.'], ['$6.70 has more cents, but fewer dollars. Compare the dollars first.', '7 dollars is more than 6 dollars.'], 'The greater amount.'],
    [['*Cheaper* means it costs less money.', 'Both amounts have 2 dollars, so compare the cents: 45 and 54.', '45 cents is less than 54 cents, so *$2.45* is cheaper.'], ['45 cents is less than 54 cents, so $2.45 is cheaper.', '$2.54 has more cents, so it costs more.'], 'The cheaper amount.'],
  ],
  'tb2b-c10-wordas/ms-chk': [
    [['$4 + $3 = $7 || add the dollars', '25¢ + 50¢ = 75¢ || add the cents', '$4.25 + $3.50 = *$7.75*'], ['$7 and 75 cents is $7.75.', '$7.57 swaps the two digits of the cents.', '$1.25 comes from subtracting. The sign + means add.'], 'The answer to $4.25 + $3.50.'],
    [['Count up from $1.20 to $5.', '$1.20 + 80¢ = $2 || count up to the next dollar', '$2 + $3 = $5 || count up to $5', '80¢ + $3 = *$3.80* || add the two jumps'], ['$4.20 takes away only $1. Take away $1.20.', 'Check: $3.80 + $1.20 = $5.', '$6.20 comes from adding. The sign − means subtract.'], 'The answer to $5 − $1.20.'],
  ],
  'tb2b-c10-wordmd/mmd-chk': [
    [['3 bags at $5 each are 3 equal groups of $5.', '3 × $5 = $15 || 3 groups of $5', 'The total cost is *$15*.'], ['$8 adds 3 and 5. We need 3 groups of $5.', '3 × $5 = $15.', '$35 writes the 3 and the 5 side by side. We must multiply.'], 'The total cost of the 3 bags.'],
    [['Share $40 equally among 4 children.', '4 × 10 = 40 || think: 4 times what makes 40?', '$40 ÷ 4 = $10', 'Each child gets *$10*.'], ['$40 ÷ 4 = $10.', '$36 is $40 − 4. We share, so we divide.', '$44 is $40 + 4. We share, so we divide.'], 'How much each child gets.'],
    [['Find how many $2 drinks we can buy with $16.', '2, 4, 6, 8, 10, 12, 14, 16 || count in twos up to 16: 8 twos', '$16 ÷ $2 = 8', 'We can buy *8* drinks.'], ['8 × $2 = $16, so we can buy 8 drinks.', '14 is 16 − 2. We make groups of $2, so we divide.', '18 is 16 + 2. We make groups of $2, so we divide.'], 'How many drinks $16 can buy.'],
  ],
  'tb2b-c11-hq/hq-chk': [
    [['Count all the equal parts: 4.', 'Count the shaded parts: 1.', '1 out of 4 equal parts is *1/4*.'], ['1/2 is 1 out of 2 equal parts. This shape has 4 equal parts.', '1 out of 4 equal parts is shaded: one quarter.', '1/3 is 1 out of 3 equal parts. This shape has 4 equal parts.'], 'The fraction of the shape that is shaded.'],
    [['A quarter is 1 out of 4 equal parts.', '4/4 = 1 || all 4 parts together make the whole', '*4* quarters make 1 whole.'], ['2 quarters make a half, not a whole.', '4 quarters make 1 whole: 4/4 = 1.', '1 quarter is only 1 part of the whole.'], 'How many quarters make 1 whole.'],
  ],
  'tb2b-c11-more/fm-match': ['how: Count the shaded parts for the numerator. Count all the equal parts for the denominator.', '3 out of 4 parts shaded: *3/4*.', '1 out of 3 parts shaded: *1/3*.', '5 out of 6 parts shaded: *5/6*.', '2 out of 5 parts shaded: *2/5*.'],
  'tb2b-c11-more/fm-chk': [
    [['Count all the equal parts: 6. This is the denominator.', 'Count the shaded parts: 2. This is the numerator.', 'The fraction shaded is *2/6*.'], ['2 out of 6 equal parts are shaded.', '2/4 does not count all the parts. There are 6 equal parts.', '4/6 counts the parts that are not shaded.'], 'The fraction of the shape that is shaded.'],
    [['The denominator is the number below the line. It tells how many equal parts make the whole.', 'In 5/7, the number below the line is 7.', 'The denominator is *7*.'], ['5 is the numerator, the number above the line.', '7 is below the line, so it is the denominator.', '12 adds the two numbers. The denominator is one of the numbers.'], 'The denominator of 5/7.'],
  ],
  'tb2b-c11-compare/fc-chk': [
    [['Both fractions are sevenths, so the parts are the same size.', 'Compare the numerators: 4 sevenths and 6 sevenths.', '6 parts is more than 4 parts, so *6/7* is greater.'], ['4/7 has fewer sevenths than 6/7.', '6 sevenths is more than 4 sevenths.'], 'The greater fraction.'],
    [['Both fractions have numerator 1, so each is 1 part of the whole.', 'Cut a whole into 3 parts and into 5 parts. Thirds are bigger parts than fifths.', 'So *1/3* is greater.'], ['5 is greater than 3, but fifths are smaller parts than thirds.', 'With the same numerator, fewer parts in the whole means bigger parts.'], 'The greater fraction.'],
  ],
  'tb2b-c11-addsub/fa-chk': [
    [['Both fractions are sevenths, so the parts are the same size.', '2 sevenths + 4 sevenths = 6 sevenths || add the numerators', '2/7 + 4/7 = *6/7*'], ['6/14 adds the denominators. The parts are still sevenths.', '2 sevenths and 4 sevenths make 6 sevenths.', '2/7 comes from subtracting. The sign + means add.'], 'The answer to 2/7 + 4/7.'],
    [['Both fractions are sixths, so the parts are the same size.', '5 sixths − 1 sixth = 4 sixths || subtract the numerators', '5/6 − 1/6 = *4/6*'], ['5 sixths − 1 sixth = 4 sixths.', '4/0 subtracts the denominators. The parts are still sixths.', '6/6 comes from adding. The sign − means subtract.'], 'The answer to 5/6 − 1/6.'],
    [['1 whole = 4/4 || write the whole as quarters', '4/4 − 1/4 = *3/4* || subtract the numerators'], ['4 quarters − 1 quarter = 3 quarters.', '1/3 changes the parts to thirds. The parts are quarters.', '0/4 takes away the whole. Only 1 quarter is taken away.'], 'The answer to 1 whole − 1/4.'],
  ],
}

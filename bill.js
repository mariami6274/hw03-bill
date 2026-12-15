// მეგობრები ანგარიშს ინაწილებენ 

const billText = "87"
const friends = 4 
const wallet = 25

const bill = Number(billText);
const leftover = bill % friends; 

// %- იპოვე ნაშთი, თითოეული მეგობრის მთელი წილი დაითვალე.
const billNumber = Number(billText)
console.log(billNumber)

const share = (bill - leftover)/ friends; 
console.log(share)

// ლუწია თუ კენტი
const isEven = friends % 2  === 0
console.log(isEven)

// შედარება ===
const isCorrectBill = bill === 87
console.log(isCorrectBill)

// შემოწმება - &&, || -ით
const canPay = wallet >= share && bill > 0 
const needHelp = wallet < share || bill > 100

// number("ten")
console.log(Number("ten"));    // NaN (not a number) "ten"- სიტყვაა და რიცხვად ვერ გადაიქცევა

console.log(`Bill: ${bill}`)
console.log(`Share: ${share}`)
console.log(`leftover: ${leftover}`)
console.log(`can Pay: ${canPay}`)
console.log(`need Help: ${needHelp}`)
console.log(`Correct Bill: ${isCorrectBill}`)

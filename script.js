function tip(bill, percent) {
  return bill * percent / 100
}

function total(bill, percent) {
  return Number(bill) + tip(bill, percent)
}

function perPerson(bill, percent, people) {
  return total(bill, percent) / people
}

console.log("Tip:", tip(120, 20))
console.log("Total:", total(120, 20))
console.log("Each person pays:", perPerson(120, 20, 3))
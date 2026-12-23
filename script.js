function tip(bill, percent) {
  return bill * percent / 100
}

function total(bill, percent) {
  return Number(bill) + tip(bill, percent)
}

function perPerson(bill, percent, people) {
  return total(bill, percent) / people
}

document.getElementById("calc").addEventListener("click",function(){
  const bill=document.getElementById("bill").value 
  const percent=document.getElementById("percent").value
  const people=document.getElementById("people").value
  if (bill === "" || percent === "" || people === "") {
  document.getElementById("result").textContent = "Please fill in all three boxes"
  return}
  if (people<="0"){
    document.getElementById("result").textContent = "Add atleast one person"
    return
  }
  const each =perPerson(bill,percent,people)
  document.getElementById("result").textContent ="Each person pays $"+ each
})
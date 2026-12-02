let Item = "Mobile" 
let price  = 25000
let Quantity = 25
let Total_Bill = price * Quantity


let item_Name = document.getElementById("item_Name")
item_Name.textContent = Item
let unit_price = document.getElementById("unit_price")
unit_price.textContent = price
let quantity = document.getElementById("quantity")
quantity.textContent = Quantity
let tot_amounalt = document.getElementById("tot_amounalt")
tot_amounalt.textContent = Total_Bill


function status(){
    let weather = document.getElementById("weather").value
if(weather > 15){
    document.write("Cold Weather ")
}

else if(weather < 15 && weather > 30){
    document.write("Pleasent Weather ")
}
else if(weather > 30 ){
    document.write("Hot weather ")
}
else if (weather == ""){
document.write("please enter a valid number ")
}
}
let arr = ["html,java,css ,bootstrap ,jquery"] 
for (let i = 0; i <= 0; i++){
    document.write (arr[i])
}





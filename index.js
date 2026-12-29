let inputEl = document.getElementById("input-el")
let convertBtn = document.getElementById("convert-btn")
let lengthEl = document.getElementById("length-el")
let volumeEl = document.getElementById("volume-el")
let massEl = document.getElementById("mass-el")

convertBtn.addEventListener("click" , function(){
    let inputValue = Number(inputEl.value)
    let metersToFeet = inputValue * 3.281
    let feetToMeters = inputValue / 3.281
    let litersToGallons = inputValue * 0.264
    let gallonsToLiters = inputValue / 0.264
    let kilogramToPounds = inputValue * 2.204
    let poundsToKilograms = inputValue / 2.204
    lengthEl.textContent = `${inputValue} meters = ${metersToFeet.toFixed(3)} feet | ${inputValue} feet = ${feetToMeters.toFixed(3)} meters`

    volumeEl.textContent = `${inputValue} liters = ${litersToGallons.toFixed(3)} gallons | ${inputValue} gallons = ${gallonsToLiters.toFixed(3)} liters  `
    
    massEl.textContent = `${inputValue} kilograms = ${kilogramToPounds.toFixed(3)} pounds | ${inputValue} pounds = ${poundsToKilograms.toFixed(3)} kilograms `

    
})


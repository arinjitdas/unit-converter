/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/



const convertBtn = document.getElementById('convert-btn')
const inputBase = document.getElementsByClassName('input-base')
const inputBox = document.getElementById('input-box')
const errorText = document.getElementById('error-text')


//Declarations for all the IDs - might be a more elegant way of doing things
const metersFeet = document.getElementById('meters-to-feet')
const feetMeters = document.getElementById('feet-to-meters')

const litersGallons = document.getElementById('liters-to-gallons')
const gallonsLiters = document.getElementById('gallons-to-liters')

const kilosPounds = document.getElementById('kilos-to-pounds')
const poundsKilos = document.getElementById('pounds-to-kilos')


let inputValue = 1

populate(inputValue, inputBase)

//Listen for clicks and then run the function
convertBtn.addEventListener("click", function() {
    //Get the value from the input-box
    inputValue = inputBox.value
    
    if (inputValue < 0) {
        showError('Sorry, please add a positive value')
    }
    
    else {
        //Populates the user's input in the innerText of the spans
        populate(inputValue, inputBase)
        hideError()
        //Create the conversions
        metersFeet.innerText = parseFloat((inputValue * 3.281).toFixed(3))
        feetMeters.innerText =  parseFloat((inputValue / 3.281).toFixed(3))
        
        litersGallons.innerText = parseFloat((inputValue * 0.264).toFixed(3))
        gallonsLiters.innerText = parseFloat((inputValue / 0.264).toFixed(3))
        
        kilosPounds.innerText = parseFloat((inputValue * 2.204).toFixed(3))
        poundsKilos.innerText = parseFloat((inputValue / 2.204).toFixed(3))
    }
    
    
})

/*FUNCTION DECLARATIONS*/

function populate (value, spans) {
    for (let spanElement of spans) {
    spanElement.innerText = value
}}

function showError(message) {
    errorText.textContent = message
    errorText.classList.add('has-error')
}

function hideError() {
    errorText.textContent = ""
    errorText.classList.remove('has-error')
}
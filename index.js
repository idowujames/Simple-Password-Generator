const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordFieldOne = document.getElementById("password-one")
let passwordFieldTwo = document.getElementById("password-two")

function getRandomPassword(){
    let passwordLength = 15
    let randomChar = ""

    for (let i = 0; i < passwordLength; i++){
        let randomN = Math.floor(Math.random() * characters.length)
        randomChar += characters[randomN]
    }

    return randomChar
}


function generatePassword(){
    passwordFieldOne.textContent = getRandomPassword()
    passwordFieldTwo.textContent = getRandomPassword()

}

async function copyToClipboard(fieldId){

    const passwordField = document.getElementById(fieldId)
    const passwordCopy = passwordField.textContent

    try{
        await navigator.clipboard.writeText(passwordCopy);
        alert("Password copied to clipboard")
    }
    catch(err){
        console.log("Failed to copy password: ", err)
        alert("failed to copy to clipboard")
    }

}

function clearPasswords(){
    passwordFieldOne.textContent = ""
    passwordFieldTwo.textContent = ""
}




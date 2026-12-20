


const resultBox = document.getElementById("resultDiv");





document.getElementById("buttonOK").addEventListener("click", function (){
    
    let action = document.getElementById("actionDescription");
    let likeliness = document.getElementById("likelinessSlider");
    let randomness = document.getElementById("randomSlider")

    let combinedChance = (likeliness.value * 5 + randomness.value * 5) * 2;
    
    if (combinedChance == 100) { combinedChance = 95; }

    let success = successCalc(combinedChance);
    let successText = successTextCalc(success);
    let randomLuck = Math.random();
    let criticalText = criticalHitCalc(randomLuck);
    let resultDiv = document.getElementById("resultDiv");
    textResult = document.createTextNode("The result of " + action.value + " was a " + criticalText + " " +successText+".\n"); 
    resultDiv.appendChild(textResult);
    resultBox.scrollIntoView({behavior: "smooth", block: "end"});
});

function successCalc(combinedChance) {
    let resultingOdds = Math.floor(Math.random() * 100);
    let success = 1
    if (resultingOdds > combinedChance) {
        success = 0;
    }  
    else {
        success = 1;
    } 
    console.log(success);
    return success;
}


function successTextCalc(success) {
    let successText = "";
    switch (success) {
        case 1:
            successText = "success.";
            break;
        case 0:
            successText = "failure.";
            break;
        case -1:
            successText = "error.";
            break;
    }
    console.log("successtext is "+ successText);
    return successText;
}



function criticalHitCalc(randomLuck) {
    let criticalText = "";
    randomLuck > 0.05 ? (randomLuck > 0.95 ? criticalText = "critical" : criticalText = "normal"):criticalText = "critical";
    return criticalText;
}




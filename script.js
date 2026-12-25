
const resultBox = document.getElementById("resultDiv");
const phActionArray = ["Running", "Climbing", "Fighting", "Speaking", "Adventuring", "Studying", "Drawing", "Maintaining", "Writing", "Cooking"];
const success = {value: -1};

document.getElementById("buttonOK").addEventListener("click", function (){
    
    let action = document.getElementById("actionDescription");
    let likeliness = document.getElementById("likelinessSlider");
    let randomness = document.getElementById("randomSlider");
    let actionValue = action.value;
    let textAn = " a ";
    let textResult;


    let combinedChance = (likeliness.value * 5 + randomness.value * 5) * 2;
    if (combinedChance == 100) { combinedChance = 95; };
    let resultingOdds = Math.floor(Math.random() * 100);
    if (resultingOdds > combinedChance) {
        success.value = 0;
    }  
    else {
        success.value = 1;
    } 
    resultingOdds = 100-resultingOdds;
    console.log(resultingOdds);
    let successText = randomSuccessText(success.value);
    let randomLuck = Math.random();
    let criticalText = criticalHitCalc(randomLuck);
    
    switch (criticalText) {
        case "expected":
        case "unremarkable": 
        case "average": 
        case "unexceptional":
            textAn = " an ";
            break;
        default:
            textAn = " a ";
            break;
    }

    actionValue.length > 0 ? textResult = document.createTextNode("> " + action.value + " was"+ textAn + criticalText + " " +successText+".\n") 
    :
    textResult = document.createTextNode("> " + phActionArray[(Math.floor(Math.random() * 10))]+ " was"+ textAn + criticalText + " " +successText+".\n");
    resultBox.appendChild(textResult);
    resultBox.scrollIntoView({behavior: "smooth", block: "end"});
});

function randomSuccessText(success) {
    let successText = "";
    let successTextNumber = -1;
    let textArrayW = ["success", "victory", "win"];
    let textArrayL = ["failure", "defeat", "disappointment"];
    switch (success) {
        case 1:
            successTextNumber = (Math.floor(Math.random() * 3));
            successText = textArrayW[successTextNumber];
            break;

        case 0:
            successTextNumber = (Math.floor(Math.random() * 3));
            successText = textArrayL[successTextNumber];
            break;

    }
    console.log("successtext is "+ successText);
    return successText;
}

function criticalHitCalc(randomLuck) {
    let criticalText = "";
    randomLuck > 0.05 ? (randomLuck > 0.95 ? criticalText = "critical" : criticalText = "normal"):criticalText = "critical";
    let criticalTextNumber = -1;
    let textArrayR = ["normal", "regular", "common", "standard", "trivial", "balanced", "typical", "expected", "homely", "predictable", "unremarkable", "average", "unexceptional"];
    let textArrayC = ["critical", "big", "huge", "particular", "pivotal", "key", "weird", "odd", "great", "decisive"];
    switch (criticalText) {
        case "normal":
            criticalTextNumber = (Math.floor(Math.random() * 13));
            criticalText = textArrayR[criticalTextNumber];
            break;

        case "critical":
            criticalTextNumber = (Math.floor(Math.random() * 10));
            criticalText = textArrayC[criticalTextNumber];
            break;

    }
    return criticalText;
}


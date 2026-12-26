
import { randomSuccessText, criticalHitCalc, criticalHitTest, successTest } from "./modules/textFunctions.js";

const resultBox = document.getElementById("resultDiv");
const phActionArray = ["Running", "Climbing", "Fighting", "Speaking", "Adventuring", "Studying", "Drawing", "Maintaining", "Writing", "Cooking"];
const textArrayR = ["normal", "regular", "common", "standard", "trivial", "balanced", "typical", "expected", "homely", "predictable", "unremarkable", "average", "unexceptional"];
const textArrayC = ["critical", "big", "huge", "particular", "pivotal", "key", "weird", "odd", "great", "decisive"];
const textArrayW = ["success", "victory", "win"];
const textArrayL = ["failure", "defeat", "disappointment"];



 

document.getElementById("buttonOK").addEventListener("click", function (){
    
    let action = document.getElementById("actionDescription");
    let likeliness = document.getElementById("likelinessSlider");
    let randomness = document.getElementById("randomSlider");
    let actionValue = action.value;
    let textAn = " a ";
    let textResult;
    let success = {value: -1};

    let successText = "";
    let successTextNumber = -1;

    let criticalText = "";
    let criticalTextNumber = -1;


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


    successText = randomSuccessText(success.value, textArrayW, textArrayL, successText, successTextNumber);
    let randomLuck = Math.random();
    criticalText = criticalHitCalc(randomLuck, criticalText, criticalTextNumber, textArrayR, textArrayC);
    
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


    const actionPhrase = actionValue.length > 0 ? actionValue : phActionArray[Math.floor(Math.random() * phActionArray.length)];
    textResult = document.createTextNode("> " + actionPhrase + " was" + textAn + criticalText + " " + successText +".\n");
    
    
    resultBox.appendChild(textResult);
    textResult = document.createTextNode( criticalText + "\n");
    
    
    resultBox.appendChild(textResult);
    resultBox.scrollIntoView({behavior: "smooth", block: "end"});
});


document.getElementById("buttonTest").addEventListener("click", function (){
    
    let likeliness = document.getElementById("likelinessSlider");
    let randomness = document.getElementById("randomSlider");
    let textResult;
    let successText = successTest(likeliness, randomness);

    let criticalText = criticalHitTest();


       textResult = document.createTextNode(">" + successText + "\n");
    
    
    resultBox.appendChild(textResult);
    textResult = document.createTextNode(">" + criticalText + "\n");
    
    
    resultBox.appendChild(textResult);
    resultBox.scrollIntoView({behavior: "smooth", block: "end"});
});


function randomSuccessText(success, textArrayW, textArrayL, successText, successTextNumber) {
    switch (success) {
        case 1:
            successTextNumber = (Math.floor(Math.random() * textArrayW.length));
            successText = textArrayW[successTextNumber];
            break;

        case 0:
            successTextNumber = (Math.floor(Math.random() * textArrayL.length));
            successText = textArrayL[successTextNumber];
            break;

    }
    return successText;
}

function criticalHitCalc(randomLuck, criticalText, criticalTextNumber, textArrayR, textArrayC) {
    
    randomLuck > 0.05 ? (randomLuck > 0.95 ? criticalText = "critical" : criticalText = "normal"):criticalText = "critical";

    switch (criticalText) {
        case "normal":
            criticalTextNumber = (Math.floor(Math.random() * textArrayR.length));
            criticalText = textArrayR[criticalTextNumber];
            break;

        case "critical":
            criticalTextNumber = (Math.floor(Math.random() * textArrayC.length));
            criticalText = textArrayC[criticalTextNumber];
            break;

    }
    return criticalText;
}


function successTest(likeliness, randomness) {

    let combinedChance = (likeliness.value * 5 + randomness.value * 5) * 2;
    if (combinedChance == 100) { combinedChance = 95; };
    let successCount = 0
    let failureCount = 0
    let timesTested = 20;


    while (timesTested != 0) {
        let resultingOdds = Math.floor(Math.random() * 100);
        if (resultingOdds > combinedChance) {
            failureCount += 1;
            }  
        else {
            successCount += 1;
            } 
        timesTested -= 1
    }
    
    let totalCount = successCount += failureCount
    successCount = successCount - failureCount;
    let successTest = ("Success Test -- Times tested: " + totalCount + " -- Successes: " + successCount + " -- Failures: " + failureCount)
    return successTest
    
}


function criticalHitTest() {

    let criticalCount = 0
    let normalCount = 0
    let timesTested = 20

    while (timesTested != 0) {
        let randomLuck = Math.random();
        randomLuck > 0.05 ? (randomLuck > 0.95 ? criticalCount += 1 : normalCount += 1):criticalCount += 1;
        timesTested -= 1
    }
    
    let totalCount = criticalCount += normalCount
    criticalCount = criticalCount - normalCount;
    let criticalTest = ("Critical Test -- Times tested: " + totalCount + " -- Criticals: " + criticalCount + " -- Normals: " + normalCount)
    return criticalTest
    
}




export { randomSuccessText, criticalHitCalc, successTest, criticalHitTest };



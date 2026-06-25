let glasses = 0;

function addWater() {

    if(glasses < 8){
        glasses++;
    }

    updateUI();
}

function removeWater() {

    if(glasses > 0){
        glasses--;
    }

    updateUI();
}

function resetTracker() {

    glasses = 0;

    updateUI();
}

function updateUI() {

    document.getElementById("count").innerText =
        glasses + " / 8 Glasses";

    let percent = (glasses / 8) * 100;

    document.getElementById("progressBar").style.width =
        percent + "%";

    document.getElementById("percentage").innerText =
        percent + "%";

    document.getElementById("remaining").innerText =
        "Remaining: " + (8 - glasses) + " Glasses";

        let message = "";

if(glasses === 8){
    message = "🎉 Goal Completed!";
}
else if(glasses >= 6){
    message = "💪 Almost There!";
}
else if(glasses >= 4){
    message = "👍 Good Progress!";
}

document.getElementById("message").innerText = message;
}
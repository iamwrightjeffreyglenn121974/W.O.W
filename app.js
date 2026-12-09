"use strict";

const submitButton = document.getElementById("submitRequest");
const requestInput = document.getElementById("userRequest");

submitButton.addEventListener("click", function (event) {
    event.preventDefault();

    const request = requestInput.value.trim();

    if (!request) {
        requestInput.focus();
        return;
    }

    const wantsMoreDetails = window.confirm(
        "Would you like to enter more information such as location, budget, brand, or other preferences?"
    );

    let additionalDetails = "";

    if (wantsMoreDetails) {
        additionalDetails = window.prompt(
            "Enter any additional information. You can leave this blank."
        ) || "";
    }

    const wowRequest = {
        request: request,
        additionalDetails: additionalDetails.trim(),
        submittedAt: new Date().toISOString()
    };

    console.log("W.O.W. request:", wowRequest);

    alert(
        "Your request has been captured. W.O.W.'s research service is not connected yet."
    );
});

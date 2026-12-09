
"use strict";

/*
 * W.O.W. — Wright of Way
 * Main application JavaScript
 *
 * Current stage:
 * Frontend request handling.
 *
 * Not yet connected:
 * Backend, database, and research-processing service.
 */

document.addEventListener("DOMContentLoaded", function () {

    // Find the elements on the homepage.
    const submitButton = document.getElementById("submitRequest");
    const requestInput = document.getElementById("userRequest");

    // Make sure the required elements exist.
    if (!submitButton || !requestInput) {
        console.error(
            "W.O.W. initialization failed: Required HTML elements were not found."
        );
        return;
    }

    // Prevent accidental duplicate event registration.
    if (submitButton.dataset.wowInitialized === "true") {
        return;
    }

    submitButton.dataset.wowInitialized = "true";

    // Handle the user's request.
    function handleRequest(event) {
        event.preventDefault();

        const request = requestInput.value.trim();

        // Validate the request.
        if (!request) {
            alert("Please tell W.O.W. what you need help with.");
            requestInput.focus();
            return;
        }

        // Ask whether the user wants to provide additional details.
        const wantsMoreDetails = window.confirm(
            "Would you like to provide additional details such as location, budget, brand, or preferences?"
        );

        let additionalDetails = "";

        if (wantsMoreDetails) {
            additionalDetails = window.prompt(
                "Enter any additional details. You can leave this blank."
            ) || "";
        }

        // Prepare the request information.
        const wowRequest = {
            request: request,
            additionalDetails: additionalDetails.trim(),
            submittedAt: new Date().toISOString()
        };

        /*
         * DEVELOPMENT ONLY:
         * This currently displays the request in the browser console.
         * It does not send or permanently save the request.
         *
         * A secure backend and database will be connected
         * before accepting real customer requests.
         */

        console.log("W.O.W. request:", wowRequest);

        // Be transparent about the current development stage.
        alert(
            "Your request has been entered. W.O.W.'s request-processing service is not connected yet, so your request has not been submitted."
        );
    }

    // Connect the submit button.
    submitButton.addEventListener("click", handleRequest);

});

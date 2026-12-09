import { isCountrySaved, saveCountryToStorage, removeCountryFromStorage } from "./storage.mjs";

// Keep track of which country is currently open in the popup
let activeCountry = null;
let listenersAttached = false;

// Helper function to update BOTH the big screen button and small screen button
function updateSaveButtonsText(country) {
    const saveBigBtn = document.querySelector(".save-big");
    const saveSmallBtn = document.querySelector(".save-small");

    // Check if this country is already saved in localStorage
    const alreadySaved = country ? isCountrySaved(country) : false;

    // Change the label so the user knows if it's saved or not
    const buttonText = alreadySaved ? "★ SAVED" : "☆ SAVE";

    if (saveBigBtn) {
        saveBigBtn.textContent = buttonText;
        // Add or remove a CSS class so you can style saved buttons differently
        saveBigBtn.classList.toggle("saved", alreadySaved);
    }

    if (saveSmallBtn) {
        saveSmallBtn.textContent = buttonText;
        saveSmallBtn.classList.toggle("saved", alreadySaved);
    }
}

// Attach button clicks ONCE so clicking a country doesn't double-fire clicks later
function setupModalButtons(dialogbox) {
    if (listenersAttached) return;
    listenersAttached = true;

    const closeButtonSmall = document.querySelector(".button-small");
    const closeButtonBig = document.querySelector(".button-big");
    const saveBigBtn = document.querySelector(".save-big");
    const saveSmallBtn = document.querySelector(".save-small");

    // Close the popup when clicking the small X button
    if (closeButtonSmall) {
        closeButtonSmall.addEventListener("click", () => {
            dialogbox.close();
        });
    }

    // Close the popup when clicking the big X button
    if (closeButtonBig) {
        closeButtonBig.addEventListener("click", () => {
            dialogbox.close();
        });
    }

    // What happens when someone clicks Save on a laptop/big screen (.save-big)
    if (saveBigBtn) {
        saveBigBtn.addEventListener("click", () => {
            if (!activeCountry) return;

            // If it's already saved, remove it; otherwise, save it to localStorage!
            if (isCountrySaved(activeCountry)) {
                removeCountryFromStorage(activeCountry);
                updateSaveButtonsText(activeCountry);
            } else {
                saveCountryFromModal(activeCountry);
            }
        });
    }

    // What happens when someone clicks Save on a phone/small screen (.save-small)
    if (saveSmallBtn) {
        saveSmallBtn.addEventListener("click", () => {
            if (!activeCountry) return;

            // If it's already saved, remove it; otherwise, save it to localStorage!
            if (isCountrySaved(activeCountry)) {
                removeCountryFromStorage(activeCountry);
                updateSaveButtonsText(activeCountry);
            } else {
                saveCountryFromModal(activeCountry);
            }
        });
    }
}

// Helper to save the country and refresh the button text
function saveCountryFromModal(country) {
    saveCountryToStorage(country);
    updateSaveButtonsText(country);
}

// This function displays the modal popup for a clicked country
export function modal(country) {
    // Stop if no country was given
    if (!country) return;

    // Remember which country is open right now
    activeCountry = country;

    // Country name corrections
    const countryNameCorrections = {
        "Congo (Democratic Republic of the)": "Democratic Republic of the Congo",
        "Iran (Islamic Republic of)": "Iran",
        "Bolivia (Plurinational State of)": "Bolivia",
        "Micronesia (Federated States of)": "Federated States of Micronesia",
        "Moldova (Republic of)": "Moldova",
        "Korea (Democratic People's Republic of)": "North Korea",
        "Palestine, State of": "Palestine",
        "Korea (Republic of)": "South Korea",
    };

    // Country timezones corrections
    const countryUtcCorrections = {
        "UTC-12:00,UTC-11:00,UTC-10:00,UTC-09:00,UTC-08:00,UTC-07:00,UTC-06:00,UTC-05:00,UTC-04:00,UTC+10:00,UTC+12:00":
            "UTC-12:00, UTC-11:00, UTC-10:00, UTC-09:00, UTC-08:00, UTC-07:00, UTC-06:00, UTC-05:00, UTC-04:00, UTC+10:00, UTC+12:00",
        "UTC+07:00,UTC+08:00,UTC+09:00": "UTC+07:00, UTC+08:00, UTC+09:00",
        "UTC-05:00,UTC-04:00,UTC-03:00,UTC-02:00": "UTC-05:00, UTC-04:00, UTC-03:00, UTC-02:00",
        "UTC+03:00,UTC+04:00,UTC+06:00,UTC+07:00,UTC+08:00,UTC+09:00,UTC+10:00,UTC+11:00,UTC+12:00":
            "UTC+03:00, UTC+04:00, UTC+06:00, UTC+07:00, UTC+08:00, UTC+09:00, UTC+10:00, UTC+11:00, UTC+12:00",
        "UTC-08:00,UTC-07:00,UTC-06:00": "UTC-08:00, UTC-07:00, UTC-06:00",
    };

    // Country flag url correction
    const urlCorrection = {
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_the_Taliban.svg/320px-Flag_of_the_Taliban.svg.png":
            "https://flagcdn.com/w320/tj.png",
    };

    const dialogbox = document.querySelector(".mydialog");
    const name = document.querySelector(".mydialog h2");
    const capital = document.querySelector(".one");
    const region = document.querySelector(".two");
    const population = document.querySelector(".three");
    const density = document.querySelector(".four");
    const currency = document.querySelector(".five");
    const timezones = document.querySelector(".six");
    const callingCode = document.querySelector(".seven");
    const language = document.querySelector(".eight");
    const densityarea = document.querySelector(".nine");
    const dialogimg = document.querySelector(".mydialog img");
    const income = document.querySelector(".ten");
    const longitude = document.querySelector(".eleven");
    const latitude = document.querySelector(".twelve");

    // Fix the name if needed
    const correctedName =
        countryNameCorrections[country.name] ?? country.name ?? "N/A";

    // Fix the timezones if needed
    const correctedUtc =
        countryUtcCorrections[country.timezones] ?? country.timezones ?? "N/A";

    // Fix the flag image URL if needed
    const correctedUrl =
        urlCorrection[country.flags?.png] ?? country.flags?.png ?? "images/global.webp";

    // Put the country's facts inside the popup boxes
    if (name) name.innerHTML = `<strong>${correctedName.toUpperCase()}</strong>`;
    if (capital) capital.innerHTML = `<strong>Capital:</strong> ${country.capital ?? "N/A"}`;
    if (region) region.innerHTML = `<strong>Region:</strong> ${country.region ?? "N/A"}`;
    if (population) population.innerHTML = `<strong>Population:</strong> ${country.population ?? "N/A"}`;
    if (densityarea) densityarea.innerHTML = `<strong>Area:</strong> ${country.area ?? "N/A"}`;
    if (density) density.innerHTML = `<strong>Population Density:</strong> ${country.populationDensity ?? "N/A"}`;
    if (currency) currency.innerHTML = `<strong>Currency:</strong> ${country.currency ?? "N/A"}`;
    if (timezones) timezones.innerHTML = `<strong>Timezones:</strong> ${correctedUtc}`;
    if (callingCode) callingCode.innerHTML = `<strong>Calling Code:</strong> ${country.callingCode ?? "N/A"}`;
    if (language) language.innerHTML = `<strong>Language:</strong> ${country.language ?? "N/A"}`;
    if (income) income.innerHTML = `<strong>Income Level:</strong> ${country.worldBank?.incomeLevel?.value ?? "N/A"}`;
    if (longitude) longitude.innerHTML = `<strong>Longitude:</strong> ${country.worldBank?.longitude ?? "N/A"}`;
    if (latitude) latitude.innerHTML = `<strong>Latitude:</strong> ${country.worldBank?.latitude ?? "N/A"}`;

    // Swap out the placeholder image for this country's flag
    if (dialogimg) {
        dialogimg.setAttribute("src", correctedUrl);
        dialogimg.setAttribute("alt", `${correctedName} flag`);
    }

    // Make sure our Save and Close buttons know what to do
    if (dialogbox) {
        setupModalButtons(dialogbox);
        updateSaveButtonsText(country);

        // Open the popup if it isn't already open
        if (!dialogbox.open) {
            dialogbox.showModal();
        }
    }
}
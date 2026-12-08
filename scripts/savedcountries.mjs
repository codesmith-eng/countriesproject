import { getSavedCountries, removeCountryFromStorage } from "./storage.mjs";

// This function draws all saved countries inside the <div class="save"> box
export function renderSavedCountries() {
    // Find the container with class="save" on savedcountries.html
    const saveContainer = document.querySelector(".save");

    // If this page doesn't have a .save box, stop here so nothing breaks
    if (!saveContainer) return;

    // Wipe the box clean first so we don't draw duplicate cards
    saveContainer.innerHTML = "";

    // Get all countries currently saved in localStorage
    const savedList = getSavedCountries();

    // Country name fixes (same as your other files)
    const countryNameCorrections = {
        "Congo (Democratic Republic of the)": "Congo",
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




    // Flag link fixes (same as your other files)
    const urlCorrection = {
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_the_Taliban.svg/320px-Flag_of_the_Taliban.svg.png":
            "https://flagcdn.com/w320/tj.png",
    };

    // If the user hasn't saved any countries yet (or removed them all), show a friendly message
    if (savedList.length === 0) {
        saveContainer.innerHTML = `<p class="empty-saved">No saved countries yet! Open a country and click Save to add it here.</p>`;
        return;
    }

    // Loop through every saved country and build a card for it
    savedList.forEach(country => {
        // Create the card box
        const card = document.createElement("div");
        card.classList.add("country-card");

        // Create the pieces inside the card
        const img = document.createElement("img");
        const name = document.createElement("h2");
        const capital = document.createElement("p");
        const region = document.createElement("p");
        const population = document.createElement("p");
        const density = document.createElement("p");
        const currency = document.createElement("p");
        const timezones = document.createElement("p");
        const callingCode = document.createElement("p");
        const language = document.createElement("p");
        const densityarea = document.createElement("p");
        const income = document.createElement("p");
        const longitude = document.createElement("p");
        const latitude = document.createElement("p");
        const removeBtn = document.createElement("button");

        // Name corrections
        const correctedName =
            countryNameCorrections[country.name] ?? country.name ?? "N/A";

        //image Url corrections
        const correctedUrl =
            urlCorrection[country.flags?.png] ?? country.flags?.png ?? "images/global.webp";

        // Fix the timezones if needed
        const correctedUtc =
            countryUtcCorrections[country.timezones] ?? country.timezones ?? "N/A";

        // Fill in the card details
        name.innerHTML = `<strong>${correctedName.toUpperCase()}</strong>`;
        capital.innerHTML = `<strong>Capital:</strong> ${country.capital ?? "N/A"}`;
        region.innerHTML = `<strong>Region:</strong> ${country.region ?? "N/A"}`;
        population.innerHTML = `<strong>Population:</strong> ${country.population ?? "N/A"}`;
        densityarea.innerHTML = `<strong>Area:</strong> ${country.area ?? "N/A"}`;
        density.innerHTML = `<strong>Population Density:</strong> ${country.populationDensity ?? "N/A"}`;
        currency.innerHTML = `<strong>Currency:</strong> ${country.currency ?? "N/A"}`;
        timezones.innerHTML = `<strong>Timezones:</strong> ${correctedUtc}`;
        callingCode.innerHTML = `<strong>Calling Code:</strong> ${country.callingCode ?? "N/A"}`;
        language.innerHTML = `<strong>Language:</strong> ${country.language ?? "N/A"}`;
        income.innerHTML = `<strong>Income Level:</strong> ${country.worldBank?.incomeLevel?.value ?? "N/A"}`;
        longitude.innerHTML = `<strong>Longitude:</strong> ${country.worldBank?.longitude ?? "N/A"}`;
        latitude.innerHTML = `<strong>Latitude:</strong> ${country.worldBank?.latitude ?? "N/A"}`;

        img.setAttribute("src", correctedUrl);
        img.setAttribute("alt", `${correctedName} flag`);
        img.setAttribute("loading", "lazy");

        // Set up the Remove button
        removeBtn.textContent = "Remove";
        removeBtn.classList.add("remove-btn");

        // When the user clicks Remove:
        removeBtn.addEventListener("click", () => {
            // 1. Delete this country from localStorage
            removeCountryFromStorage(country);

            // 2. Redraw the .save container so the card disappears right away
            renderSavedCountries();
        });

        // Put all the pieces inside the card
        card.appendChild(img);
        card.appendChild(name);
        card.appendChild(capital);
        card.appendChild(region);
        card.appendChild(population);
        card.appendChild(densityarea);
        card.appendChild(density);
        card.appendChild(currency);
        card.appendChild(timezones);
        card.appendChild(callingCode);
        card.appendChild(language);
        card.appendChild(income);
        card.appendChild(longitude);
        card.appendChild(latitude);
        card.appendChild(removeBtn);

        // Put the finished card inside <div class="save">
        saveContainer.appendChild(card);
    });
}
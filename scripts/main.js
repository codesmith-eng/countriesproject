import { getCountryData } from "./api.mjs";
import { button } from "./button.mjs";
import { showFiltered, sortCountries, filterCountriesByName } from "./filtering.mjs";
import { allCountries } from "./allcountries.mjs";
import { renderSavedCountries } from "./savedcountries.mjs";

// Grab the container for the top 20 countries (only on index.html)
const htmlCountries = document.querySelector(".countries");

// API link for country info
const urlCountry = "https://countries.dev/countries";

// API link for World Bank info
const urlBankData = "https://api.worldbank.org/v2/country?format=json&per_page=500";

// A list to hold all countries once they finish downloading
let countriesData = [];

// Only fetch from the APIs if we are on a page that shows country lists
if (htmlCountries || document.querySelector(".allcountries")) {
    // Step 1: Ask both APIs for data at the same time
    getCountryData(urlCountry, htmlCountries, urlBankData)
        // Step 2: Wait until the data arrives
        .then(data => {
            // Step 3: Save the downloaded list so search and filters can use it
            countriesData = data || [];
        });
}

// If we are on savedcountries.html (where <div class="save"> lives), show the saved cards!
if (document.querySelector(".save")) {
    renderSavedCountries();
}

// Grab the hamburger menu and menu button, then make them work
const navigation = document.querySelector(".hamb");
const pressbtn = document.querySelector("#menu");
if (navigation && pressbtn) {
    button(navigation, pressbtn);
}

// Region dropdown (only on countries.html)
const regionSelect = document.querySelector("#region");
if (regionSelect) {
    showFiltered(regionSelect);

    // Run filtering whenever the user picks a different region
    regionSelect.addEventListener("change", () => {
        showFiltered(regionSelect);
    });
}

// Sort dropdown (only on countries.html)
const sortCountry = document.querySelector("#sortCountries");
if (sortCountry) {
    // Run sorting whenever the user picks a sort option
    sortCountry.addEventListener("change", () => {
        sortCountries(sortCountry);
    });
}

// Search box (only on countries.html)
const searchInput = document.querySelector("#countryname");
if (searchInput) {
    // Run every time the user types or deletes a letter
    searchInput.addEventListener("input", () => {
        // Find matching countries from countriesData
        const filteredCountries = filterCountriesByName(
            countriesData,
            searchInput.value
        );

        // Show only the matching countries on the page
        allCountries(filteredCountries);
    });
}
// This is the name tag on our magic toy box in the browser!
const STORAGE_KEY = "savedCountriesList";

// Open the toy box and get all saved countries (or an empty list [] if it's empty)
export function getSavedCountries() {
    // Ask the browser for things saved under STORAGE_KEY
    const savedStuff = localStorage.getItem(STORAGE_KEY);

    // If the box is empty or has nothing yet, return an empty list []
    if (!savedStuff) {
        return [];
    }

    try {
        // Turn the text from localStorage back into a real JavaScript list (array)
        const parsed = JSON.parse(savedStuff);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        // If something weird happened to the saved text, don't crash—just return an empty list
        console.log("Oops! Couldn't read saved countries:", error);
        return [];
    }
}



// Check if a country is ALREADY inside our saved list
export function isCountrySaved(country) {
    // Get the current saved list
    const savedList = getSavedCountries();

    // Match by alpha2Code or alpha3Code if available, otherwise match by country name
    return savedList.some(item => {
        if (country.alpha2Code && item.alpha2Code) {
            return item.alpha2Code === country.alpha2Code;
        }
        return item.name === country.name;
    });
}

// Add a country to localStorage if it isn't saved yet
export function saveCountryToStorage(country) {
    // Stop if there is no country
    if (!country) return;

    // Grab the current list of saved countries
    const savedList = getSavedCountries();

    // Only add it if it's not already in the list (so we don't get twins/duplicates!)
    if (!isCountrySaved(country)) {
        savedList.push(country);

        // Turn the list into text and lock it inside localStorage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedList));
    }

    return savedList;
}

// Remove a country from localStorage
export function removeCountryFromStorage(countryToRemove) {
    // Stop if nothing was passed in
    if (!countryToRemove) return;

    // Grab the current list
    const savedList = getSavedCountries();

    // Keep ONLY the countries that do NOT match the one we want to remove
    const updatedList = savedList.filter(item => {
        if (countryToRemove.alpha2Code && item.alpha2Code) {
            return item.alpha2Code !== countryToRemove.alpha2Code;
        }
        return item.name !== countryToRemove.name;
    });

    // Save the shorter list back into localStorage
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedList));

    return updatedList;
}
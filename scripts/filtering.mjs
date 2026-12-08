//This function filters 


//This function shows only the countries from the region the user chooses
export function showFiltered(regionSelect) {

    //get the region the user selected
    const selectedRegion = regionSelect.value;


    //find all the country cards on the page
    const countryCards = document.querySelectorAll(".country-card");

    //check each country card one by one
    countryCards.forEach(card => {

        //if all regions is selected, show every country
        //or show the country if its region matches the selected region
        if (selectedRegion === "all-region" || card.dataset.region === selectedRegion) {

            //make the country card visible
            card.style.display = "";
        } else {
            //hide the country card if it belongs to another region
            card.style.display = "none";
        }

    });
};


//This function sort the countries
export function sortCountries(sortCountries) {

    // Get the sorting option chosen by the user
    const selectedOption = sortCountries.value;

    // Find all the country cards on the page
    const countryCards = document.querySelectorAll(".country-card");

    // Turn the country cards into an array we can sort
    const sortedCards = [...countryCards];

    // Find the container holding all the country cards
    const countriesContainer = document.querySelector(".allcountries");

    // Stop if the container cannot be found
    if (!countriesContainer) {
        console.log("Country container not found");
        return;
    }

    // Check if the user wants to sort names from A to Z or Z to A
    if (selectedOption === "name-asc" ||
        selectedOption === "name-desc") {

        // Arrange the country cards alphabetically by name
        sortedCards.sort((a, b) => {

            // Get the names saved on the two country cards
            const nameA = a.dataset.name || "";
            const nameB = b.dataset.name || "";

            // Compare the two country names
            const result = nameA.localeCompare(nameB);

            // Reverse the order if the user chooses Z to A
            if (selectedOption === "name-desc") {
                return -result;
            }

            // Keep the normal A to Z order
            return result;
        });

    }

    //This function sort from population. from highest to lowest and lowest to highest
    if (selectedOption === "population-desc" ||
        selectedOption === "population-asc") {

        // Arrange the country cards by population
        sortedCards.sort((a, b) => {

            // Get the population saved on each country card
            const populationA = Number(a.dataset.population) || 0;
            const populationB = Number(b.dataset.population) || 0;

            // Arrange from highest to lowest
            if (selectedOption === "population-desc") {
                return populationB - populationA;
            }

            // Arrange from lowest to highest
            return populationA - populationB;
        });

    }

    //This function sort from area. from highest to lowest and lowest to highest
    if (selectedOption === "area-desc" ||
        selectedOption === "area-asc") {

        // Arrange the country cards by population
        sortedCards.sort((a, b) => {

            // Get the population saved on each country card
            const areaA = Number(a.dataset.area) || 0;
            const areaB = Number(b.dataset.area) || 0;

            // Arrange from highest to lowest
            if (selectedOption === "area-desc") {
                return areaB - areaA;
            }

            // Arrange from lowest to highest
            return areaA - areaB;
        });

    }


    // Put the sorted country cards back into the container
    sortedCards.forEach(card => {
        countriesContainer.appendChild(card);
    });
};




export function filterCountriesByName(data, searchTerm) {

    // Step 1: Make the search word lowercase and remove extra spaces.
    // For example, "  NIGERIA  " becomes "nigeria".
    const searchText = searchTerm.toLowerCase().trim();

    // Step 2: Look through all the countries in the data array.
    // The filter() method checks each country one by one.
    return data.filter(country =>

        // Step 3: Get the country's name and make it lowercase.
        // For example, "Nigeria" becomes "nigeria".
        // Then check if the name contains the word we searched for.
        country.name.toLowerCase().includes(searchText)

        // If the name contains the search word, keep that country.
        // If it does not, leave that country out of the results.
    );

    // Step 4: Return the new array containing only matching countries.
}


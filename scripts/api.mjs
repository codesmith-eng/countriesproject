import { displayCountries } from "./displayWorld.mjs";
import { allCountries } from "./allcountries.mjs";


// Async function for fetching countries data from countries.dv and world bank enpoints
// This function also holds the html that we will append the countries to the html in the index page
export async function getCountryData(url, htmlCountries, urlBankData) {
    try {

        // countryResponse and bankResponse are variables in the promise call
        const [countryResponse, bankResponse] = await Promise.all([
            fetch(url),    //fetching world data
            fetch(urlBankData) //fetching world bank data
        ]);

        //if there is error from any of the two endpoints, throw an error
        if (!countryResponse.ok || !bankResponse.ok) {
            throw new Error("One of the API requests failed.");
        }


        const countries = await countryResponse.json(); //converting the countries data to readable format using .json()

        const bankDatass = await bankResponse.json(); //converting the worldbank data to readable format using .json()
        const bankCountries = bankDatass[1];  //jumping over the first two line of data in the array because they are not useful

        //-- MERGING THE TWO API REQUEST TOGETHER
        // using map, create a new array from the countries data and loop through it using the variable name, country
        const combinedCountries = countries.map(country => {

            // Search the World Bank array and the countries array for the country with the matching 2-letter secret code (like "NG" or "US")
            const bankCountry = bankCountries.find(
                bankCountries => bankCountries.iso2Code === country.alpha2Code   //iso2Code and alpha2Code are codes on the two data that was used to merge data from the two api's
            );                                                    //bankCountries has iso2Code while country has alpha2Code. dont forget country is an iteration variable here

            // Keep everything from the first list, and stick the World Bank data right next to countries data (or null if we couldn't find a match)
            return {
                ...country,
                worldBank: bankCountry || null,
            };
        });

        // console.log(combinedCountries);
        //passing the merged data to the functions
        //passing the html as parameter to the function that will display it on the webpage
        //if htmlCountries exist run this function
        if (htmlCountries) {
            displayCountries(combinedCountries, htmlCountries);
        }

        //if the class .allcountries exist, run this function 
        if (document.querySelector(".allcountries")) {
            allCountries(combinedCountries);
        }

        // Return the data so main.js can use it
        return combinedCountries;

        //catching errors
    } catch (error) {
        console.log(error, ": Error Loading Page"); //logging the error to the console
    }

};



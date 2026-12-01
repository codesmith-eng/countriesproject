import { displayCountries } from "./displayWorld.mjs";



// Async function for fetching countries data from countries.dv
// This function also holds the html that we will append the countries to
export async function getCountryData(url, htmlCountries) {
    try {
        const response = await fetch(url); //fetching data from third party website using fetch api

        if (response.ok) { //if response from the server is okay
            const data = await response.json(); //converting the received data to readable format using .json()

            //passing the received data as parameter into the function that will display it on the html page
            //passing the html as parameter to the function that will display it on the webpage
            displayCountries(data, htmlCountries);

            // console.log(data);
        } else {    //if response from the server is not okay, throw error
            throw Error(await response.text());
        }
        //catching errors
    } catch (error) {
        console.log(error); //logging the error to the console
    }
};



//Async function for fetching Worldbank data
export async function getWorldBankData(url) {
    try {
        const response = await fetch(url); //fetching data from third party website using fetch api

        if (response.ok) { //if response from the server is okay
            const datass = await response.json(); //converting the received data to readable format using .json()
            const data = datass[1];
            //passing the received data as parameter into the function that will display it on the html page
            //displayCountries(data);

            // console.log(data);
        } else {    //if response from the server is not okay, throw error
            throw Error(await response.text());
        }
        //catching errors
    } catch (error) {
        console.log(error); //logging the error to the console
    }
};


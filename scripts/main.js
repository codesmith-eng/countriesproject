import { getCountryData, getWorldBankData } from "./api.mjs"
import { button } from "./button.mjs";


const htmlCountries = document.querySelector(".countries");

//API Endpoints for Countries data
const urlCountry = "https://countries.dev/countries";

//API Endpoints for Worldbank data
const urlBankData = "https://api.worldbank.org/v2/country?format=json&per_page=300";

//function call
getCountryData(urlCountry, htmlCountries);

//function call
getWorldBankData(urlBankData);


//getting the html element that I am using for the hamburger button 
// This is not required but a good practice with larger programs where the variable will be referenced more than once.
const navigation = document.querySelector(".hamb");
const pressbtn = document.querySelector("#menu");

//function call
button(navigation, pressbtn);


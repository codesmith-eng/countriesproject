

import { modal } from "./modal.mjs";

//This function handles displaying country on the homepage
export function allCountries(data) {

    //grabbing the html of 
    const countriesall = document.querySelector(".allcountries");

    //clear the html before adding new html elements to avoid duplicates
    countriesall.innerHTML = "";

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

    //country flag url correction
    const urlCorrection = {
        "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Flag_of_the_Taliban.svg/320px-Flag_of_the_Taliban.svg.png": "https://flagcdn.com/w320/tj.png",
    };


    data.forEach(country => {
        // creating html element in the forEach loop
        let section = document.createElement("div");

        // Give the div a class name so we can find it when filtering
        section.classList.add("country-card");

        //use dev tools to check this
        // Save the country's region on the div, such as Africa or Asia
        section.dataset.region = country.region;

        //use dev tools to check this
        // Save the country's name on the card
        section.dataset.name = country.name;

        //save the country's poplulation on the card
        section.dataset.population = country.population;

        //save the country's area on the card
        section.dataset.area = country.area;

        let img = document.createElement("img");
        let name = document.createElement("h2");
        let capital = document.createElement("p");
        let region = document.createElement("p");
        let population = document.createElement("p");
        let seemore = document.createElement("button");

        // Check whether the country name needs correction
        const correctedName =
            countryNameCorrections[country.name] ?? country.name ?? "N/A";

        //check whether the url of the country flag is correct
        const correctedUrl = urlCorrection[country.flags.png] ?? country.flags.png ?? "N/A"

        // attaching the html element to the array elements

        // Display the corrected name in uppercase
        // ?? "N/A" mean if the requested value is null or undefined put N/A
        name.innerHTML = `<strong>${correctedName.toUpperCase() ?? "N/A"}</strong>`;
        capital.innerHTML = `<strong>Capital:</strong> ${country.capital ?? "N/A"}`;
        region.innerHTML = `<strong>Region:</strong> ${country.region ?? "N/A"}`;
        population.innerHTML = `<strong>Population:</strong> ${country.population ?? "N/A"}`;
        seemore.textContent = "See More";

        seemore.addEventListener("click", () => modal(country));    //modal function was called and the parameter was passed

        img.setAttribute("src", correctedUrl);
        img.setAttribute("alt", `${country.name} image`);
        img.setAttribute("loading", "lazy");

        // appending the created element to the div element created
        section.appendChild(img);
        section.appendChild(name);
        section.appendChild(capital);
        section.appendChild(region);
        section.appendChild(population);
        section.appendChild(seemore);

        // appending the div to the grabbed html
        countriesall.appendChild(section);

    });

};





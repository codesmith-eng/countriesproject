import { modal } from "./modal.mjs";

//This function handles displaying the first 20 populus country on the homepage
export function displayCountries(data, htmlCountries) {

    //clear the html before adding new html elements to avoid duplicates
    htmlCountries.innerHTML = "";

    // Country name corrections
    const countryNameCorrections = {
        "Congo (Democratic Republic of the)": "Congo",
        "Iran (Islamic Republic of)": "Iran",
    };

    //creates a copy of the coutries array so I don't change the original data.
    [...data]
        .sort((a, b) => b.population - a.population)  //arranging countries from the highest population to the lowest.
        .slice(0, 20)    // selects the first 20 countries.
        .forEach(country => {

            // console.log(country);
            // creating html element in the forEach loop
            let section = document.createElement("div");
            let img = document.createElement("img");
            let name = document.createElement("h2");
            let capital = document.createElement("p");
            let region = document.createElement("p");
            let population = document.createElement("p");
            let seemore = document.createElement("button");

            // Check whether the country name needs correction
            const correctedName =
                countryNameCorrections[country.name] ?? country.name ?? "N/A";
        

            // attaching the html element to the array elements

            // Display the corrected name in uppercase
            name.textContent = correctedName.toUpperCase();

            capital.textContent = `Capital: ${country.capital ?? "N/A"}`;    // ?? "N/A" mean if the requested value is null or undefined put N/A
            region.textContent = `Region: ${country.region ?? "N/A"}`;
            population.textContent = `Population: ${country.population ?? "N/A"}`;
            seemore.textContent = "See More";

            seemore.addEventListener("click", () => modal(country));    //modal function was called and the parameter was passed

            img.setAttribute("src", country.flags.png);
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
            htmlCountries.appendChild(section);

        });

};



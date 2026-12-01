// This moduld handles modal boxes

//This function displays the modal
export function modal(country) {
    // Get the HTML elements for the modal

    // Country name corrections
    const countryNameCorrections = {
        "Congo (Democratic Republic of the)": "Congo",
        "Iran (Islamic Republic of)": "Iran",
    };


    // Country timezones corrections
    const countryUtcCorrections = {
        "UTC-12:00,UTC-11:00,UTC-10:00,UTC-09:00,UTC-08:00,UTC-07:00,UTC-06:00,UTC-05:00,UTC-04:00,UTC+10:00,UTC+12:00":
            "UTC-12:00, UTC-11:00, UTC-10:00, UTC-09:00, UTC-08:00, UTC-07:00, UTC-06:00, UTC-05:00, UTC-04:00, UTC+10:00, UTC+12:00",
        "UTC+07:00,UTC+08:00,UTC+09:00": "UTC+07:00, UTC+08:00, UTC+09:00",
        "UTC-05:00,UTC-04:00,UTC-03:00,UTC-02:00": "UTC-05:00, UTC-04:00, UTC-03:00, UTC-02:00",
        "UTC+03:00,UTC+04:00,UTC+06:00,UTC+07:00,UTC+08:00,UTC+09:00,UTC+10:00,UTC+11:00,UTC+12:00": "UTC+03:00, UTC+04:00, UTC+06:00, UTC+07:00, UTC+08:00, UTC+09:00, UTC+10:00, UTC+11:00, UTC+12:00",
        "UTC-08:00,UTC-07:00,UTC-06:00": "UTC-08:00, UTC-07:00, UTC-06:00",
    };

    let closeButton = document.querySelector(".mydialog button");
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

    // Check whether the country name needs correction
    const correctedName =
        countryNameCorrections[country.name] ?? country.name ?? "N/A";

    // Check whether the country timezones needs corrections
    const correctedUtc = countryUtcCorrections[country.timezones] ?? country.timezones ?? "N/A";


    // Stop if no country was provided
    if (!country) return;

    // Display the selected country's information
    // ?? "N/A" mean if the requested value is null or undefined put N/A
    name.textContent = correctedName.toUpperCase() ?? "N/A";
    capital.textContent = `Capital: ${country.capital ?? "N/A"}`;
    region.textContent = `Region: ${country.region ?? "N/A"}`;
    population.textContent = `Population: ${country.population ?? "N/A"}`;
    densityarea.textContent = `Population Density: ${country.populationDensity ?? "N/A"}`;
    density.textContent = `Area: ${country.area ?? "N/A"} km²`;
    currency.textContent = `Currency: ${country.currencies[0].name ?? "N/A"} (${country.currencies[0].symbol ?? "N/A"})`;
    timezones.textContent = `Timezones: ${correctedUtc ?? "N/A"}`;
    callingCode.textContent = `Calling Code: +${country.callingCodes[0] ?? "N/A"}`;
    language.textContent = `Language: ${country.languages[0].name ?? "N/A"}`;

    dialogimg.setAttribute("src", country.flags.png);
    dialogimg.setAttribute("alt", `${country.name} image`);
    dialogimg.setAttribute("loading", "lazy");

    // Open the modal
    dialogbox.showModal();

    //close the dialog box
    closeButton.addEventListener("click", () => {
        dialogbox.close()
    })
}






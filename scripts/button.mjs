

/* This module handles buttons */


//This function handles the hamburger button
export function button(navigation, pressbtn) {
    pressbtn.addEventListener("click", () => {
        navigation.classList.toggle("show");
        pressbtn.classList.toggle("show");

        // const isOpen = navigation.classList.contains("show");
        // pressbtn.setAttribute("aria-expanded", isOpen);
    });
};

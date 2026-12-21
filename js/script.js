const artworks = document.querySelectorAll(".gallery article");

for (let i = 0; i < artworks.length; i++) {

    const descriptions = artworks[i].querySelectorAll("p:not(.medium)");
    const medium = artworks[i].querySelector(".medium");

    const button = document.createElement("button");
    button.textContent = "View Details +";
    button.setAttribute("aria-expanded", "false");

    medium.after(button);

    for (let j = 0; j < descriptions.length; j++) {
        descriptions[j].hidden = true;
    }

    function toggleDetails() {

        if (descriptions[0].hidden) {

            for (let j = 0; j < descriptions.length; j++) {
                descriptions[j].hidden = false;
            }

            button.textContent = "Close Details −";
            button.setAttribute("aria-expanded", "true");

        } else {

            for (let j = 0; j < descriptions.length; j++) {
                descriptions[j].hidden = true;
            }

            button.textContent = "View Details +";
            button.setAttribute("aria-expanded", "false");
        }
    }

    button.addEventListener("click", toggleDetails);
}
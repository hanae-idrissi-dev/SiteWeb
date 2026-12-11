

let nombrePanier = 0;
let nombreFavoris = 0;
function actualiserCompteurs() {

    const panier = document.getElementById("cartCount");
    const favoris = document.getElementById("favoriteCount");

    if (panier) {
        panier.textContent = nombrePanier;
    }

    if (favoris) {
        favoris.textContent = nombreFavoris;
    }
}
function afficherMessage(message) {

    const toast = document.getElementById("toast");

    if (!toast) return;

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(window.messageTimer);

    window.messageTimer = setTimeout(function () {
        toast.style.display = "none";
    }, 2500);
}
function activerZoom() {

    const images = document.querySelectorAll(".zoom-image");

    images.forEach(function (image) {

        image.addEventListener("mouseenter", function () {
            image.style.transform = "scale(1.08)";
        });

        image.addEventListener("mouseleave", function () {
            image.style.transform = "scale(1)";
        });

    });
}
document.addEventListener("DOMContentLoaded", function () {

    actualiserCompteurs();
    activerZoom();

    document.addEventListener("click", function (event) {

        const bouton = event.target.closest("[data-action]");

        if (!bouton) return;

        // Ajouter au panier
        if (bouton.dataset.action === "add-cart") {

            nombrePanier++;

            actualiserCompteurs();

            afficherMessage("Produit ajouté au panier !");

        }
        if (bouton.dataset.action === "favorite") {

            if (bouton.classList.contains("actif")) {

                bouton.classList.remove("actif");

                nombreFavoris--;

                bouton.textContent = "❤️ Ajouter aux favoris";

                afficherMessage("Produit retiré des favoris !");

            } else {

                bouton.classList.add("actif");

                nombreFavoris++;

                bouton.textContent = "❤️ Ajouté aux favoris";

                afficherMessage("Produit ajouté aux favoris !");

            }

            actualiserCompteurs();

        }

    });

    const boutonPanier = document.getElementById("cartButton");

    if (boutonPanier) {
        boutonPanier.addEventListener("click", function () {
            afficherMessage(
                "Votre panier contient " + nombrePanier + " article(s)."
            );
        });
    }

    const boutonFavoris = document.getElementById("favoritesButton");

    if (boutonFavoris) {
        boutonFavoris.addEventListener("click", function () {
            afficherMessage(
                "Vous avez " + nombreFavoris + " favori(s)."
            );
        });
    }

});

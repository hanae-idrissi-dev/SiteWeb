
let nombrePanier = 0;
let nombreFavoris = 0;

function actualiserCompteurs() {
    document.getElementById("cartCount").textContent = nombrePanier;
    document.getElementById("favoriteCount").textContent = nombreFavoris;
}

function afficherMessage(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.style.display = "block";

    clearTimeout(window.messageTimer);

    window.messageTimer = setTimeout(function () {
        toast.style.display = "none";
    }, 2500);
}
function ajouterAuPanier() {
    nombrePanier++;
    actualiserCompteurs();
    afficherMessage("Produit ajouté au panier !");
}
function changerFavori(bouton) {
    if (bouton.classList.contains("actif")) {
        bouton.classList.remove("actif");
        nombreFavoris--;
        afficherMessage("Produit retiré des favoris !");
    } else {
        bouton.classList.add("actif");
        nombreFavoris++;
        afficherMessage("Produit ajouté aux favoris !");
    }

    actualiserCompteurs();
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

    document.getElementById("cartButton").addEventListener("click", function () {
        afficherMessage("Votre panier contient " + nombrePanier + " article(s).");
    });

    document.getElementById("favoritesButton").addEventListener("click", function () {
        afficherMessage("Vous avez " + nombreFavoris + " favori(s).");
    });

});

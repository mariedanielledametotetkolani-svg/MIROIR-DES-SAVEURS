let panier = JSON.parse(localStorage.getItem('miroir_panier')) || [];

document.addEventListener('DOMContentLoaded', () => {
    console.log("Le cerveau du restaurant est enfin propre et actif !");

    // Mise à jour du compteur du panier
    mettreAjourCompteurHaut();

    // ==========================================================
    // BOUTONS "AJOUTER AU PANIER"
    // ==========================================================

    const boutonsAjouter = document.querySelectorAll('.btn-add-cart-dynamic');

    boutonsAjouter.forEach(bouton => {
        bouton.addEventListener('click', (e) => {
            e.preventDefault();

            const id = bouton.getAttribute('data-id');
            const nom = bouton.getAttribute('data-name');
            const prix = parseInt(bouton.getAttribute('data-price')) || 0;

            // Chercher si le produit existe déjà
            let platExistant = panier.find(item => item.id === id);

            if (platExistant) {
                platExistant.quantite = platExistant.quantite + 1;
            } else {
                panier.push({
                    id: id,
                    name: nom,
                    price: prix,
                    quantite: 1
                });
            }

            // Sauvegarder le panier
            localStorage.setItem('miroir_panier', JSON.stringify(panier));

            // Mettre à jour le compteur
            mettreAjourCompteurHaut();

            alert(`🎉 ${nom} a été ajouté au panier.`);

            // Si on est déjà sur la page panier,
            // actualiser immédiatement le tableau
            const zoneArticlesPanier = document.getElementById('cart-items');

            if (zoneArticlesPanier) {
                calculerEtAfficherPanier(zoneArticlesPanier);
            }
        });
    });

    // ==========================================================
    // AFFICHAGE DU TABLEAU DU PANIER
    // ==========================================================

    const zoneArticlesPanier = document.getElementById('cart-items');

    if (zoneArticlesPanier) {
        calculerEtAfficherPanier(zoneArticlesPanier);
    }
});


// ==========================================================
// COMPTEUR DU PANIER
// ==========================================================

function mettreAjourCompteurHaut() {

    const badgeCompteur =
        document.getElementById('global-cart-count') ||
        document.querySelector('.cart-count');

    if (badgeCompteur) {

        let totalAssiettes = 0;

        panier.forEach(item => {
            totalAssiettes = totalAssiettes + item.quantite;
        });

        badgeCompteur.textContent = totalAssiettes;
    }
}


// ==========================================================
// AFFICHER LES PRODUITS DANS LE TABLEAU
// ==========================================================

function calculerEtAfficherPanier(conteneur) {

    const elSubtotal = document.getElementById('summary-subtotal');
    const elDelivery = document.getElementById('summary-delivery');
    const elTotal = document.getElementById('summary-total');

    if (!conteneur) {
        return;
    }

    // ----------------------------------------------------------
    // PANIER VIDE
    // ----------------------------------------------------------

    if (panier.length === 0) {

        conteneur.innerHTML = `
            <tr>
                <td colspan="5" style="text-align:center; padding:25px;">
                    Votre panier est actuellement vide.
                </td>
            </tr>
        `;

        if (elSubtotal) {
            elSubtotal.textContent = "0 F CFA";
        }

        if (elDelivery) {
            elDelivery.textContent = "0 F CFA";
        }

        if (elTotal) {
            elTotal.textContent = "0 F CFA";
        }

        return;
    }


    // ----------------------------------------------------------
    // VIDER LES ANCIENNES LIGNES
    // ----------------------------------------------------------

    conteneur.innerHTML = "";

    let sommeSousTotal = 0;


    // ----------------------------------------------------------
    // CRÉATION AUTOMATIQUE DES LIGNES
    // ----------------------------------------------------------

    panier.forEach(plat => {

        const totalCePlat = plat.price * plat.quantite;

        sommeSousTotal = sommeSousTotal + totalCePlat;


        const ligne = document.createElement('tr');

        ligne.innerHTML = `
            <td>${plat.name}</td>

            <td>
                ${plat.price.toLocaleString('fr-FR')} F CFA
            </td>

            <td>
                ${plat.quantite}
            </td>

            <td>
                ${totalCePlat.toLocaleString('fr-FR')} F CFA
            </td>

            <td>
                <button
                    onclick="retirerDuPanier('${plat.id}')"
                    style="
                        background:none;
                        border:none;
                        cursor:pointer;
                        font-size:1.1rem;
                    "
                    aria-label="Supprimer ${plat.name}">
                    ❌
                </button>
            </td>
        `;

        conteneur.appendChild(ligne);
    });


    // ----------------------------------------------------------
    // CALCUL DES FRAIS DE LIVRAISON
    // ----------------------------------------------------------

    const fraisLivraison = 1000;

    const sommeTotalGeneral =
        sommeSousTotal + fraisLivraison;


    // ----------------------------------------------------------
    // AFFICHAGE DES TOTAUX
    // ----------------------------------------------------------

    if (elSubtotal) {

        elSubtotal.textContent =
            `${sommeSousTotal.toLocaleString('fr-FR')} F CFA`;
    }


    if (elDelivery) {

        elDelivery.textContent =
            `${fraisLivraison.toLocaleString('fr-FR')} F CFA`;
    }


    if (elTotal) {

        elTotal.textContent =
            `${sommeTotalGeneral.toLocaleString('fr-FR')} F CFA`;
    }
}


// ==========================================================
// SUPPRIMER UN PRODUIT DU PANIER
// ==========================================================

window.retirerDuPanier = function(idPlat) {

    panier = panier.filter(item => item.id !== idPlat);

    // Sauvegarder le nouveau panier
    localStorage.setItem(
        'miroir_panier',
        JSON.stringify(panier)
    );

    // Mettre à jour le compteur
    mettreAjourCompteurHaut();

    // Actualiser le tableau
    const zoneArticlesPanier =
        document.getElementById('cart-items');

    if (zoneArticlesPanier) {
        calculerEtAfficherPanier(zoneArticlesPanier);
    }
};

/* AJOUT : ouverture et fermeture du menu mobile */

document.addEventListener("DOMContentLoaded", function () {
    const burgerBtn = document.getElementById("burgerBtn");
    const navMenu = document.getElementById("navMenu");

    if (!burgerBtn || !navMenu) {
        return;
    }

    burgerBtn.setAttribute("aria-expanded", "false");

    burgerBtn.addEventListener("click", function () {
        const menuOuvert = navMenu.classList.toggle("open");

        burgerBtn.setAttribute(
            "aria-expanded",
            String(menuOuvert)
        );
    });

    navMenu.querySelectorAll("a").forEach(function (lien) {
        lien.addEventListener("click", function () {
            navMenu.classList.remove("open");
            burgerBtn.setAttribute("aria-expanded", "false");
        });
    });
});

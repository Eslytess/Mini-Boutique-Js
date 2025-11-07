class Produit {
    constructor(name_produit, price_produit, categorie) {
        this.name_produit = name_produit;
        this.price_produit = price_produit;
        this.categorie = categorie

    }
    // Crée la function pour afficher le produit 
afficher () {
    // Crée une div
let produit_div = document.createElement("div")
produit_div.classList.add("produit_div")

    // Place pour Mettre les élements dans la div
produit_div.innerHTML = `
<p>${this.name_produit}</p>
<p>Prix :${this.price_produit} €</p>
<p>${this.categorie}</p>
`/*
    // Création btn supprimier
const btn_suppr = document.createElement("button")
   btn_suppr.addEventListener("click", () => {
        produit_div.remove()
    })
btn_suppr.textContent ="Supprimer"
    // L'ajouter a la div
produit_div.appendChild(btn_suppr)
*/
    // On retourne la div produit crée 

return produit_div
}


    }


    
    









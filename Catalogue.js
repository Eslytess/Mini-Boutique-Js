class Catalogue {
    constructor() {
        const produitsStockes = localStorage.getItem("produits"); // Ajoute a localStorage
    this.produits = produitsStockes 
   ? JSON.parse(produitsStockes).map(p => new Produit(p.name_produit, p.price_produit, p.categorie)) : [] // recrée le produit ne prend plus en compte afficher
    }
     sauvegarder() {
        localStorage.setItem("produits", JSON.stringify(this.produits));
      
    }

    // Crée la méthode ajouter produit 
    ajouterProduit(produit) {
        this.produits.push(produit)
          this.sauvegarder();
    }
    // Afficher produit
    afficherProduits(conteneur) {

        conteneur.innerHTML = ""
        // Parcurir les produits
        this.produits.forEach((produit, index) => {
            const produitDiv = produit.afficher();

        const btn_suppr_cat = document.createElement("button")
        btn_suppr_cat.textContent = "Supprimer"

        btn_suppr_cat.addEventListener("click", () => {
                     
            // Supprime le produit du tableau 
            this.produits.splice(index, 1)
            // Réaffiche dans la liste
              this.sauvegarder(); //localstorage
            this.afficherProduits(conteneur)
             updateTotal()
          

        })
         produitDiv.appendChild(btn_suppr_cat)
    conteneur.appendChild(produitDiv);
 
    })


}

triParPrix(conteneur) {
      this.produits.sort((a,b) => a.price_produit - b.price_produit)
      //    Tri ordre croissant 
      this.afficherProduits(conteneur)
      this.sauvegarder();

}
    triParNom(conteneur) {
        this.produits.sort((a, b) => a.name_produit.localeCompare(b.name_produit, 'fr', { sensitivity: 'base' }));//sensitive pour accent //fr pour langue fr 
        this.afficherProduits(conteneur);//actualise
          this.sauvegarder();


}
triParCategorie(conteneur) {
    this.produits.sort((a, b) =>
        a.categorie.localeCompare(b.categorie, 'fr', { sensitivity: 'base' }) // localcompare ordre alphabétique francais
    );
    this.afficherProduits(conteneur);
      this.sauvegarder();

}
}
console.log(localStorage);

//catalogue.afficherProduits(container)
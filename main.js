const container = document.getElementById("liste-produits");
const form = document.getElementById("form_submit_produit");
const btnTotal = document.getElementById("button_total");
const triPrixBtn = document.querySelector("#triPrix");
const btnTriNom = document.getElementById("triNom");
let catalogue = new Catalogue();
//Fonction Met a jour le total
function updateTotal() {
    btnTotal.textContent = ` ${catalogue.produits.length}`;
    
}
//Soumet le formulaire
form.addEventListener("submit", (event) => {
    event.preventDefault()
//Recupere
    const name_produit = document.getElementById("name_produit").value
    const price_produit = parseFloat(document.getElementById("price_produit").value);
    const categorie = document.getElementById("categorie").value
//Alert champ
    if (!name_produit || !categorie || isNaN(price_produit) || price_produit <= 0) { //si tout est rempli correctement (pas de 0)
        alert("Le prix doit être supérieur à zéro.");
        return;
    }
// Le produit crée
    const nouveauProduit = new Produit(name_produit, price_produit, categorie)

    catalogue.ajouterProduit(nouveauProduit); //Ajoute le produit
    catalogue.afficherProduits(container) // Affiche le produit
    updateTotal(); //mettre a jour le total
    form.reset(); //Mettre a jour le formulaire



})
//tri prix
triPrixBtn.addEventListener("click", (e) => {
    e.preventDefault()
    catalogue.triParPrix(container);
 
});
//tri nom
btnTriNom.addEventListener('click', (e) => {
    e.preventDefault()
    catalogue.triParNom(container);

})
// tri catégorie
document.getElementById('triCategorie').addEventListener('click', (e) => {
    e.preventDefault();
    catalogue.triParCategorie(container);
});



// Lance tout
catalogue.afficherProduits(container);
updateTotal();





/*
Trier par prix 
tri_price.addEventListener("click", () => {
catalogue.tri_price()
ctalogue.afficherProduits(listeProdu)})
Trier par catégorie 


/*
Total produit
  let totalProduits = 0
for (let i = 0 ; i< produits.length; i++) {
    totalProduits++
}
btnTotal.textContent = `Total produits : ${totalProduits}`;
/*


localStorage.setItem('catalogue', JSON.stringify(this.produits));
*/
const compteur=document.getElementById("compteur");
const boutonIncrementer=document.getElementById("incrementer");
const boutonReinitialiser=document.getElementById("reset");
let compteurValeur=0;

boutonIncrementer.addEventListener("click",function(){
    compteurValeur+=1;
    compteur.textContent=compteurValeur;
    compteur.style.color= compteurValeur % 2 === 0 ? "blue" : "red";
})
boutonReinitialiser.addEventListener("click",function(){
    compteurValeur=0;
    compteur.textContent=compteurValeur;
})
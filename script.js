// // // /* 1. 

// // // Scrivi una funzione che prenda in input un array di numeri e restituisca il primo numero 
// // // pari maggiore di 10. Se non esiste nessun numero che soddisfi questa condizione, 
// ///la funzione deve restituire undefined.
function firstNumber(array) {
   return array.find((num) => {
       if (num > 10 && num % 2 === 0) {
            return true
         } return false
     })
 }
 let numer = [1, 4, 9, 27, 32, 40, 66, 67, 69]
console.log(firstNumber(numer))
// // // 2. 

// // Crea un array di oggetti che rappresentano dei libri, 
// / con proprietà come titolo, autore e anno.Utilizza forEach() per stampare una 
 //frase che descriva ogni libro nel formato: "Il libro 'Titolo' è stato scritto da Autore nel anno."

 const libri = [
     {
         titolo: "Il Signore degli Anelli",
         autore: "J.R.R. Tolkien",
         anno: 1954
     },
     {
         titolo: "Harry Potter e la Pietra Filosofale",
         autore: "J.K. Rowling",
         anno: 1997
     },
     {
         titolo: "1984",
         autore: "George Orwell",
         anno: 1949
     },
     {
        titolo: "Il Codice Da Vinci",
        autore: "Dan Brown",
         anno: 2003
     },
     {
         titolo: "Il Grande Gatsby",
         autore: "F. Scott Fitzgerald",
        anno: 1925
    }
 ];

 libri.forEach((libro) => {
console.log(`Il libro ${libro.titolo} è stato scritto da ${libro.autore} nel ${libro.anno}`)
})

console.log(libri)
 //3. 

 //Scrivi una funzione che prenda in input un array di numeri e restituisca un nuovo array dove ogni numero è elevato al quadrato.
 function wissemAlQuadrato(array) {
 return array.map((wissem) =>{
    return wissem * wissem
 })
 }

let numers= [1,2,3,4,5,6]
 console.log(wissemAlQuadrato(numers))



// // Crea una funzione che prenda in input un array di stringhe 
///e restituisca un nuovo array che contenga solo le stringhe che hanno più di 5 caratteri.

 function newList(array) {
     return array.filter((stringa) => {
         return stringa.length > 5 
     })
 }

let lista = ["banana", "fragola", "ananas", "mela" , "pera", "kaki","carota", "avocado", "cavolfiore", "cachimela", "mandarina", "kiwi", "mandarina", "lici" ]
console.log(newList(lista))
console.log(lista)

 //5. 

  //Scrivi una funzione che prenda in input un array di oggetti che rappresentano persone, 
 //con le proprietà nome e età.La funzione deve restituire un nuovo array con i nomi di tutte 
 //le persone che hanno più di 18 anni, ma solo se il loro nome inizia con la lettera "A".

 const persone = [
     { nome: "Alessandro", età: 25, città: "Roma" },
     { nome: "Marco", età: 30, città: "Milano" },
     { nome: "Anna", età: 17, città: "Napoli" },
     { nome: "Alice", età: 22, città: "Torino" },
    { nome: "Tntonio", età: 20, città: "Bologna" },
     { nome: "Endrea", età: 15, città: "Venezia" }];


 function newArray(persone) {
    return persone
     .filter(persona => persona.età > 18 && persona.nome[0] === "A" )
     .map(persona => persona.nome)
 }
//      const personeFiltrate = persone.filter( persona => {
//          return persona.età > 18 && persona.nome[0] === "A"
//     })

//     const nomi = personeFiltrate.map(p => {
//         return p.nome
//      })
//     return nomi
//  }

 const nomiSelezionati = newArray(persone)
 console.log(persone)
 console.log(nomiSelezionati)




// // 6. 

// // Crea un array di oggetti che rappresentano studenti, dove ogni oggetto contiene nome
// , età e voto.Usa find() per trovare il primo studente che ha un voto maggiore di 8, quindi 
// usa forEach() per stampare il nome di ogni studente che ha un voto maggiore di 6.
const studenti = [
    { nome: "Luca", età: 17, voto: 7 },
    { nome: "Sara", età: 18, voto: 9 },
    { nome: "Marco", età: 16, voto: 5 },
    { nome: "Giulia", età: 17, voto: 6 },
    { nome: "Alessandro", età: 19, voto: 10 },
    { nome: "Marta", età: 18, voto: 8 }
];


function StudenteOtto (ragazzi ){
    const ragazzo = ragazzi.find(student=>student.voto>8)
    return ragazzo
    
}

console.log(StudenteOtto(studenti))



function maggioreDiSei(s){
    s.forEach((studente) => {
        if(studente.voto > 6){
            console.log(studente.nome)
        }
    })
}
maggioreDiSei(studenti)

// // 7. 

// // Hai un array di oggetti rappresentanti film, con le proprietà titolo,
//  anno e genere.Scrivi una funzione che usi map() per creare un nuovo array con solo i titoli dei film,
//  e poi usa find() per trovare il primo film che è stato pubblicato dopo il 2000.
const films = [
    { titolo: "Inception", anno: 2010, genere: "Sci-Fi" },
    { titolo: "The Matrix", anno: 1999, genere: "Action" },
    { titolo: "Titanic", anno: 1997, genere: "Romance" },
    { titolo: "Avatar", anno: 2009, genere: "Action" },
    { titolo: "The Dark Knight", anno: 2008, genere: "Action" },
    { titolo: "Interstellar", anno: 2014, genere: "Sci-Fi" }
];

function newFilms(films) {
   return films.map((film) => {
        return film.titolo
    })
} console.log(newFilms(films))


const film2000 = films.filter(film => film.anno > 2000)

// const filmVecchio = film2000.reduce((vecchio, film) => {
// if(!vecchio) return film;

// return film.anno < vecchio.anno ? film : vecchio;
// }, null)

// console.log(filmVecchio)
 let filmVecchio = film2000[0];

for (let i = 1; i <film2000.length; i++) {
   if (film2000[i].anno < filmVecchio.anno) {
         filmVecchio = film2000[i]
    } }

 console.log(filmVecchio)


// // 8. 

// // Crea una funzione che prenda un array di numeri e stampi solo quelli che sono dispari,
//  utilizzando filter() per creare un nuovo array contenente solo i numeri dispari,
//  e poi usa forEach() per stampare ogni numero.

function dispari(array) {
    return array.filter((arry) => {
        return arry % 2 === 1
    }).forEach(num => console.log(num))
}


let numeri = [1, 2, 3, 5, 6, 9]
console.log(dispari(numeri))

// 9. 

// Hai un array di oggetti che rappresentano dei prodotti, con le proprietà nome e prezzo.
// Scrivi una funzione che restituisca un nuovo array dove ogni prodotto 
// ha un aumento del 10 % nel suo prezzo.
const prodotti = [
    { nome: "Maglietta", prezzo: 15 },
    { nome: "Pantaloni", prezzo: 40 },
    { nome: "Scarpe", prezzo: 60 },
    { nome: "Giacca", prezzo: 120 }
];

function overPrice(prodotti) {
    return prodotti.map((prodotto) => {
        return {
            nome : prodotto.nome,
            prodotti: prodotto.prezzo * 1.10
         }
    })
}

console.log(overPrice(prodotti))
// 10. 

// Hai un array di numeri interi.Scrivi una funzione che
//  restituisca un nuovo array che contiene solo i numeri divisibili per 3,
//  e poi moltiplica ogni numero nel nuovo array per 2 usando map(). */

function arrayDiInteri(numbers) {
    return numbers.filter(num => num % 3 === 0).map((num) => num * 2)
   
}


const numbers = [1, 3, 6, 9, 12, 15, 18, 20];
console.log(arrayDiInteri(numbers))
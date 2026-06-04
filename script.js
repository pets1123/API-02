

//  kinolarni topish 

// let btn = document.querySelector("button")
// let inp = document.querySelector("input")
// let table = document.querySelector("table")





// btn.addEventListener("click", async function () {

//     let request = await fetch(`https://www.omdbapi.com/?s=${inp.value}&apikey=abf257f4`)
//     let response = await request.json()

//     table.innerHTML = ``

//     for (i = 0; i < response.Search.length; i++) {
//         let kino = response.Search[i]
//         table.innerHTML += `

//         <tr>
//         <th>${kino.imdbID}</th>
//         <th>${kino.Year}</th>
//         <th><img src="${kino.Poster}"   width="200" </th>
//         `
//     }

// })






// Kokteylarni topish 

// let btn = document.querySelector("button")
// let inp = document.querySelector("input")
// let table = document.querySelector("table")





// btn.addEventListener("click", async function () {

//     let request = await fetch(`https://www.thecocktaildb.com/api/json/v1/1/search.php?s=${inp.value}`)
//     let response = await request.json()

//     table.innerHTML = ``

//     for (i = 0; i < response.drinks.length; i++) {
//         let coktail = response.drinks[i]
//         table.innerHTML += `

//         <tr>
//         <th>${coktail.strDrink}</th>
//         <th>${coktail.dateModified}</th>
//         <th><img src="${coktail.strDrinkThumb}"   width="200"> </th>
//         `
//     }

// })








//  ToDo list


let btn = document.querySelector("button")
let inp = document.querySelector("input")
let table = document.querySelector("table")



inp.addEventListener("keyup", function (e) {
    if (e.keyCode === 13) {
        let newToDo = inp.value
        if (newToDo.length == 0) {
            alert("Hech narsa yozilmadi")
        } else {
            inp.value = ""

            let tr = document.createElement("tr")
            tr.innerHTML = `
        <td>[TODO]</td>
        <td>${newToDo}</td>
        <td><button onclick="this.closest('tr').remove()">O'chirish</button></td>
        `
        table.appendChild(tr)
    }
    }
})
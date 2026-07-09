
//initalize 
let snacks = [];

// get elements

const list = document.getElementById("list");
const search = document.getElementById("search");
const form = document.getElementById("form");
const error = document.getElementById("error");


// load the snack data from json file

fetch("./data.json")
    .then(response => response.json())
    .then(data =>{
        snacks = data.snacks;
        render();
    })
    .catch(() => {
        error.textContent ="Couldn't load snacks";

    });

    //display the snacks 

    function render(){
        list.innerHTML="";
        //get text
        let text = search.value.toLowerCase();
        //filter snacks
        let filteredSnacks = snacks.filter(snack =>
            snack.name.toLowerCase().includes(text)
            );

        //create list object for each snack
        filteredSnacks.forEach(snack => {
            let li = document.createElement("li");
            li.textContent =
            snack.name + " (" +
            snack.category + ") " +
            snack.calories + " cal";

            //show eaten snacks
            if (snack.eaten) {
                li.classList.add("eaten");
            }

            //snack is shown as eaten when clicked 
            li.addEventListener("click", () => {
                snack.eaten = !snack.eaten;
                li.classList.toggle("eaten");
            });
            list.appendChild(li);

        });
    }

    //update list
    search.addEventListener("input", render);

    //add new snack

    form.addEventListener("submit", function(e){
        e.preventDefault();

        //get the form values

        let name = form.name.value.trim();
        let category = form.category.value.trim();
        let calories = Number(form.calories.value);

        //check for valid inputs 
        if (name === "" || category === "" || calories <=0) {
            error.textContent="Information not valid; Re-enter";
            return;
        }

        //adding a new snack to array

        snacks.push({
            id: Date.now(),
            name: name,
            category: category,
            calories: calories,
            eaten: false
        });

        //clears form

        form.reset();
        error.textContent= "";
        render();

    });


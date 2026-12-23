const dropdown = document.getElementById("girlsDropdown");

dropdown.addEventListener("change", function() {
    if(dropdown.value !== "") {
        window.location.href= dropdown.value;
    }
} );

const myFavoriteButton = document.getElementById("myFavoriteButton");
const myFavoriteList = document.getElementById("myFavoriteList");

const myFavorite = myFavoriteList.querySelectorAll("li");

let timer;

myFavoriteButton.addEventListener("click", function() { 
    myFavoriteList.hidden = !myFavoriteList.hidden;

    clearInterval(timer);

    if (myFavoriteList.hidden) {
        return;
    }
    
myFavorite.forEach(function(item) {
    item.hidden = true;

});

let index = 0;

    myFavorite[index].hidden = false;
    index++;

timer = setInterval(function() {
    myFavorite[index].hidden = false;
    index++;

    if (index === myFavorite.length) {
        clearInterval(timer); 
    }
}, 2600);

});

const essence = {
    id: 1, 
    name: "Essence",
    favoriteFood: "Pasta",
    favoriteColor: "Pink",
}

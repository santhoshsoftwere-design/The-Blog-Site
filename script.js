// Welcome Message
window.onload = function () {
    alert("Welcome to The Blog Site!");
};

// Footer Year
const year = new Date().getFullYear();
console.log("Current Year: " + year);

// Button Click
const button = document.querySelector(".btn");

if(button){
    button.addEventListener("click", function(){
        alert("Enjoy reading our latest blog articles!");
    });
} 

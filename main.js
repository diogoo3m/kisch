// arrow scroll JS

const carousel = document.getElementById("carousel")
const itemWidth = document.getElementById("item").clientWidth + 21

const leftArrow = document.getElementById("leftArrow")
const rightArrow = document.getElementById("rightArrow")

function scrollToLeft(){
    carousel.scrollBy(-itemWidth, 0)
}
function scrollToRight(){
    carousel.scrollBy(itemWidth, 0)
}

function updateArrows() { 
    maxScroll = carousel.scrollWidth - carousel.clientWidth // the max amount of scroll is equal to the total width minus the width the client has displayed by default
    
    // If the carousel hasnt't scrolled from the left, then hide, else display
    leftArrow.style.display = carousel.scrollLeft <= 0 ? "none" : "block"
    // If the carousel has reached max scroll then hide the right arrow, else display
    rightArrow.style.display = carousel.scrollLeft === maxScroll ? "none" : "block"
}

updateArrows(); // update arrows at the beginning
window.addEventListener("resize", updateArrows); // update arrows on resize of the window
carousel.addEventListener("scroll", updateArrows); // update arrows on scroll of the carousel

//arrow displays 
leftArrow.style.display = "none";
rightArrow.style.display = "block";
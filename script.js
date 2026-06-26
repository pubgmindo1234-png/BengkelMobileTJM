const hamburger =
document.getElementById('hamburger');

const nav =
document.getElementById('navMenu');

hamburger.addEventListener('click',()=>{

nav.classList.toggle('active');

});

let lastScroll = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    const currentScroll = window.pageYOffset;

    // scroll ke bawah
    if(currentScroll > lastScroll && currentScroll > 100){
        header.classList.add("header-hide");
    }
    // scroll ke atas
    else{
        header.classList.remove("header-hide");
    }

    lastScroll = currentScroll;

});
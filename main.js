// counter numerici


let firstSpan = document.querySelector('#firstSpan');
let secondSpan = document.querySelector('#secondSpan');
let thirdSpan = document.querySelector('#thirdSpan');


function createInterval(finalNumber, span) {

    let counter = 0;
    let interval = setInterval(() => {
        if (counter < finalNumber) {
            counter++;
            span.innerHTML = counter;
        } else {
            clearInterval(interval);
        }
    }, 100);
}

// createInterval(700, firstSpan);
// createInterval(100, secondSpan);
// createInterval(150, thirdSpan);

let sectionTitle = document.querySelector('#sectionTitle');


let intersectionConfirm = true;

let observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
        if (entry.isIntersecting && intersectionConfirm == true)
            createInterval(700, firstSpan);
        createInterval(100, secondSpan);
        createInterval(150, thirdSpan);
        intersectionConfirm = false;
    });
});

observer.observe(sectionTitle);


// inizializzazione carosello

var swiper = new Swiper(".mySwiper", {
    effect: "cards",
    grabCursor: true,
});

// card
let card = document.querySelectorAll('.card');
let icons = document.querySelectorAll('.icon');
console.log(card, icons)

card.forEach((carta, i) => {
    let cardConfirm = false;
    carta.addEventListener('mouseenter', () => {
        icons[i].classList.remove('text-secondaryC');
        icons[i].classList.remove('text-darkC');
        icons[i].classList.add('text-accentC');
    });
    carta.addEventListener('mouseleave', () => {
        if (cardConfirm == false) {
            icons[i].classList.remove('text-accentC');
            icons[i].classList.add('text-darkC');
            cardConfirm = true;
        } else {
            icons[i].classList.remove('text-accentC');
            icons[i].classList.add('text-secondaryC');
            cardConfirm = false;
        }
    });
});



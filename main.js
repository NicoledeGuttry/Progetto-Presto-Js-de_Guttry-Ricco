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

let observer = new IntersectionObserver((entries) =>{

    entries.forEach((entry) =>{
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
    let airplane = document.querySelectorAll('.bi-airplane-engines-fill');
    let bluesky = document.querySelectorAll('.bi-bluesky');
    let envelope = document.querySelectorAll('.bi-envelope-at-fill');

    card.forEach((carta, i) => {
        let cardConfirm = false;

        carta.addEventListener('mouseenter', () => {
            if (cardConfirm == false) {
                airplane[i].classList.remove('text-secondaryC');
                bluesky[i].classList.remove('text-secondaryC');
                envelope[i].classList.remove('text-secondaryC');

                airplane[i].classList.add('text-accentC');
                bluesky[i].classList.add('text-accentC');
                envelope[i].classList.add('text-accentC');

            }else{
                airplane[i].classList.remove('text-darkC');
                bluesky[i].classList.remove('text-darkC');
                envelope[i].classList.remove('text-darkC');

                airplane[i].classList.add('text-sussess');
                bluesky[i].classList.add('text-success');
                envelope[i].classList.add('text-success');
            }
        })
        carta.addEventListener('mouseleave', () => {
            if (cardConfirm == false) {
                airplane[i].classList.remove('text-accentC');
                bluesky[i].classList.remove('text-accentC');
                envelope[i].classList.remove('text-accentC');

                airplane[i].classList.add('text-darkC');
                bluesky[i].classList.add('text-darkC');
                envelope[i].classList.add('text-darkC');
                cardCornifm = true;
            }else{
                airplane[i].classList.remove('text-accentC');
                bluesky[i].classList.remove('text-accentC');
                envelope[i].classList.remove('text-accentC');

                airplane[i].classList.add('text-secondaryC');
                bluesky[i].classList.add('text-secondaryC');
                envelope[i].classList.add('text-secondaryC');
                cardConfirm = false;
            }
        })
    })

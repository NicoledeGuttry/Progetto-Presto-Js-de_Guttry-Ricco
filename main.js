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
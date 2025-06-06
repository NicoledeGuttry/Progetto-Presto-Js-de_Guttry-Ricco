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
    }, 90);
}

// createInterval(700, firstSpan);
// createInterval(100, secondSpan);
// createInterval(150, thirdSpan);

let sectionTitle = document.querySelector('#sectionTitle');


let intersectionConfirm = true;

let observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting && intersectionConfirm == true){
            createInterval(500, firstSpan);
            createInterval(100, secondSpan);
            createInterval(150, thirdSpan);
            intersectionConfirm = false;
        }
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

// sezione card con button modal
let annuncementWrapper = document.querySelector('#annuncementWrapper');
let announcements = [
    { 'name': 'Il piccolo Principe', 'category': 'Bambini', 'price': 30, 'description': 'Il libro più famoso' },
    { 'name': 'Parasite', 'category': 'Film', 'price': 10, 'description': 'Una delle saghe più acclamate di tutti i tempi' },
    { 'name': 'Switch 2', 'category': 'Elettronica', 'price': 500, 'description': 'Una console identica alla precedente, con un numero diverso davanti' },
    { 'name': 'Il dio del bosco', 'category': 'Libri', 'price': 20, 'description': 'Trhiller avvincente' },
    { 'name': 'Dune 2', 'category': 'DVD', 'price': 5, 'description': 'Una delle saghe più rifatte di tutti i tempi' },
    { 'name': 'Rocket league', 'category': 'Gaming', 'price': 0, 'description': 'Il gioco più toxic del mondo' },

];

announcements.forEach((annuncio, i) => {
    if (i < announcements.length - 2) {

        let div = document.createElement('div');
        div.classList.add('col-12', 'col-md-3', 'd-flex', 'justify-content-center', 'my-2');
        div.innerHTML = `
        <div class="card bg-secondaryC text-thirdC text-center" style="width: 18rem;">
          <div class="card-body">
            <h3 class="card-title">${annuncio.name}</h3>
            <img src="https://picsum.photos/${200 + i}"  alt="immagine randomica picsum">
            <button type="button" class="btn bg-accentC text-darkC mt-2 text-center" data-bs-toggle="modal" data-bs-target="#${annuncio.category}">
              Approfondisci
            </button>
          </div>
        </div>

        <div class="modal fade" id="${annuncio.category}" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div class="modal-dialog">
              <div class="modal-content bg-main">
                <div class="modal-header">
                  <h1 class="modal-title fs-5 text-start" id="exampleModalLabel">${annuncio.name}</h1>
                  <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                </div>
                <div class="modal-body text-center">
                 <p>${annuncio.description}</p>
                 <p>${annuncio.price} €</p>
                 <img src="https://picsum.photos/${300 + i}" alt="">
                </div>
                <div class="modal-footer">
                  <button type="button" class="btn bg-secondaryC" data-bs-dismiss="modal">Chiudi</button>

                </div>
              </div>
            </div>
          </div>
    `;

        annuncementWrapper.appendChild(div);
    }
});

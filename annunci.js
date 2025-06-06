fetch("./annunci.json").then((response)=>response.json()).then((data)=>{

    let categoryWrapper = document.querySelector('#categoryWrapper');

    let cardsWrapper = document.querySelector('#cardsWrapper');


    function categoryFilter(){
        let categories = data.map((annuncio) => annuncio.category);
        let uniqueCategories = [];
        categories.forEach(category => {
            if(!uniqueCategories.includes(category)){
                uniqueCategories.push(category);

            }
        });
        uniqueCategories.forEach((category) => {
            let div = document.createElement('div');
            div.classList.add('form-check');
            div.innerHTML = `
                  <input class="form-check-input" type="radio" name="radioDefault" id="${category}" checked>
                  <label class="form-check-label" for="${category}">
                    ${category}
                  </label>
            `;
            categoryWrapper.appendChild(div);
        });
    };

    categoryFilter();

    // creazione cards

    function showCards(lista){
        cardsWrapper.innerHTML = "";
        lista.forEach((annuncio) => {
            let div = document.createElement('div');
            div.classList.add('col-12', 'col-md-3', 'my-3' , 'd-flex', 'justify-content-center');
            div.innerHTML = `
            <div class="annuncement-card d-flex flex-column text-center">
                <div>
                    <img class="mt-2 imgCards" src="https://picsum.photos/${200 + annuncio.id}" alt="immagine casuale">
                </div>
                <h4 class="text-accentC">${annuncio.name}</h4>
                <h5>${annuncio.category}</h5>
                <p>${annuncio.price}€</p>
            </div>`;
            cardsWrapper.appendChild(div);
        })

    };
    showCards(data);

    // filtro per categoria

    function filteredByCategory (categoria){
        if(categoria != 'All'){
            let filtered = data.filter((annuncio)=>annuncio.category == categoria);
            showCards(filtered);
        } else {
            showCards(data);
        }
    }

    let checkInputs = document.querySelectorAll('.form-check-input');

    checkInputs.forEach((checkInput)=>{
        checkInput.addEventListener('click',()=>{
            filteredByCategory(checkInput.id);
        })
    });

    // filtro per prezzo
    let priceInput = document.querySelector('#priceInput');
    let incrementNumber = document.querySelector('#incrementNumber');

    function setPriceInput(){
        let prices = data.map((annuncio)=>Number(annuncio.price));
        console.log(prices);
        let maxPrice = Math.max(...prices);
        priceInput.max = Math.ceil(maxPrice);
        priceInput.value = Math.ceil (maxPrice);
        incrementNumber.innerHTML = Math.ceil(maxPrice);
    }
    setPriceInput();

    function filteredByPrice(prezzo){
        let filtered = data.filter((annuncio)=>annuncio.price <= prezzo);
        showCards(filtered);
    }

    priceInput.addEventListener('input',()=>{
        filteredByPrice(Number(priceInput.value));
        incrementNumber.innerHTML = priceInput.value;
    });

    // filtro per parola chiave
    let wordInput = document.querySelector('#wordInput');

    function filterByWord(parolaChiave){
        let filtered = data.filter((annuncio)=>annuncio.name.toLowerCase().includes(parolaChiave.toLowerCase()));
        showCards(filtered);
    }
    wordInput.addEventListener('input',()=>{
        filterByWord(wordInput.value);
    });









});

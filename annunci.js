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

    function filterByCategory (array){
        let arrayFromNodList = Array.from(checkInputs);
        let bottonChecked = arrayFromNodList.find((bottone)=>bottone.checked);
        let categoria = bottonChecked.id;

        if(categoria != 'All'){
            let filtered = array.filter((annuncio)=>annuncio.category == categoria);
            return filtered;
        } else {
           return data;
        }
    }

    let checkInputs = document.querySelectorAll('.form-check-input');

    checkInputs.forEach((checkInput)=>{
        checkInput.addEventListener('click',()=>{
            globalFilter();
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

    function filterByPrice(array){
        let filtered = array.filter((annuncio)=>annuncio.price <= priceInput.value);
        return filtered;
    }

    priceInput.addEventListener('input',()=>{
        incrementNumber.innerHTML = priceInput.value;
        globalFilter();
    });

    // filtro per parola chiave
    let wordInput = document.querySelector('#wordInput');

    function filterByWord(array){
        let parola = wordInput.value;
        let filtered = array.filter((annuncio)=>annuncio.name.toLowerCase().includes(parola.toLowerCase()));
        return filtered;
    }
    wordInput.addEventListener('input',()=>{
       globalFilter(wordInput.value);
    });




    function globalFilter(){
    let filteredByCategory = filterByCategory(data);
    let filteredByPrice = filterByPrice (filteredByCategory);
    let filteredByWord = filterByWord (filteredByPrice);
    showCards(filteredByWord);
     }




});

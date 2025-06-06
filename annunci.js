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

    function showCards(lista){
        cardsWrapper.innerHTML = "";
        lista.forEach((annuncio) => {
            let div = document.createElement('div');
            div.classList.add('col-12', 'col-md-3', 'my-3' , 'd-flex', 'justify-content-center');
            div.innerHTML = `
            <div class="annuncement-card d-flex flex-column text-center">
                <div>
                    <img class="mt-2" src="https://picsum.photos/${200 + annuncio.id}" alt="immagine casuale">
                </div>
                <h4>${annuncio.name}</h4>
                <h5>${annuncio.category}</h5>
                <p>${annuncio.price} </p>
            </div>`;
            cardsWrapper.appendChild(div);
        })

    };


    showCards(data);


});

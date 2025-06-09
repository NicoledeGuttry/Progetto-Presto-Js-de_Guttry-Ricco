 let opener = document.querySelector ('.opener');
 let movedDivs = document.querySelectorAll ('.moved');
 let cardsWrapper = document.querySelector('#cardsWrapper');

 let conferma = false

let people = [

    {'name' : 'Porco Rosso', 'features' : 'sa portare i deltaplani' , 'url' : './media/porco_rosso.png'},
    {'name' : 'Sonic', 'features' : ' se corre non lo pigli', 'url' : './media/sonic.png'},
    {'name' : 'Ethan Drake', 'features' : 'stagista di Indy', 'url' : './media/Nathan_Drake_.png'},
    {'name' : 'Indy', 'features' : 'occhio alla frusta ', 'url' : './media/indy.png'},

];
movedDivs.forEach((moved, i)=>{
    moved.style.backgroundImage = `url(${people[i].url})`;
    moved.addEventListener('click', ()=>{
    cardsWrapper.innerHTML = '';
    let div = document.createElement('div');
    div.classList.add('peopleCards');
    div.innerHTML = `
        <h3>${people[i].name}</h3>
        <p>${people[i].features}</p>
    `;
    cardsWrapper.appendChild(div);
    let card = document.querySelector('.peopleCards');
    card.style.backgroundImage = `url(${people[i].url})`;
})
});



 opener.addEventListener('click', ()=>{
    if (conferma == false) {
        opener.style.transform = "rotate(360deg)"
        movedDivs.forEach((moved, i)=>{
        let angle = 360 * i / movedDivs.length;
        moved.style.transform = `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`;
        conferma = true;
        });
    } else {
        opener.style.transform = "rotate(0deg)";
        cardsWrapper.innerHTML = '';
        movedDivs.forEach((moved, i)=>{
            moved.style.transform = `rotate(0deg) translate(0px)`;
            conferma = false;
        })
    }


 });

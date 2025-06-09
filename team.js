 let opener = document.querySelector ('.opener');
 let moved = document.querySelectorAll ('.moved'); 

let people = [

    {'name' : 'Porco Rosso', 'features' : 'sa portare i deltaplani' , 'url' : './media/porcorosso.png'},
    {'name' : 'Sonic', 'features' : ' se corre non lo pigli', 'url' : './media/sonic.png'},
    {'name' : 'Ethan Drake', 'features' : 'stagista di Indy', 'url' : './media/Nathan_Drake_.png'},
    {'name' : 'Indy', 'features' : 'occhio alla frusta ', 'url' : './media/indy.png'},

];


 opener.addEventListener('click', ()=>{
    opener.style.transform = "rotate(360deg)"
    moved
 })
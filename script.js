//selecting popup box and popup overlay btn

var popupoverlay = document.querySelector('.popup-overlay');
var popupbox = document.querySelector('.popup-box');
var addpopupbutton = document.querySelector('#add-popup-button');

addpopupbutton.addEventListener('click', function(){
        popupoverlay.style.display = 'block'
        popupbox.style.display = 'block'
    });


    var cancelbtn = document.querySelector('#cancel-btn');

    cancelbtn.addEventListener('click', function(){
        event.preventDefault()
        popupoverlay.style.display = 'none'
        popupbox.style.display = 'none'
    })

    //submit button
var container = document.querySelector('.container');
var addbook = document.querySelector('#add-button');
var titleinput = document.querySelector('#book-title-input');
var authorinput = document.querySelector('#book-author-input');
var descriptioninput = document.querySelector('#book-description-input');

addbook.addEventListener('click', function(event){
    event.preventDefault();
    var div=document.createElement('div');
    div.setAttribute('class','book-container')
    div.innerHTML=`<h2>${titleinput.value}</h2>
    <h3>${authorinput.value}</h3>
    <p>${descriptioninput.value}</p>
    <button onclick="deletebook(event)">Delete</button>`;
    container.append(div);
    popupoverlay.style.display = 'none'
    popupbox.style.display = 'none'
});

function deletebook(event) {
    event.target.parentElement.remove();
}
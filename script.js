const ps =document.getElementById(`problemSelect`)
const wh = document.getElementById(`WhatHappened`)
const w = document.getElementById(`Where`)
const ab = document.getElementById(`addButton`)
const mess = document.getElementById(`message`)

tickets = [{title: `Проектор не включается`, romm:`203`, category:`Оборудование`, done: false},
{title: `Не закрывается окно`, romm:`105`, category:`	Аудитория`, done: false},
{title: `В коридоре не горит свет`, romm:`Коридор, 2-й этаж	`, category:`Другое`, done: true}]

function renderTicets(){
    ps.innerHTML ='';
    tickets.forEach(el => {
        const li = document.createElement(`li`)
        ps.append(li)
    });
}
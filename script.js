const ps =document.getElementById(`problemSelect`)
const wh = document.getElementById(`WhatHappened`)
const w = document.getElementById(`Where`)
const ab = document.getElementById(`addButton`)
const mess = document.getElementById(`message`)
const er = document.getElementById(`error`)
const open = document.getElementById(`open`)
const free = document.getElementById("free")

const tickets = [{title: `Проектор не включается`, romm:`203`, category:`Оборудование`, done: false},
{title: `Не закрывается окно`, romm:`105`, category:`	Аудитория`, done: false},
{title: `В коридоре не горит свет`, romm:`Коридор, 2-й этаж	`, category:`Другое`, done: true}]

function renderTickets() {
    mess.innerHTML = '';

    tickets.forEach(el => {
        const li = document.createElement('li');

        let status;
        if (el.done) {
            status = 'Выполнена';
        } else {
            status = 'Не выполнена';
        }

        li.textContent = `Проблема: ${el.title} · Комната: ${el.romm} · Категория: ${el.category} · Статус: ${status}`;
        mess.append(li);
    });
}

ab.addEventListener('click', () => {
    if(wh.value === null && w.value && ps.value === null){
        er.value = "не верно указана заявка"
    }
    else{
        tickets.push({title:wh.value, romm:w.title, category: ps.value, done: false })
    }
    renderTickets()
});

 if(free.value){
    const button = document.createElement(`button`)
    button.textContent = "Выполнить"
    open.append(button)
 }
 else{
    const button = document.createElement(`button`)
    button.textContent = "Удалить"
    open.append(button)
 }
renderTickets()
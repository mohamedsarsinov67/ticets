const ps = document.getElementById(`problemSelect`)
const wh = document.getElementById(`WhatHappened`)
const w = document.getElementById(`Where`)
const ab = document.getElementById(`addButton`)
const mess = document.getElementById(`message`)
const er = document.getElementById(`error`)
const open = document.getElementById(`open`)
const free = document.getElementById("free")
const fls = document.getElementById("false")
const oo = document.getElementById("onlyopen")
const tickets = [{ title: `Проектор не включается`, romm: `203`, category: `Оборудование`, done: false },
{ title: `Не закрывается окно`, romm: `105`, category: `	Аудитория`, done: false },
{ title: `В коридоре не горит свет`, romm: `Коридор, 2-й этаж	`, category: `Другое`, done: true }]

function renderTickets() {
    mess.innerHTML = '';

    tickets.forEach(el => {

        if (free.checked) {
            if (el.done) {
                const li = document.createElement('li');
                li.textContent = `Проблема: ${el.title} · Комната: ${el.romm} · Категория: ${el.category}`;
                mess.append(li);
            }
        }
        else {
            const li = document.createElement('li');
            let status;
            if (el.done) {
                status = 'Выполнена';
            }
            else {
                status = 'Не выполнена';
            }

            li.textContent = `Проблема: ${el.title} · Комната: ${el.romm} · Категория: ${el.category} · Статус: ${status}`;
            mess.append(li);
        }
    });
}

ab.addEventListener('click', () => {
    
    if (wh.value !== null && w.value && ps.value !== null) {
        tickets.push({ title: wh.value, romm: w.title, category: ps.value, done: false })
    }
    else {
        er.textContent = "не верно указана заявка"
    }
    renderTickets()
});

if (free.value) {
    const buttonON = document.createElement(`button`)
    buttonON.textContent = "Выполнить"
    open.append(buttonON)
}
else {
    const buttondelet = document.createElement(`button`)
    buttondelet.textContent = "Удалить"
    open.append(buttondelet)
}

renderTickets()

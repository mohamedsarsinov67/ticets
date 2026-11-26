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
    if (tickets.length === 0) {
        const li = document.createElement('li')
        li.textContent = 'Заявок пока нет'
        mess.append(li)
        return
    }
    let visibleCount = 0
    tickets.forEach((el, index) => {
        if (visibleCount === 0) {
            const li = document.createElement('li')
            li.textContent = 'Открытых заявок нет'
            mess.append(li)
        }
        visibleCount++
        const li = document.createElement('li');
        if (free.checked && el.done !== false) return
        const buttonON = document.createElement(`button`)
        buttonON.textContent = "Выполнить"
        const buttondelet = document.createElement(`button`)
        buttondelet.textContent = "Удалить"
        buttondelet.addEventListener(`click`, () => {
            tickets.splice(index, 1)
            renderTickets()
        })
        buttonON.addEventListener(`click`, () => {
            tickets[index].done = true
            renderTickets()
        })
        if (el.done === false) {

            li.textContent = `Проблема: ${el.title} · Комната: ${el.romm} · Категория: ${el.category}`;
            li.append(buttonON)
            li.append(buttondelet)
            mess.append(li);
        }

        let status;
        if (el.done) {
            status = 'Выполнена';
        }
        else {
            status = 'Не выполнена';
        }

        li.textContent = `Проблема: ${el.title} · Комната: ${el.romm} · Категория: ${el.category} · Статус: ${status}`;
        li.append(buttondelet)
        mess.append(li);

    });
}


ab.addEventListener('click', () => {
    if (wh.value.trim() === '' || w.value.trim() === '' || ps.value === '') {
        er.textContent = "не верно указана заявка"
    }
    else {
        
        tickets.push({ title: wh.value, romm: w.value, category: ps.options[ps.selectedIndex].text, done: false })
        return
    }
    renderTickets()
});
free.addEventListener('change', renderTickets)

renderTickets()

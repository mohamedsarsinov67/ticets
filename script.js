const ps = document.getElementById(`problemSelect`)
const wh = document.getElementById(`WhatHappened`)
const w = document.getElementById(`Where`)
const ab = document.getElementById(`addButton`)
const mess = document.getElementById(`message`)
const er = document.getElementById(`error`)
const open = document.getElementById(`open`)
const close = document.getElementById(`close`)
const free = document.getElementById("free")
const fls = document.getElementById("false")
const oo = document.getElementById("onlyopen")
const tickets = [{ title: `Проектор не включается`, romm: `203`, category: `Оборудование`, done: false },
{ title: `Не закрывается окно`, romm: `105`, category: `	Аудитория`, done: false },
{ title: `В коридоре не горит свет`, romm: `Коридор, 2-й этаж	`, category: `Другое`, done: true }]

function renderTickets() {
    mess.innerHTML = ''

    if (tickets.length === 0) {
        const li = document.createElement('li')
        li.textContent = 'Заявок пока нет'
        mess.append(li)
        return
    }

    let visibleCount = 0

    tickets.forEach((el, index) => {
        if (free.checked && el.done !== false) return

        visibleCount++

        const li = document.createElement('li')
        const status = el.done ? 'Выполнена' : 'Не выполнена'
        li.textContent = `Проблема: ${el.title} · Комната: ${el.romm} · Категория: ${el.category} · Статус: ${status}`

        if (!el.done) {
            const btnDone = document.createElement('button')
            btnDone.textContent = 'Выполнить'
            btnDone.addEventListener('click', () => {
                tickets[index].done = true
                renderTickets()
            })
            li.append(btnDone)
        }

        const btnDel = document.createElement('button')
        btnDel.textContent = 'Удалить'
        btnDel.addEventListener('click', () => {
            tickets.splice(index, 1)
            renderTickets()
        })
        li.append(btnDel)

        mess.append(li)
    })

    if (visibleCount === 0) {
        const li = document.createElement('li')
        li.textContent = 'Открытых заявок нет'
        mess.append(li)
    }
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

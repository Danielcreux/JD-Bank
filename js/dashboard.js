let jdData = jdAPI.getData()

/* ================================
   UTILIDADES
================================ */

function jdFormatCurrency(value) {
  return value.toLocaleString("es-ES", {
    style: "currency",
    currency: "EUR"
  })
}

/* ================================
   NAVEGACIÓN SIDEBAR
================================ */

function jdSwitchView(view) {

  document.querySelectorAll(".jd-view")
    .forEach(v => v.classList.add("hidden"))

  const target = document.getElementById("jdView" + view)

  if (target) {
    target.classList.remove("hidden")
  }

  document.getElementById("jdViewTitle").textContent =
    view === "Transfer" ? "Transferencias" :
    view === "Movements" ? "Movimientos" :
    "Dashboard"
}

document.querySelectorAll(".jd-sidebar li").forEach(li => {

  li.addEventListener("click", () => {

    const view = li.dataset.view

    document.querySelectorAll(".jd-sidebar li")
      .forEach(item => item.classList.remove("active"))

    li.classList.add("active")

    jdSwitchView(view)

    if (view === "Dashboard") jdRenderDashboard()
    if (view === "Transfer") jdRenderTransfers()
    if (view === "Movements") jdRenderMovements()
  })

})

/* ================================
   RENDER DASHBOARD
================================ */

function jdRenderDashboard() {

  const balanceEl = document.getElementById("balanceCard")
  const incomeEl = document.getElementById("incomeCard")
  const expenseEl = document.getElementById("expenseCard")

  balanceEl.innerHTML = ""
  incomeEl.innerHTML = ""
  expenseEl.innerHTML = ""

  balanceEl.appendChild(
    danielcreuxUI.createCard(
      "Saldo",
      jdFormatCurrency(jdData.balance),
      jdData.balance >= 0 ? "positive" : "negative"
    )
  )

  incomeEl.appendChild(
    danielcreuxUI.createCard(
      "Ingresos",
      jdFormatCurrency(jdData.income),
      "positive"
    )
  )

  expenseEl.appendChild(
    danielcreuxUI.createCard(
      "Gastos",
      jdFormatCurrency(jdData.expenses),
      "negative"
    )
  )

  jdDrawChart(jdData.income, jdData.expenses)
}

/* ================================
   RENDER TRANSFERENCIAS
================================ */

function jdRenderTransfers() {

  const list = document.getElementById("jdTransferList")
  list.innerHTML = ""

  if (!Array.isArray(jdData.transfers)) return

  jdData.transfers.forEach(t => {
    list.appendChild(
      danielcreuxUI.createTransaction(t.description, t.amount)
    )
  })
}


/* ================================
   RENDER MOVIMIENTOS
================================ */

function jdRenderMovements() {

  const list = document.getElementById("jdTransactionList")
  list.innerHTML = ""

  if (!Array.isArray(jdData.movements)) return

  jdData.movements.forEach(m => {
    list.appendChild(
      danielcreuxUI.createTransaction(m.description, m.amount)
    )
  })
}


/* ================================
   FORM TRANSFERENCIA
================================ */

document.getElementById("jdTransferForm")
  .addEventListener("submit", function(e) {

    e.preventDefault()

    const recipient = document.getElementById("jdRecipient").value.trim()
    const amount = parseFloat(document.getElementById("jdAmount").value)

    if (!recipient || isNaN(amount) || amount <= 0) {
      danielcreuxUI.showNotification("Datos inválidos", "error")
      return
    }

    if (amount > jdData.balance) {
      danielcreuxUI.showNotification("Fondos insuficientes", "error")
      return
    }

    jdData.balance -= amount
    jdData.expenses -= amount

    const transferObj = {
      description: "Transferencia a " + recipient,
      amount: -amount
    }
    
    if (!jdData.transfers) jdData.transfers = []
    if (!jdData.movements) jdData.movements = []

    jdData.transfers.push(transferObj)
    jdData.movements.push(transferObj)

    jdAPI.saveData(jdData)

    danielcreuxUI.showNotification("Transferencia realizada")

    e.target.reset()

    jdRenderDashboard()
    jdRenderTransfers()
  })

/* ================================
   TEMA OSCURO
================================ */

document.getElementById("jdThemeToggle")
  .addEventListener("click", () => {
    document.body.classList.toggle("dark")
  })

/* ================================
   INICIALIZACIÓN
================================ */

jdRenderDashboard()

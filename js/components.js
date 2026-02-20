const danielcreuxUI = {

  createCard(title, amount, type) {
    const card = document.createElement("div")
    card.className = "jd-card"

    const h3 = document.createElement("h3")
    h3.textContent = title

    const amountDiv = document.createElement("div")
    amountDiv.className = "jd-amount"

    if (type === "positive") amountDiv.classList.add("jd-positive")
    if (type === "negative") amountDiv.classList.add("jd-negative")

    amountDiv.textContent = amount

    card.appendChild(h3)
    card.appendChild(amountDiv)

    return card
  },

  createTransaction(description, amount) {
    const transaction = document.createElement("div")
    transaction.className = "jd-transaction"

    const desc = document.createElement("span")
    desc.textContent = description

    const value = document.createElement("span")
    value.textContent = (amount > 0 ? "+" : "") + amount.toFixed(2) + " €"
    value.className = amount > 0 ? "jd-positive" : "jd-negative"

    transaction.appendChild(desc)
    transaction.appendChild(value)

    return transaction
  },

  showNotification(message, type = "success") {
    const container = document.getElementById("jdNotifications")

    const notification = document.createElement("div")
    notification.className = "jd-notification"
    notification.style.background =
      type === "success" ? "var(--jd-success)" : "var(--jd-danger)"

    notification.textContent = message
    container.appendChild(notification)

    setTimeout(() => notification.remove(), 3000)
  }
}

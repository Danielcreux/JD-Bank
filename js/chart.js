function jdDrawChart(income, expenses) {

  const canvas = document.getElementById("jdChart")
  const ctx = canvas.getContext("2d")

  canvas.width = canvas.parentElement.clientWidth
  canvas.height = 300

  ctx.clearRect(0, 0, canvas.width, canvas.height)

  const centerX = canvas.width / 2
  const centerY = 160
  const radius = 80

  const total = income + Math.abs(expenses) || 1
  const incomeAngle = (income / total) * Math.PI * 2

  let start = 0
  let progress = 0

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    progress += 0.03
    if (progress > 1) progress = 1

    const currentAngle = incomeAngle * progress

    // Income
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.arc(centerX, centerY, radius, start, currentAngle)
    ctx.closePath()
    ctx.fillStyle = "#16a34a"
    ctx.fill()

    // Expenses
    ctx.beginPath()
    ctx.moveTo(centerX, centerY)
    ctx.arc(centerX, centerY, radius, currentAngle, Math.PI * 2 * progress)
    ctx.closePath()
    ctx.fillStyle = "#dc2626"
    ctx.fill()

    // Center circle
    ctx.beginPath()
    ctx.arc(centerX, centerY, 50, 0, Math.PI * 2)
    ctx.fillStyle = "white"
    ctx.fill()

    ctx.fillStyle = "#000"
    ctx.textAlign = "center"
    ctx.font = "bold 14px Arial"
    ctx.fillText("Balance", centerX, centerY - 5)
    ctx.fillText((income - Math.abs(expenses)) + " €", centerX, centerY + 15)

    if (progress < 1) requestAnimationFrame(animate)
  }

  animate()
}

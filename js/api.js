const jdAPI = {

  getData() {

    const defaultData = {
      balance: 8000,
      income: 3000,
      expenses: -1200,
      transfers: [
        { description: "Transferencia a Carlos", amount: -250 },
        { description: "Transferencia a Laura", amount: -120 }
      ],
      movements: [
        { description: "Salario mensual", amount: 3000 },
        { description: "Pago alquiler", amount: -900 },
        { description: "Supermercado", amount: -150 },
        { description: "Transferencia a Carlos", amount: -250 }
      ]
    }

    try {
      const stored = localStorage.getItem("jdBankData")

      if (!stored) {
        localStorage.setItem("jdBankData", JSON.stringify(defaultData))
        return defaultData
      }

      const parsed = JSON.parse(stored)

      // 🔥 Normalización defensiva
      parsed.transfers = parsed.transfers || []
      parsed.movements = parsed.movements || []
      parsed.balance = parsed.balance ?? 0
      parsed.income = parsed.income ?? 0
      parsed.expenses = parsed.expenses ?? 0

      return parsed

    } catch (e) {
      console.error("Error en localStorage, reiniciando datos")
      localStorage.setItem("jdBankData", JSON.stringify(defaultData))
      return defaultData
    }
  },

  saveData(data) {
    localStorage.setItem("jdBankData", JSON.stringify(data))
  }
}

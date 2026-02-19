let expenses = [];

function addExpense(title, amount, category) {
  if (typeof title !== "string" || title === "") {
    console.log("Ошибка: название должно быть непустой строкой");
    return;
  }
  if (typeof amount !== "number" || amount <= 0) {
    console.log("Ошибка: сумма должна быть положительным числом");
    return;
  }
  if (typeof category !== "string" || category === "") {
    console.log("Ошибка: категория должна быть непустой строкой");
    return;
  }
  let newExpense = {
    id: expenses.length + 1,
    title: title,
    amount: amount,
    category: category
  };
  expenses.push(newExpense);
}

function printAllExpenses() {
  if (expenses.length === 0) {
    console.log("Список расходов пуст");
    return;
  }
  for (let i = 0; i < expenses.length; i++) {
    console.log(expenses[i]);
  }
}

function getTotalAmount() {
  if (expenses.length === 0) {
    console.log("Нет расходов для подсчета");
    return 0;
  }
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    total = total + expenses[i].amount;
  }
  console.log("Общая сумма: " + total);
  return total;
}

function getExpensesByCategory(category) {
  if (typeof category !== "string" || category === "") {
    console.log("Ошибка: категория должна быть непустой строкой");
    return [];
  }
  let result = [];
  let total = 0;
  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].category === category) {
      result.push(expenses[i]);
      total = total + expenses[i].amount;
    }
  }
  if (result.length === 0) {
    console.log("Расходы в категории " + category + " не найдены");
    return [];
  }
  console.log("Категория " + category + ": потрачено " + total);
  return result;
}

function findExpenseByTitle(str) {
  if (typeof str !== "string" || str === "") {
    console.log("Ошибка: строка поиска должна быть непустой");
    return null;
  }
  for (let i = 0; i < expenses.length; i++) {
    if (expenses[i].title.includes(str)) {
      console.log("Найден: " + expenses[i].title);
      return expenses[i];
    }
  }
  console.log("Ничего не найдено по запросу: " + str);
  return null;
}

let expenseTracker = {
  expenses: expenses,
  addExpense: addExpense,
  getTotalAmount: getTotalAmount,
  getExpensesByCategory: getExpensesByCategory,
  findExpenseByTitle: findExpenseByTitle,
  deleteExpenseById: function(id) {
    if (typeof id !== "number" || id <= 0) {
      console.log("Ошибка: ID должен быть положительным числом");
      return;
    }
    for (let i = 0; i < this.expenses.length; i++) {
      if (this.expenses[i].id === id) {
        this.expenses.splice(i, 1);
        console.log("Удален ID " + id);
        return;
      }
    }
    console.log("Расход с ID " + id + " не найден");
  },
  getCategoryStatistics: function() {
    if (this.expenses.length === 0) {
      console.log("Нет расходов для статистики");
      return {};
    }
    let stats = {};
    for (let i = 0; i < this.expenses.length; i++) {
      let cat = this.expenses[i].category;
      if (stats[cat] === undefined) {
        stats[cat] = 0;
      }
      stats[cat] = stats[cat] + this.expenses[i].amount;
    }
    console.log("Статистика по категориям:");
    for (let cat in stats) {
      console.log(cat + ": " + stats[cat]);
    }
    return stats;
  }
};

console.log("1. Добавление с ошибками:");
addExpense("", 100, "Еда");
addExpense("Кофе", -50, "Еда");
addExpense("Кофе", 150, "");
addExpense("Кофе", 150, "Еда");

console.log("\n2. Вывод всех расходов:");
printAllExpenses();

console.log("\n3. Подсчет суммы:");
getTotalAmount();

console.log("\n4. Фильтрация по категории:");
getExpensesByCategory("Еда");
getExpensesByCategory("Транспорт");
getExpensesByCategory("");

console.log("\n5. Поиск по названию:");
findExpenseByTitle("Кофе");
findExpenseByTitle("Пицца");
findExpenseByTitle("");

console.log("\n6. Удаление по ID:");
expenseTracker.deleteExpenseById(1);
expenseTracker.deleteExpenseById(5);
expenseTracker.deleteExpenseById(-1);

console.log("\n7. Статистика:");
expenseTracker.getCategoryStatistics();

console.log("\n8. Финальный список:");
printAllExpenses();
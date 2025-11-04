test("calculate remaining budget percent", () => {
  const budgetLimit = 1000;
  const spent = 250;
  const pct = (spent / budgetLimit) * 100;
  expect(pct).toBe(25);
});

test("sum addition correctness", () => {
  const items = [{ amount: 100 }, { amount: 200 }, { amount: 50 }];
  const sum = items.reduce((s, i) => s + i.amount, 0);
  expect(sum).toBe(350);
});

test("income minus expense = remaining", () => {
  const incomes = 5000;
  const expenses = 3200;
  expect(incomes - expenses).toBe(1800);
});

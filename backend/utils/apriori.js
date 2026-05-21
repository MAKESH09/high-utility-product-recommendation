function cleanTransactions(transactions) {
  return transactions
    .filter((row) => Array.isArray(row))
    .map((row) => [...new Set(row.map((item) => String(item).trim()).filter(Boolean))]);
}

function supportCount(itemset, transactions) {
  return transactions.reduce((count, transaction) => {
    const found = itemset.every((item) => transaction.includes(item));
    return count + (found ? 1 : 0);
  }, 0);
}

function supportValue(itemset, transactions) {
  if (!transactions.length) return 0;
  return supportCount(itemset, transactions) / transactions.length;
}

function generateCombinations(items, size, start = 0, prefix = [], result = []) {
  if (prefix.length === size) {
    result.push([...prefix]);
    return result;
  }
  for (let i = start; i < items.length; i += 1) {
    prefix.push(items[i]);
    generateCombinations(items, size, i + 1, prefix, result);
    prefix.pop();
  }
  return result;
}

function subsets(array) {
  const result = [];
  const total = 1 << array.length;
  for (let mask = 1; mask < total - 1; mask += 1) {
    const subset = [];
    for (let i = 0; i < array.length; i += 1) {
      if (mask & (1 << i)) subset.push(array[i]);
    }
    result.push(subset);
  }
  return result;
}

function difference(full, part) {
  return full.filter((item) => !part.includes(item));
}

function round(num) {
  if (!Number.isFinite(num)) return 0;
  return Number(num.toFixed(4));
}

function analyzeTransactions(rawTransactions, minSupport = 0.2, topN = 10) {
  const transactions = cleanTransactions(rawTransactions);
  const items = [...new Set(transactions.flat())].sort();
  const frequentItemsets = [];

  for (let size = 1; size <= Math.min(items.length, 3); size += 1) {
    const combos = generateCombinations(items, size);
    combos.forEach((combo) => {
      const support = supportValue(combo, transactions);
      if (support >= minSupport) {
        frequentItemsets.push({
          itemset: combo,
          support: round(support),
          count: supportCount(combo, transactions)
        });
      }
    });
  }

  const rules = [];
  frequentItemsets
    .filter((entry) => entry.itemset.length >= 2)
    .forEach((entry) => {
      const fullSet = entry.itemset;
      const fullSupport = supportValue(fullSet, transactions);
      subsets(fullSet).forEach((left) => {
        const right = difference(fullSet, left);
        if (!left.length || !right.length) return;
        const antecedentSupport = supportValue(left, transactions);
        const consequentSupport = supportValue(right, transactions);
        if (!antecedentSupport || !consequentSupport) return;
        const confidence = fullSupport / antecedentSupport;
        const lift = confidence / consequentSupport;
        const leverage = fullSupport - antecedentSupport * consequentSupport;
        const conviction = 1 - confidence === 0 ? Infinity : (1 - consequentSupport) / (1 - confidence);
        rules.push({
          antecedents: left,
          consequents: right,
          antecedentSupport: round(antecedentSupport),
          consequentSupport: round(consequentSupport),
          support: round(fullSupport),
          confidence: round(confidence),
          lift: round(lift),
          leverage: round(leverage),
          conviction: conviction === Infinity ? 'Infinity' : round(conviction)
        });
      });
    });

  const rulesWithSno = rules
    .sort((a, b) => b.lift - a.lift)
    .map((rule, index) => ({ sno: index + 1, ...rule }));

  const topLift = [...rulesWithSno].sort((a, b) => b.lift - a.lift).slice(0, topN);
  const leverageGreaterThanPointFive = rulesWithSno.filter((row) => row.leverage > 0.05);
  const topLeverage = [...rulesWithSno].sort((a, b) => b.leverage - a.leverage).slice(0, topN);
  const topConviction = [...rulesWithSno].sort((a, b) => {
    const av = a.conviction === 'Infinity' ? Number.MAX_SAFE_INTEGER : a.conviction;
    const bv = b.conviction === 'Infinity' ? Number.MAX_SAFE_INTEGER : b.conviction;
    return bv - av;
  }).slice(0, topN);

  return {
    transactions,
    items,
    frequentItemsets,
    rules: rulesWithSno,
    supportRows: frequentItemsets.map((entry, index) => ({
      sno: index + 1,
      itemset: entry.itemset.join(', '),
      support: entry.support,
      count: entry.count
    })),
    itemsetsOnly: frequentItemsets.map((entry, index) => ({
      sno: index + 1,
      itemset: entry.itemset.join(', ')
    })),
    topLift,
    topLiftGreaterThanOne: rulesWithSno.filter((row) => row.lift > 1),
    topLeverage,
    topLeverageGreaterThanPointFive: leverageGreaterThanPointFive,
    topConviction,
    topConvictionGreaterThanOne: topConviction.filter((row) => row.conviction === 'Infinity' || row.conviction > 1)
  };
}

module.exports = { analyzeTransactions };

function formatPrice(amount, { currency = "NT$", decimals = 0 } = {}) {
    return currency + amount.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
    });
    // ← 改用解構參數＋預設值，並回傳格式化後的字串
}

console.log(formatPrice(1200));



const toCard = (name, fee) => ({ name, fee });
const withDefault = card => ({ ...card, fee: card.fee ?? 1200 });
const feeText = card => { return card.fee === 0 ? "免年費" : "年費 " + card.fee + " 元" };

function describe(list) {
    return list.map(item => feeText(withDefault(toCard(item.name, item.fee))));
}

console.log(describe([{ name: "Sky", fee: 0 }, { name: "白金", fee: 2400 }, { name: "學生" }]));



// 從這裡開始寫
function pipe(...fns) {
    return input => fns.reduce((total, fn) => fn(total), input);
}
function applyDiscount(discount) {
    return input => input * (1 - discount);
}

function addTax(tax) {
    return input => input * (1 + tax);
}

pipe(applyDiscount(0.1), addTax(0.05), Math.round)(1000);
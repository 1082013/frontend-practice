
// 1. 計數器：私有狀態＋設定參數
// 補完 createCounter({ start, step })：回傳一個物件，有 increment()、decrement()、reset()、value() 四個方法。
// • start 預設 0、step 預設 1，也可以完全不傳
// • increment／decrement 回傳改變後的值
// • reset 回到 start，並回傳 start
// • 外面不能直接改到數字（counter.count 是 undefined）
function createCounter({ start = 0, step = 1 } = {}) {
    // ← 改成解構參數＋預設值，用閉包存目前的數字
    let n = start;
    return {
        increment() { n += step; return n; },
        decrement() { n -= step; return n; },
        reset() { n = start; return n; },
        value() { return n; },
    };
}

const c = createCounter({ start: 10, step: 5 });
console.log(c.increment(), c.value());




// 2. 作用域的三個 bug
// 這段程式有 3 個作用域相關的 bug：問候語都是 undefined、購物車總額永遠是 0、一執行就出現 ReferenceError。修好它們，讓測試都通過。
function makeGreeters(names) {
    const list = [];
    for (let i = 0; i < names.length; i++) {
        list.push(() => "第 " + (i + 1) + " 位：" + names[i]);
    }
    return list;
}

function cartTotal(items) {
    let total = 0;
    items.forEach(item => {
        total += item.price * item.qty;
    });
    return total;
}

function shippingFee(total) {
    return total >= FREE_LINE ? 0 : 60;
}

const FREE_LINE = 1000;
console.log(shippingFee(500));




// 3. once 與 memoize
// 從零寫兩個常見的工具函式，兩個都要用閉包：
// • once(fn)：回傳一個新函式，只有第一次呼叫會執行 fn，之後都直接回傳第一次的結果。例如「送出訂單」按鈕只能送一次。
// • memoize(fn)：回傳一個新函式，算過的參數直接回傳上次的結果，不再呼叫 fn（只需要處理一個參數）。

/* 第一次寫的方法 */
// function memoize(fn) {
//   let equal = false;
//   let memo = [];
//   return (arg) => {
//     let result;
//     if (memo.length === 0) {
//       result = fn(arg);
//       memo.push([arg, result]);
//       return result;
//     }
//     for (const i of memo) {
//       if (i[0] === arg) {
//         equal = true;
//         result = i[1];
//       }
//     }
//     if (equal === false) {
//       result = fn(arg);
//       memo.push([arg, result]);
//     }
//     equal = false;
//     return result;
//   };
// }

/* 看答案寫的方法 */
function once(fn) {
    let time = true;
    let result;
    return (...args) => {
        if (!time) return result;
        time = false;
        result = fn(...args);
        return result;
    };
}

function memoize(fn) {
    let arr = new Map();
    return (arg) => {
        if (!arr.has(arg)) arr.set(arg, fn(arg));
        return arr.get(arg);
    };
}
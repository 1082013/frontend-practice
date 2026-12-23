// 1. wait 與 withTimeout
// 補完兩個工具函式：
// • wait(ms)：回傳一個 ms 毫秒後 resolve 的 Promise
// • withTimeout(promise, ms)：promise 在 ms 毫秒內完成，就回傳它的結果；超過時間就 reject 一個 new Error("逾時")。提示：用 Promise.race 讓「原本的 promise」和「一個時間到就 reject 的 Promise」比賽。
function wait(ms) {
    // ← 回傳 Promise
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function withTimeout(promise, ms) {
    // ← 用 Promise.race
    const timeout = new Promise((_, reject) => {
        setTimeout(() => reject(new Error("逾時")), ms);
    });
    return Promise.race([promise, timeout]);
}

withTimeout(
    wait(50).then(() => "準時"),
    200,
).then(console.log);






// 2. async 的三個經典 bug
// 三個函式各有一個 async 常見錯誤：拿不到使用者名稱、結果陣列是空的、多加的 ok 欄位不見了。找出 3 個 bug 並修好。
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
async function getUser(id) {
    await wait(30);
    if (id <= 0) throw new Error("找不到使用者");
    return { id, name: "user" + id };
}
async function getStars(name) {
    await wait(30);
    return name.length * 100;
}

async function loadProfile(id) {
    try {
        const user = await getUser(id);
        const stars = await getStars(user.name);
        return { name: user.name, stars };
    } catch (e) {
        return { error: e.message };
    }
}

async function loadNames(ids) {
    const names = [];

    for (const id of ids) {
        const u = await getUser(id);
        names.push(u.name);
    }

    return names;
}

function loadWithFlag(id) {
    return loadProfile(id).then((r) => {
        r.ok = !r.error;
        return r;
    });
}




// 3. 重試與部分成功
// 從零寫兩個函式：
// • retry(fn, times)：呼叫 async 函式 fn()；失敗就再試，最多總共試 times 次；有一次成功就回傳結果；全部失敗就丟出最後一次的錯誤。
// • loadDashboard(loaders)：loaders 是一個物件，例如 { repos: fn1, stars: fn2 }，每個值都是 async 函式。同時執行全部，回傳 { data: { 成功的名稱: 結果 }, failed: [失敗的名稱] }。一個失敗不能影響其他。
// 從這裡開始寫
async function retry(fn, times) {
    let lastError;
    for (let i = 0; i < times; i++) {
        try {
            return await fn();
        } catch (err) {
            lastError = err;
        }
    }
    throw lastError;
}

async function loadDashboard(loaders) {
    const entries = Object.entries(loaders);

    const results = await Promise.allSettled(entries.map(([key, fn]) => fn()));

    const data = {};
    const failed = [];

    results.forEach((result, index) => {
        const key = entries[index][0];
        if (result.status === "fulfilled") {
            data[key] = result.value;
        } else {
            failed.push(key);
        }
    });
    return { data, failed };
}
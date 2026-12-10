function parseForm(raw) {
    return {
        name: String(raw.name.trim()), // ← 去掉前後空白
        age: Number(raw.age), // ← 轉數字
        income: Number(raw.income.replace(/,/g, "")), // ← 拿掉逗號再轉數字
        agree: Boolean(raw.agree === 'true'), // ← "true" → true，"false" → false
    };
}

console.log(
    parseForm({ name: " 王小明 ", age: "26", income: "45,000", agree: "false" }),
);


const cards = [
    { name: "Sky 回饋卡", fee: 0 },
    { name: "旅遊白金卡", fee: "1200" },
    { name: "頂級無限卡", fee: "20000" },
    { name: "學生卡", fee: null },
];

function filterByFee(list, max) {
    return list
        .filter((c) => {
            if (c.fee == null) return false; // bug 1
            return Number(c.fee) <= max; // bug 2：'20000' <= '3000' 會怎樣？
        })
        .map((c) => c.name);
}

console.log(filterByFee(cards, 3000));


function cleanRepo(raw) {
    const n = Number(raw.stargazers_count);
    return {
        name: raw.name,
        owner: raw.owner?.login ?? "未知",
        stars: Number.isNaN(n) ? 0 : n,
        description: raw.description || '沒有描述',
        topics: Array.isArray(raw.topics) ? raw.topics : [],
        archived: raw.archived === "true" || raw.archived === true,
    };
}

console.log(
    cleanRepo({
        name: "demo",
        stargazers_count: "42",
        description: null,
        topics: undefined,
        archived: "false",
    }),
);
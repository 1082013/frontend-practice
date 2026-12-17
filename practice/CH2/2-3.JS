// 1. 熱門專案前 n 名
// 補完 topStarred(list, n)：只看沒有封存的專案，依星數由多到少，回傳前 n 個的名稱陣列。不能改到原本的陣列。
const repos = [
    { name: "vite", stars: 70000, language: "TypeScript", archived: false },
    { name: "react", stars: 230000, language: "JavaScript", archived: false },
    { name: "dotfiles", stars: 12, language: null, archived: false },
    { name: "jquery", stars: 59000, language: "JavaScript", archived: true }
];

function topStarred(list, n) {
    return list.filter(r => !r.archived).toSorted((a, b) => b.stars - a.stars).slice(0, n).map(r => r.name);
    // ← filter → 排序（不改原陣列）→ slice → map
}

console.log(topStarred(repos, 2));



// 2. 統計函式的三個 bug
// stats(list) 要回傳總星數、全大寫的名稱陣列（照原本順序）、星數最多的專案名稱，而且不能改到原陣列。找出 3 個 bug。
const repos2 = [
    { name: "vite", stars: 70000, language: "TypeScript", archived: false },
    { name: "react", stars: 230000, language: "JavaScript", archived: false },
    { name: "dotfiles", stars: 12, language: null, archived: false },
    { name: "jquery", stars: 59000, language: "JavaScript", archived: true }
];

function stats(list) {
    const total = list.reduce((sum, r) => sum + r.stars, 0);
    const names = list.map(r => r.name.toUpperCase());
    const sorted = list.toSorted((a, b) => b.stars - a.stars);
    return { total, names, top: sorted[0].name };
}

console.log(stats(repos2));





// 3. 依語言分組
// 從零寫 groupByLanguage(list)：回傳一個物件，鍵是語言，值是那個語言的專案名稱陣列（照原本順序）。language 是 null 的放在「其他」。再寫 languageRank(list)：回傳 [語言, 數量] 陣列，依數量由多到少（一樣多就照語言名稱 A→Z）。
const repos3 = [
    { name: "vite", stars: 70000, language: "TypeScript", archived: false },
    { name: "react", stars: 230000, language: "JavaScript", archived: false },
    { name: "dotfiles", stars: 12, language: null, archived: false },
    { name: "jquery", stars: 59000, language: "JavaScript", archived: true },
];

function groupByLanguage(List) {
    let repo = {};
    let lang;
    for (const r of List) {
        r.language === null ? (lang = "其他") : (lang = r.language);
        if (!repo[lang]) {
            repo[lang] = [];
            repo[lang].push(r.name);
        } else repo[lang].push(r.name);
    }
    return repo;
}

function languageRank(List) {
    let arr2 = Object.entries(groupByLanguage(List));
    let arr = arr2
        .map(([langu, name]) => {
            return [langu, name.length];
        })
        .sort((arrA, arrB) => {
            return arrB[1] - arrA[1];
        });
    return arr;
}

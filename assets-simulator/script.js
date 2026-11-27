
// シミュレーション開始ボタンを取得
const button = document.getElementById("calculate");

// ボタンが押されたときに実行
button.addEventListener("click", function() {

    // HTMLから入力値を取得
    const assets = Number(document.getElementById("assets").value);
    const age = Number(document.getElementById("age").value);
    const spending = Number(document.getElementById("spending").value);
    const rate = Number(document.getElementById("rate").value);

    // 入力チェック
    if (
        !Number.isFinite(assets) || assets <= 0 ||
        !Number.isInteger(age) || age < 0 ||
        !Number.isFinite(spending) || spending <= 0 ||
        !Number.isFinite(rate) || rate < 0 || rate > 100
    ) {
        document.getElementById("result").textContent =
            "正しい数値を入力してください。";
        return;
    }

    // 万円を単位として計算
    let balance = assets;
    let currentAge = age;

    // 年間利回りを月次利回りに変換
    const monthlyRate = Math.pow(1 + rate / 100, 1 / 12) - 1;

    // 資産がなくなるまで毎月計算
    let months = 0;
    const maxMonths = 120 * 12;

    while (balance > 0 && months < maxMonths) {

        // 毎月運用した後に生活費を取り崩す
        balance = balance * (1 + monthlyRate) - spending;

        months++;
    }

    // 結果を表示
    const result = document.getElementById("result");

    if (balance <= 0) {
        const depletionAge = age + months / 12;

        result.textContent =
            "資産が尽きるのは約" +
            depletionAge.toFixed(1) +
            "歳です。";
    } else {
        result.textContent =
            "120年間のシミュレーション期間内では資産が残ります。";
    }

});

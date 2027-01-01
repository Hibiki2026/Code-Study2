let saveScore = localStorage.getItem("cookieScore");
let score = saveScore ? Number(saveScore) : 0;
document.getElementById("score-display").textContent = "¥" + score + "-";


//リセットボタンの動き
  document.getElementById("Reset").addEventListener("click", function() {
    if (confirm("本当にリセットしますか？")){
      score = 0;
      localStorage.removeItem("cookieScore");
      document.getElementById("score-display").textContent = "¥" + score + "-";
      alert("リセットしました")
    }else{
      alert("ゲームに戻ります")
    };
  });

//クッキーが押された時の動き
  document.getElementById("cookie-btn").addEventListener("click", function(){
    score = score + 1
    localStorage.setItem("cookieScore", score)
    document.getElementById("score-display").textContent = "¥" + score + "-";
    let mini = document.createElement("div");
    mini.className = "mini-cookie";
    mini.style.left = "clac((100% / 3 - 80px) * " + Math.random() + ")";
    document.body.appendChild(mini);
    setTimeout(function() { mini.remove(); }, 2000);
  });

//エクスポート（コード発行）が押された時の動き
  document.getElementById("export").addEventListener("click", function(){
    let code = btoa("Cookie-" + score + "-save");
    prompt("下のコードをコピーしてね", code);
 });

//インポート（コード取り込み）が押された時の動き
  document.getElementById("inport").addEventListener("click", function(){
    let inputCode = prompt("引き継ぎコードを入力してください");
    if (inputCode == null) return;
    inputCode = inputCode.trim();
    try {
      let decoded = atob(inputCode);
      if (decoded.startsWith("Cookie-") && decoded.endsWith("-save")){
        let numberText = decoded.replace("Cookie-", "").replace("-save", "");
        score = Number(numberText);
        document.getElementById("score-display").textContent = "¥" + score + "-";
        localStorage.setItem("cookieScore", score);
      }
    } catch (e) {
      alert("引き継ぎコードを間違えています！")
    };
  });

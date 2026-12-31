<script>
  let score = 0;

//リセットボタンの動き
  document.getElementById("Reset").addEventListener("click", function() {
    if (confirm("本当にリセットしますか？")){
      score = 0;
      document.getElementById("score-display").textContent = score;
      alert("リセットしました")
    }else{
      alert("ゲームに戻ります")
    };
  });
  
//クッキーが押された時の動き
  document.getElementById("cookie-btn").addEventListener("click", function(){
    score = score + 1
    document.getElementById("score-display").textContent = "¥" + score + "-";
  });
</script>

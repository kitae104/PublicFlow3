/* 아직 페이지에 넣지 않은 캡처를 바로 보여 줍니다.
   assets/img/<figure id>.png 로 저장하고 새로고침하면 "촬영 예정" 칸이 그림으로 바뀝니다.
   HTML 에 확정해 넣는 것은 python tools/apply_captures.py 입니다. */
(function () {
  var base = document.currentScript.src;
  var exts = ['png', 'jpg', 'jpeg', 'webp'];
  document.querySelectorAll('figure.capture').forEach(function (fig) {
    var guide = fig.querySelector('.capture-guide');
    if (!guide) return;
    var cap = fig.querySelector('.capture-cap');
    (function attempt(i) {
      if (i >= exts.length) return;
      var img = new Image();
      img.alt = cap ? cap.textContent.replace(/^\s*\[그림[^\]]*\]\s*/, '') : '';
      img.onload = function () { guide.replaceWith(img); };
      img.onerror = function () { attempt(i + 1); };
      img.src = new URL('img/' + fig.id + '.' + exts[i], base).href;
    })(0);
  });
})();

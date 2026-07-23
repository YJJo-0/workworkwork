// 공통 렌더링/스케일 로직 (전체 + 페이지별 공용)
(function () {
  function scaleFit() {
    var vw = document.documentElement.clientWidth;
    var scale = Math.min(1, (vw - 32) / 1120);
    document.querySelectorAll('.slide').forEach(function (s) {
      var f = s.parentElement;
      if (!f.classList.contains('frame')) {
        f = document.createElement('div'); f.className = 'frame';
        s.parentNode.insertBefore(f, s); f.appendChild(s);
      }
      s.style.transform = 'scale(' + scale + ')';
      f.style.width = (1120 * scale) + 'px';
      f.style.height = (630 * scale) + 'px';
    });
  }
  window.__scaleFit = scaleFit;
  window.addEventListener('resize', scaleFit);
})();

// 전체 덱 렌더
function renderAll(el) {
  el.innerHTML = window.SLIDES.map(function (s) { return s.html; }).join('\n');
  window.__scaleFit();
}

// 페이지별 렌더 (divider 제외, 0-base index)
function slideList() { return window.SLIDES.filter(function (s) { return s.type !== 'divider'; }); }
function renderOne(el, i) {
  var arr = slideList();
  var idx = Math.max(0, Math.min(arr.length - 1, i));
  el.innerHTML = arr[idx].html;
  window.__scaleFit();
  return arr[idx];
}

/* YouTube strip (Book a Call page): clicking a video in the row plays it in the big player
   on this page. Without JavaScript the row items are ordinary links to YouTube. */
(function () {
  var strip = document.getElementById('ytStrip');
  if (!strip) return;
  var player = document.getElementById('ytPlayer');
  var title = document.getElementById('ytTitle');
  var date = document.getElementById('ytDate');
  var watch = document.getElementById('ytWatch');
  var badge = document.getElementById('ytBadge');
  var items = strip.querySelectorAll('.yt-item');
  if (!player || !items.length) return;

  items.forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button === 1) return;
      e.preventDefault();
      var id = a.getAttribute('data-yt-id');
      if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
      player.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0&autoplay=1';
      player.title = a.getAttribute('data-yt-title');
      title.textContent = a.getAttribute('data-yt-title');
      date.textContent = a.getAttribute('data-yt-date');
      watch.href = 'https://www.youtube.com/watch?v=' + id;
      badge.textContent = a === items[0] ? 'Newest video' : 'Now playing';
      items.forEach(function (o) { o.classList.remove('is-active'); o.removeAttribute('aria-current'); });
      a.classList.add('is-active');
      a.setAttribute('aria-current', 'true');
      if (window.matchMedia('(max-width: 760px)').matches) {
        player.parentNode.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();

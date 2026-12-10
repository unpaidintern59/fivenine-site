(function(){
  var C = window.COMPANIES, mode = 'early', current = C[0];
  var screen = document.getElementById('screen'), tag = document.getElementById('tagline');
  function ytEmbed(v){ return 'https://www.youtube.com/embed/' + v.id + (v.start ? ('?start=' + v.start) : ''); }
  function ytWatch(v){ return 'https://www.youtube.com/watch?v=' + v.id + (v.start ? ('&t=' + v.start + 's') : ''); }
  function thumb(item){ return item.type === 'image' ? item.src : 'https://i.ytimg.com/vi/' + item.id + '/hqdefault.jpg'; }
  function render(){
    var item = current[mode];
    if (item.type === 'image') {
      screen.innerHTML = '<a href="' + item.link + '" target="_blank" rel="noopener"><img src="' + item.src + '" alt="' + item.title + '"/></a>';
    } else {
      screen.innerHTML = '<iframe src="' + ytEmbed(item) + '" title="' + current.name + '" allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    }
    document.getElementById('nowPlaying').innerHTML = '<b>' + current.name + '</b> · ' + item.year + ' · ' + item.title;
    tag.textContent = mode === 'early' ? 'OBVIOUS TO INSIDERS' : 'OBVIOUS TO THE REST OF THE WORLD';
    tag.classList.toggle('world', mode !== 'early');
    document.getElementById('thenLabel').classList.toggle('active', mode === 'early');
    document.getElementById('nowLabel').classList.toggle('active', mode !== 'early');
    Array.prototype.forEach.call(document.querySelectorAll('.logo-btn'), function(b){ b.classList.toggle('sel', b.dataset.key === current.key); });
  }
  function select(key, m){ current = C.filter(function(c){ return c.key === key; })[0]; if (m) mode = m; render(); }
  document.getElementById('remote').addEventListener('click', function(){ mode = (mode === 'early') ? 'mature' : 'early'; render(); });
  // ticker (duplicated for a seamless loop)
  var t = document.getElementById('ticker'), html = '';
  for (var r = 0; r < 2; r++) C.forEach(function(c){ html += '<button class="logo-btn" data-key="' + c.key + '" title="' + c.name + '"><img src="' + c.logo + '" alt="' + c.name + '"/></button>'; });
  t.innerHTML = html;
  t.addEventListener('click', function(e){ var b = e.target.closest('.logo-btn'); if (b) select(b.dataset.key); });
  // grids
  function grid(id, m){
    document.getElementById(id).innerHTML = C.map(function(c){
      var it = c[m];
      return '<button class="card" data-key="' + c.key + '" data-mode="' + m + '"><div class="thumb"><img src="' + thumb(it) + '" alt=""/><span class="yr">' + it.year + '</span></div><div class="meta"><div class="co">' + c.name + '</div><div class="t">' + it.title + '</div></div></button>';
    }).join('');
  }
  grid('gridEarly', 'early'); grid('gridMature', 'mature');
  document.addEventListener('click', function(e){ var b = e.target.closest('.card'); if (!b) return; select(b.dataset.key, b.dataset.mode); window.scrollTo({top:0, behavior:'smooth'}); });
  render();
})();

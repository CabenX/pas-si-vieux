// Interactive map of Bordeaux wine shops (Leaflet 1.9.4, OpenStreetMap tiles and data).
document.addEventListener('DOMContentLoaded', function () {
  var el = document.getElementById('map');
  if (!el || !window.L) return;
  var touch = L.Browser.mobile;
  var map = L.map(el, {
    center: [44.8405, -0.5765], zoom: 14, minZoom: 12, maxZoom: 18,
    scrollWheelZoom: false, dragging: !touch, tap: !touch
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  function popup(shop, featured) {
    var box = document.createElement('div'); box.className = 'pop';
    var name = document.createElement('b'); name.textContent = shop.n; box.appendChild(name);
    if (shop.w) { var w = document.createElement('div'); w.textContent = shop.w; box.appendChild(w); }
    if (shop.a) { var a = document.createElement('div'); a.textContent = shop.a + ', Bordeaux'; box.appendChild(a); }
    if (featured) { var t = document.createElement('div'); t.className = 'tag'; t.textContent = 'Pas si Vieux en rayon (exemple)'; box.appendChild(t); box.appendChild(document.createElement('br')); }
    var go = document.createElement('a'); go.rel = 'noopener';
    go.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(shop.n + ' ' + (shop.a || '') + ' Bordeaux');
    go.textContent = 'Voir l’itinéraire'; box.appendChild(go);
    return box;
  }

  (window.PSV_SHOPS || []).forEach(function (shop) {
    L.circleMarker(shop.p, { radius: 7, color: '#FBF4E6', weight: 2, fillColor: '#22408F', fillOpacity: 1 })
      .bindPopup(popup(shop, false)).addTo(map);
  });
  (window.PSV_FEATURED || []).forEach(function (shop, i) {
    L.circleMarker(shop.p, { radius: 13, color: '#18234A', weight: 3, fillColor: '#F2A25A', fillOpacity: 1 })
      .bindPopup(popup(shop, true))
      .bindTooltip(shop.n, { permanent: true, opacity: 1, direction: i % 2 ? 'bottom' : 'top', offset: [0, i % 2 ? 14 : -14], className: 'here-label' })
      .addTo(map).bringToFront();
  });
});

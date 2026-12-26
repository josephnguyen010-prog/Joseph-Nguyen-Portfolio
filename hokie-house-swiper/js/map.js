// The map: campus, every mapped place, and for the chosen place the fastest route to campus
// (drive and walk, from the OSRM routing service on OpenStreetMap data), with its nearest bus stops.
// If the routing service can't be reached, a straight line stands in and the Go links still work.
(function () {
  "use strict";
  var box = document.getElementById("map");
  var dataEl = document.getElementById("map-data");
  if (!box || !dataEl || !window.L) return;
  var data = JSON.parse(dataEl.textContent);
  var campus = [data.campus.lat, data.campus.lng];
  var ROUTER = { driving: "https://routing.openstreetmap.de/routed-car/route/v1/driving/",
                 walking: "https://routing.openstreetmap.de/routed-foot/route/v1/foot/" };

  var map = L.map(box, { scrollWheelZoom: false }).setView(campus, 14);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
  }).addTo(map);

  L.circleMarker(campus, { radius: 11, color: "#ffffff", weight: 3, fillColor: "#861f41", fillOpacity: 1 })
    .addTo(map)
    .bindTooltip("Campus: " + data.campus.name, { permanent: true, direction: "top", offset: [0, -10], className: "campus-label" });

  var trip = L.layerGroup().addTo(map);   // route lines and bus stops for the chosen place
  var markers = {}, links = {}, current = null, ask = 0;
  Array.prototype.forEach.call(document.querySelectorAll(".near-list a[data-id]"), function (a) {
    links[a.getAttribute("data-id")] = a;
  });

  var el = {
    card: document.getElementById("trip"),
    name: document.getElementById("trip-name"),
    crow: document.getElementById("trip-crow"),
    stops: document.getElementById("trip-stops")
  };

  function text(node, s) { node.textContent = s; }
  function minutes(sec) {
    var m = Math.round(sec / 60);
    return m < 60 ? m + " min" : Math.floor(m / 60) + " h " + (m % 60) + " min";
  }
  function gmaps(p, mode) {
    return "https://www.google.com/maps/dir/?api=1&destination=" + data.campus.lat + "," + data.campus.lng +
      "&origin=" + p.lat.toFixed(6) + "," + p.lng.toFixed(6) + "&travelmode=" + mode;
  }

  function showPanel(p) {
    el.card.hidden = false;
    text(el.name, p.name);
    text(el.crow, p.miles.toFixed(1) + " mi from " + data.campus.name + " as the crow flies");
    ["driving", "walking"].forEach(function (mode) { text(document.querySelector('.trip-time[data-mode="' + mode + '"]'), "…"); });
    Array.prototype.forEach.call(el.card.querySelectorAll("a[data-dir]"), function (a) {
      a.href = gmaps(p, a.getAttribute("data-dir"));
    });
    el.stops.innerHTML = "";
    if (!p.stops.length) {
      var none = document.createElement("li"); none.className = "none"; none.textContent = "No bus stop within half a mile";
      el.stops.appendChild(none);
    }
    p.stops.forEach(function (st) {
      var li = document.createElement("li");
      var n = document.createElement("span"); n.textContent = st.name;
      var w = document.createElement("span"); w.className = "stop-walk"; w.textContent = st.minutes + " min walk";
      li.appendChild(n); li.appendChild(w); el.stops.appendChild(li);
    });
  }

  function route(p, mode) {
    var url = ROUTER[mode] + p.lng + "," + p.lat + ";" + campus[1] + "," + campus[0] + "?overview=full&geometries=geojson";
    return fetch(url).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        if (j.code !== "Ok" || !j.routes.length) throw new Error(j.code);
        return { seconds: j.routes[0].duration, line: j.routes[0].geometry.coordinates.map(function (c) { return [c[1], c[0]]; }) };
      });
  }

  function choose(p, pan) {
    current = p; var mine = ++ask;
    trip.clearLayers();
    showPanel(p);
    var straight = L.polyline([[p.lat, p.lng], campus], { color: "#861f41", weight: 2, dashArray: "4 8", opacity: 0.6 }).addTo(trip);
    p.stops.forEach(function (st) {
      L.circleMarker([st.lat, st.lng], { radius: 6, color: "#ffffff", weight: 2, fillColor: "#e0a100", fillOpacity: 1 })
        .addTo(trip).bindTooltip(st.name + " · " + st.minutes + " min walk");
    });
    map.closePopup();   // the panel beside the map says it all
    if (pan) map.fitBounds(L.latLngBounds([[p.lat, p.lng], campus]), { padding: [50, 50], maxZoom: 16 });
    Object.keys(links).forEach(function (id) {
      if (String(id) === String(p.id)) links[id].setAttribute("aria-current", "true");
      else links[id].removeAttribute("aria-current");
    });

    var drew = false;
    ["driving", "walking"].forEach(function (mode) {
      var slot = document.querySelector('.trip-time[data-mode="' + mode + '"]');
      route(p, mode).then(function (r) {
        if (mine !== ask) return;   // a newer choice has replaced this one
        text(slot, minutes(r.seconds));
        if (!drew) { trip.removeLayer(straight); drew = true; }
        L.polyline(r.line, mode === "driving"
          ? { color: "#861f41", weight: 5, opacity: 0.9 }
          : { color: "#1f5fae", weight: 4, opacity: 0.8, dashArray: "2 8" }).addTo(trip);
      }).catch(function () {
        if (mine === ask) text(slot, "Open in Google Maps");
      });
    });
  }

  var bounds = L.latLngBounds([campus]);
  data.points.forEach(function (p) {
    var m = L.circleMarker([p.lat, p.lng], { radius: 8, color: "#ffffff", weight: 2, fillColor: "#1b1d1f", fillOpacity: 1 }).addTo(map);
    m.bindPopup('<strong class="pop-name"></strong><span class="pop-miles"></span>', { autoPan: false });
    m.on("popupopen", function (e) {
      var c = e.popup.getElement();
      c.querySelector(".pop-name").textContent = p.name;
      c.querySelector(".pop-miles").textContent = p.miles.toFixed(1) + " mi to campus";
    });
    m.on("click", function () { if (current !== p) choose(p, false); });
    markers[p.id] = m;
    bounds.extend([p.lat, p.lng]);
    var link = links[p.id];
    if (link) {
      link.addEventListener("click", function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey) return;
        e.preventDefault();
        choose(p, true);
        history.replaceState(null, "", "?focus=" + p.id);
        box.scrollIntoView({ block: "nearest", behavior: "smooth" });
      });
    }
  });

  var focus = data.points.filter(function (p) { return p.id === data.focus; })[0];
  if (focus) choose(focus, true); else map.fitBounds(bounds, { padding: [30, 30] });
})();

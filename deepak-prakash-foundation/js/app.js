
var cart = {};
var off = 0;
var f = { c: "", l: "" };

var $ = function (s) {
  return document.querySelector(s);
};

var $$ = function (s) {
  return document.querySelectorAll(s);
};

function npr(n) {
  return "NPR " + Math.round(n).toLocaleString("en-US");
}

function toast(m) {
  var t = $("#ts");
  if (!t) {
    console.log(m);
    return;
  }
  t.textContent = m;
  t.className = "toast on";
  setTimeout(function () {
    t.className = "toast";
  }, 2600);
}

function gb(id) {
  return B.filter(function (x) {
    return x.id === id;
  })[0];
}

function isDark() {
  var c = document.documentElement.getAttribute("data-theme");
  return c ? c === "dark" : matchMedia("(prefers-color-scheme:dark)").matches;
}

function syncIcon() {
  var button = $("#tt");
  if (!button) return;

  button.innerHTML = isDark()
    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/></svg>'
    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/></svg>';
}

function tgl() {
  var t = isDark() ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", t);

  try {
    localStorage.setItem("dpbf-theme", t);
  } catch (e) {}

  syncIcon();
}

try {
  var st = localStorage.getItem("dpbf-theme");
  if (st) document.documentElement.setAttribute("data-theme", st);
} catch (e) {}

function card(b) {
  var o = b.s < 1;

  return '<article class="card">' +
    '<a class="cvw" onclick="show(' + b.id + ')">' +
    '<div class="cv" style="background-image:var(' + b.img + ')"></div>' +
    (o
      ? '<span class="bd out">Out of stock</span>'
      : (b.s <= b.m ? '<span class="bd low">Low stock</span>' : '')) +
    '</a>' +
    '<div class="cb">' +
    '<div class="ct">' + b.c + '</div>' +
    '<h3 onclick="show(' + b.id + ')">' + b.t + '</h3>' +
    '<div class="au">' + b.a + '</div>' +
    '<div class="row">' +
    '<div class="pr">' + npr(b.d) + (b.p > b.d ? '<s>' + npr(b.p) + '</s>' : '') + '</div>' +
    '<button class="ab" ' + (o ? 'disabled' : '') + ' onclick="add(' + b.id + ')">' +
    (o ? 'Sold out' : 'Add to cart') +
    '</button></div></div></article>';
}

function nimg(n) {
  var imagePath = n.img;

  if (imagePath.indexOf("http") !== 0 && imagePath.charAt(0) !== "/") {
    imagePath = "/deepak-prakash-foundation/" + imagePath;
  }

  return '<div class="nim' + (n.kind === "cover" ? " bk" : "") + '">' +
    '<img src="' + imagePath + '" alt="' + n.t + '" ' +
    'style="width:100%;height:100%;object-fit:cover;display:block;">' +
    '</div>';
}

function ncard(n, i) {
  return '<div class="nc" onclick="story(' + i + ')">' +
    nimg(n) +
    '<div class="nb">' +
    '<span class="tag">' + n.tag + '</span>' +
    '<small>' + n.date + '</small>' +
    '<h3>' + n.t + '</h3>' +
    '<p>' + n.ex + '</p>' +
    '<span class="lk">Read more →</span>' +
    '</div></div>';
}

function route() {
  var h = (location.hash || "#home").slice(1);

  if (["home", "about", "news", "gallery", "books", "contact"].indexOf(h) < 0) {
    h = "home";
  }

  $$(".pg").forEach(function (e) {
    e.classList.toggle("on", e.id === "p-" + h);
  });

  $$(".nav a").forEach(function (a) {
    a.classList.toggle("on", a.getAttribute("href") === "#" + h);
  });

  if ($("#nav")) $("#nav").classList.remove("open");

  if (h === "books") drawBooks();

  window.scrollTo(0, 0);
  scr();
}

function scr() {
  if ($("#hd")) {
    $("#hd").classList.toggle("sc", window.scrollY > 40);
  }
}

function drawBooks() {
  var grid = $("#bg");
  if (!grid) return;

  if (typeof B === "undefined" || !Array.isArray(B)) {
    grid.innerHTML = "<p>Book information could not be loaded. Please check js/data.js.</p>";
    return;
  }

  var q = $("#q") ? $("#q").value.toLowerCase() : "";
  var s = $("#fs") ? $("#fs").value : "";

  var r = B.filter(function (b) {
    return (!f.c || b.c === f.c) &&
      (!f.l || b.l === f.l) &&
      (b.t + " " + b.a + " " + (b.en || "")).toLowerCase().indexOf(q) > -1;
  });

  r.sort(function (x, y) {
    return s === "pa" ? x.d - y.d :
      s === "pd" ? y.d - x.d :
      y.pop - x.pop;
  });

  grid.innerHTML = r.map(card).join("");

  if ($("#none")) {
    $("#none").style.display = r.length ? "none" : "block";
  }

  if ($("#bc")) {
    $("#bc").textContent = r.length + " of " + B.length + " books";
  }

  var h = '<div class="blk"><h4>Category</h4>' +
    '<button class="' + (f.c ? "" : "on") + '" onclick="setf(\'c\',-1)">All books</button>' +
    CATS.map(function (c, i) {
      var n = B.filter(function (b) {
        return b.c === c;
      }).length;

      return '<button class="' + (f.c === c ? "on" : "") +
        '" onclick="setf(\'c\',' + i + ')"><span>' +
        c.replace(/&/g, "&amp;") + '</span><span>' + n +
        '</span></button>';
    }).join("") +
    '</div>';

  var L = ["Nepali", "English"];

  h += '<div class="blk"><h4>Language</h4>' +
    '<button class="' + (f.l ? "" : "on") +
    '" onclick="setf(\'l\',-1)">All languages</button>' +
    L.map(function (l, i) {
      return '<button class="' + (f.l === l ? "on" : "") +
        '" onclick="setf(\'l\',' + i + ')">' + l + '</button>';
    }).join("") +
    '</div>';

  if ($("#bs")) $("#bs").innerHTML = h;
}

function setf(k, i) {
  f[k] = i < 0 ? "" : (k === "c" ? CATS[i] : ["Nepali", "English"][i]);
  drawBooks();
}

function draw() {
  var n = 0;

  for (var k in cart) {
    n += cart[k];
  }

  if ($("#cn")) {
    $("#cn").textContent = n + (n === 1 ? " item" : " items");
  }

  drawBooks();
  cartUI();
}

function add(id) {
  var b = gb(id);
  if (!b) return;

  var q = (cart[id] || 0) + 1;

  if (q > b.s) {
    toast("Only " + b.s + " in stock.");
    return;
  }

  cart[id] = q;
  toast("Added to cart");
  draw();
}

function chg(id, d) {
  var b = gb(id);
  if (!b) return;

  var q = (cart[id] || 0) + d;

  if (q > b.s) {
    toast("Only " + b.s + " in stock.");
    return;
  }

  if (q < 1) {
    delete cart[id];
  } else {
    cart[id] = q;
  }

  draw();
}

function oc() {
  if ($("#dr")) $("#dr").classList.toggle("on");
}

function cartUI() {
  if (!$("#cb") || !$("#ct")) return;

  var h = "";
  var sub = 0;
  var k;

  for (k in cart) {
    var b = gb(+k);
    if (!b) continue;

    sub += b.d * cart[k];

    h += '<div class="ci"><div><b>' + b.t + '</b><br>' +
      npr(b.d) + '</div><div class="q">' +
      '<button onclick="chg(' + b.id + ',-1)">−</button> ' +
      cart[k] +
      ' <button onclick="chg(' + b.id + ',1)">+</button>' +
      '</div></div>';
  }

  $("#cb").innerHTML = h || '<p class="note">Your cart is empty.</p>';

  var dis = Math.round(sub * off / 100);
  var ship = sub > 0 && sub < 3000 ? 150 : 0;
  var tot = sub - dis + ship;

  $("#ct").innerHTML = sub
    ? '<div class="l"><span>Subtotal</span><span>' + npr(sub) + '</span></div>' +
      (dis ? '<div class="l"><span>Discount (' + off + '%)</span><span>−' + npr(dis) + '</span></div>' : '') +
      '<div class="l"><span>Shipping</span><span>' + (ship ? npr(ship) : 'Free') + '</span></div>' +
      '<div class="l"><b>Total</b><b>' + npr(tot) + '</b></div>' +
      '<input id="cc" placeholder="Discount code (try READ10)">' +
      '<button class="btn o" style="width:100%;padding:9px" onclick="coupon()">Apply code</button>' +
      '<input id="nm" placeholder="Full name">' +
      '<input id="ph" placeholder="Mobile (98XXXXXXXX)" inputmode="numeric">' +
      '<input id="ad" placeholder="District, municipality, address">' +
      '<select id="pm"><option>Cash on Delivery</option><option>eSewa</option><option>Khalti</option><option>Fonepay</option><option>Bank transfer</option></select>' +
      '<button class="btn" style="width:100%;margin-top:6px" onclick="order()">Place order (demo)</button>' +
      '<p class="note">Demo only: no payment is taken. Live eSewa, Khalti and Fonepay need their official APIs with server-side verification.</p>'
    : "";
}

function coupon() {
  if ($("#cc") && $("#cc").value.trim().toUpperCase() === "READ10") {
    off = 10;
    toast("10% discount applied");
  } else {
    off = 0;
    toast("Invalid code");
  }

  cartUI();
}

function order() {
  var n = $("#nm").value.trim();
  var p = $("#ph").value.trim();
  var a = $("#ad").value.trim();

  if (!n || !a) {
    toast("Please enter your name and address.");
    return;
  }

  if (!/^9[78]\d{8}$/.test(p)) {
    toast("Enter a valid Nepal mobile number.");
    return;
  }

  var k;
  var sub = 0;
  var id = "ORD-" + Date.now();

  for (k in cart) {
    if (cart[k] > gb(+k).s) {
      toast("Not enough stock for " + gb(+k).t);
      return;
    }
  }

  for (k in cart) {
    var b = gb(+k);
    sub += b.d * cart[k];
    b.s -= cart[k];
  }

  cart = {};
  off = 0;
  oc();
  draw();
  toast("Order " + id + " confirmed. Stock updated.");
}

function show(id) {
  var b = gb(id);
  if (!b || !$("#md")) return;

  var m = $("#md");
  var o = b.s < 1;

  var st = o
    ? '<span class="out">Out of stock</span>'
    : (b.s <= b.m
      ? '<span class="lo">Only ' + b.s + ' left</span>'
      : '<span class="ok">In stock</span>');

  var rel = B.filter(function (x) {
    return x.id !== id;
  }).slice(0, 3).map(function (x) {
    return '<div onclick="show(' + x.id + ')"><b>' + x.t +
      '</b><br>' + npr(x.d) + '</div>';
  }).join("");

  m.innerHTML =
    '<div class="mb"><button class="x" onclick="hide()" aria-label="Close">✕</button>' +
    '<div class="mg"><div class="cvw"><div class="cv" style="background-image:var(' + b.img + ')"></div></div>' +
    '<div class="mi"><div class="ct">' + b.c.replace(/&/g, "&amp;") + '</div>' +
    '<h2>' + b.t + '</h2>' +
    (b.en ? '<div class="en">' + b.en + '</div>' : '') +
    '<div class="au" style="margin-top:6px">' + b.a + '</div>' +
    '<div class="big2 pr">' + npr(b.d) + (b.p > b.d ? '<s>' + npr(b.p) + '</s>' : '') + '</div>' +
    '<p class="note">' + st + ' · Language: ' + b.l + '</p>' +
    '<p style="color:var(--mut)">' + (b.desc || 'A publication of the foundation, available with delivery across Nepal.') + '</p>' +
    '<div class="bt"><button class="btn" ' + (o ? 'disabled' : '') + ' onclick="add(' + b.id + ')">Add to cart</button>' +
    '<button class="btn o" ' + (o ? 'disabled' : '') +
    ' onclick="add(' + b.id + ');hide();if(!$(\'#dr\').classList.contains(\'on\'))oc()">Buy now</button></div></div></div>' +
    '<h3 style="margin-top:24px;font-size:18px">You may also like</h3><div class="rel">' + rel + '</div></div>';

  m.classList.add("on");
}

function story(i) {
  var n = NEWS[i];
  if (!n || !$("#md")) return;

  var m = $("#md");

  m.innerHTML =
    '<div class="mb sty"><button class="x" onclick="hide()" aria-label="Close">✕</button>' +
    nimg(n) +
    '<span class="tag">' + n.tag + '</span>' +
    '<small class="note">' + n.date + '</small>' +
    '<h2>' + n.t + '</h2>' +
    n.body.map(function (p) {
      return '<p>' + p + '</p>';
    }).join("") +
    (n.book
      ? '<button class="btn" onclick="hide();location.hash=\'books\';show(' + n.book + ')">View the book in our store</button>'
      : '') +
    '</div>';

  m.classList.add("on");
}

function lbx(i) {
  var g = GAL[i];
  if (!g || !$("#md")) return;

  var m = $("#md");

  m.innerHTML =
    '<div class="mb lbx"><button class="x" onclick="hide()" aria-label="Close">✕</button>' +
    '<div class="big" style="background-image:var(' + g.img + ')"></div>' +
    '<p>' + g.cap + '</p></div>';

  m.classList.add("on");
}

function hide() {
  var m = $("#md");
  if (!m) return;

  m.classList.remove("on");
  m.innerHTML = "";
}

function sendMsg() {
  if (
    !$("#cn1").value.trim() ||
    !/\S+@\S+\.\S+/.test($("#ce").value) ||
    !$("#cm").value.trim()
  ) {
    toast("Please fill in your name, a valid email and a message.");
    return;
  }

  toast("Thank you. Your message was noted (demo).");
  $("#cn1").value = "";
  $("#ce").value = "";
  $("#cm").value = "";
}

function startWebsite() {
  if (typeof B === "undefined" || !Array.isArray(B)) {
    console.error("Book data is missing. Check that js/data.js loads before js/app.js.");
    if ($("#bg")) {
      $("#bg").innerHTML = "<p>Books could not load. Please check the data.js file.</p>";
    }
    return;
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") hide();
  });

  window.addEventListener("scroll", scr, { passive: true });

  if ($("#q")) $("#q").oninput = drawBooks;
  if ($("#fs")) $("#fs").onchange = drawBooks;

  if ($("#hn")) {
    $("#hn").innerHTML = NEWS.map(ncard).join("");
  }

  if ($("#nl")) {
    $("#nl").innerHTML = NEWS.map(ncard).join("");
  }

  if ($("#gl")) {
    $("#gl").innerHTML = GAL.map(function (g, i) {
      return '<div class="gt' + (g.cover ? ' cv' : '') +
        '" style="background-image:var(' + g.img + ')" onclick="lbx(' + i + ')">' +
        '<span>' + g.cap + '</span></div>';
    }).join("");
  }

  window.addEventListener("hashchange", route);

  syncIcon();
  draw();
  route();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", startWebsite);
} else {
  startWebsite();
}

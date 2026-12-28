(function () {
  var css = document.createElement("style");
  css.textContent =
    "body{animation:npIn .2s}@keyframes npIn{from{opacity:0}}button,a{-webkit-tap-highlight-color:transparent}button:active,a:active{transform:scale(.98)}:focus-visible{outline:2px solid #D4AF37;outline-offset:2px}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}";
  document.head.appendChild(css);
})();

// Time-based greeting and the name entered at registration
(function () {
  function read() {
    try {
      return localStorage.getItem("nexpayName") || "";
    } catch (e) {
      return "";
    }
  }
  var input = document.getElementById("nameInput");
  if (input) {
    input.addEventListener("input", function () {
      try {
        localStorage.setItem("nexpayName", input.value.trim());
      } catch (e) {}
    });
  }
  if (!/HomeDashboard/.test(location.pathname)) return;
  var greet = Array.prototype.find.call(
    document.querySelectorAll("span"),
    function (el) {
      return /^Good (morning|afternoon|evening|night),/.test(el.textContent);
    },
  );
  function update() {
    var h = new Date().getHours();
    var part =
      h >= 5 && h < 12
        ? "morning"
        : h >= 12 && h < 17
          ? "afternoon"
          : h >= 17 && h < 21
            ? "evening"
            : "night";
    var name = read() || "Arjun Mehta";
    if (greet) greet.textContent = "Good " + part + ", " + name;
    // header photo label and profile popup
    document.querySelectorAll('img[alt="Arjun Mehta"]').forEach(function (img) {
      img.alt = name;
    });
    document.querySelectorAll("p").forEach(function (p) {
      if (p.textContent === "Arjun Mehta") p.textContent = name;
    });
  }
  update();
  setInterval(update, 60000);
  window.addEventListener("pageshow", update);
  document.addEventListener("click", function () {
    setTimeout(update, 0);
  });
})();

// Get Started and Login improvements
(function () {
  var path = location.pathname;
  function get() {
    try {
      return localStorage.getItem("nexpayMode");
    } catch (e) {
      return null;
    }
  }
  function set(v) {
    try {
      localStorage.setItem("nexpayMode", v);
    } catch (e) {}
  }
  var isLogin = get() === "login";

  // 1. Separate journeys for "Get Started" and "Log In"
  if (/Welcome/.test(path)) {
    document.querySelectorAll('a[href*="LoginCard"]').forEach(function (a) {
      a.addEventListener("click", function () {
        set(a.textContent.indexOf("Log In") > -1 ? "login" : "signup");
      });
    });
  }

  // 2. Returning users: no step counter, and OTP leads straight to Home
  if (isLogin && /LoginCard|OtpVerification/.test(path)) {
    var bar = document.querySelector('[aria-label^="Registration progress"]');
    if (bar) bar.style.display = "none";
    document.querySelectorAll("span").forEach(function (s) {
      if (/^Step \d of 3$/.test(s.textContent.trim())) s.textContent = "Log in";
    });
    var next = document.getElementById("nextProfileLink");
    if (next)
      next.addEventListener("click", function (e) {
        e.preventDefault();
        location.href = "../home-dashboard/HomeDashboard.html";
      });
  }

  // 3. Mobile number: digit counter, auto focus, Enter to send
  var phone = document.getElementById("phoneInput");
  if (phone) {
    var count = document.createElement("p");
    count.setAttribute("aria-live", "polite");
    count.style.cssText =
      "font-size:12px;opacity:.7;text-align:right;margin-top:6px";
    phone.parentElement.insertAdjacentElement("afterend", count);
    var show = function () {
      count.textContent = phone.value.replace(/\D/g, "").length + "/10 digits";
    };
    phone.addEventListener("input", show);
    phone.addEventListener("keydown", function (e) {
      if (e.key === "Enter") document.getElementById("sendOtpBtn").click();
    });
    show();
    phone.focus();
  }

  // 4. Terms and Privacy Policy popup
  if (/Welcome|LoginCard/.test(path)) {
    var line = Array.prototype.find.call(
      document.querySelectorAll("p"),
      function (p) {
        return /Terms & Privacy Policy/.test(p.textContent);
      },
    );
    if (!line) return;
    var box = document.createElement("dialog");
    box.style.cssText =
      "max-width:320px;padding:20px;border-radius:16px;border:1px solid #D4AF37;background:#15181D;color:#fff";
    box.innerHTML =
      '<h3></h3><p style="margin:12px 0">This is a demo app. No real payments are made. Your name stays in this browser.</p><form method="dialog"><button style="color:#D4AF37;padding:8px 0">Close</button></form>';
    document.body.appendChild(box);
    line.innerHTML =
      'By continuing, you agree to our <button type="button" style="text-decoration:underline">Terms</button> &amp; <button type="button" style="text-decoration:underline">Privacy Policy</button>.';
    line.querySelectorAll("button").forEach(function (b) {
      b.addEventListener("click", function () {
        box.querySelector("h3").textContent = b.textContent;
        box.showModal();
      });
    });
  }
})();

// 5. Stop the floating cards from blocking taps on short screens
(function () {
  var stage = document.querySelector(".card-stage");
  if (stage) stage.style.pointerEvents = "none";
})();

// Log out button in the profile popup
(function () {
  var profile = document.getElementById("profileBtn");
  if (!profile) return;
  profile.addEventListener("click", function () {
    setTimeout(function () {
      var photo = document.querySelector('img.w-12.h-12[src*="image_1"]');
      if (!photo || document.getElementById("logoutBtn")) return;
      var btn = document.createElement("button");
      btn.id = "logoutBtn";
      btn.type = "button";
      btn.textContent = "Log out";
      btn.style.cssText =
        "width:100%;margin-top:16px;padding:12px;border-radius:999px;border:1px solid #F05B64;color:#F05B64;font-weight:600";
      btn.addEventListener("click", function () {
        try {
          localStorage.setItem("nexpayMode", "login");
        } catch (e) {}
        location.replace("../login-card/LoginCard.html");
      });
      photo.parentElement.insertAdjacentElement("afterend", btn);
    }, 50);
  });
})();

// UPI PIN for Scan & Pay and Send Money, and every payment saved to History
(function () {
  var path = location.pathname,
    q = new URLSearchParams(location.search);
  function el(id) {
    return document.getElementById(id);
  }
  function text(id) {
    var e = el(id);
    return e ? e.textContent.trim() : "";
  }

  // 1. Send these payment buttons to the UPI PIN screen
  document.addEventListener(
    "click",
    function (e) {
      var scan = e.target.closest("#confirmQrPayBtn"),
        send = e.target.closest("#proceedPayBtn");
      if (!scan && !send) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      var amount = Number(el(scan ? "sheetAmount" : "amountInput").value);
      if (!(amount > 0)) return alert("Enter an amount above ₹0");
      location.href =
        "../upi-pin/UpiPinAuth.html?" +
        new URLSearchParams({
          name: text(scan ? "sheetMerchant" : "selectedName"),
          upi: text(scan ? "sheetUpi" : "selectedUpi"),
          amount: amount,
          from: scan ? "scan" : "send",
        });
    },
    true,
  );

  // Cancel on the PIN screen goes back to where the payment started
  if (/UpiPinAuth/.test(path) && q.get("from") && el("cancelPinBtn")) {
    el("cancelPinBtn").addEventListener("click", function (e) {
      e.preventDefault();
      history.back();
    });
  }

  var list = [];
  try {
    list = JSON.parse(localStorage.getItem("nexpayTx")) || [];
  } catch (e) {}

  // 2. Save each successful payment once (a refresh does not save it again)
  if (
    /PaymentSuccess/.test(path) &&
    q.get("amount") &&
    !(history.state && history.state.saved)
  ) {
    list.push({
      name: q.get("name") || "Priya Sharma",
      upi: q.get("upi") || "",
      amount: Number(q.get("amount")),
      time: Date.now(),
      utr: String(Date.now()).slice(-12),
    });
    try {
      localStorage.setItem("nexpayTx", JSON.stringify(list));
      history.replaceState({ saved: true }, "");
    } catch (e) {}
  }

  // 3. Show saved payments in History, with search, filters and details
  if (!/TransactionHistory/.test(path)) return;
  var sample = document.querySelector('li.tx-row[data-type="sent"]');
  if (!sample) return;
  var ul = sample.parentElement;
  Array.from(ul.children).forEach(function (c) {
    if (c.tagName !== "LI") c.remove();
  });
  list.forEach(function (p) {
    var row = sample.cloneNode(true),
      d = new Date(p.time);
    var money =
      "-₹" + p.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 });
    var when = d.toLocaleString("en-IN", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
    Object.assign(row.dataset, {
      title: p.name,
      upi: p.upi,
      amt: money,
      utr: p.utr,
      status: "Completed",
      date: d.toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      }),
    });
    var spans = row.querySelectorAll("span");
    spans[0].textContent = "send";
    spans[1].textContent = p.name;
    spans[2].textContent = when;
    spans[spans.length - 1].textContent = money;
    ul.prepend(row);
  });
  // run the page's own script again so it includes the new rows
  document.querySelectorAll("script:not([src])").forEach(function (s) {
    if (s.textContent.indexOf("txSearch") < 0) return;
    var copy = document.createElement("script");
    copy.textContent = s.textContent;
    document.body.appendChild(copy);
  });
})();

// Live balance and NexPay Shield scam warning
(function () {
  var path = location.pathname,
    q = new URLSearchParams(location.search);
  var list = [];
  try {
    list = JSON.parse(localStorage.getItem("nexpayTx")) || [];
  } catch (e) {}
  function rupees(n) {
    return (
      "₹" +
      n.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })
    );
  }
  function isHdfc(bank) {
    return !bank || bank.indexOf("HDFC") > -1;
  }
  function balance(hdfc) {
    return list.reduce(
      function (left, p) {
        return isHdfc(p.bank) === hdfc ? left - p.amount : left;
      },
      hdfc ? 148920.5 : 42310,
    );
  }

  // remember which account paid
  if (
    /PaymentSuccess/.test(path) &&
    list.length &&
    !list[list.length - 1].bank
  ) {
    list[list.length - 1].bank = q.get("bank") || "HDFC";
    try {
      localStorage.setItem("nexpayTx", JSON.stringify(list));
    } catch (e) {}
  }

  // show the current balances
  document.querySelectorAll("span").forEach(function (s) {
    if (s.textContent === "Balance: ₹1,48,920.50")
      s.textContent = "Balance: " + rupees(balance(true));
    if (s.textContent === "Balance: ₹42,310.00")
      s.textContent = "Balance: " + rupees(balance(false));
  });
  var main = document.querySelector("main");
  if (/HomeDashboard/.test(path) && main) {
    var card = document.createElement("div");
    card.style.cssText =
      "padding:16px;border-radius:12px;border:1px solid #D4AF37;background:#15181D";
    card.innerHTML =
      '<small>HDFC Bank balance</small><div style="font-size:28px;font-weight:700">' +
      rupees(balance(true)) +
      "</div>";
    main.prepend(card);
  }

  // demo button: scan a scam QR
  var scan = document.getElementById("simulateScanBtn");
  if (scan) {
    var scam = document.createElement("button");
    scam.type = "button";
    scam.textContent = "Simulate a scam QR";
    scam.style.cssText =
      "width:100%;margin-top:8px;padding:12px;border-radius:999px;border:1px solid #F05B64;color:#F05B64";
    scam.addEventListener("click", function () {
      location.href =
        "../upi-pin/UpiPinAuth.html?" +
        new URLSearchParams({
          name: "KYC Refund Desk",
          upi: "refund-helpdesk@demo",
          amount: 9999,
          from: "scan",
        });
    });
    scan.insertAdjacentElement("afterend", scam);
  }

  // stop risky or unaffordable payments before the PIN
  if (/UpiPinAuth/.test(path)) {
    var risky = q.get("upi") === "refund-helpdesk@demo";
    var short =
      Number(q.get("amount") || 2500) > balance(isHdfc(q.get("bank")));
    if (!risky && !short) return;
    var box = document.createElement("dialog");
    box.style.cssText =
      "max-width:320px;padding:24px;border-radius:16px;border:2px solid #F05B64;background:#15181D;color:#fff;text-align:center";
    box.innerHTML = risky
      ? '<h2 style="color:#F05B64">NexPay Shield: high risk</h2><p style="margin:12px 0">This payee is flagged in our demo list for fake KYC refunds. No money has left your account.</p>'
      : '<h2 style="color:#F05B64">Not enough balance</h2><p style="margin:12px 0">Choose a lower amount or another account.</p>';
    var btn = document.createElement("button");
    btn.textContent = risky ? "Block payment" : "Go back";
    btn.style.cssText =
      "width:100%;padding:12px;border-radius:999px;background:#D4AF37;color:#000;font-weight:600";
    btn.addEventListener("click", function () {
      if (risky) location.replace("../nexpay-shield/NexPayShield.html");
      else history.back();
    });
    box.addEventListener("cancel", function (e) {
      e.preventDefault();
    });
    box.appendChild(btn);
    document.body.appendChild(box);
    box.showModal();
  }
})();

// New users set a demo UPI PIN, and every payment must match it
(function () {
  var path = location.pathname;
  function saved() {
    try {
      return localStorage.getItem("nexpayPin");
    } catch (e) {
      return null;
    }
  }

  // a new registration starts with no PIN
  if (/ProfileSetup/.test(path)) {
    try {
      localStorage.removeItem("nexpayPin");
    } catch (e) {}
  }

  // ask for a PIN on the home screen (or PIN screen) if none is set
  if (/HomeDashboard|UpiPinAuth/.test(path) && !saved()) {
    var box = document.createElement("dialog");
    box.id = "setPinBox";
    box.style.cssText =
      "width:300px;padding:24px;border-radius:16px;border:1px solid #D4AF37;background:#15181D;color:#fff";
    var field =
      'type="password" inputmode="numeric" maxlength="6" autocomplete="off" style="width:100%;margin-top:10px;padding:12px;border-radius:10px;background:#0B0D10;color:#fff;border:1px solid #343A46"';
    box.innerHTML =
      "<h2>Set your UPI PIN</h2><p>Use 4 or 6 digits. This is a demo, so do not use your real PIN.</p>" +
      '<input id="pinNew" placeholder="New PIN" aria-label="New PIN" ' +
      field +
      ">" +
      '<input id="pinAgain" placeholder="Confirm PIN" aria-label="Confirm PIN" ' +
      field +
      ">" +
      '<p id="pinMsg" role="alert" style="color:#F05B64;min-height:20px;margin-top:8px"></p>' +
      '<button id="pinSave" type="button" style="width:100%;padding:12px;border-radius:999px;background:#D4AF37;color:#000;font-weight:600">Save PIN</button>';
    box.addEventListener("cancel", function (e) {
      e.preventDefault();
    });
    document.body.appendChild(box);
    box.showModal();
    box.querySelector("#pinSave").addEventListener("click", function () {
      var a = box.querySelector("#pinNew").value,
        b = box.querySelector("#pinAgain").value,
        msg = box.querySelector("#pinMsg");
      if (!/^(\d{4}|\d{6})$/.test(a)) {
        msg.textContent = "Enter 4 or 6 digits.";
        return;
      }
      if (a !== b) {
        msg.textContent = "The PINs do not match.";
        return;
      }
      try {
        localStorage.setItem("nexpayPin", a);
      } catch (e) {
        msg.textContent = "This browser could not save the PIN.";
        return;
      }
      box.close();
      box.remove();
    });
  }

  // check the PIN when the tick is tapped
  if (!/UpiPinAuth/.test(path)) return;
  var typed = "",
    tries = 0;
  var note = document.createElement("p");
  note.id = "pinError";
  note.setAttribute("role", "alert");
  note.style.cssText = "color:#F05B64;text-align:center;min-height:20px";
  var dots = document.getElementById("pinDisplay");
  if (dots) dots.insertAdjacentElement("afterend", note);
  document.addEventListener(
    "click",
    function (e) {
      var key = e.target.closest(".num-key");
      if (key && typed.length < 6) {
        typed += key.getAttribute("data-num");
        note.textContent = "";
      }
      if (e.target.closest("#backspaceKey")) typed = typed.slice(0, -1);
      if (!e.target.closest("#submitPinKey") || typed === saved()) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      tries++;
      for (var i = 0; i < 6; i++)
        document.getElementById("backspaceKey").click();
      if (tries >= 3) {
        alert("3 wrong attempts. Payment cancelled.");
        location.replace("../home-dashboard/HomeDashboard.html");
        return;
      }
      note.textContent = "Wrong PIN. " + (3 - tries) + " attempt(s) left.";
    },
    true,
  );
})();

// The photo uploaded at registration appears on the home dashboard
(function () {
  var path = location.pathname,
    KEY = "nexpayPhoto";
  var input = document.getElementById("avatarFileInput");

  if (/ProfileSetup/.test(path) && input) {
    try {
      localStorage.removeItem(KEY);
    } catch (e) {} // new registration, no old photo
    input.addEventListener(
      "change",
      function () {
        var file = input.files[0];
        if (!file || !/^image\//.test(file.type)) return;
        var img = new Image(),
          url = URL.createObjectURL(file);
        img.onload = function () {
          // crop to a small square so it fits in browser storage
          var c = document.createElement("canvas"),
            side = Math.min(img.width, img.height);
          c.width = c.height = 256;
          c.getContext("2d").drawImage(
            img,
            (img.width - side) / 2,
            (img.height - side) / 2,
            side,
            side,
            0,
            0,
            256,
            256,
          );
          try {
            localStorage.setItem(KEY, c.toDataURL("image/jpeg", 0.85));
          } catch (e) {}
          URL.revokeObjectURL(url);
        };
        img.src = url;
      },
      true,
    );
    var remove = document.getElementById("removeAvatarBtn");
    if (remove)
      remove.addEventListener("click", function () {
        try {
          localStorage.removeItem(KEY);
        } catch (e) {}
      });
  }

  if (!/HomeDashboard|TransactionHistory/.test(path)) return;
  // plain empty avatar, used when no photo was uploaded
  var BLANK =
    "data:image/svg+xml," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#1C2027"/><circle cx="20" cy="15" r="7" fill="#6B7080"/><path d="M7 37c0-17 26-17 26 0z" fill="#6B7080"/></svg>',
    );
  function show() {
    var photo;
    try {
      photo = localStorage.getItem(KEY);
    } catch (e) {}
    document
      .querySelectorAll(
        '#profileBtn img, img.w-12.h-12[src*="image_1"], img.w-10.h-10[src*="image_1"]',
      )
      .forEach(function (i) {
        i.src = photo || BLANK;
      });
  }
  show();
  window.addEventListener("pageshow", show);
  var btn = document.getElementById("profileBtn");
  if (btn)
    btn.addEventListener("click", function () {
      setTimeout(show, 100);
    });
})();

// OTP digits stay visible for 0.7 seconds, then turn into dots
(function () {
  var boxes = Array.from(document.querySelectorAll(".otp-box"));
  if (!boxes.length) return;
  var shown = new WeakMap(),
    timers = new WeakMap();
  function mask() {
    boxes.forEach(function (box) {
      if (box.value === (shown.get(box) || "")) return; // this box has not changed
      shown.set(box, box.value);
      clearTimeout(timers.get(box));
      box.type = "text";
      if (box.value)
        timers.set(
          box,
          setTimeout(function () {
            box.type = "password";
          }, 500),
        );
    });
  }
  // covers typing, deleting, pasting and resending the code
  ["input", "keyup", "paste", "click"].forEach(function (name) {
    document.addEventListener(name, function () {
      setTimeout(mask, 0);
    });
  });
})();

// Bank Transfer opens its own screen
(function () {
  document.addEventListener(
    "click",
    function (e) {
      if (!e.target.closest("#bankTransferBtn")) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      location.href = "../bank-transfer/BankTransfer.html";
    },
    true,
  );
})();

// Receipt shows the real payment time and reference, and really copies
(function () {
  if (!/PaymentSuccess/.test(location.pathname)) return;
  var last;
  try {
    last = (JSON.parse(localStorage.getItem("nexpayTx")) || []).pop();
  } catch (e) {}
  document.querySelectorAll("span").forEach(function (s) {
    var t = s.textContent.trim();
    if (last && t === "13 Dec 2026, 06:32 AM")
      s.textContent = new Date(last.time).toLocaleString("en-IN", {
        dateStyle: "medium",
        timeStyle: "short",
      });
    if (last && t === "434902184715") s.textContent = last.utr;
    if (t === "Cashback Earned") s.parentElement.style.display = "none";
  });
  var share = document.getElementById("shareBtn");
  if (share && last)
    share.addEventListener("click", function () {
      var text =
        "NexPay prototype receipt (simulated)\nPaid ₹" +
        last.amount +
        " to " +
        last.name +
        "\nRef " +
        last.utr;
      if (navigator.share)
        navigator.share({ text: text }).catch(function () {});
      else if (navigator.clipboard)
        navigator.clipboard.writeText(text).catch(function () {});
    });
})();

// Payee picture on the Scan & Pay payment sheet
(function () {
  var name = document.getElementById("sheetMerchant");
  if (!name) return;
  var pic = document.createElement("img");
  pic.id = "payeePic";
  pic.width = pic.height = 96;
  pic.style.cssText =
    "display:block;width:96px;height:96px;margin:0 auto 12px;border-radius:50%;object-fit:cover;border:2px solid #D4AF37";
  name.parentElement.insertAdjacentElement("beforebegin", pic);
  function show() {
    var payee = name.textContent.trim();
    var letters = payee
      .split(/\s+/)
      .slice(0, 2)
      .map(function (w) {
        return w[0] || "";
      })
      .join("")
      .toUpperCase()
      .replace(/[<&]/g, "");
    var drawn =
      "data:image/svg+xml," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="72" height="72"><rect width="72" height="72" fill="#1C2027"/><text x="36" y="45" font-family="sans-serif" font-size="26" fill="#D4AF37" text-anchor="middle">' +
          letters +
          "</text></svg>",
      );
    pic.alt = payee;
    // use your own picture if there is one, otherwise show the initials
    pic.onerror = function () {
      pic.onerror = null;
      pic.src = drawn;
    };
    pic.src =
      "images/" + payee.toLowerCase().replace(/[^a-z0-9]+/g, "-") + ".jpg";
  }
  show();
  new MutationObserver(show).observe(name, {
    childList: true,
    characterData: true,
    subtree: true,
  });
})();

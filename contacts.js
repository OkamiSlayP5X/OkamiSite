function openContactsPage() {
  let page = document.getElementById("contactsFullPage");
  if (!page) {
    page = document.createElement("section");
    page.id = "contactsFullPage";
    page.className = "page-sheet";
    (document.querySelector("main.container") || document.body).appendChild(page);
  }
  document.querySelectorAll(".sketchbook-spread, #teamsFullPage, #tierFullPage, #gachaFullPage, #calendarFullPage, #draftsFullPage")
    .forEach(function(el) { el.style.display = "none"; });

  page.style.display = "block";
  page.style.cssText += "background-color:#fbf5e8;border:3px solid #231f20;border-radius:16px;padding:24px 26px 32px;box-shadow:0 14px 30px rgba(0,0,0,0.5);position:relative;";

  const links = [
    { title: "YouTube — Радио Персоны", desc: "Пересказы сюжета, история Аран и гайды по Persona 5X", url: "https://youtube.com", btn: "Перейти на канал ▶", color: "#d92b3a", doodle: "doodles/d (3).png" },
    { title: "Telegram-канал", desc: "Свежие новости, промокоды, сливы баннеров и анонсы стримов", url: "https://t.me", btn: "Открыть Telegram ✈", color: "#2b7a9b", doodle: "doodles/d (5).png" },
    { title: "Discord-сервер", desc: "Помощь со сборками, обсуждение 5-й главы и поиск друзей", url: "https://discord.com", btn: "Вступить в Discord 💬", color: "#5865F2", doodle: "doodles/d (1).png" },
    { title: "DonationAlerts", desc: "Поддержать развитие альбома и выход новых видеороликов", url: "https://donationalerts.com", btn: "Поддержать на DA ❤", color: "#e67e22", doodle: "doodles/d (10).png" },
    { title: "DonatePay", desc: "Альтернативный способ поддержать автора скетчбука", url: "https://donatepay.ru", btn: "Поддержать на DP ★", color: "#2e8b57", doodle: "doodles/d (2).png" }
  ];
  const cardsHtml = links.map(function(item) {
    return '<div style="background:#fffdf8;border:2.5px solid #231f20;border-radius:12px;padding:16px 18px;box-shadow:4px 4px 0 ' + item.color + ';position:relative;display:flex;flex-direction:column;justify-content:space-between;gap:12px">' +
      '<img src="' + item.doodle + '" class="doodle-sketch" style="width:48px;position:absolute;top:10px;right:12px" onerror="this.remove()">' +
      '<div><h3 style="font-size:25px;color:#231f20;margin:0 52px 6px 0">' + item.title + '</h3><p style="font-size:15px;color:#4a403a;margin:0;line-height:1.35">' + item.desc + '</p></div>' +
      '<div><a href="' + item.url + '" target="_blank" rel="noopener" style="display:inline-block;background:' + item.color + ';color:#fff;text-decoration:none;border:2px solid #231f20;border-radius:8px;padding:7px 16px;font-size:16px;box-shadow:3px 3px 0 #231f20">' + item.btn + '</a></div>' +
    '</div>';
  }).join("");

  page.innerHTML =
    '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px;margin-bottom:18px;border-bottom:2.5px dashed #231f20;padding-bottom:14px">' +
      '<div style="display:flex;align-items:center;gap:14px">' +
        '<img src="aran/10.png" style="width:62px;height:62px;object-fit:contain" onerror="this.remove()">' +
        '<div><span style="background:#d92b3a;color:#fff;padding:2px 10px;border-radius:6px;font-size:13px">СВЯЗЬ С АВТОРОМ</span><h2 style="font-size:38px;color:#231f20;margin:2px 0 0">Контакты и поддержка проекта</h2></div>' +
      '</div>' +
      '<img src="doodles/n (1).jfif" class="doodle-sketch" style="width:86px" onerror="this.remove()">' +
    '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px">' + cardsHtml + '</div>';
}

window.addEventListener("DOMContentLoaded", function() {
  const topLinks = document.querySelector(".top-links");
  if (!topLinks) return;
  Array.from(topLinks.querySelectorAll("button, a")).forEach(function(el) {
    const txt = (el.textContent || "").toLowerCase();
    if (txt.indexOf("контакт") !== -1 || txt.indexOf("донат") !== -1) {
      el.onclick = function(e) { e.preventDefault(); openContactsPage(); };
    }
    if (txt.indexOf("youtube") !== -1) {
      el.href = "https://youtube.com";
      el.target = "_blank";
    }
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
/* mobile menu (same behaviour as app.js / orb.js / playground.js) */
const burger = document.getElementById("burger");
const mmenu = document.getElementById("mmenu");
const mclose = document.getElementById("mclose");
if (burger && mmenu) burger.onclick = () => mmenu.classList.add("open");
if (mclose && mmenu) mclose.onclick = () => mmenu.classList.remove("open");
if (mmenu) mmenu.querySelectorAll("a.big").forEach((a) => { a.onclick = () => mmenu.classList.remove("open"); });

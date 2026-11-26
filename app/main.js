// StatNaija router: hash routes map to views; the header nav highlights the
// current section. Unknown routes fall back to the overview.
import { views } from "./views.js";

const view = document.getElementById("view");

function route() {
  const hash = window.location.hash || "#/";
  const name = hash.replace(/^#\/?/, "").split("/")[0] || "home";
  const page = views[name] || views.home;
  const key = views[name] ? name : "home";
  view.innerHTML = page.render();
  document.querySelectorAll(".mainnav a").forEach(function (a) {
    a.classList.toggle("active", a.dataset.nav === key);
  });
  page.mount();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();

import { dom } from "./dom.module.js";
export class SideNav {
  constructor(rootSelector = "#sideNav") {
    this.root = dom.select(rootSelector);
    this.navTab = this.root?.querySelector(".nav-tab") || null;
    this.openIcon = this.root?.querySelector(".icon") || null;
    this.links = this.root
      ? Array.from(this.root.querySelectorAll(".links li"))
      : [];
    this.setup();
  }

  setup() {
    this.close();

    if (this.openIcon) {
      this.openIcon.addEventListener("click", () => {
        this.root.classList.contains("open") ? this.close() : this.open();
      });
    }

    this.links.forEach((li) => {
      li.addEventListener("click", () => {
        const action = li.dataset.action;
        if (action) window.dispatchEvent(new CustomEvent(`nav:${action}`));
        this.close();
      });
    });
  }

  open() {
    this.root.classList.add("open");

    this.openIcon.classList.remove("fa-align-justify");
    this.openIcon.classList.add("fa-x");

    this.links.forEach((li, i) => {
      setTimeout(() => li.classList.add("show"), (i + 1) * 120);
    });
  }

  close() {
    this.root.classList.remove("open");

    this.openIcon.classList.add("fa-align-justify");
    this.openIcon.classList.remove("fa-x");

    this.links.forEach((li) => li.classList.remove("show"));
  }
}

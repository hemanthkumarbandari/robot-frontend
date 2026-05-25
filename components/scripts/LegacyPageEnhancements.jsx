"use client";

import { useEffect } from "react";

/** Wire up legacy CMS tab/dropdown/accordion behaviour after HTML is mounted. */
export default function LegacyPageEnhancements() {
  useEffect(() => {
    if (typeof window === "undefined") return;

    function initLegacyUi() {
      window.openCity = function openCity(evt, cityName) {
        const tabcontent = document.getElementsByClassName("tabcontent");
        for (let i = 0; i < tabcontent.length; i++) {
          tabcontent[i].style.display = "none";
        }
        const tablinks = document.getElementsByClassName("tablinks");
        for (let i = 0; i < tablinks.length; i++) {
          tablinks[i].classList.remove("active");
        }
        const panel = document.getElementById(cityName);
        if (panel) panel.style.display = "block";
        if (evt?.currentTarget) evt.currentTarget.classList.add("active");
      };

      document.querySelectorAll(".package_area").forEach((area) => {
        area.querySelectorAll(".tabcontent").forEach((panel) => {
          panel.style.display = "none";
        });
        const defaultBtn = area.querySelector("#defaultOpen");
        if (defaultBtn) {
          defaultBtn.click();
        } else {
          const first = area.querySelector(".tabcontent");
          if (first) first.style.display = "block";
        }
      });

      document.querySelectorAll(".custom_dropdown").forEach((dropdown) => {
        const list = dropdown.querySelector(":scope > ul");
        if (!list) return;
        list.style.display = "none";
        const label = dropdown.querySelector(":scope > label");
        if (!label) return;
        label.addEventListener("click", (e) => {
          e.preventDefault();
          const open = dropdown.classList.toggle("is-open");
          list.style.display = open ? "block" : "none";
        });
      });

      document.querySelectorAll(".accordaion-main-div, .accordion-main-div").forEach((wrap) => {
        const head = wrap.querySelector(".accordion-cus-head");
        const body = wrap.querySelector(".child-ans-div-1, .child-ans-text");
        if (!head || !body) return;
        body.style.display = "none";
        head.style.cursor = "pointer";
        head.addEventListener("click", () => {
          const open = body.style.display === "none";
          body.style.display = open ? "block" : "none";
        });
      });
    }

    initLegacyUi();
    const retry = window.setTimeout(initLegacyUi, 150);
    return () => window.clearTimeout(retry);
  }, []);

  return null;
}

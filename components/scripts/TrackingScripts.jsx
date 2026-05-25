"use client";

import { useEffect } from "react";
import {
  getExpiryRecord,
  getParam,
  makeId,
  readCookie,
  setCookie,
} from "@/lib/cookies";
import { dispatchAlternativeContactModal } from "@/components/modals/AlternativeContactModal";

const STORE_URL = "https://www.onlinelegalindia.com/payment/store-alternative-number.php";
const GCLID_FIELDS = ["gclid_field", "foobar"];

function addGclid() {
  const gclidParam = getParam("gclid");
  const gclsrcParam = getParam("gclsrc");
  const isGclsrcValid = !gclsrcParam || gclsrcParam.indexOf("aw") !== -1;

  let currGclidFormField = null;
  GCLID_FIELDS.forEach((field) => {
    const el = document.getElementById(field);
    if (el) {
      currGclidFormField = el;
    }
  });

  if (gclidParam && isGclsrcValid) {
    const gclidRecord = getExpiryRecord(gclidParam);
    localStorage.setItem("gclid", JSON.stringify(gclidRecord));
  }

  let gclid = null;
  try {
    gclid = JSON.parse(localStorage.getItem("gclid"));
  } catch {
    gclid = null;
  }

  const isGclidValid = gclid && new Date().getTime() < gclid.expiryDate;
  if (currGclidFormField && isGclidValid) {
    currGclidFormField.value = gclid.value;
  }
}

function syncOclidCookie() {
  const oclid = getParam("_oclid");
  if (!oclid) return;

  const gclsrc = getParam("gclsrc");
  if (gclsrc && gclsrc.indexOf("aw") === -1) return;

  if (typeof document !== "undefined" && document.cookie.indexOf("_oclid") > -1) {
    document.cookie =
      "_oclid=" +
      readCookie("_oclid") +
      ";expires=Thu, 01 Jan 1970 00:00:01 GMT;domain=onlinelegalindia.com;path=/;SameSite=None;Secure";
  }
  setCookie("_oclid", oclid, 365);
}

function ensureUserTrackCookie() {
  const existing = readCookie("_u_track");
  if (!existing) {
    setCookie("_u_track", makeId(32), 365);
  }
}

async function checkAlternativeContactPopup() {
  const customUtm = getParam("custom_utm");
  const oclid = readCookie("_oclid");

  if (!oclid || customUtm !== "alterpop") {
    return;
  }

  try {
    const body = new URLSearchParams({
      _oclid: oclid,
      action: "check-alter-number",
    });
    const response = await fetch(STORE_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: body.toString(),
    });
    const data = await response.json();
    if (data.success) {
      dispatchAlternativeContactModal(data.mobile);
    }
  } catch {
    // Silent fail — popup is optional
  }
}

export default function TrackingScripts() {
  useEffect(() => {
    syncOclidCookie();
    ensureUserTrackCookie();
    addGclid();
    checkAlternativeContactPopup();

    window.addEventListener("load", addGclid);
    return () => window.removeEventListener("load", addGclid);
  }, []);

  return null;
}

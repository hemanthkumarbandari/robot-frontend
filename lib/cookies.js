export function readCookie(name) {
  if (typeof document === "undefined") return null;

  const cookieValue = document.cookie;
  let start = cookieValue.indexOf(` ${name}=`);
  if (start === -1) start = cookieValue.indexOf(`${name}=`);
  if (start === -1) return null;

  start = cookieValue.indexOf("=", start) + 1;
  let end = cookieValue.indexOf(";", start);
  if (end === -1) end = cookieValue.length;

  return unescape(cookieValue.substring(start, end));
}

export function setCookie(name, value, days) {
  if (typeof document === "undefined") return;

  const date = new Date();
  date.setTime(date.getTime() + 86400000 * days);
  document.cookie = `${name}=${value}; expires=${date.toUTCString()}; domain=onlinelegalindia.com; path=/; SameSite=None; Secure`;
}

export function getParam(param) {
  if (typeof window === "undefined") return null;

  const match = RegExp(`[?&]${param}=([^&]*)`).exec(window.location.search);
  return match && decodeURIComponent(match[1].replace(/\+/g, " "));
}

export function makeId(length) {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

export function getExpiryRecord(value) {
  const expiryPeriod = 90 * 24 * 60 * 60 * 1000;
  return {
    value,
    expiryDate: new Date().getTime() + expiryPeriod,
  };
}

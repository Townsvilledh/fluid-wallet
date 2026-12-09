// Fluid's QR scanner — LAZY-LOADED CHUNK.
//
// app.js imports this module dynamically ONLY when the user taps
// "Scan QR code" in the WalletConnect panel, so the camera code
// (and jsQR) never inflates the main bundle. The single-file build
// (dist/fluid-wallet.html) has no chunk beside it; there the panel
// says honestly that scanning needs the hosted build and the user
// can paste the pairing code instead.
//
// This module is camera + decoding ONLY: it hands the first decoded
// string back through onCode and lets app.js decide what it is
// (a WalletConnect URI or not). It never pairs, signs, or stores
// anything, and stop() always releases every camera track.

import jsQR from "jsqr";

/** Start scanning QR codes into `videoEl`.
 *
 *  Returns (a promise for) a stop() function: call it to end the
 *  scan and release the camera. stop() is idempotent, and the
 *  scanner stops itself before calling onCode. Camera problems
 *  (denied permission, no camera, insecure context) are reported
 *  once through onFail with a plain-language message. */
export async function startQrScan(videoEl, { onCode, onFail } = {}) {
  let stream = null;
  let timer = null;
  let stopped = false;
  let detector = null;

  const stop = () => {
    if (timer != null) { try { clearInterval(timer); } catch { /* already gone */ } timer = null; }
    stopped = true;
    if (stream) {
      for (const track of stream.getTracks()) { try { track.stop(); } catch { /* track already ended */ } }
      stream = null;
    }
    if (videoEl) { try { videoEl.srcObject = null; } catch { /* element may be gone */ } }
  };
  const fail = (message) => { stop(); if (onFail) { try { onFail(message); } catch { /* the UI owns its errors */ } } };

  if (!videoEl) { fail("Scanning isn't available here — paste the pairing code instead."); return stop; }
  if (typeof navigator === "undefined" || !navigator.mediaDevices
      || typeof navigator.mediaDevices.getUserMedia !== "function") {
    fail("Your camera isn't available in this context — Fluid needs a secure (https) page and a camera to scan. Paste the pairing code instead.");
    return stop;
  }
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
  } catch (e) {
    const name = (e && e.name) || "";
    if (name === "NotAllowedError" || name === "SecurityError") {
      fail("Camera access was denied — allow Fluid to use the camera, or paste the pairing code instead.");
    } else if (name === "NotFoundError" || name === "OverconstrainedError" || name === "NotReadableError") {
      fail("No usable camera was found on this device — paste the pairing code instead.");
    } else {
      fail("The camera couldn't be started (" + ((e && e.message) || e) + ") — paste the pairing code instead.");
    }
    return stop;
  }
  // stop() may have been called while the permission prompt was up.
  if (stopped) { stop(); return stop; }

  try { videoEl.srcObject = stream; } catch { fail("The camera couldn't be shown — paste the pairing code instead."); return stop; }
  try { await videoEl.play(); } catch { /* some browsers resolve play() late; the frame loop below still runs */ }
  if (stopped) { stop(); return stop; }

  if (typeof window !== "undefined" && "BarcodeDetector" in window) {
    try { detector = new window.BarcodeDetector({ formats: ["qr_code"] }); } catch { detector = null; }
  }
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  const ctx = canvas ? canvas.getContext("2d", { willReadFrequently: true }) : null;

  const tick = async () => {
    if (stopped) return;
    try {
      if (!videoEl || videoEl.readyState < 2) return;
      if (detector) {
        const codes = await detector.detect(videoEl);
        if (stopped) return;
        const text = codes && codes[0] && typeof codes[0].rawValue === "string" ? codes[0].rawValue : "";
        if (text) { stop(); if (onCode) { try { onCode(text); } catch { /* the UI owns its errors */ } } }
        return;
      }
      if (!canvas || !ctx || !videoEl.videoWidth || !videoEl.videoHeight) return;
      canvas.width = videoEl.videoWidth;
      canvas.height = videoEl.videoHeight;
      ctx.drawImage(videoEl, 0, 0, canvas.width, canvas.height);
      const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const code = jsQR(image.data, image.width, image.height);
      if (stopped) return;
      if (code && typeof code.data === "string" && code.data) {
        const text = code.data;
        stop();
        if (onCode) { try { onCode(text); } catch { /* the UI owns its errors */ } }
      }
    } catch { /* a bad frame is skipped; the next tick tries again */ }
  };
  timer = setInterval(() => { tick(); }, 250);
  tick();
  return stop;
}

export default startQrScan;

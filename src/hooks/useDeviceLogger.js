import { useEffect } from 'react';

const SESSION_ID_KEY = 'site_session_id';
const DEVICE_LOG_ID_KEY = 'device_log_id';

let isLoggingVisit = false;

function generateUuid() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, '0'));
    return `${hex.slice(0, 4).join('')}-${hex.slice(4, 6).join('')}-${hex.slice(6, 8).join('')}-${hex.slice(8, 10).join('')}-${hex.slice(10, 16).join('')}`;
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function getOrCreateSessionId() {
  try {
    let sessionId = localStorage.getItem(SESSION_ID_KEY);
    if (!sessionId) {
      sessionId = generateUuid();
      localStorage.setItem(SESSION_ID_KEY, sessionId);
    }
    return sessionId;
  } catch {
    return generateUuid();
  }
}

function getWebGLInfo() {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
    if (!gl) return { vendor: null, renderer: null };

    const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
    const vendor = debugExt
      ? gl.getParameter(debugExt.UNMASKED_VENDOR_WEBGL)
      : gl.getParameter(gl.VENDOR);
    const renderer = debugExt
      ? gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL)
      : gl.getParameter(gl.RENDERER);

    const loseExt = gl.getExtension('WEBGL_lose_context');
    if (loseExt) loseExt.loseContext();

    return {
      vendor: vendor ? String(vendor) : null,
      renderer: renderer ? String(renderer) : null,
    };
  } catch {
    return { vendor: null, renderer: null };
  }
}

function getNetworkInfo() {
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  if (!conn) return null;

  return {
    effectiveType: conn.effectiveType ?? null,
    type: conn.type ?? null,
    downlink: typeof conn.downlink === 'number' ? conn.downlink : null,
    rtt: typeof conn.rtt === 'number' ? conn.rtt : null,
    saveData: typeof conn.saveData === 'boolean' ? conn.saveData : null,
  };
}

async function getBatteryInfo() {
  if (typeof navigator.getBattery !== 'function') return null;
  try {
    const battery = await navigator.getBattery();
    return {
      level: typeof battery.level === 'number' ? battery.level : null,
      charging: typeof battery.charging === 'boolean' ? battery.charging : null,
      chargingTime: Number.isFinite(battery.chargingTime) ? battery.chargingTime : null,
      dischargingTime: Number.isFinite(battery.dischargingTime) ? battery.dischargingTime : null,
    };
  } catch {
    return null;
  }
}

async function collectDeviceInfo() {
  const webgl = getWebGLInfo();
  const battery = await getBatteryInfo();

  let timezone = null;
  try {
    timezone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? null;
  } catch {
    timezone = null;
  }

  return {
    screen: {
      width: window.screen?.width ?? null,
      height: window.screen?.height ?? null,
      availWidth: window.screen?.availWidth ?? null,
      availHeight: window.screen?.availHeight ?? null,
      colorDepth: window.screen?.colorDepth ?? null,
      pixelRatio: window.devicePixelRatio ?? null,
    },
    viewport: {
      width: window.innerWidth ?? null,
      height: window.innerHeight ?? null,
    },
    hardware: {
      cores: typeof navigator.hardwareConcurrency === 'number' ? navigator.hardwareConcurrency : null,
      memoryGB: typeof navigator.deviceMemory === 'number' ? navigator.deviceMemory : null,
      maxTouchPoints: typeof navigator.maxTouchPoints === 'number' ? navigator.maxTouchPoints : null,
      webgl,
    },
    environment: {
      platform: navigator.userAgentData?.platform || navigator.platform || null,
      mobile:
        typeof navigator.userAgentData?.mobile === 'boolean'
          ? navigator.userAgentData.mobile
          : /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || ''),
      languages: Array.isArray(navigator.languages)
        ? [...navigator.languages]
        : navigator.language
          ? [navigator.language]
          : [],
      timezone,
      darkMode:
        typeof window.matchMedia === 'function'
          ? window.matchMedia('(prefers-color-scheme: dark)').matches
          : null,
      cookiesEnabled: typeof navigator.cookieEnabled === 'boolean' ? navigator.cookieEnabled : null,
      referrer: document.referrer || null,
    },
    network: getNetworkInfo(),
    battery,
  };
}

export function useDeviceLogger() {
  useEffect(() => {
    if (typeof window === 'undefined' || isLoggingVisit) return;

    try {
      if (sessionStorage.getItem(DEVICE_LOG_ID_KEY)) return;
    } catch {
      return;
    }

    isLoggingVisit = true;

    const logVisit = async () => {
      try {
        const sessionId = getOrCreateSessionId();
        const pagePath = `${window.location.pathname}${window.location.hash}`;
        const deviceInfo = await collectDeviceInfo();

        const response = await fetch('/api/visit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ sessionId, pagePath, deviceInfo }),
        });

        if (!response.ok) return;

        const data = await response.json();
        if (data?.logId != null) {
          sessionStorage.setItem(DEVICE_LOG_ID_KEY, String(data.logId));
        }
      } catch {
        // Fail silently when logging is unavailable or blocked.
      } finally {
        isLoggingVisit = false;
      }
    };

    logVisit();
  }, []);
}

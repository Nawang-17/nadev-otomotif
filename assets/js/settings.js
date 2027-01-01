// Preferensi bengkel lokal untuk prototipe browser.
window.NadevSettings={get(key,fallback=''){return localStorage.getItem(`nadev-setting-${key}`)??fallback},set(key,value){localStorage.setItem(`nadev-setting-${key}`,String(value))}};

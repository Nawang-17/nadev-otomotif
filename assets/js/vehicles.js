// Validasi ringan untuk identitas kendaraan.
window.NadevVehicles={normalizePlate(value){return String(value||'').toUpperCase().replace(/\s+/g,' ').trim()},years:Array.from({length:31},(_,index)=>new Date().getFullYear()-index)};

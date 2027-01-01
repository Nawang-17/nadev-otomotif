// Format dan validasi katalog produk.
window.NadevProducts={normalizeBarcode(value){return String(value||'').replace(/\D/g,'')},validPrice(value){return Number.isFinite(Number(value))&&Number(value)>=0}};

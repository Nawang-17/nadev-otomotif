// Utilitas data pelanggan.
window.NadevCustomers={normalizePhone(value){return String(value||'').replace(/[^+\d]/g,'')},initials(name){return String(name||'').trim().split(/\s+/).slice(0,2).map(part=>part[0]||'').join('').toUpperCase()},memberTypes:['Reguler','Member Silver','Member Gold']};

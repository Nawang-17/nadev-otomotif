// Helper ekspor data sederhana ke CSV dari daftar objek.
window.NadevReports={toCSV(rows){if(!rows.length)return '';const cols=Object.keys(rows[0]);return [cols.join(','),...rows.map(row=>cols.map(key=>`"${String(row[key]??'').replaceAll('"','""')}"`).join(','))].join('\r\n')}};

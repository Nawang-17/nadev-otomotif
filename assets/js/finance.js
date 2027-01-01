// Ringkasan nilai keuangan.
window.NadevFinance={profit(income,expense){return Number(income||0)-Number(expense||0)},format(value){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(value||0))}};

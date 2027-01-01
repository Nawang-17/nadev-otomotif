// Format nilai transaksi Rupiah.
window.NadevTransactions={formatCurrency(value){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(Number(value||0))},statuses:['Menunggu','Lunas','Dibatalkan']};

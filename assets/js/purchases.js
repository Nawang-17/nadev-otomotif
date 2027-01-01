// Status proses pesanan dan penerimaan supplier.
window.NadevPurchases={statuses:['Menunggu barang','Diterima','Dibatalkan'],newOrderId(){return `PO-${String(Date.now()).slice(-6)}`}};

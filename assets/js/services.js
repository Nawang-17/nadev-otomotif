// Pembuatan identitas work order dan tahapan pengerjaan.
window.NadevServices={newWorkOrderId(date=new Date()){return `WO-${date.toISOString().slice(0,10).replaceAll('-','')}-${String(Date.now()).slice(-3)}`},stages:['Menunggu','Dalam pengerjaan','Menunggu sparepart','Selesai','Dibatalkan']};

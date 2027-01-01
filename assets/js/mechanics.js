// Kalkulasi komisi berbasis persentase jasa.
window.NadevMechanics={commission(serviceValue,rate){return Math.round(Number(serviceValue||0)*Number(rate||0)/100)},attendance:['Hadir','Izin','Sakit','Tidak hadir']};

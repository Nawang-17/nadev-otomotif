// Utilitas dashboard yang dipakai untuk label tanggal dan rentang laporan.
window.NadevDashboard={todayLabel(date=new Date()){return date.toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short',year:'numeric'})},monthLabel(date=new Date()){return date.toLocaleDateString('id-ID',{month:'long',year:'numeric'})}};

// Perhitungan status stok minimum.
window.NadevInventory={isLow(stock,minimum){return Number(stock)<=Number(minimum)},adjust(stock,delta){return Math.max(0,Number(stock||0)+Number(delta||0))}};

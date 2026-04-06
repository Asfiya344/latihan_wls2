function formatRupiah(number) {
  return "Rp " + number.toLocaleString("id-ID");
}

module.exports = { formatRupiah };

const products = require("./data");
const { formatRupiah } = require("./helper");

function handleRequest(req, res) {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Selamat datang di project Node.js\n");
  } 
  else if (req.url === "/products") {
    res.writeHead(200, { "Content-Type": "text/plain" });

    let output = "Daftar Produk:\n";
    products.forEach((product) => {
      output += `${product.id}. ${product.name} - ${formatRupiah(product.price)}\n`;
    });

    res.end(output);
  } 
  else if (req.url === "/about") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end("Ini adalah halaman about project Node.js\n");
  } 
  else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("404 - Halaman tidak ditemukan\n");
  }
}

module.exports = handleRequest;

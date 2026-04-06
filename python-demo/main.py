from data import products
from helper import format_rupiah
from hitung import total_harga
from info import tampilkan_judul

tampilkan_judul()

print("Daftar Produk:")
for product in products:
    print(f'{product["id"]}. {product["name"]} - {format_rupiah(product["price"])}')

print("\nTotal Harga:")
print(format_rupiah(total_harga(products)))

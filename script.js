// Fungsi untuk memproses pilihan menu ke dalam checkout
function pilihItem(nama, harga) {
    const listContainer = document.getElementById('order-list');
    const totalPriceDisplay = document.getElementById('total-price');
    const checkoutSection = document.getElementById('checkout-section');

    // Buat HTML untuk item yang dipilih
    const itemHTML = `
        <div class="flex justify-between items-center my-4 animate-pulse">
            <div>
                <h3 class="font-bold text-sm uppercase text-white">${nama}</h3>
                <p class="text-zinc-500 text-xs">${harga.toLocaleString()} <span class="mx-2 text-red-600">x</span> 1</p>
            </div>
            <div class="font-bold text-lg text-red-600">${harga.toLocaleString()}</div>
        </div>
    `;

    // Masukkan ke dalam list (mengganti teks kosong)
    listContainer.innerHTML = itemHTML;

    // Update total harga
    totalPriceDisplay.innerText = "Rp " + harga.toLocaleString();

    // Scroll otomatis ke bagian checkout agar user tahu barang sudah masuk
    checkoutSection.scrollIntoView({ behavior: 'smooth' });
}

// Tambahan: Logika sederhana untuk tombol jenis pesanan
const optButtons = document.querySelectorAll('.btn-opt');
optButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        optButtons.forEach(b => b.classList.remove('active', 'bg-red-600'));
        this.classList.add('active', 'bg-red-600');
    });
});
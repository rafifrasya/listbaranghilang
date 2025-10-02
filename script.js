const form = document.getElementById("lostFoundForm");
const daftarBarang = document.getElementById("daftar-barang");

const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modal-message");
const btnBatal = document.getElementById("btn-batal");
const btnHapus = document.getElementById("btn-hapus");

let itemToDelete = null;

form.addEventListener("submit", function(e) {
  e.preventDefault();

  const namaBarang = document.getElementById("nama-barang").value;
  const lokasi = document.getElementById("lokasi").value;
  const kontak = document.getElementById("kontak").value;
  const deskripsi = document.getElementById("deskripsi").value;

  const card = document.createElement("div");
  card.className = "card";
  card.innerHTML = `
    <h3>${namaBarang}</h3>
    <p><b>Lokasi:</b> ${lokasi}</p>
    <p><b>Kontak:</b> ${kontak}</p>
    <p>${deskripsi}</p>
    <button class="hapus-btn">✔ Barang Ditemukan (Hapus)</button>
  `;

  // tombol hapus dengan modal
  card.querySelector(".hapus-btn").addEventListener("click", function() {
    itemToDelete = card;
    modalMessage.textContent = `Apakah Anda yakin ingin menghapus laporan barang "${namaBarang}"?`;
    modal.style.display = "flex";
  });

  daftarBarang.prepend(card);
  form.reset();
});

// Tombol batal
btnBatal.addEventListener("click", () => {
  modal.style.display = "none";
  itemToDelete = null;
});

// Tombol hapus
btnHapus.addEventListener("click", () => {
  if (itemToDelete) {
    itemToDelete.remove();
    itemToDelete = null;
  }
  modal.style.display = "none";
});

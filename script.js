const form = document.getElementById('bookingForm');
const namaInput = document.getElementById('nama');
const tujuanSelect = document.getElementById('tujuan');
const jumlahInput = document.getElementById('jumlah');
const hargaPreview = document.getElementById('hargaPreview');
const hargaPerTiket = document.getElementById('hargaPerTiket');
const totalHarga = document.getElementById('totalHarga');
const resultBox = document.getElementById('result');


window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});


tujuanSelect.addEventListener('change', updatePrice);
jumlahInput.addEventListener('input', updatePrice);

function updatePrice() {
  const tujuan = tujuanSelect.value;
  const jumlah = parseInt(jumlahInput.value) || 1;

  if (tujuan) {
    const harga = parseInt(tujuanSelect.selectedOptions[0].dataset.harga);
    const total = harga * jumlah;

    hargaPerTiket.textContent = `Rp ${harga.toLocaleString()}`;
    totalHarga.textContent = `Rp ${total.toLocaleString()}`;
    hargaPreview.classList.remove('d-none');
  } else {
    hargaPreview.classList.add('d-none');
  }
}


form.addEventListener('submit', function(e) {
  e.preventDefault();

  const nama = namaInput.value;


  alert("Tiket berhasil dipesan atas nama " + nama);

  showSuccess();
});

function showSuccess() {
  resultBox.innerHTML = `
    <div class="text-center p-5 bg-success text-white rounded-4 shadow-lg">
      <i class="fas fa-check-circle fa-5x mb-4"></i>
      <h2 class="fw-bold mb-3">Pemesanan Berhasil</h2>
      <button onclick="backToHome()" class="btn btn-light mt-3">
        Kembali ke Home
      </button>
    </div>
  `;
  resultBox.classList.remove('d-none');

  resultBox.scrollIntoView({ behavior: 'smooth' });
}

function backToHome() {
  document.getElementById('home').scrollIntoView({ behavior: 'smooth' });

  setTimeout(() => {
    form.reset();
    resultBox.classList.add('d-none');
    resultBox.innerHTML = '';
    hargaPreview.classList.add('d-none');
  }, 500);
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});
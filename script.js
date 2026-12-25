const WA_NUMBER = '6281232988116';
const FULL_ADDRESS = 'Jalan Dusun Tegalan Kandangan RT.01 RW.06, Bulukandang, Kec. Prigen, Kab. Pasuruan, Jawa Timur 67157';

const SERVICES = [
  {
    id: 'pagar-minimalis',
    name: 'Pagar Minimalis',
    category: 'eksterior',
    categoryLabel: 'Eksterior & Pagar',
    image: 'asset/web/pagar_minimalis.jpg',
    shortDesc: 'Pagar dorong atau lipat rangka besi hollow, polos maupun kombinasi motif kayu/GRC.',
    customInfo: 'Bisa pilih model dorong, swing, atau kombinasi woodplank/plat perforated sesuai lebar depan rumah.'
  },
  {
    id: 'pintu-minimalis',
    name: 'Pintu Minimalis',
    category: 'eksterior',
    categoryLabel: 'Eksterior & Pagar',
    image: 'asset/web/Pintu_Minimalis.jpg',
    shortDesc: 'Pintu besi minimalis atau pintu kasa nyamuk untuk keamanan rumah tetap rapi.',
    customInfo: 'Ukuran kusen, arah bukaan, jenis kunci, dan warna cat disesuaikan dengan pintu utama Anda.'
  },
  {
    id: 'kanopi',
    name: 'Kanopi',
    category: 'eksterior',
    categoryLabel: 'Eksterior & Pagar',
    image: 'asset/web/Kanopi.jpg',
    shortDesc: 'Kanopi carport dan teras dengan rangka besi hollow kokoh dan pilihan atap sesuai budget.',
    customInfo: 'Pilihan atap spandek, alderon, polycarbonate, atau solarflat dengan model tiang tunggal maupun ganda.'
  },
  {
    id: 'balkon',
    name: 'Balkon',
    category: 'eksterior',
    categoryLabel: 'Eksterior & Pagar',
    image: 'asset/web/Balkon.jpg',
    shortDesc: 'Pagar pengaman balkon lantai atas model minimalis jari-jari rapat dan kokoh.',
    customInfo: 'Tinggi pengaman, jarak kisi-kisi, serta tambahan pegangan kayu atau besi bisa disesuaikan.'
  },
  {
    id: 'pintu-lipat',
    name: 'Pintu Lipat',
    category: 'eksterior',
    categoryLabel: 'Eksterior & Pagar',
    image: 'asset/web/Pintu_Lipat.jpg',
    shortDesc: 'Pintu lipat besi untuk garasi, ruko, atau akses taman belakang agar bukaan lebih lega.',
    customInfo: 'Jumlah daun pintu, rel atas/bawah, serta kombinasi kaca atau plat besi penuh sesuai kebutuhan.'
  },
  {
    id: 'tralis',
    name: 'Tralis',
    category: 'eksterior',
    categoryLabel: 'Eksterior & Pagar',
    image: 'asset/web/Tralis.jpg',
    shortDesc: 'Tralis jendela pengaman rumah dengan desain garis minimalis yang tetap enak dipandang.',
    customInfo: 'Dapat dibuat dari besi nako atau hollow tipis, dengan pilihan warna hitam doff, putih, atau abu-abu.'
  },
  {
    id: 'railing-tangga',
    name: 'Railing Tangga',
    category: 'interior',
    categoryLabel: 'Interior & Furnitur',
    image: 'asset/web/RailingTangga.jpg',
    shortDesc: 'Pegangan tangga besi hollow minimalis, tersedia opsi handrail besi maupun kayu.',
    customInfo: 'Mengikuti kemiringan dan bentuk tangga rumah Anda (lurus, huruf L, atau bordes).'
  },
  {
    id: 'ranjang-besi',
    name: 'Dipan / Ranjang Besi',
    category: 'interior',
    categoryLabel: 'Interior & Furnitur',
    image: 'asset/web/Ranjang_Besi.jpg',
    shortDesc: 'Rangka dipan besi kuat, anti rayap, dan tidak mudah goyang untuk kamar rumah atau kos.',
    customInfo: 'Tersedia ukuran single (90/100/120), queen (160), king (180), maupun ranjang tingkat.'
  },
  {
    id: 'lemari-kaca',
    name: 'Lemari Kaca Rangka Besi',
    category: 'interior',
    categoryLabel: 'Interior & Furnitur',
    image: 'asset/web/Lemari_Kaca_Rangka_Besi.jpg',
    shortDesc: 'Lemari pakaian, etalase, atau lemari pajangan dengan rangka besi kokoh dan kaca.',
    customInfo: 'Jumlah rak, gantungan baju, ketebalan kaca, dan dimensi lemari dibuat sesuai ruang.'
  },
  {
    id: 'kursi-meja-besi',
    name: 'Kursi dan Meja Besi',
    category: 'interior',
    categoryLabel: 'Interior & Furnitur',
    image: 'asset/web/Kursi_Dan_Meja_Besi.jpg',
    shortDesc: 'Set meja makan, meja teras, meja kafe, atau kursi rangka besi kombinasi papan kayu.',
    customInfo: 'Bisa pesan satuan maupun jumlah banyak untuk warung, kafe, atau ruang makan rumah.'
  },
  {
    id: 'konstruksi-baja-cnp',
    name: 'Konstruksi Baja CNP',
    category: 'konstruksi',
    categoryLabel: 'Konstruksi Baja',
    image: 'asset/web/Kontruksi_Baja_Cnp.jpg',
    shortDesc: 'Pengerjaan rangka atap, gudang, bengkel, atau bangunan menggunakan kanal baja CNP.',
    customInfo: 'Spesifikasi ukuran kanal CNP, bentangan kuda-kuda, dan pengecatan anti karat disesuaikan proyek.'
  },
  {
    id: 'baja-ringan',
    name: 'Baja Ringan',
    category: 'konstruksi',
    categoryLabel: 'Konstruksi Baja',
    image: 'asset/web/Baja_Ringan.jpg',
    shortDesc: 'Pemasangan rangka atap rumah dan kanopi menggunakan material baja ringan kanal C & reng.',
    customInfo: 'Cocok untuk renovasi atap rumah, penambahan teras, atau bangunan baru dengan pengerjaan cepat.'
  }
];

let activeCategory = 'semua';
let currentModalService = null;
let lastFocusedCard = null;
let toastTimer = null;

const servicesGrid = document.getElementById('services-grid');
const categoryTabs = document.getElementById('category-tabs');
const serviceModal = document.getElementById('service-modal');
const modalImg = document.getElementById('modal-img');
const modalCategory = document.getElementById('modal-category');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalCustom = document.getElementById('modal-custom');
const modalWaLink = document.getElementById('modal-wa-link');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalFillFormBtn = document.getElementById('modal-fill-form-btn');

const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const mobileMenuBackdrop = document.getElementById('mobile-menu-backdrop');
const mobileMenuWaLink = document.getElementById('mobile-menu-wa-link');
const iconMenu = document.getElementById('icon-menu');
const iconClose = document.getElementById('icon-close');
const floatingWaBtn = document.getElementById('floating-wa-btn');

const waForm = document.getElementById('wa-form');
const inputNama = document.getElementById('input-nama');
const inputLokasi = document.getElementById('input-lokasi');
const inputLayanan = document.getElementById('input-layanan');
const inputUkuran = document.getElementById('input-ukuran');
const inputCatatan = document.getElementById('input-catatan');
const waPreview = document.getElementById('wa-preview');
const waSubmitLink = document.getElementById('wa-submit-link');
const copyWaBtn = document.getElementById('copy-wa-btn');
const copyAddressBtn = document.getElementById('copy-address-btn');
const toastEl = document.getElementById('toast');

const layananChipsContainer = document.getElementById('layanan-chips');
const serviceChips = Array.from(document.querySelectorAll('.service-chip'));

const mqDesktopNav = window.matchMedia('(min-width: 768px)');

const CHIP_ACTIVE_CLASSES = ['bg-iron', 'text-white', 'border-iron', 'font-semibold'];
const CHIP_INACTIVE_CLASSES = ['bg-white', 'border-stone-300', 'text-stone-700', 'font-medium', 'hover:bg-stone-50', 'hover:border-stone-400'];

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2400);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showToast(successMsg);
    }).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    const ok = document.execCommand('copy');
    showToast(ok ? successMsg : 'Gagal menyalin otomatis');
  } catch (err) {
    showToast('Gagal menyalin otomatis');
  }
  document.body.removeChild(ta);
}

function renderServices() {
  const filtered = activeCategory === 'semua'
    ? SERVICES
    : SERVICES.filter((item) => item.category === activeCategory);

  servicesGrid.innerHTML = filtered.map((item) => `
    <article
      data-service-id="${item.id}"
      role="button"
      tabindex="0"
      aria-label="Lihat detail layanan ${item.name}"
      class="service-card group cursor-pointer bg-white rounded-xl border border-stone-200 overflow-hidden hover:border-stone-300 hover:shadow-md transition-all flex flex-col"
    >
      <div class="aspect-square w-full bg-stone-100 overflow-hidden">
        <img src="${item.image}" alt="${item.name}" loading="lazy" class="w-full h-full object-cover" />
      </div>
      <div class="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <span class="text-[11px] font-semibold uppercase tracking-wider text-steel">${item.categoryLabel}</span>
          <h3 class="text-base sm:text-lg font-bold text-iron mt-1 group-hover:text-brand transition-colors">${item.name}</h3>
          <p class="text-steel text-xs sm:text-sm mt-1.5 leading-relaxed">${item.shortDesc}</p>
        </div>
        <div class="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-iron">
          <span>Lihat detail &amp; custom</span>
          <svg class="w-4 h-4 text-stone-400 group-hover:text-brand group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" /></svg>
        </div>
      </div>
    </article>
  `).join('');
}

function syncOverlayState() {
  const isModalOpen = !serviceModal.classList.contains('hidden');
  const isMobileMenuOpen = !mobileMenu.classList.contains('hidden');
  const shouldLockScroll = isModalOpen || isMobileMenuOpen;

  // Lock scroll only on <html> so <header class="sticky top-0"> stays pinned at top: 0
  document.documentElement.classList.toggle('overflow-hidden', shouldLockScroll);

  if (floatingWaBtn) {
    floatingWaBtn.classList.toggle('opacity-0', shouldLockScroll);
    floatingWaBtn.classList.toggle('pointer-events-none', shouldLockScroll);
    floatingWaBtn.classList.toggle('translate-y-2', shouldLockScroll);
    floatingWaBtn.setAttribute('aria-hidden', String(shouldLockScroll));
    if (shouldLockScroll) {
      floatingWaBtn.setAttribute('tabindex', '-1');
    } else {
      floatingWaBtn.removeAttribute('tabindex');
    }
  }
}

function openMobileMenu() {
  mobileMenu.classList.remove('hidden');
  mobileMenuBackdrop.classList.remove('hidden');
  mobileMenu.setAttribute('aria-hidden', 'false');
  mobileMenuBackdrop.setAttribute('aria-hidden', 'false');
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
  mobileMenuBtn.setAttribute('aria-label', 'Tutup menu navigasi');
  iconMenu.classList.add('hidden');
  iconClose.classList.remove('hidden');
  syncOverlayState();
}

function closeMobileMenu(restoreFocus = false) {
  mobileMenu.classList.add('hidden');
  mobileMenuBackdrop.classList.add('hidden');
  mobileMenu.setAttribute('aria-hidden', 'true');
  mobileMenuBackdrop.setAttribute('aria-hidden', 'true');
  mobileMenuBtn.setAttribute('aria-expanded', 'false');
  mobileMenuBtn.setAttribute('aria-label', 'Buka menu navigasi');
  iconMenu.classList.remove('hidden');
  iconClose.classList.add('hidden');
  syncOverlayState();
  if (restoreFocus) {
    mobileMenuBtn.focus();
  }
}

function setSelectedService(value) {
  const matched = serviceChips.find((chip) => chip.dataset.value === value) || serviceChips[0];
  if (!matched) return;
  const selectedVal = matched.dataset.value;

  inputLayanan.value = selectedVal;

  serviceChips.forEach((chip) => {
    const isActive = chip.dataset.value === selectedVal;
    chip.setAttribute('aria-checked', String(isActive));
    CHIP_ACTIVE_CLASSES.forEach((cls) => chip.classList.toggle(cls, isActive));
    CHIP_INACTIVE_CLASSES.forEach((cls) => chip.classList.toggle(cls, !isActive));
  });

  updateWaPreview();
}

function openModal(serviceId, triggerEl) {
  const item = SERVICES.find((s) => s.id === serviceId);
  if (!item) return;
  if (!mobileMenu.classList.contains('hidden')) {
    closeMobileMenu(false);
  }
  currentModalService = item;
  lastFocusedCard = triggerEl || document.activeElement;

  modalImg.src = item.image;
  modalImg.alt = item.name;
  modalCategory.textContent = item.categoryLabel;
  modalTitle.textContent = item.name;
  modalDesc.textContent = item.shortDesc;
  modalCustom.textContent = item.customInfo;

  const msg = `Halo Aditya Welding, saya tertarik dengan layanan *${item.name}*. Boleh tanya perkiraan harga dan jadwal pengukuran?`;
  modalWaLink.href = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  serviceModal.classList.remove('hidden');
  serviceModal.classList.add('flex');
  syncOverlayState();
  modalCloseBtn.focus();
}

function closeModal(restoreFocus = true) {
  serviceModal.classList.add('hidden');
  serviceModal.classList.remove('flex');
  syncOverlayState();
  if (restoreFocus && lastFocusedCard && typeof lastFocusedCard.focus === 'function') {
    lastFocusedCard.focus();
  }
  lastFocusedCard = null;
}

function buildWaMessage() {
  const nama = inputNama.value.trim();
  const lokasi = inputLokasi.value.trim();
  const layanan = inputLayanan.value;
  const ukuran = inputUkuran.value.trim();
  const catatan = inputCatatan.value.trim();

  const lines = ['Halo Bengkel Las Listrik Aditya Welding,'];
  lines.push(`Saya ingin tanya estimasi untuk pengerjaan: *${layanan}*`);
  if (nama) lines.push(`• Nama: ${nama}`);
  if (lokasi) lines.push(`• Lokasi: ${lokasi}`);
  if (ukuran) lines.push(`• Perkiraan Ukuran: ${ukuran}`);
  if (catatan) lines.push(`• Catatan: ${catatan}`);
  lines.push('');
  lines.push('Terima kasih.');
  return lines.join('\n');
}

function buildWaUrl(message = buildWaMessage()) {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
}

function updateWaPreview() {
  const message = buildWaMessage();
  waPreview.textContent = message;
  if (waSubmitLink) {
    waSubmitLink.href = buildWaUrl(message);
  }
}

// Event Listeners
categoryTabs.addEventListener('click', (e) => {
  const btn = e.target.closest('.cat-tab');
  if (!btn) return;
  activeCategory = btn.dataset.category;
  document.querySelectorAll('.cat-tab').forEach((tab) => {
    const isActive = tab.dataset.category === activeCategory;
    tab.setAttribute('aria-selected', String(isActive));
    tab.className = isActive
      ? 'cat-tab px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors bg-iron text-white'
      : 'cat-tab px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors bg-white text-steel border border-stone-200 hover:bg-stone-100 hover:text-iron';
  });
  renderServices();
});

servicesGrid.addEventListener('click', (e) => {
  const card = e.target.closest('.service-card');
  if (!card) return;
  openModal(card.dataset.serviceId, card);
});

servicesGrid.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const card = e.target.closest('.service-card');
  if (!card) return;
  e.preventDefault();
  openModal(card.dataset.serviceId, card);
});

modalCloseBtn.addEventListener('click', () => closeModal(true));
serviceModal.addEventListener('click', (e) => {
  if (e.target === serviceModal) closeModal(true);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!serviceModal.classList.contains('hidden')) {
    closeModal(true);
    return;
  }
  if (!mobileMenu.classList.contains('hidden')) {
    closeMobileMenu(true);
  }
});

modalFillFormBtn.addEventListener('click', () => {
  if (currentModalService) {
    setSelectedService(currentModalService.name);
  }
  closeModal(false);
  document.getElementById('konsultasi').scrollIntoView({ behavior: 'smooth' });
  if (window.matchMedia('(pointer: fine)').matches) {
    inputNama.focus({ preventScroll: true });
  }
});

mobileMenuBtn.addEventListener('click', () => {
  if (!mobileMenu.classList.contains('hidden')) {
    closeMobileMenu(false);
  } else {
    openMobileMenu();
  }
});

mobileMenuBackdrop.addEventListener('click', () => closeMobileMenu(false));

document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    closeMobileMenu(false);
  });
});

if (mobileMenuWaLink) {
  mobileMenuWaLink.addEventListener('click', () => {
    closeMobileMenu(false);
  });
}

mqDesktopNav.addEventListener('change', (e) => {
  if (e.matches && !mobileMenu.classList.contains('hidden')) {
    closeMobileMenu(false);
  }
});

if (layananChipsContainer) {
  layananChipsContainer.addEventListener('click', (e) => {
    const chip = e.target.closest('.service-chip');
    if (!chip) return;
    setSelectedService(chip.dataset.value);
  });

  layananChipsContainer.addEventListener('keydown', (e) => {
    const currentChip = e.target.closest('.service-chip');
    if (!currentChip) return;
    const idx = serviceChips.indexOf(currentChip);
    if (idx === -1) return;

    let targetChip = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
      targetChip = serviceChips[(idx + 1) % serviceChips.length];
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
      targetChip = serviceChips[(idx - 1 + serviceChips.length) % serviceChips.length];
    } else if (e.key === 'Home') {
      targetChip = serviceChips[0];
    } else if (e.key === 'End') {
      targetChip = serviceChips[serviceChips.length - 1];
    }

    if (targetChip) {
      e.preventDefault();
      targetChip.focus();
      setSelectedService(targetChip.dataset.value);
    }
  });
}

[inputNama, inputLokasi, inputUkuran, inputCatatan].forEach((el) => {
  el.addEventListener('input', updateWaPreview);
  el.addEventListener('change', updateWaPreview);
});

waForm.addEventListener('submit', (e) => {
  e.preventDefault();
  window.open(buildWaUrl(), '_blank', 'noopener,noreferrer');
});

copyWaBtn.addEventListener('click', () => {
  copyText(buildWaMessage(), 'Pesan WhatsApp berhasil disalin');
});

copyAddressBtn.addEventListener('click', () => {
  copyText(FULL_ADDRESS, 'Alamat bengkel berhasil disalin');
});

// Init
renderServices();
setSelectedService(inputLayanan.value || 'Pagar Minimalis');
syncOverlayState();

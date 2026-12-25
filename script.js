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
const copyWaBtn = document.getElementById('copy-wa-btn');
const copyAddressBtn = document.getElementById('copy-address-btn');
const toastEl = document.getElementById('toast');

const layananPickerWrapper = document.getElementById('layanan-picker-wrapper');
const layananTrigger = document.getElementById('layanan-trigger');
const layananTriggerText = document.getElementById('layanan-trigger-text');
const layananTriggerChevron = document.getElementById('layanan-trigger-chevron');
const layananBackdrop = document.getElementById('layanan-backdrop');
const layananPanel = document.getElementById('layanan-panel');
const layananCloseBtn = document.getElementById('layanan-close-btn');
const layananListbox = document.getElementById('layanan-listbox');
const pickerOptions = Array.from(document.querySelectorAll('.picker-option'));

const mqDesktopPicker = window.matchMedia('(min-width: 640px)');
const mqDesktopNav = window.matchMedia('(min-width: 768px)');

const OPTION_ACTIVE_CLASSES = ['bg-stone-100', 'text-iron', 'font-semibold'];
const OPTION_INACTIVE_CLASSES = ['text-steel', 'font-normal', 'hover:bg-stone-50', 'hover:text-iron'];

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
  const isMobileMenuOpen = mobileMenu.classList.contains('is-open');
  const isPickerOpen = layananPanel.classList.contains('is-open');
  const isMobileSheetOpen = isPickerOpen && !mqDesktopPicker.matches;
  const shouldLockScroll = isModalOpen || isMobileMenuOpen || isMobileSheetOpen;

  document.documentElement.classList.toggle('overflow-hidden', shouldLockScroll);
  document.body.classList.toggle('overflow-hidden', shouldLockScroll);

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
  if (layananPanel.classList.contains('is-open')) {
    closeServicePicker(false);
  }
  mobileMenu.classList.add('is-open');
  mobileMenuBackdrop.classList.add('is-open');
  mobileMenu.setAttribute('aria-hidden', 'false');
  mobileMenuBtn.setAttribute('aria-expanded', 'true');
  mobileMenuBtn.setAttribute('aria-label', 'Tutup menu navigasi');
  iconMenu.classList.add('hidden');
  iconClose.classList.remove('hidden');
  syncOverlayState();
}

function closeMobileMenu(restoreFocus = false) {
  mobileMenu.classList.remove('is-open');
  mobileMenuBackdrop.classList.remove('is-open');
  mobileMenu.setAttribute('aria-hidden', 'true');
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
  const matched = pickerOptions.find((opt) => opt.dataset.value === value) || pickerOptions[0];
  if (!matched) return;
  const selectedVal = matched.dataset.value;

  inputLayanan.value = selectedVal;
  layananTriggerText.textContent = selectedVal;

  pickerOptions.forEach((opt) => {
    const isActive = opt.dataset.value === selectedVal;
    opt.setAttribute('aria-selected', String(isActive));
    OPTION_ACTIVE_CLASSES.forEach((cls) => opt.classList.toggle(cls, isActive));
    OPTION_INACTIVE_CLASSES.forEach((cls) => opt.classList.toggle(cls, !isActive));
    const checkIcon = opt.querySelector('.picker-check');
    if (checkIcon) {
      checkIcon.classList.toggle('opacity-100', isActive);
      checkIcon.classList.toggle('opacity-0', !isActive);
    }
  });

  updateWaPreview();
}

function openServicePicker() {
  if (mobileMenu.classList.contains('is-open')) {
    closeMobileMenu(false);
  }
  layananPanel.classList.add('is-open');
  layananBackdrop.classList.add('is-open');
  layananPanel.setAttribute('aria-hidden', 'false');
  layananTrigger.setAttribute('aria-expanded', 'true');
  layananTriggerChevron.classList.add('rotate-180');
  syncOverlayState();

  const activeOpt = pickerOptions.find((opt) => opt.dataset.value === inputLayanan.value);
  if (activeOpt) {
    requestAnimationFrame(() => {
      activeOpt.scrollIntoView({ block: 'nearest' });
    });
  }
}

function closeServicePicker(restoreFocus = false) {
  layananPanel.classList.remove('is-open');
  layananBackdrop.classList.remove('is-open');
  layananPanel.setAttribute('aria-hidden', 'true');
  layananTrigger.setAttribute('aria-expanded', 'false');
  layananTriggerChevron.classList.remove('rotate-180');
  syncOverlayState();
  if (restoreFocus) {
    layananTrigger.focus();
  }
}

function openModal(serviceId, triggerEl) {
  const item = SERVICES.find((s) => s.id === serviceId);
  if (!item) return;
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

function updateWaPreview() {
  waPreview.textContent = buildWaMessage();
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
  if (layananPanel.classList.contains('is-open')) {
    closeServicePicker(true);
    return;
  }
  if (!serviceModal.classList.contains('hidden')) {
    closeModal(true);
    return;
  }
  if (mobileMenu.classList.contains('is-open')) {
    closeMobileMenu(true);
  }
});

modalFillFormBtn.addEventListener('click', () => {
  if (currentModalService) {
    setSelectedService(currentModalService.name);
  }
  closeModal(false);
  document.getElementById('konsultasi').scrollIntoView({ behavior: 'smooth' });
  inputNama.focus({ preventScroll: true });
});

mobileMenuBtn.addEventListener('click', () => {
  if (mobileMenu.classList.contains('is-open')) {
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
  if (e.matches && mobileMenu.classList.contains('is-open')) {
    closeMobileMenu(false);
  }
});

layananTrigger.addEventListener('click', () => {
  if (layananPanel.classList.contains('is-open')) {
    closeServicePicker(false);
  } else {
    openServicePicker();
  }
});

layananTrigger.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (!layananPanel.classList.contains('is-open')) {
      openServicePicker();
    }
    const currentIndex = pickerOptions.findIndex((opt) => opt.dataset.value === inputLayanan.value);
    const fallbackIndex = e.key === 'ArrowDown' ? 0 : pickerOptions.length - 1;
    const targetOpt = pickerOptions[currentIndex >= 0 ? currentIndex : fallbackIndex];
    if (targetOpt) targetOpt.focus();
  }
});

layananListbox.addEventListener('click', (e) => {
  const optionBtn = e.target.closest('.picker-option');
  if (!optionBtn) return;
  setSelectedService(optionBtn.dataset.value);
  closeServicePicker(true);
});

layananListbox.addEventListener('keydown', (e) => {
  const currentOpt = e.target.closest('.picker-option');
  if (!currentOpt) return;
  const idx = pickerOptions.indexOf(currentOpt);
  if (idx === -1) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    const next = pickerOptions[(idx + 1) % pickerOptions.length];
    next.focus();
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    const prev = pickerOptions[(idx - 1 + pickerOptions.length) % pickerOptions.length];
    prev.focus();
  } else if (e.key === 'Home') {
    e.preventDefault();
    pickerOptions[0].focus();
  } else if (e.key === 'End') {
    e.preventDefault();
    pickerOptions[pickerOptions.length - 1].focus();
  }
});

layananCloseBtn.addEventListener('click', () => closeServicePicker(true));
layananBackdrop.addEventListener('click', () => closeServicePicker(true));

document.addEventListener('click', (e) => {
  if (!layananPanel.classList.contains('is-open')) return;
  if (!layananPickerWrapper.contains(e.target)) {
    closeServicePicker(false);
  }
});

mqDesktopPicker.addEventListener('change', () => {
  syncOverlayState();
});

[inputNama, inputLokasi, inputUkuran, inputCatatan].forEach((el) => {
  el.addEventListener('input', updateWaPreview);
  el.addEventListener('change', updateWaPreview);
});

waForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = buildWaMessage();
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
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

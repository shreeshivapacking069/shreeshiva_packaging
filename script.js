document.addEventListener('DOMContentLoaded', () => {
    // 1. Category Filtering Setup
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryCards = document.querySelectorAll('.gallery-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            galleryCards.forEach(card => {
                if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                    card.classList.remove('hide');
                } else {
                    card.classList.add('hide');
                }
            });
        });
    });

    // 2. Full-Screen Lightbox Popup Setup (Large View & Scroll Zoom)
    const modal = document.getElementById('imageModal');
    const modalImg1 = document.getElementById('modalImage1') || document.getElementById('modalImage');
    const modalImg2 = document.getElementById('modalImage2');
    const captionText = document.getElementById('modalCaption');
    const closeModal = document.querySelector('.modal-close');

    // --- Zoom Variables and Reset Function ---
    let currentZoom = 1;

    function resetZoom() {
        currentZoom = 1;
        if (modalImg1) modalImg1.style.transform = 'scale(1)';
        if (modalImg2) modalImg2.style.transform = 'scale(1)';
    }

    // Direct card selector to guarantee detection
    document.querySelectorAll('.gallery-card').forEach(card => {
        card.addEventListener('click', () => {
            const img = card.querySelector('.gallery-img img');
            const title = card.querySelector('.gallery-info h4');
            const secondaryImgSrc = card.getAttribute('data-secondary');

            if (modal && modalImg1 && img) {
                resetZoom(); // Har baar opening par Zoom 1x par reset hoga
                modal.classList.add('active');
                modalImg1.src = img.src;

                if (secondaryImgSrc && modalImg2) {
                    modalImg2.src = secondaryImgSrc;
                    modalImg2.style.display = 'block';
                } else if (modalImg2) {
                    modalImg2.style.display = 'none';
                }

                if (captionText) {
                    captionText.innerText = title ? title.innerText : '';
                }
            }
        });
    });

    // 3. Mouse Wheel (Scroll) se Zoom In / Zoom Out Feature
    if (modal) {
        modal.addEventListener('wheel', (e) => {
            e.preventDefault();

            // Wheel Upar (Zoom In), Wheel Niche (Zoom Out)
            if (e.deltaY < 0) {
                currentZoom = Math.min(currentZoom + 0.2, 4); // Max 4x Zoom
            } else {
                currentZoom = Math.max(1, currentZoom - 0.2); // Min 1x Zoom
            }

            if (modalImg1) modalImg1.style.transform = `scale(${currentZoom})`;
            if (modalImg2) modalImg2.style.transform = `scale(${currentZoom})`;
        }, { passive: false });
    }

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            if (modal) {
                modal.classList.remove('active');
                resetZoom();
            }
        });
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal || e.target.classList.contains('modal-images-wrapper')) {
                modal.classList.remove('active');
                resetZoom();
            }
        });
    }
    // /* Variant View Details -> Modal & WhatsApp Pre-fill */
const modalSpecs = document.getElementById('modalSpecs');

document.querySelectorAll('.btn-view-details').forEach((btn) => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.variant-card');
    if (!card) return;
    const img = card.querySelector('.variant-media img');
    const title = card.querySelector('h4');
    const gsm = card.getAttribute('data-gsm') || '';
    const size = card.getAttribute('data-size') || '';
    const moq = card.getAttribute('data-moq') || '';

    if (modal && modalImg1 && img) {
      resetZoom();
      modal.classList.add('active');
      modalImg1.src = img.src;
      if (modalImg2) modalImg2.style.display = 'none';
      if (captionText && title) captionText.innerText = title.innerText;
      if (modalSpecs) modalSpecs.innerText = `GSM: ${gsm} • Size: ${size} • MOQ: ${moq}`;
    }
  });
});

document.querySelectorAll('.btn-wa-mini').forEach((link) => {
  link.addEventListener('click', () => {
    const detailsField = document.getElementById('details');
    const product = link.getAttribute('data-product');
    if (detailsField && product) {
      detailsField.value = `Variant: ${product}`;
    }
  });
});
});

// --- Direct WhatsApp Order Form Script ---
document.addEventListener('DOMContentLoaded', function() {
    const whatsappForm = document.getElementById('whatsappForm');

    if (whatsappForm) {
        whatsappForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const category = document.getElementById('category').value;
            const quantity = document.getElementById('quantity').value.trim();
            const details = document.getElementById('details').value.trim() || 'Koi extra detail nahi hai';

            const fileInput = document.getElementById('designFile');
            const hasPhoto = (fileInput && fileInput.files.length > 0) ? "Haan (Chat mein attach ki hai)" : "Nahi";

            const whatsappNum = "919882678332"; 

            const message = `*Naya Order Inquiry - Shree Shiva Ent.*\n\n` +
                `*Naam:* ${encodeURIComponent(name)}\n` +
                `*Phone:* ${encodeURIComponent(phone)}\n` +
                `*Category:* ${encodeURIComponent(category)}\n` +
                `*Quantity:* ${encodeURIComponent(quantity)}\n` +
                `*Sample Photo:* ${encodeURIComponent(hasPhoto)}\n` +
                `*Details:* ${encodeURIComponent(details)}`;

            const whatsappURL = `https://wa.me/${whatsappNum}?text=${message}`;
            window.open(whatsappURL, '_blank');
        });
    }
});
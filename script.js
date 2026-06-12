const galleryImages = [
  'picture/gallery-1.png',
  'picture/gallery-2.png',
  'picture/gallery-3.png',
  'picture/gallery-4.png',
  'picture/gallery-5.png',
];

const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
let currentIndex = 0;

document.querySelectorAll('.gallery-item').forEach((item) => {
  item.addEventListener('click', () => {
    currentIndex = Number(item.dataset.index);
    openLightbox(currentIndex);
  });
});

document.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev').addEventListener('click', () => {
  currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
  openLightbox(currentIndex);
});
document.querySelector('.lightbox-next').addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % galleryImages.length;
  openLightbox(currentIndex);
});

lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) closeLightbox();
});

document.addEventListener('keydown', (event) => {
  if (lightbox.hidden) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') {
    currentIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
    openLightbox(currentIndex);
  }
  if (event.key === 'ArrowRight') {
    currentIndex = (currentIndex + 1) % galleryImages.length;
    openLightbox(currentIndex);
  }
});

function openLightbox(index) {
  lightboxImage.src = galleryImages[index];
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

document.querySelectorAll('.btn-copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
      showToast('계좌번호가 복사되었습니다.');
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      showToast('계좌번호가 복사되었습니다.');
    }
  });
});

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), 2000);
}

const slider = document.getElementById('gallery-slider');
const dots = document.querySelectorAll('.gallery-dot');

if (slider && dots.length > 0) {
  slider.addEventListener('scroll', () => {
    const slide = slider.querySelector('.gallery-slide');
    if (!slide) return;
    const slideWidth = slide.offsetWidth;
    const gap = parseFloat(getComputedStyle(slider).gap) || 0;
    const index = Math.round(slider.scrollLeft / (slideWidth + gap));
    
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === index);
    });
  });
  
  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      const slide = slider.querySelector('.gallery-slide');
      if (!slide) return;
      const slideWidth = slide.offsetWidth;
      const gap = parseFloat(getComputedStyle(slider).gap) || 0;
      slider.scrollTo({
        left: (slideWidth + gap) * i,
        behavior: 'smooth'
      });
    });
  });
}

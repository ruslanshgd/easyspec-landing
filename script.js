document.addEventListener('DOMContentLoaded', function () {
  var nav = document.querySelector('.nav');

  // Лёгкая тень у навигации при скролле
  if (nav) {
    window.addEventListener('scroll', function () {
      nav.style.boxShadow = window.scrollY > 80 ? '0 1px 8px rgba(0,0,0,0.04)' : 'none';
    });
  }

  // Плавный скролл по якорям
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Иконки lucide
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // Лайтбокс для изображений
  var modal = document.getElementById('img-modal');
  var modalImg = modal && modal.querySelector('.img-modal-img');

  function openModal(src, srcset) {
    if (!modal || !modalImg) return;
    modalImg.src = src;
    modalImg.srcset = srcset || '';
    modal.removeAttribute('hidden');
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.img-preview-trigger').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var src = this.getAttribute('data-src');
      var srcset = this.getAttribute('data-srcset');
      if (src) openModal(src, srcset);
    });
  });

  if (modal) {
    var backdrop = modal.querySelector('.img-modal-backdrop');
    var closeBtn = modal.querySelector('.img-modal-close');
    if (backdrop) backdrop.addEventListener('click', closeModal);
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('is-open')) {
        closeModal();
      }
    });
  }
});


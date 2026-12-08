(function () {
  'use strict';

  var tabItems = document.querySelectorAll('.tab-item');
  var rows = document.querySelectorAll('.list-row');
  var instantSection = document.querySelector('[data-section="instant"]');
  var customSection = document.querySelector('[data-section="custom-all"]');

  function applyFilter(filterKey) {
    var i;
    for (i = 0; i < tabItems.length; i++) {
      var btn = tabItems[i];
      var active = btn.getAttribute('data-filter') === filterKey;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    }

    var instantVisible = 0;
    var customVisible = 0;

    for (i = 0; i < rows.length; i++) {
      var row = rows[i];
      var cat = row.getAttribute('data-category');
      var show = filterKey === 'all' || cat === filterKey;
      row.classList.toggle('is-hidden', !show);
      if (show) {
        if (cat === 'instant') {
          instantVisible += 1;
        } else {
          customVisible += 1;
        }
      }
    }

    if (instantSection) {
      instantSection.classList.toggle('is-hidden', instantVisible === 0);
    }
    if (customSection) {
      customSection.classList.toggle('is-hidden', customVisible === 0);
    }
  }

  for (var i = 0; i < tabItems.length; i++) {
    tabItems[i].addEventListener('click', function () {
      applyFilter(this.getAttribute('data-filter') || 'all');
    });
  }

  function openModal(modalId) {
    var el = document.getElementById(modalId);
    if (!el) return;
    el.hidden = false;
    var closeBtn = el.querySelector('.modal-close');
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closeModal(modalId) {
    var el = document.getElementById(modalId);
    if (!el) return;
    el.hidden = true;
  }

  function closeAllModals() {
    var modals = document.querySelectorAll('.modal-backdrop');
    for (var m = 0; m < modals.length; m++) {
      modals[m].hidden = true;
    }
  }

  var openGuideBtn = document.getElementById('openGuideBtn');
  var openGuideInlineBtn = document.getElementById('openGuideInlineBtn');
  var openStartupBtn = document.getElementById('openStartupBtn');

  if (openGuideBtn) {
    openGuideBtn.addEventListener('click', function () {
      openModal('guideModal');
    });
  }
  if (openGuideInlineBtn) {
    openGuideInlineBtn.addEventListener('click', function () {
      openModal('guideModal');
    });
  }
  if (openStartupBtn) {
    openStartupBtn.addEventListener('click', function () {
      openModal('startupModal');
    });
  }

  var closeBtns = document.querySelectorAll('[data-close-modal]');
  for (var c = 0; c < closeBtns.length; c++) {
    closeBtns[c].addEventListener('click', function () {
      closeModal(this.getAttribute('data-close-modal'));
    });
  }

  var backdrops = document.querySelectorAll('.modal-backdrop');
  for (var b = 0; b < backdrops.length; b++) {
    backdrops[b].addEventListener('click', function (ev) {
      if (ev.target === this) {
        this.hidden = true;
      }
    });
  }

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') {
      closeAllModals();
    }
  });
})();

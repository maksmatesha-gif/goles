// ========== Sticky bar ==========
const sticky = document.getElementById('sticky');
if (sticky) {
  window.addEventListener('scroll', () => {
    sticky.classList.toggle('is-visible', window.scrollY > 380);
  }, { passive: true });
}

// ========== Modals ==========
document.querySelectorAll('[data-modal]').forEach(btn => {
  btn.addEventListener('click', () => {
    const id = 'modal-' + btn.dataset.modal;
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});

document.querySelectorAll('[data-close]').forEach(el => {
  el.addEventListener('click', () => {
    const modal = el.closest('.modal');
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  });
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal[aria-hidden="false"]').forEach(m => {
      m.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }
});

// ========== Forms (demo success) ==========
document.querySelectorAll('form').forEach(form => {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const original = btn.textContent;
    btn.disabled = true;
    btn.textContent = 'Отправляем...';

    setTimeout(() => {
      form.innerHTML = '<p style="text-align:center;font-weight:700;color:#22C55E;padding:16px 0;margin:0">Спасибо! Мы свяжемся с вами в ближайшее время.</p>';
    }, 500);
  });
});

// ========== Quiz ==========
const quizRoot = document.querySelector('.quiz');
if (quizRoot) {
  let brand = '';
  let service = '';

  const steps = quizRoot.querySelectorAll('.quiz__step');
  const showStep = (n) => {
    steps.forEach(s => s.classList.remove('is-active'));
    const target = quizRoot.querySelector(`[data-step="${n}"]`);
    if (target) target.classList.add('is-active');
  };

  // Brand select
  quizRoot.querySelectorAll('[data-step="1"] .quiz__opt').forEach(btn => {
    btn.addEventListener('click', () => {
      brand = btn.dataset.value;
      quizRoot.querySelectorAll('[data-step="1"] .quiz__opt').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      setTimeout(() => showStep(2), 180);
    });
  });

  // Service select
  quizRoot.querySelectorAll('[data-step="2"] .quiz__opt').forEach(btn => {
    btn.addEventListener('click', () => {
      service = btn.dataset.value;
      quizRoot.querySelectorAll('[data-step="2"] .quiz__opt').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      setTimeout(() => showStep(3), 180);
    });
  });

  // Back buttons
  quizRoot.querySelectorAll('[data-back]').forEach(btn => {
    btn.addEventListener('click', () => {
      const current = quizRoot.querySelector('.quiz__step.is-active');
      const step = Number(current.dataset.step);
      if (step > 1) showStep(step - 1);
    });
  });

  // Quiz form success → done step
  const quizForm = document.getElementById('quizForm');
  if (quizForm) {
    quizForm.addEventListener('submit', e => {
      e.preventDefault();
      e.stopImmediatePropagation();
      const btn = quizForm.querySelector('button[type="submit"]');
      btn.disabled = true;
      btn.textContent = 'Отправляем...';
      // Here you would send: brand, service, phone, channel
      setTimeout(() => showStep('done'), 500);
    }, true);
  }
}

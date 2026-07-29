// Ton Fast food — site interactions

document.addEventListener('DOMContentLoaded', function () {

  // Mobile nav toggle
  var burger = document.querySelector('.burger');
  var navMenu = document.querySelector('.nav-menu');
  if (burger && navMenu) {
    burger.addEventListener('click', function () {
      navMenu.classList.toggle('open');
    });
    navMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { navMenu.classList.remove('open'); });
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var question = item.querySelector('.faq-question');
    var answer = item.querySelector('.faq-answer');
    question.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  // Testimonials slider
  var track = document.querySelector('.testimonials-track');
  if (track) {
    var slides = track.children.length;
    var index = 0;
    var prevBtn = document.querySelector('.testimonials-nav .prev');
    var nextBtn = document.querySelector('.testimonials-nav .next');

    function goTo(i) {
      index = (i + slides) % slides;
      track.style.transform = 'translateX(-' + (index * 100) + '%)';
    }
    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(index - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(index + 1); });

    setInterval(function () { goTo(index + 1); }, 5000);
  }

  // Newsletter form (front-end only — no backend connected yet)
  var newsletterForm = document.querySelector('.newsletter-form');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var btn = newsletterForm.querySelector('button');
      var original = btn.textContent;
      btn.textContent = 'Merci !';
      newsletterForm.querySelector('input').value = '';
      setTimeout(function () { btn.innerHTML = original; }, 2500);
    });
  }

  // Header shadow on scroll
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function () {
      header.style.boxShadow = window.scrollY > 10 ? '0 4px 18px rgba(0,0,0,.25)' : 'none';
    });
  }

  // Scroll-reveal animations (fade + slide up), with staggered delays for grouped items
  document.querySelectorAll('[data-reveal-group]').forEach(function (group) {
    Array.prototype.forEach.call(group.children, function (child, i) {
      child.classList.add('reveal');
      child.style.transitionDelay = (i * 0.09) + 's';
    });
  });

  if ('IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal').forEach(function (el) { revealObserver.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Animated count-up for stat numbers (30+, 100%, ...)
  var counters = document.querySelectorAll('.stat-number');
  if (counters.length && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var match = el.textContent.trim().match(/^(\d+)(.*)$/);
        if (match) {
          var target = parseInt(match[1], 10);
          var suffix = match[2];
          var duration = 1100;
          var startTime = null;
          requestAnimationFrame(function step(ts) {
            if (!startTime) startTime = ts;
            var progress = Math.min((ts - startTime) / duration, 1);
            el.textContent = Math.floor(progress * target) + suffix;
            if (progress < 1) requestAnimationFrame(step);
          });
        }
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { counterObserver.observe(el); });
  }
});

(function () {
  'use strict';
  var carousel = document.querySelector('.event-carousel');
  if (!carousel) return;
  var slides = Array.from(carousel.querySelectorAll('.event-slide'));
  var caption = carousel.querySelector('.event-carousel-caption');
  var position = carousel.querySelector('.event-position');
  var active = 1;
  function show(index) {
    active = (index + slides.length) % slides.length;
    var previous = (active + slides.length - 1) % slides.length;
    var next = (active + 1) % slides.length;
    slides.forEach(function (slide, i) {
      slide.hidden = i !== active && i !== previous && i !== next;
      slide.classList.toggle('is-active', i === active);
      slide.classList.toggle('is-prev', i === previous);
      slide.classList.toggle('is-next', i === next);
      slide.querySelector('button').setAttribute('aria-current', i === active ? 'true' : 'false');
    });
    caption.replaceChildren(slides[active].querySelector('template').content.cloneNode(true));
    position.textContent = (active + 1) + ' / ' + slides.length;
    carousel.dataset.activeIndex = String(active);
  }
  carousel.querySelector('.event-prev').addEventListener('click', function () { show(active - 1); });
  carousel.querySelector('.event-next').addEventListener('click', function () { show(active + 1); });
  slides.forEach(function (slide, i) { slide.querySelector('button').addEventListener('click', function () { show(i); }); });
  carousel.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); show(active + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  show(1);
}());

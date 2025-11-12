
const slides = document.querySelectorAll('.slides img');
let index = 0;

function showNextImage() {
  slides[index].classList.remove('active');
  slides[index].classList.add('exit');

  index = (index + 1) % slides.length;

  slides[index].classList.remove('exit');
  slides[index].classList.add('active');
}

setInterval(showNextImage, 3000); // change image every 3 seconds

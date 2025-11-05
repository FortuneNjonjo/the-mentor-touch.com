// Scroll Reveal Animation
function reveal() {
  let reveals = document.querySelectorAll('.reveal');
  for(let i=0; i<reveals.length; i++){
    let windowHeight = window.innerHeight;
    let elementTop = reveals[i].getBoundingClientRect().top;
    let elementVisible = 150;
    if(elementTop < windowHeight - elementVisible){
      reveals[i].classList.add('active');
    } else {
      reveals[i].classList.remove('active');
    }
  }
}
window.addEventListener('scroll', reveal);
reveal();

// Hamburger Menu
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('nav-active');
});
// Select all service cards
const cards = document.querySelectorAll('.service-card');

cards.forEach(card => {
  const imageSrc = card.getAttribute('data-image');

  card.addEventListener('mouseenter', () => {
    card.style.backgroundImage = `url(${imageSrc})`;
    card.style.backgroundSize = 'cover';
    card.style.backgroundPosition = 'center';
    card.querySelector('h3').style.opacity = 0;
    card.querySelector('p').style.opacity = 0;
  });

  card.addEventListener('mouseleave', () => {
    card.style.backgroundImage = '';
    card.querySelector('h3').style.opacity = 1;
    card.querySelector('p').style.opacity = 1;
  });
});
card.style.backgroundSize = 'cover';      // fills the card
card.style.backgroundPosition = 'center'; // centers the image
card.style.backgroundRepeat = 'no-repeat';
card.querySelector('h3').style.opacity = 0.8;
card.querySelector('p').style.opacity = 0.8;
document.getElementById('bookingForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const phone = document.getElementById('phone').value;
  const subject = document.getElementById('subject').value;
  const time = document.getElementById('time').value;

  // Message for WhatsApp
  const message = `New session booking:\nName: ${name}\nEmail: ${email}\nPhone: ${phone}\nSubject: ${subject}\nTime: ${time}`;

  // WhatsApp API link
  const waLink = `https://api.whatsapp.com/send?phone=263772917401&text=${encodeURIComponent(message)}`;

  // Optional: show confirmation message
  document.getElementById('formMessage').innerText = "Thank you! Click the link to send your booking:";
  const link = document.createElement('a');
  link.href = waLink;
  link.target = "_blank";
  link.innerText = "Send Booking via WhatsApp";
  document.getElementById('formMessage').appendChild(link);

  // Reset form
  document.getElementById('bookingForm').reset();
});

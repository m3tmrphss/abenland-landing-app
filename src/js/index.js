let adaptiveBtn = document.querySelector('.adaptive-btn');
let wrapperHeader = document.querySelector('.wrapper');
let pageBody = document.querySelector('body');
let header = document.querySelector('header');
let sections = document.querySelectorAll('section');

adaptiveBtn.addEventListener('click', () => {
    wrapperHeader.classList.toggle('active')
    pageBody.classList.toggle('no-scroll')
})

let  handleScroll = () => {
  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
}
window.addEventListener("scroll", handleScroll);



let observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target); 
        }
    });
}, { threshold: 0.2 });

sections.forEach(section => observer.observe(section));
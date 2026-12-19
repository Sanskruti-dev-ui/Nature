let currentIdex = 0;
const images = document.querySelectorAll('.carousel-image');
const carousel = document.querySelector('.carousel');
function showSlide(index) {
images.forEach((img, i)=>{

    img.classList.remove('active');
    if(i === index) {
     img.classList.add('active');

    }
});
}
function nextSlide() {
 currentIdex = ( currentIdex + 1 )% images.length;
 showSlide(currentIdex);
 }




 function prevSlide() {
 currentIdex = ( currentIdex - 1 + images.length)% images.length;
 showSlide(currentIdex);
 }
 
 // Add event listeners
 document.querySelector('.next').addEventListener('click',nextSlide);
 document.querySelector('.prev').addEventListener('click',prevSlide);

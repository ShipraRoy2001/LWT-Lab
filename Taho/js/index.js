const images = [
  'images/cat.jpg',
  'images/lion.jpg',
  'images/bird.jpg',
  'images/nature.jpg',
   
  
];
images.shift();

 images.unshift('images/picture1.jpg');

let currentIndex = 0;


function showImage(index) {
  const img = document.getElementById('slideImage');
  img.src = images[index];
}


function nextImage() {
  currentIndex = (currentIndex + 1) % images.length;
  showImage(currentIndex);
}


function prevImage() {
  currentIndex = (currentIndex - 1 + images.length) % images.length;
  showImage(currentIndex);
}

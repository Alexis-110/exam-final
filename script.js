
const images = [
    'photo1.jpg', 
    'photo2.jpg',
    'photo3.jpg',
    'photo4.jpg',
    'photo5.jpg',
    'photo6.jpg'
];

let currentIndex = 0; 
const slideImage = document.getElementById('slideImage');

// Fonction pour changer l'image affichée
function showSlide(index) {
    if (index >= images.length) {
        currentIndex = 0; // Revient au début
    } else if (index < 0) {
        currentIndex = images.length - 1; // Va à la fin
    } else {
        currentIndex = index;
    }
    slideImage.src = images[currentIndex]; 
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

document.addEventListener('DOMContentLoaded', () => {
    showSlide(currentIndex);
});
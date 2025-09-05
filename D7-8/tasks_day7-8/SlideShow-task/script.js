var currentIndex = 1;
const totalImages = 6;
var interval = null;

function showImage(index) {
    document.getElementById("slide").src = `images/${index}.jpg`;
}

function nextImage() {
    if (currentIndex < totalImages) {
        currentIndex++;
        showImage(currentIndex);
    }
}

function prevImage() {
    if (currentIndex > 1) {
        currentIndex--;
        showImage(currentIndex);
    }
}

function startSlideshow() {
    stopSlideshow();
    interval = setInterval(() => {
        currentIndex++;
        if (currentIndex > totalImages) {
            currentIndex = 1;
        }
        showImage(currentIndex);
    }, 2000);
}

function stopSlideshow() {
    clearInterval(interval);
}

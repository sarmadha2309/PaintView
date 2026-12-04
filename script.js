

const paintings = [
    {
        image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=800",
        title: "Abstract Art"
    },

    {
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
        title: "Classic Painting"
    },

    {
        image: "https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?w=800",
        title: "Colorful Artwork"
    },

    {
        image: "https://images.unsplash.com/photo-1549490349-8643362247b5?w=800",
        title: "Modern Art"
    },

    {
        image: "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=800",
        title: "Creative Painting"
    }
];

let currentIndex = 0;



function displayPainting() {

    document.getElementById("painting").src =
        paintings[currentIndex].image;

    document.getElementById("caption").textContent =
        paintings[currentIndex].title;

    document.getElementById("count").textContent =
        "Painting " + (currentIndex + 1) +
        " of " + paintings.length;
}



function nextPainting() {

    currentIndex++;

    if (currentIndex >= paintings.length) {
        currentIndex = 0;
    }

    displayPainting();
}



function previousPainting() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = paintings.length - 1;
    }

    displayPainting();
}
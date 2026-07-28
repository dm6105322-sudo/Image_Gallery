/* =========================================
   GLOBAL VARIABLES
========================================= */

const gallery = document.getElementById("gallery");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxTitle = document.getElementById("lightboxTitle");

const lightboxDescription =
    document.getElementById("lightboxDescription");

const searchInput =
    document.getElementById("searchInput");

const noResults =
    document.getElementById("noResults");

const themeBtn =
    document.getElementById("themeBtn");

const imageUpload =
    document.getElementById("imageUpload");


let currentIndex = 0;

let zoomLevel = 1;

let slideshowInterval = null;

let visibleImages = [];

let currentFilter = "all";


/* =========================================
   GET GALLERY ITEMS
========================================= */

function getGalleryItems() {

    return Array.from(
        document.querySelectorAll(".gallery-item")
    );

}


/* =========================================
   UPDATE VISIBLE IMAGES
========================================= */

function updateVisibleImages() {

    visibleImages = getGalleryItems()
        .filter(item => {

            const category =
                item.dataset.category;

            const title =
                item.dataset.title.toLowerCase();

            const search =
                searchInput.value.toLowerCase();

            const categoryMatch =
                currentFilter === "all" ||
                category === currentFilter;

            const searchMatch =
                title.includes(search);

            return categoryMatch && searchMatch;

        });

}


/* =========================================
   SEARCH
========================================= */

searchInput.addEventListener(
    "input",
    function () {

        filterGallery();

    }
);


/* =========================================
   CATEGORY FILTER
========================================= */

document
    .querySelectorAll(".category-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                document
                    .querySelectorAll(".category-btn")
                    .forEach(btn =>
                        btn.classList.remove("active")
                    );

                this.classList.add("active");

                currentFilter =
                    this.dataset.category;

                filterGallery();

            }

        );

    });


/* =========================================
   FILTER GALLERY
========================================= */

function filterGallery() {

    const items =
        getGalleryItems();

    let found = 0;

    const search =
        searchInput.value.toLowerCase();


    items.forEach(item => {

        const category =
            item.dataset.category;

        const title =
            item.dataset.title.toLowerCase();


        const categoryMatch =
            currentFilter === "all" ||
            category === currentFilter;


        const searchMatch =
            title.includes(search);


        if (categoryMatch && searchMatch) {

            item.style.display = "";

            found++;

        } else {

            item.style.display = "none";

        }

    });


    noResults.style.display =
        found === 0
            ? "block"
            : "none";


    updateVisibleImages();

}


/* =========================================
   OPEN LIGHTBOX
========================================= */

function openLightbox(index) {

    updateVisibleImages();

    currentIndex = index;

    showImage();

    lightbox.classList.add("active");

    document.body.style.overflow = "hidden";

}


/* =========================================
   SHOW IMAGE
========================================= */

function showImage() {

    if (visibleImages.length === 0) return;


    if (currentIndex < 0) {

        currentIndex =
            visibleImages.length - 1;

    }


    if (
        currentIndex >=
        visibleImages.length
    ) {

        currentIndex = 0;

    }


    const item =
        visibleImages[currentIndex];


    const image =
        item.querySelector("img");


    lightboxImage.src =
        image.src;


    lightboxImage.alt =
        image.alt;


    lightboxTitle.textContent =
        item.dataset.title;


    lightboxDescription.textContent =
        item.dataset.description;


    resetZoom();

}


/* =========================================
   CLOSE LIGHTBOX
========================================= */

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

    stopSlideshow();

}


/* =========================================
   NEXT IMAGE
========================================= */

function nextImage() {

    currentIndex++;

    showImage();

}


/* =========================================
   PREVIOUS IMAGE
========================================= */

function previousImage() {

    currentIndex--;

    showImage();

}


document
    .getElementById("nextBtn")
    .addEventListener(
        "click",
        nextImage
    );


document
    .getElementById("prevBtn")
    .addEventListener(
        "click",
        previousImage
    );


document
    .getElementById("closeBtn")
    .addEventListener(
        "click",
        closeLightbox
    );


/* =========================================
   VIEW BUTTONS
========================================= */

document
    .querySelectorAll(".view-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const item =
                    this.closest(".gallery-item");


                updateVisibleImages();


                currentIndex =
                    visibleImages.indexOf(item);


                showImage();


                lightbox.classList.add(
                    "active"
                );


                document.body.style.overflow =
                    "hidden";

            }

        );

    });


/* =========================================
   FAVORITE / LIKE
========================================= */

document
    .querySelectorAll(".favorite-btn")
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                this.classList.toggle("liked");


                if (
                    this.classList.contains(
                        "liked"
                    )
                ) {

                    this.textContent =
                        "♥";

                } else {

                    this.textContent =
                        "♡";

                }

            }

        );

    });


/* =========================================
   ZOOM IN
========================================= */

document
    .getElementById("zoomInBtn")
    .addEventListener(
        "click",
        function () {

            zoomLevel += 0.2;

            lightboxImage.style.transform =
                `scale(${zoomLevel})`;

        }

    );


/* =========================================
   ZOOM OUT
========================================= */

document
    .getElementById("zoomOutBtn")
    .addEventListener(
        "click",
        function () {

            zoomLevel -= 0.2;


            if (zoomLevel < 1) {

                zoomLevel = 1;

            }


            lightboxImage.style.transform =
                `scale(${zoomLevel})`;

        }

    );


/* =========================================
   RESET ZOOM
========================================= */

function resetZoom() {

    zoomLevel = 1;

    lightboxImage.style.transform =
        "scale(1)";

}


document
    .getElementById("resetZoomBtn")
    .addEventListener(
        "click",
        resetZoom
    );


/* =========================================
   IMAGE FILTERS
========================================= */

document
    .querySelectorAll(
        ".filter-tools button"
    )
    .forEach(button => {

        button.addEventListener(
            "click",
            function () {

                const filter =
                    this.dataset.filter;


                lightboxImage.style.filter =
                    getFilterValue(filter);

            }

        );

    });


function getFilterValue(filter) {

    switch (filter) {

        case "grayscale":

            return "grayscale(100%)";


        case "sepia":

            return "sepia(100%)";


        case "blur":

            return "blur(4px)";


        case "brightness":

            return "brightness(1.5)";


        case "contrast":

            return "contrast(1.5)";


        default:

            return "none";

    }

}


/* =========================================
   SLIDESHOW
========================================= */

const slideshowBtn =
    document.getElementById(
        "slideshowBtn"
    );


function startSlideshow() {

    slideshowInterval =
        setInterval(
            nextImage,
            3000
        );


    slideshowBtn.textContent =
        "⏸️ Stop Slideshow";

}


function stopSlideshow() {

    clearInterval(
        slideshowInterval
    );


    slideshowInterval =
        null;


    slideshowBtn.textContent =
        "▶️ Slideshow";

}


slideshowBtn.addEventListener(
    "click",
    function () {

        if (slideshowInterval) {

            stopSlideshow();

        } else {

            startSlideshow();

        }

    }

);


/* =========================================
   DARK MODE
========================================= */

themeBtn.addEventListener(
    "click",
    function () {

        document.body.classList.toggle(
            "dark-mode"
        );


        if (
            document.body.classList.contains(
                "dark-mode"
            )
        ) {

            themeBtn.textContent =
                "☀️";

        } else {

            themeBtn.textContent =
                "🌙";

        }

    }

);


/* =========================================
   DOWNLOAD IMAGE
========================================= */

document
    .getElementById("downloadBtn")
    .addEventListener(
        "click",
        function () {

            const link =
                document.createElement("a");


            link.href =
                lightboxImage.src;


            link.download =
                "gallery-image.jpg";


            link.click();

        }

    );


/* =========================================
   SHARE IMAGE
========================================= */

document
    .getElementById("shareBtn")
    .addEventListener(
        "click",
        async function () {

            if (
                navigator.share
            ) {

                await navigator.share({

                    title:
                        lightboxTitle.textContent,

                    text:
                        lightboxDescription
                            .textContent,

                    url:
                        lightboxImage.src

                });

            } else {

                alert(
                    "Sharing is not supported on this browser."
                );

            }

        }

    );


/* =========================================
   FULLSCREEN
========================================= */

document
    .getElementById("fullscreenBtn")
    .addEventListener(
        "click",
        function () {

            if (
                lightboxImage.requestFullscreen
            ) {

                lightboxImage.requestFullscreen();

            }

        }

    );


/* =========================================
   GRID VIEW
========================================= */

document
    .getElementById("gridViewBtn")
    .addEventListener(
        "click",
        function () {

            gallery.classList.remove(
                "list-view",
                "masonry-view"
            );

        }

    );


/* =========================================
   LIST VIEW
========================================= */

document
    .getElementById("listViewBtn")
    .addEventListener(
        "click",
        function () {

            gallery.classList.remove(
                "masonry-view"
            );

            gallery.classList.add(
                "list-view"
            );

        }

    );


/* =========================================
   MASONRY VIEW
========================================= */

document
    .getElementById("masonryViewBtn")
    .addEventListener(
        "click",
        function () {

            gallery.classList.remove(
                "list-view"
            );

            gallery.classList.add(
                "masonry-view"
            );

        }

    );


/* =========================================
   IMAGE UPLOAD
========================================= */

document
    .getElementById("uploadBtn")
    .addEventListener(
        "click",
        function () {

            imageUpload.click();

        }

    );


imageUpload.addEventListener(
    "change",
    function (event) {

        const file =
            event.target.files[0];


        if (!file) return;


        const imageURL =
            URL.createObjectURL(file);


        const newItem =
            document.createElement(
                "article"
            );


        newItem.className =
            "gallery-item";


        newItem.dataset.category =
            "travel";


        newItem.dataset.title =
            file.name;


        newItem.dataset.description =
            "Uploaded Image";


        newItem.innerHTML = `

            <div class="image-container">

                <img
                    src="${imageURL}"
                    alt="${file.name}"
                >

                <button
                    class="favorite-btn"
                >
                    ♡
                </button>

                <div class="image-overlay">

                    <h3>
                        ${file.name}
                    </h3>

                    <p>
                        Uploaded Image
                    </p>

                    <button
                        class="view-btn"
                    >
                        👁️ View
                    </button>

                </div>

            </div>

        `;


        gallery.appendChild(
            newItem
        );


        addDynamicEvents(
            newItem
        );


        filterGallery();

    }

);


/* =========================================
   DYNAMIC IMAGE EVENTS
========================================= */

function addDynamicEvents(item) {


    const viewButton =
        item.querySelector(
            ".view-btn"
        );


    viewButton.addEventListener(
        "click",
        function () {

            updateVisibleImages();

            currentIndex =
                visibleImages.indexOf(item);

            showImage();

            lightbox.classList.add(
                "active"
            );

        }

    );


    const favoriteButton =
        item.querySelector(
            ".favorite-btn"
        );


    favoriteButton.addEventListener(
        "click",
        function () {

            this.classList.toggle(
                "liked"
            );


            this.textContent =
                this.classList.contains(
                    "liked"
                )
                    ? "♥"
                    : "♡";

        }

    );

}


/* =========================================
   KEYBOARD NAVIGATION
========================================= */

document.addEventListener(
    "keydown",
    function (event) {

        if (
            !lightbox.classList.contains(
                "active"
            )
        ) return;


        if (
            event.key === "ArrowRight"
        ) {

            nextImage();

        }


        if (
            event.key === "ArrowLeft"
        ) {

            previousImage();

        }


        if (
            event.key === "Escape"
        ) {

            closeLightbox();

        }

    }

);


/* =========================================
   MOBILE SWIPE
========================================= */

let touchStartX = 0;

let touchEndX = 0;


lightbox.addEventListener(
    "touchstart",
    function (event) {

        touchStartX =
            event.changedTouches[0]
                .screenX;

    }

);


lightbox.addEventListener(
    "touchend",
    function (event) {

        touchEndX =
            event.changedTouches[0]
                .screenX;


        handleSwipe();

    }

);


function handleSwipe() {

    const difference =
        touchStartX -
        touchEndX;


    if (
        Math.abs(difference) < 50
    ) return;


    if (
        difference > 0
    ) {

        nextImage();

    } else {

        previousImage();

    }

}


/* =========================================
   CLOSE LIGHTBOX OUTSIDE IMAGE
========================================= */

lightbox.addEventListener(
    "click",
    function (event) {

        if (
            event.target === lightbox
        ) {

            closeLightbox();

        }

    }

);


/* =========================================
   INITIALIZE
========================================= */

filterGallery();
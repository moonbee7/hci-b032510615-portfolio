
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menu = document.getElementById("menuToggle");
    const nav = document.getElementById("navLinks");

    const links = [...document.querySelectorAll(".nav-links a")];

    if (menu && nav) {
        menu.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("open");

            menu.setAttribute("aria-expanded", String(isOpen));
            menu.textContent = isOpen ? "✕" : "☰";
        });

        links.forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("open");

                menu.setAttribute("aria-expanded", "false");
                menu.textContent = "☰";
            });
        });
    }


    // =====================================
    // 2. ACTIVE NAVIGATION
    // =====================================

    const currentPage =
        window.location.pathname.split("/").filter(Boolean).pop() || "index.html";

    links.forEach(link => {
        const linkPage = link.getAttribute("href");

        link.classList.remove("active");

        if (
            linkPage === currentPage &&
            !link.classList.contains("nav-cta-mobile")
        ) {
            link.classList.add("active");
        }
    });



    // =====================================
    // 3. REVEAL ANIMATION
    // =====================================

    const revealEls = document.querySelectorAll(".reveal, .panel");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    observer.unobserve(entry.target);
                }

            });

        }, { threshold: 0.14 });

        revealEls.forEach(element => {
            revealObserver.observe(element);
        });

    } else {
        revealEls.forEach(element => {
            element.classList.add("visible");
        });
    }

    // =====================================
    // 4. SCROLL PROGRESS BAR
    // =====================================

    const progressBar = document.getElementById("progressBar");

    function updateProgress() {

        const maxScroll =
            document.documentElement.scrollHeight - window.innerHeight;

        if (progressBar) {
            const progress =
                maxScroll > 0 ? (window.scrollY / maxScroll) * 100 : 0;

            progressBar.style.width = progress + "%";
        }
    }

    window.addEventListener("scroll", updateProgress, {
        passive: true
    });

    updateProgress();


    // =====================================
    // 5. CERTIFICATE FILTER
    // =====================================

    const filterButtons =
        document.querySelectorAll(".certificate-filter");

    const certificateCards =
        document.querySelectorAll(".certificate-card");

    function filterCertificates(filter) {

        certificateCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }

        });
    }

    if (filterButtons.length > 0 && certificateCards.length > 0) {

        // Show all certificates by default
        filterCertificates("all");

        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                filterButtons.forEach(btn => {
                    btn.classList.remove("active");
                });

                button.classList.add("active");

                filterCertificates(button.dataset.filter);

            });

        });
    }

    // =====================================
    // 6. EXPERIENCE IMAGE LIGHTBOX
    // =====================================

    const experienceImages =
        document.querySelectorAll(".experience-img");

    const experienceLightbox =
        document.getElementById("experienceLightbox");

    const lightboxImage =
        document.getElementById("lightboxImage");

    const lightboxClose =
        document.querySelector(".lightbox-close");

    if (experienceLightbox && lightboxImage) {

        experienceImages.forEach(image => {

            image.addEventListener("click", () => {
                lightboxImage.src = image.src;
                lightboxImage.alt = image.alt;

                experienceLightbox.classList.add("active");
            });

        });

        lightboxClose?.addEventListener("click", () => {
            experienceLightbox.classList.remove("active");
        });

        experienceLightbox.addEventListener("click", event => {

            if (event.target === experienceLightbox) {
                experienceLightbox.classList.remove("active");
            }

        });

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                experienceLightbox.classList.remove("active");
            }

        });
    }


    // =====================================
    // 7. MERVMAP INTERACTIVE GALLERY
    // =====================================

    const mervOpenButton =
        document.getElementById("openMervmapGallery");

    const mervDialog =
        document.getElementById("mervmapGallery");

    const mervMainImage =
        document.getElementById("mervMainImage");

    const mervCaption =
        document.getElementById("mervImageCaption");

    const mervThumbnails = [
        ...document.querySelectorAll(
            "#mervmapGallery .gallery-thumbnails img"
        )
    ];

    const mervPrev =
        document.getElementById("mervPrev");

    const mervNext =
        document.getElementById("mervNext");

    if (
        mervOpenButton &&
        mervDialog &&
        mervMainImage &&
        mervThumbnails.length > 0
    ) {

        let currentIndex = 0;

        function showMervImage(index) {

            currentIndex =
                (index + mervThumbnails.length) % mervThumbnails.length;

            const selected = mervThumbnails[currentIndex];

            mervMainImage.src = selected.src;
            mervMainImage.alt = selected.alt;

            if (mervCaption) {
                mervCaption.textContent =
                    selected.dataset.caption || "";
            }

            mervThumbnails.forEach((image, i) => {
                image.classList.toggle("active", i === currentIndex);
            });
        }

        mervOpenButton.addEventListener("click", () => {
            mervDialog.showModal();
            showMervImage(0);
        });

        mervThumbnails.forEach((image, index) => {
            image.addEventListener("click", () => {
                showMervImage(index);
            });
        });

        mervPrev?.addEventListener("click", () => {
            showMervImage(currentIndex - 1);
        });

        mervNext?.addEventListener("click", () => {
            showMervImage(currentIndex + 1);
        });

        mervDialog.addEventListener("click", event => {

            if (event.target === mervDialog) {
                mervDialog.close();
            }

        });
    }


    // =====================================
    // 8. MYPETCARE INTERACTIVE GALLERY
    // =====================================

    const mypetOpenButton =
        document.getElementById("openMypetcareGallery");

    const mypetDialog =
        document.getElementById("mypetcareGallery");

    const mypetMainImage =
        document.getElementById("mypetMainImage");

    const mypetCaption =
        document.getElementById("mypetImageCaption");

    const mypetThumbnails = [
        ...document.querySelectorAll(
            "#mypetcareGallery .gallery-thumbnails img"
        )
    ];

    const mypetPrev =
        document.getElementById("mypetPrev");

    const mypetNext =
        document.getElementById("mypetNext");

    if (
        mypetOpenButton &&
        mypetDialog &&
        mypetMainImage &&
        mypetThumbnails.length > 0
    ) {

        let currentIndex = 0;
        let touchStartX = 0;

        function showMypetImage(index) {

            currentIndex =
                (index + mypetThumbnails.length) % mypetThumbnails.length;

            const selected = mypetThumbnails[currentIndex];

            mypetMainImage.src = selected.src;
            mypetMainImage.alt = selected.alt;

            if (mypetCaption) {
                mypetCaption.textContent =
                    selected.dataset.caption || "";
            }

            mypetThumbnails.forEach((image, i) => {
                image.classList.toggle("active", i === currentIndex);
            });
        }

        mypetOpenButton.addEventListener("click", () => {
            mypetDialog.showModal();
            showMypetImage(0);
        });

        mypetThumbnails.forEach((image, index) => {
            image.addEventListener("click", () => {
                showMypetImage(index);
            });
        });

        mypetPrev?.addEventListener("click", () => {
            showMypetImage(currentIndex - 1);
        });

        mypetNext?.addEventListener("click", () => {
            showMypetImage(currentIndex + 1);
        });

        document.addEventListener("keydown", event => {

            if (!mypetDialog.open) return;

            if (event.key === "ArrowRight") {
                showMypetImage(currentIndex + 1);
            }

            if (event.key === "ArrowLeft") {
                showMypetImage(currentIndex - 1);
            }

        });

        mypetMainImage.addEventListener("touchstart", event => {
            touchStartX = event.changedTouches[0].screenX;
        }, { passive: true });

        mypetMainImage.addEventListener("touchend", event => {

            const difference =
                event.changedTouches[0].screenX - touchStartX;

            if (Math.abs(difference) > 50) {
                showMypetImage(
                    difference < 0
                        ? currentIndex + 1
                        : currentIndex - 1
                );
            }

        }, { passive: true });

        mypetDialog.addEventListener("click", event => {

            if (event.target === mypetDialog) {
                mypetDialog.close();
            }

        });
    }


    // =====================================
    // 9. SIGNBIM INTERACTIVE GALLERY
    // =====================================

    const bimOpenButton =
        document.getElementById("openBimGallery");

    const bimDialog =
        document.getElementById("bimGallery");

    const bimMainImage =
        document.getElementById("bimMainImage");

    const bimCaption =
        document.getElementById("bimImageCaption");

    const bimThumbnails = [
        ...document.querySelectorAll(
            "#bimGallery .gallery-thumbnails img"
        )
    ];

    const bimPrev =
        document.getElementById("bimPrev");

    const bimNext =
        document.getElementById("bimNext");

    if (bimOpenButton && bimDialog) {

        if (bimMainImage && bimThumbnails.length > 0) {

            let currentIndex = 0;
            let touchStartX = 0;

            function showBimImage(index) {

                currentIndex =
                    (index + bimThumbnails.length) % bimThumbnails.length;

                const selected = bimThumbnails[currentIndex];

                bimMainImage.src = selected.src;
                bimMainImage.alt = selected.alt;

                if (bimCaption) {
                    bimCaption.textContent =
                        selected.dataset.caption || "";
                }

                bimThumbnails.forEach((image, i) => {
                    image.classList.toggle("active", i === currentIndex);
                });
            }

            bimOpenButton.addEventListener("click", () => {
                bimDialog.showModal();
                showBimImage(0);
            });

            bimThumbnails.forEach((image, index) => {
                image.addEventListener("click", () => {
                    showBimImage(index);
                });
            });

            bimPrev?.addEventListener("click", () => {
                showBimImage(currentIndex - 1);
            });

            bimNext?.addEventListener("click", () => {
                showBimImage(currentIndex + 1);
            });

            document.addEventListener("keydown", event => {

                if (!bimDialog.open) return;

                if (event.key === "ArrowRight") {
                    showBimImage(currentIndex + 1);
                }

                if (event.key === "ArrowLeft") {
                    showBimImage(currentIndex - 1);
                }

            });

            bimMainImage.addEventListener("touchstart", event => {
                touchStartX = event.changedTouches[0].screenX;
            }, { passive: true });

            bimMainImage.addEventListener("touchend", event => {

                const difference =
                    event.changedTouches[0].screenX - touchStartX;

                if (Math.abs(difference) > 50) {
                    showBimImage(
                        difference < 0
                            ? currentIndex + 1
                            : currentIndex - 1
                    );
                }

            }, { passive: true });

        } else {

            // Open details dialog without image gallery
            bimOpenButton.addEventListener("click", () => {
                bimDialog.showModal();
            });

        }

        bimDialog.addEventListener("click", event => {

            if (event.target === bimDialog) {
                bimDialog.close();
            }

        });
    }

});



// =====================================
// 10. CERTIFICATE IMAGE LIGHTBOX
// =====================================
document.addEventListener("DOMContentLoaded", () => {
    const certificateGrid = document.querySelector(".certificate-grid");

    if (!certificateGrid) return;

    const lightbox = document.createElement("div");
    lightbox.className = "certificate-lightbox";

    lightbox.innerHTML = `
        <button class="lightbox-close" aria-label="Close">&times;</button>

        <button class="lightbox-nav lightbox-prev" aria-label="Previous certificate">
            &#10094;
        </button>

        <img src="" alt="Certificate Preview">

        <button class="lightbox-nav lightbox-next" aria-label="Next certificate">
            &#10095;
        </button>

        <span class="lightbox-counter">01 / 01</span>
    `;

    document.body.appendChild(lightbox);

    const previewImage = lightbox.querySelector("img");
    const closeButton = lightbox.querySelector(".lightbox-close");
    const previousButton = lightbox.querySelector(".lightbox-prev");
    const nextButton = lightbox.querySelector(".lightbox-next");
    const counter = lightbox.querySelector(".lightbox-counter");

    let visibleImages = [];
    let currentIndex = 0;

    function getVisibleImages() {
        return [...certificateGrid.querySelectorAll(".certificate-card")]
            .filter(card => card.style.display !== "none")
            .map(card => card.querySelector(".certificate-image img"))
            .filter(Boolean);
    }

    function showCertificate(index) {
        if (!visibleImages.length) return;

        currentIndex = (index + visibleImages.length) % visibleImages.length;

        const image = visibleImages[currentIndex];

        previewImage.src = image.src;
        previewImage.alt = image.alt || "Certificate Preview";

        counter.textContent =
            `${String(currentIndex + 1).padStart(2, "0")} / ${String(visibleImages.length).padStart(2, "0")}`;

        const hasMultipleImages = visibleImages.length > 1;

        previousButton.style.display = hasMultipleImages ? "flex" : "none";
        nextButton.style.display = hasMultipleImages ? "flex" : "none";
    }

    certificateGrid.addEventListener("click", event => {
        const image = event.target.closest(".certificate-image img");

        if (!image) return;

        visibleImages = getVisibleImages();
        currentIndex = visibleImages.indexOf(image);

        if (currentIndex === -1) return;

        showCertificate(currentIndex);
        lightbox.classList.add("active");
        document.body.style.overflow = "hidden";
    });

    function closeLightbox() {
        lightbox.classList.remove("active");
        document.body.style.overflow = "";
        previewImage.src = "";
    }

    previousButton.addEventListener("click", () => {
        showCertificate(currentIndex - 1);
    });

    nextButton.addEventListener("click", () => {
        showCertificate(currentIndex + 1);
    });

    closeButton.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", event => {
        if (!lightbox.classList.contains("active")) return;

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            showCertificate(currentIndex + 1);
        }

        if (event.key === "ArrowLeft") {
            showCertificate(currentIndex - 1);
        }
    });
});

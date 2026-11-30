document.addEventListener("DOMContentLoaded", function () {
    /* ===== EXTRA #3: MANUAL IMAGE CAROUSEL (NO AUTOPLAY) ===== */
    const slides = [
        { src: "images/queen_ii.jpg", alt: "Queen II album cover showing four band members in a diamond pose", caption: "1 / 9 — Queen II (1974): Dark dramatic diamond portrait" },
        { src: "images/sheer_heart_attack.jpg", alt: "Sheer Heart Attack album cover with a close-up portrait of the band", caption: "2 / 9 — Sheer Heart Attack (1974): Featuring Killer Queen" },
        { src: "images/a_night_at_the_opera.jpg", alt: "A Night at the Opera album cover with the Queen crest on white", caption: "3 / 9 — A Night at the Opera (1975): Home of Bohemian Rhapsody" },
        { src: "images/a_day_at_the_races.jpg", alt: "A Day at the Races album cover with the Queen crest on black", caption: "4 / 9 — A Day at the Races (1976): Inverted black crest artwork" },
        { src: "images/news_of_the_world.jpg", alt: "News of the World album cover illustrating a giant robot holding the band", caption: "5 / 9 — News of the World (1977): Giant Frank the Robot illustration" },
        { src: "images/jazz.jpg", alt: "Jazz album cover featuring bold concentric black and pink circles", caption: "6 / 9 — Jazz (1978): Concentric circular pop-art cover" },
        { src: "images/the_game.jpg", alt: "The Game album cover showing the band against a silver backdrop", caption: "7 / 9 — The Game (1980): Silver monochrome studio portrait" },
        { src: "images/innuendo.jpg", alt: "Innuendo album cover illustrating a jester juggling planets", caption: "8 / 9 — Innuendo (1991): Grandville-inspired juggling jester" },
        { src: "images/made_in_heaven.jpg", alt: "Made in Heaven album cover featuring Freddie Mercury statue by Lake Geneva", caption: "9 / 9 — Made in Heaven (1995): Sunrise tribute in Montreux" }
    ];

    const carouselImg = document.getElementById("carousel-img");
    const carouselCaption = document.getElementById("carousel-caption");
    const prevBtn = document.getElementById("prev-btn");
    const nextBtn = document.getElementById("next-btn");

    if (carouselImg && prevBtn && nextBtn) {
        let currentIndex = 0;

        function renderSlide(index) {
            carouselImg.src = slides[index].src;
            carouselImg.alt = slides[index].alt;
            carouselCaption.textContent = slides[index].caption;
        }

        prevBtn.addEventListener("click", function () {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            renderSlide(currentIndex);
        });

        nextBtn.addEventListener("click", function () {
            currentIndex = (currentIndex + 1) % slides.length;
            renderSlide(currentIndex);
        });
    }

    /* ===== EXTRA #4A: CUSTOM JS ALBUM ERA FILTER (DOM MANIPULATION) ===== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const albumCards = document.querySelectorAll(".album-card");
    const filterStatus = document.getElementById("filter-status");

    if (filterButtons.length > 0 && albumCards.length > 0) {
        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                filterButtons.forEach(function (btn) {
                    btn.classList.remove("active");
                });
                button.classList.add("active");

                const selectedEra = button.getAttribute("data-filter");
                let visibleCount = 0;

                albumCards.forEach(function (card) {
                    const cardEra = card.getAttribute("data-era");
                    if (selectedEra === "all" || cardEra === selectedEra) {
                        card.classList.remove("hidden");
                        visibleCount++;
                    } else {
                        card.classList.add("hidden");
                    }
                });

                filterStatus.textContent =
                    selectedEra === "all"
                        ? "Showing all " + visibleCount + " albums."
                        : "Showing " + visibleCount + " album(s) from the " + selectedEra + ".";
            });
        });
    }

    /* ===== EXTRA #4B: CUSTOM JS FORM VALIDATION & LIVE DOM UPDATE ===== */
    const fanForm = document.getElementById("fan-form");
    const feedback = document.getElementById("form-feedback");
    const fanWallList = document.getElementById("fan-wall-list");

    if (fanForm && feedback && fanWallList) {
        fanForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("fan-name").value.trim();
            const album = document.getElementById("fav-album").value;
            const song = document.getElementById("fav-song").value.trim();

            if (name.length < 2) {
                feedback.textContent = "Please enter your name (at least 2 characters).";
                feedback.className = "form-feedback error";
                return;
            }
            if (album === "") {
                feedback.textContent = "Please choose a favorite Queen album.";
                feedback.className = "form-feedback error";
                return;
            }
            if (song.length < 2) {
                feedback.textContent = "Please enter a song title.";
                feedback.className = "form-feedback error";
                return;
            }

            const newItem = document.createElement("li");
            const strongName = document.createElement("strong");
            strongName.textContent = name;
            const emSong = document.createElement("em");
            emSong.textContent = '"' + song + '"';

            newItem.appendChild(strongName);
            newItem.appendChild(document.createTextNode(" recommends "));
            newItem.appendChild(emSong);
            newItem.appendChild(document.createTextNode(" from " + album + "."));

            fanWallList.prepend(newItem);

            feedback.textContent = "Thank you! Your recommendation has been added to the Fan Wall.";
            feedback.className = "form-feedback success";
            fanForm.reset();
        });
    }
});
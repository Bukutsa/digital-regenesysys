
document.addEventListener("DOMContentLoaded", () => {

    const browseBtn = document.querySelector(".btn");
    if (browseBtn) {
        browseBtn.addEventListener("click", (e) => {
            e.preventDefault();
            window.location.href = "browse.html";
        });
    }

    const currentPage = window.location.pathname.split("/").pop();
    const navLinks = document.querySelectorAll(".nav-links a");
    navLinks.forEach(link => {
        const href = link.getAttribute("href");
        if (href === currentPage || (currentPage === "" && href === "index.html")) {

            link.classList.add("active");
        }
    });

    const hero = document.querySelector(".hero-content");
    if (hero) {
        setTimeout(() => {
            hero.classList.add("show");
        }, 300);
    }

    const cards = document.querySelectorAll(".art-card");
    cards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-8px)";
            card.style.transition = ".3s ease";
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0)";
        });
    });

  
    const hearts = document.querySelectorAll(".wishlist");
    hearts.forEach(heart => {
        heart.addEventListener("click", () => {
            heart.classList.toggle("liked");
        });
    });

  
    const search = document.getElementById("searchInput");
    if (search) {
        search.addEventListener("keyup", () => {
            const value = search.value.toLowerCase();
            document.querySelectorAll(".art-card").forEach(card => {
                const title = card.querySelector("h3");
                if (!title) return;
                if (title.textContent.toLowerCase().includes(value)) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    }

    const newsletter = document.getElementById("newsletterForm");
    if (newsletter) {
        newsletter.addEventListener("submit", function (e) {
            e.preventDefault();
            alert("Thank you for subscribing to House of Khabeyeka!");
            newsletter.reset();
        });
    }


    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth"

                });

            }

        });

    });

});
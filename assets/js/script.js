// Bootstrap Custom Validation
document.addEventListener("DOMContentLoaded", function () {

    /* ======================================================
       FORM VALIDATION
    ====================================================== */

    const forms = document.querySelectorAll('.needs-validation');

    Array.from(forms).forEach(function (form) {
        form.addEventListener('submit', function (event) {

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            } else {
                event.preventDefault();

                // Show success message
                const successMessage = document.getElementById("successMessage");
                successMessage.classList.remove("d-none");

                // Reset form after short delay
                setTimeout(() => {
                    form.reset();
                    form.classList.remove('was-validated');
                }, 1000);
            }

            form.classList.add('was-validated');

        }, false);
    });


    /* ======================================================
       DARK MODE TOGGLE
    ====================================================== */

    const themeToggle = document.getElementById("themeToggle");

    // Load saved theme
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        themeToggle.textContent = "☀️";
    }

    themeToggle.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            themeToggle.textContent = "☀️";
        } else {
            localStorage.setItem("theme", "light");
            themeToggle.textContent = "🌙";
        }
    });


    /* ======================================================
       NAVBAR ACTIVE LINK ON SCROLL
    ====================================================== */

    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");

    window.addEventListener("scroll", function () {

        let current = "";

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;

            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach(link => {
            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + current) {
                link.classList.add("active");
            }
        });

    });

});

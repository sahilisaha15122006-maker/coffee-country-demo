const faders = document.querySelectorAll(".fade");

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.3
});

faders.forEach(fade => observer.observe(fade));

window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

window.addEventListener("scroll", () => {
    const scrollBar = document.getElementById("scroll-bar");
    const height = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = (window.scrollY / height) * 100 + "%";
});
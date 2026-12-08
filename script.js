// باز و بسته کردن منوی موبایل

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

// بستن منو پس از انتخاب یک گزینه

const menuItems = document.querySelectorAll(".nav-links a");

menuItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});

// نمایش پیام فرم تماس

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    formMessage.textContent =
        "پیام شما در این نسخه آزمایشی ثبت شد. برای ارسال واقعی باید فرم به یک سرویس متصل شود.";

    contactForm.reset();
});
// ظاهر شدن بخش‌ها هنگام اسکرول

const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
}, {
    threshold: 0.15
});

sections.forEach(function(section) {
    section.classList.add("reveal");
    observer.observe(section);
});
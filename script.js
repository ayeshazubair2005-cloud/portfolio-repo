document.addEventListener('DOMContentLoaded', () => {

    // 1. THEME TOGGLE
    const themeBtn = document.getElementById('theme-toggle');
    const html = document.documentElement;
    const savedTheme = localStorage.getItem('user-theme');
    if (savedTheme) html.setAttribute('data-theme', savedTheme);

    themeBtn.addEventListener('click', () => {
        const currentTheme = html.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        html.setAttribute('data-theme', newTheme);
        localStorage.setItem('user-theme', newTheme);
    });

    // 2. FILTERING
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projects = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelector('.filter-btn.active').classList.remove('active');
            btn.classList.add('active');
            const filter = btn.dataset.filter;
            projects.forEach(p => {
                if (filter === 'all' || p.classList.contains(filter)) {
                    p.classList.remove('hide');
                } else {
                    p.classList.add('hide');
                }
            });
        });
    });

    // 3. MOBILE MENU
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    hamburger.addEventListener('click', () => navMenu.classList.toggle('active'));

    // 4. PEACEFUL SCROLL REVEAL
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = "0";
        section.style.transform = "translateY(30px)";
        section.style.transition = "all 0.8s ease-out";
        observer.observe(section);
    });

    // 5. CONTACT FORM
    const form = document.getElementById('contact-form');
    const msg = document.getElementById('form-msg');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        btn.innerText = "Sending Peacefully...";
        setTimeout(() => {
            msg.innerHTML = "✓ Success! Your message has reached me.";
            msg.className = "success";
            form.reset();
            btn.innerText = "Message Sent";
            btn.style.background = "#10b981";
        }, 1500);
    });
});
// ==========================================
// Interactive Logic & Micro-interactions
// Ankit Manhas - UI/UX Portfolio
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme Toggle (Dark / Light Mode)
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
        });
    }

    // 2. Navbar Scroll Shadow & Active Link Highlight
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        if (navbar) {
            if (window.scrollY > 40) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }

        // Active Section ScrollSpy
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Copy Email to Clipboard with Toast Notification
    const copyEmailBtn = document.getElementById('btn-copy-email');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            const emailText = 'ankitmanhas40@gmail.com';
            navigator.clipboard.writeText(emailText).then(() => {
                showToast('Email address copied to clipboard!');
            }).catch(err => {
                showToast('Email: ankitmanhas40@gmail.com');
            });
        });
    }

    function showToast(message) {
        if (toastMsg && toast) {
            toastMsg.textContent = message;
            toast.classList.add('show');
            setTimeout(() => {
                toast.classList.remove('show');
            }, 3000);
        }
    }

    // 4. Curriculum Vitae (Resume) Modal Drawer
    const btnOpenCv = document.getElementById('btn-open-cv');
    const btnCloseCv = document.getElementById('btn-close-cv');
    const cvModal = document.getElementById('cv-modal');

    if (btnOpenCv && cvModal) {
        btnOpenCv.addEventListener('click', () => {
            cvModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    }

    if (btnCloseCv && cvModal) {
        btnCloseCv.addEventListener('click', () => {
            cvModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        cvModal.addEventListener('click', (e) => {
            if (e.target === cvModal) {
                cvModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    // 5. Interactive 3D Parallax Card Movement on MouseMove
    const heroCard = document.querySelector('.hero-main-card');
    const heroVisualWrapper = document.querySelector('.hero-visual-wrapper');

    if (heroVisualWrapper && heroCard && window.innerWidth > 1024) {
        heroVisualWrapper.addEventListener('mousemove', (e) => {
            const rect = heroVisualWrapper.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            const rotateX = (-y / rect.height) * 15;
            const rotateY = (x / rect.width) * 15;

            heroCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        heroVisualWrapper.addEventListener('mouseleave', () => {
            heroCard.style.transform = 'perspective(1000px) rotateY(-4deg) rotateX(2deg) scale3d(1, 1, 1)';
        });
    }
});

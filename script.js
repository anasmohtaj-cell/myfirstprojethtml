
    // ===== 1. Hamburger Menu =====
    function toggleMenu() {
        document.getElementById('nav-links').classList.toggle('active');
    }

    // إغلاق القائمة لما تكليك على رابط
    document.querySelectorAll('#nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            document.getElementById('nav-links').classList.remove('active');
        });
    });

    // ===== 2. Smooth Scroll =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ===== 3. Typing Effect =====
    const typingElement = document.querySelector('.typing');
    const text = "Anas MOUHTAJ";
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            typingElement.textContent += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }

    typeWriter();

    // ===== 4. Scroll Animations =====
// ===== 4. Scroll Animations + Skill Bars =====
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');

            // Animate skill bars
            entry.target.querySelectorAll('.skill-fill').forEach(bar => {
                const width = bar.dataset.width;
                bar.style.width = '0%';
                setTimeout(() => {
                    bar.style.width = width;
                }, 1000);
            });
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('section, .project-card, .skill-card').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

    // ===== 5. Active Nav Link =====
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('#nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active-link');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active-link');
            }
        });
    });
 // ===== 6. Contact Form =====
    function sendMessage(e) {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.textContent = 'Sent!';
        btn.style.backgroundColor = '#238636';
        setTimeout(() => {
            btn.textContent = 'Send Message';
            e.target.reset();
        }, 3000);
    }
    // ===== 7. Filter Projects =====
function filterProjects(tag) {
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    document.querySelectorAll('.project-card').forEach(card => {
        if (tag === 'all' || card.dataset.tags.includes(tag)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}
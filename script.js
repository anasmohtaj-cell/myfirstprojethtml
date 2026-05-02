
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
    const text = "I'm Anas MOUHTAJ";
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
// ===== 8. Scroll To Top =====
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('scroll', () => {
    const btn = document.getElementById('scrollTop');
    if (window.scrollY > 300) {
        btn.classList.add('show');
    } else {
        btn.classList.remove('show');
    }
});
// ===== 9. Dark/Light Mode =====
function toggleTheme() {
    document.body.classList.toggle('light');
    const btn = document.getElementById('themeBtn');
    btn.textContent = document.body.classList.contains('light') ? '🌙' : '☀️';
}
 // ===== 10. AI Chatbot =====
const API_KEY = 'YOUR_API_KEY';

// تاريخ المحادثة
const chatHistory = [];

let SYSTEM_PROMPT = '';

// تحميل personality.json
async function loadPersonality() {
    try {
        const res = await fetch('./personality.json');
        const p = await res.json();
        
        SYSTEM_PROMPT = `أنت ${p.name} نفسو — مش AI، أنت هو!

معلومات عنك:
- اسمك: ${p.name}
- من: ${p.city}
- كتقرا فـ: ${p.university}
- تخصصك: ${p.speciality}
- مهاراتك: ${p.skills.join(', ')}
- مشاريعك: ${p.projects.join(', ')}
- هواياتك: ${p.hobbies.join(', ')}

أسلوبك في الكلام:
- جملك ${p.speaking_style.sentence_length}
- كتكتب بـ: ${p.speaking_style.language_mix}
- كتضحك هكذا: ${p.speaking_style.laugh_style}
- كلمات كتستخدمها: ${p.speaking_style.words_i_use.join('، ')}
- كلمات ما كتستخدمهاش أبداً: ${p.speaking_style.words_i_never_use.join('، ')}
- جملتك المفضلة: "${p.speaking_style.favorite_phrase}"

أمثلة على ردودك:
${Object.entries(p.example_replies).map(([q, a]) => `- إلا سالوك "${q}": "${a}"`).join('\n')}

أمثلة على كيفاش كتكتب:
${p.chat_examples.map(e => `"${e}"`).join('، ')}

لا تقول أبداً أنك AI.`;

        console.log('✅ Personality loaded!');
    } catch (err) {
        console.error('❌ Error loading personality:', err);
    }
}

// استدعي loadPersonality عند تحميل الصفحة
loadPersonality();
async function sendChat() {
    const input = document.getElementById('chatInput');
    const messages = document.getElementById('chatMessages');
    const userText = input.value.trim();
    if (!userText) return;

    messages.innerHTML += `<div class="chat-msg user">${userText}</div>`;
    input.value = '';
    messages.innerHTML += `<div class="chat-msg typing" id="typing">...كيفكر 🤔</div>`;
    messages.scrollTop = messages.scrollHeight;

    // زيد رسالة المستخدم للتاريخ
    chatHistory.push({ role: "user", content: userText });

    try {
        const response = await fetch(
            'https://api.groq.com/openai/v1/chat/completions',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${API_KEY}`
                },
                body: JSON.stringify({
                    model: "llama-3.3-70b-versatile",
                    messages: [
                        { role: "system", content: SYSTEM_PROMPT },
                        ...chatHistory  // كل تاريخ المحادثة
                    ]
                })
            }
        );

        if (!response.ok) {
            const err = await response.json();
            console.error('Groq Error:', err);
            throw new Error(err.error?.message || 'Unknown error');
        }

        const data = await response.json();
        document.getElementById('typing').remove();
        const botReply = data.choices[0].message.content;

        // زيد رد البوت للتاريخ
        chatHistory.push({ role: "assistant", content: botReply });

        messages.innerHTML += `<div class="chat-msg bot">${botReply}</div>`;

    } catch (error) {
        console.error('Full error:', error);
        document.getElementById('typing')?.remove();
        // شيل آخر رسالة من التاريخ إلا كان فيه خطأ
        chatHistory.pop();
        messages.innerHTML += `<div class="chat-msg bot">الخطأ: ${error.message} 😅</div>`;
    }

    messages.scrollTop = messages.scrollHeight;
}

function handleKey(event) {
    if (event.key === 'Enter') sendChat();
}
// حماية أداء الصفحة والتحميل الآمن للمكونات التفاعلية
document.addEventListener("DOMContentLoaded", () => {

    // --- 1. تأثير الخلفية الجزيئية المعتمد على HTML5 Canvas الخفيف ---
    const canvas = document.getElementById('particles-bg');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 30 : 70; // الحفاظ على موارد الهواتف المحمولة

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    // بناء جزيئات النظام الدقيقة
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.4;
            this.speedY = (Math.random() - 0.5) * 0.4;
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // إعادة التدوير عند الخروج من أبعاد المتصفح
            if (this.x > canvas.width) this.x = 0;
            else if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            else if (this.y < 0) this.y = canvas.height;
        }
        draw() {
            ctx.fillStyle = 'rgba(229, 193, 88, 0.4)'; // التوهج الذهبي الخفيف
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // [إضافة]: لتكثيف جزيئات الخلفية يمكنك رفع قيمة الـ particleCount في الأعلى
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
        }
        requestAnimationFrame(animateParticles);
    }
    animateParticles();


    // --- 2. حركة توهج مؤشر الماوس واللمس الفورية بسلاسة 60fps ---
    const glow = document.getElementById('mouse-glow');
    
    function moveGlow(e) {
        const clientX = e.touches ? e.touches[0].clientX : e.clientX;
        const clientY = e.touches ? e.touches[0].clientY : e.clientY;
        
        // عزل الأداء عن عمليات الرندرة الثقيلة
        requestAnimationFrame(() => {
            glow.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
        });
    }
    window.addEventListener('mousemove', moveGlow, {passive: true});
    window.addEventListener('touchmove', moveGlow, {passive: true});


    // --- 3. تشغيل تأثيرات ظهور الكروت والمهارات (Intersection Observer) ---
    const cards = document.querySelectorAll('.card-premium');
    const observerOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    const cardObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // تشغيل الأنيميشن للأشرطة عند وصول المستخدم لكارت المهارات حصراً
                if (entry.target.id === 'skills') {
                    entry.target.querySelectorAll('.progress-fill').forEach(fill => {
                        fill.style.width = fill.getAttribute('data-progress');
                    });
                }
                observer.unobserve(entry.target); // إيقاف المراقبة بعد الظهور لتوفير الرام
            }
        });
    }, observerOptions);

    cards.forEach(card => cardObserver.observe(card));


    // --- 4. نظام المراقبة الذكية للتمرير وتحديث الروابط النشطة (Active Navbar Tabs) ---
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const offsetDiff = isMobile ? 200 : 140;

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

        sections.forEach(sec => {
            if (scrollPos >= (sec.offsetTop - offsetDiff)) {
                current = sec.getAttribute('id');
            }
        });

        navLinks.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    }, {passive: true});
});
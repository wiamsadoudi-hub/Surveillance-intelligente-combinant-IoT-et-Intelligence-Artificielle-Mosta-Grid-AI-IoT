 // 1. تفعيل التحريكات
        AOS.init({ duration: 1000, once: false, mirror: true });

        // 2. بيانات المكونات (ESP32, Sensors...)
        const comps = {
            'esp32': { name: 'ESP32 DevKit V1', desc: '"L\'unité centrale haute performance gérant l\'IA embarquée."', img: './esp32(13).jpeg' },
            'sensor1': { name: 'Capteurs SCT', desc: '"Mesure du courant MT."', img: './capteur de courant.jpeg' },
            'sensor2': { name: 'ZMPT', desc: '"Mesure de la tension MT."', img: './capteur de tension.jpeg' },
            'install': { name: 'Installation Poteau', desc: '"Boîtier étanche pour Mostaganem."', img: './boite.jpeg' }
        };

        // 4. وظيفة عرض تفاصيل IA
        function showDetails(type, element) {
            document.querySelectorAll('.ia-card').forEach(card => card.classList.remove('active-ia'));
            element.classList.add('active-ia');
            const box = document.getElementById('ia-details-box');
            box.style.display = 'block';
            setTimeout(() => {
                document.getElementById('ia-title').innerText = iaData[type].title;
                document.getElementById('ia-desc').innerText = iaData[type].desc;
                box.style.opacity = '1';
                box.style.transform = 'translateY(0)';
            }, 50);
        }

        // 5. وظيفة معرض الصور (Architecture)
        function animateStep(stepNumber, element) {
            const container = document.getElementById('gallery-container');
            container.style.display = 'flex';
            setTimeout(() => {
                container.style.opacity = '0.3';
                container.style.height = window.innerWidth <= 768 ? '350px' : '600px';
            }, 10);
            document.querySelectorAll('.gallery-item').forEach(item => item.classList.remove('expanded'));
            document.querySelectorAll('.step-card').forEach(card => card.classList.remove('active-card'));
            document.getElementById(`step-img-${stepNumber}`).classList.add('expanded');
            element.classList.add('active-card');
        }

        // 6. 🔥 منطق قائمة الموبايل (المكان الذي كان فيه الخطأ)
        const menuToggle = document.getElementById('menu-toggle');
        const navLinks = document.getElementById('nav-links');

        if (menuToggle) {
            menuToggle.addEventListener('click', function () {
                navLinks.classList.toggle('mobile-active'); // تبديل الكلاس
                const icon = this.querySelector('i');
                // تغيير شكل الأيقونة بين (Bars) و (X)
                if (navLinks.classList.contains('mobile-active')) {
                    icon.classList.replace('fa-bars', 'fa-times');
                } else {
                    icon.classList.replace('fa-times', 'fa-bars');
                }
            });
        }

        // إغلاق القائمة عند الضغط على الرابط
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('mobile-active');
                if (menuToggle) menuToggle.querySelector('i').classList.replace('fa-times', 'fa-bars');
            });
        });

        // 7. 🔥 تغيير لون الـ Navbar والأيقونة عند التمرير
        window.addEventListener('scroll', function () {
            const nav = document.getElementById('main-nav');
            const logo = document.getElementById('nav-logo');
            const menuIcon = document.querySelector('#menu-toggle i');

            if (window.scrollY > 100) {
                nav.classList.add('bg-white', 'shadow-md', 'py-3');
                nav.classList.remove('bg-transparent', 'py-4');
                logo.style.color = '#1e40af'; // أزرق
                if (menuIcon) menuIcon.style.setProperty('color', '#1e40af', 'important');
                document.querySelectorAll('.nav-link').forEach(l => l.style.color = '#334155'); // نصوص داكنة
            } else {
                nav.classList.remove('bg-white', 'shadow-md', 'py-3');
                nav.classList.add('bg-transparent', 'py-4');
                logo.style.color = 'white'; // أبيض
                if (menuIcon) menuIcon.style.setProperty('color', 'white', 'important');
                document.querySelectorAll('.nav-link').forEach(l => l.style.color = 'white'); // نصوص بيضاء
            }
        });
        /* Auto-load saved language */
        const savedLang = localStorage.getItem("lang") || "fr";
        applyLang(savedLang);
AOS.init({
  once: true,
  disable: 'mobile'
});
// حماية من أي overflow ناتج عن resize
window.addEventListener("resize", () => {
  document.body.style.overflowX = "hidden";
});









function showComp(comp, element) {
    // إزالة class "active" من كل بطاقة
    document.querySelectorAll('.tech-item').forEach(item => item.classList.remove('active'));
    // إضافة class "active" للبطاقة المضغوطة
    element.classList.add('active');

    // عناصر العرض
    const displayImg = document.getElementById('display-img');
    const displayName = document.getElementById('display-name');
    const displayDesc = document.getElementById('display-desc');

    // تحديث حسب البطاقة المختارة
    switch(comp) {
        case 'esp32':
            displayImg.src = './esp32(13).jpeg';
            displayName.textContent = 'ESP32 DevKit V1';
            displayDesc.textContent = "L'unité centrale haute performance gérant l'IA embarquée et le WiFi.";
            break;
        case 'sensor1':
            displayImg.src = './capteur de courant.jpeg'; // ضع صورة SCT هنا
            displayName.textContent = 'Capteurs SCT';
            displayDesc.textContent = "Mesure des ondes de courant sur les câbles MT.";
            break;
        case 'sensor2':
            displayImg.src = './capteur de tension.jpeg'; // ضع صورة ZMPT هنا
            displayName.textContent = 'Capteurs ZMPT';
            displayDesc.textContent = "Mesure des ondes de tension sur les câbles MT.";
            break;
        case 'install':
            displayImg.src = './boite.jpeg'; // ضع صورة التثبيت هنا
            displayName.textContent = 'Installation Terrain';
            displayDesc.textContent = "Boîtier étanche conçu pour une fixation directe sur les poteaux.";
            break;
    }
}


document.addEventListener('DOMContentLoaded', () => {

    

    // ==========================================

    // ១. មុខងារប្ដូរ Dark Mode / Light Mode 

    // ==========================================

    const themeBtn = document.getElementById('themeBtn');

    

    if (themeBtn) {

        // ឆែកមើលថាតើធ្លាប់ដូរទម្រង់ទុកក្នុងកម្មវិធីរុករក (Local Storage) ឬទេ

        if (localStorage.getItem('theme') === 'dark') {

            document.body.classList.add('dark-mode');

            const icon = themeBtn.querySelector('i');

            if (icon) icon.className = 'fas fa-sun';

        }



        themeBtn.addEventListener('click', () => {

            document.body.classList.toggle('dark-mode');

            const isDark = document.body.classList.contains('dark-mode');

            

            // ប្ដូររូប Icon ព្រះច័ន្ទ ឬព្រះអាទិត្យ 

            const icon = themeBtn.querySelector('i');

            if (icon) {

                icon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';

            }

            

            // រក្សាទុកជម្រើសរបស់អ្នកប្រើប្រាស់

            localStorage.setItem('theme', isDark ? 'dark' : 'light');

        });

    }



    // ==========================================

    // ២. មុខងារបញ្ជា បើក/បិទ ម៉ឺនុយលើទូរសព្ទ (Hamburger Menu)

    // ==========================================

    const menuBtn = document.getElementById('menuBtn');

    const navLinks = document.getElementById('navLinks');



    if (menuBtn && navLinks) {

        menuBtn.addEventListener('click', (e) => {

            e.stopPropagation();

            navLinks.classList.toggle('active');

            

            // ប្ដូររូបរាងសញ្ញា ☰ ទៅជាសញ្ញាខ្វែង X ពេលម៉ឺនុយបើក

            const icon = menuBtn.querySelector('i');

            if (icon) {

                if (navLinks.classList.contains('active')) {

                    icon.className = 'fas fa-times';

                } else {

                    icon.className = 'fas fa-bars';

                }

            }

        });



        // ចុចលើផ្ទៃខាងក្រៅម៉ឺនុយ ឱ្យវាបិទទៅវិញស្វ័យប្រវត្តិ

        document.addEventListener('click', (e) => {

            if (!navLinks.contains(e.target) && !menuBtn.contains(e.target)) {

                navLinks.classList.remove('active');

                const icon = menuBtn.querySelector('i');

                if (icon) icon.className = 'fas fa-bars';

            }

        });

    }



    // ==========================================

    // ៣. មុខងារផ្ញើសារទៅ Telegram Bot (ដំណើរការតែលើផេក Contact ទេ)

    // ==========================================

    const telForm = document.getElementById('telegramForm');

    if (telForm) {

        telForm.addEventListener('submit', function(e) {

            e.preventDefault();



            // ព័ត៌មានសម្ងាត់ Telegram របស់អ្នក

            const botToken = "8898908985:AAG9pivm64sWEndi98n2SQNb9UY_AmrV-1E"; 

            const chatId = "8908044111"; 



            const name = document.getElementById('name').value;

            const email = document.getElementById('email').value;

            const message = document.getElementById('message').value;



            const telegramMessage = `📩 *មានសារថ្មីពី Portfolio* \n\n👤 *ឈ្មោះ:* ${name}\n📧 *អ៊ីមែល:* ${email}\n💬 *សារ:* ${message}`;

            const url = `https://api.telegram.org/bot${botToken}/sendMessage`;



            fetch(url, {

                method: "POST",

                headers: { "Content-Type": "application/json" },

                body: JSON.stringify({

                    chat_id: chatId,

                    text: telegramMessage,

                    parse_mode: "Markdown"

                })

            })

            .then(response => {

                if (response.ok) {

                    alert("✨ សាររបស់អ្នកត្រូវបានផ្ញើទៅកាន់ Telegram រួចរាល់ហើយ!");

                    telForm.reset(); // លុបអក្សរចេញពីប្រអប់ Form វិញ

                } else {

                    alert("❌ មានបញ្ហាក្នុងការផ្ញើសារ សូមព្យាយាមម្ដងទៀត។");

                }

            })

            .catch(error => {

                console.error("Error:", error);

                alert("❌ មិនអាចភ្ជាប់ទៅកាន់ប្រព័ន្ធបានទេ!");

            });

        });

    }



    // ==========================================

    // ៤. មុខងារ Scroll Animation (Fade-in) 

    // ==========================================

    const scrollElements = document.querySelectorAll('.scroll-anim');



    const elementInView = (el, dividend = 1) => {

        const elementTop = el.getBoundingClientRect().top;

        return (elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend);

    };



    const displayScrollElement = (element) => {

        element.classList.add('appear');

    };



    const handleScrollAnimation = () => {

        if (scrollElements.length > 0) {

            scrollElements.forEach((el) => {

                if (elementInView(el, 1.15)) {

                    displayScrollElement(el);

                }

            });

        }

    };



    // ដំណើរការពេល Scroll

    window.addEventListener('scroll', () => { 

        handleScrollAnimation();

    });

    

    // បើកដំណើរការលើកដំបូង

    handleScrollAnimation();

});
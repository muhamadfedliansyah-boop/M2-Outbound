document.addEventListener('DOMContentLoaded', () => {
    AOS.init({
        duration: 800, 
        once: true,  
        easing: 'ease-in-out',
    });
    
    animateWhatsappButton();
});

window.addEventListener('scroll', () => {
    const header = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

function animateWhatsappButton() {
    const whatsappBtn = document.querySelector('.quick-contact .whatsapp-btn');
    if (whatsappBtn) {
        setInterval(() => {
            whatsappBtn.style.transform = 'scale(1.1)';
            whatsappBtn.style.boxShadow = '0 0 25px rgba(37, 211, 102, 1)'; 
            setTimeout(() => {
                whatsappBtn.style.transform = 'scale(1)';
                whatsappBtn.style.boxShadow = 'none';
            }, 800); 
        }, 5000);
    }
}
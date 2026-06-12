document.addEventListener('DOMContentLoaded', () => {
    // Reveal Observer
    const reveals = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    
    reveals.forEach(el => revealObserver.observe(el));

    // Number Counters
    const counters = document.querySelectorAll('.counter-val');
    const counterObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                const counter = entry.target;
                const target = +counter.getAttribute('data-target');
                const speed = 60; 
                
                const updateCount = () => {
                    const count = +counter.innerText.replace(/,/g, '').replace(/\./g, '');
                    const isDecimal = counter.getAttribute('data-decimal') === 'true';
                    const targetClean = isDecimal ? target * 10 : target;
                    
                    const inc = targetClean / speed;
                    
                    if(count < targetClean) {
                        const newCount = count + inc;
                        counter.innerText = isDecimal ? (newCount / 10).toFixed(1) : Math.ceil(newCount);
                        setTimeout(updateCount, 20);
                    } else {
                        counter.innerText = isDecimal ? target.toFixed(1) : target;
                    }
                };
                updateCount();
                obs.unobserve(counter);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(c => counterObserver.observe(c));

    // FAQ Accordion
    const faqs = document.querySelectorAll('.faq-item');
    faqs.forEach(item => {
        item.querySelector('.faq-q').addEventListener('click', () => {
            item.classList.toggle('active');
            const ans = item.querySelector('.faq-a');
            if (item.classList.contains('active')) {
                ans.style.maxHeight = ans.scrollHeight + "px";
            } else {
                ans.style.maxHeight = null;
            }
        });
    });
});

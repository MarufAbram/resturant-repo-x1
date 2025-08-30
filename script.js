document.querySelector('.btnx').addEventListener('click', () => {
    document.querySelector('#card-box').scrollIntoView({ behavior: 'smooth' });
});

const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'scale(1.05)';
        card.style.transition = 'transform 0.3s ease';
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'scale(1)';
    });
});

const newsletterButtons = document.querySelectorAll('#about-us .btnx');
newsletterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const email = prompt("Enter your email to subscribe to our newsletter:");
        if (email) {
            alert(Thanks_for_subscribing);
        }
    });
});

const allButtons = document.querySelectorAll('.btnx');
allButtons.forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        btn.style.background = '#5ac30a';
    });
    btn.addEventListener('mouseleave', () => {
        btn.style.background = 'rgba(82, 195, 3, 1)';
    });
});

const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('nav');
const navLinks = document.querySelectorAll('nav a');

if (menuIcon && navbar) {
    menuIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        navbar.classList.toggle('active');
        menuIcon.classList.toggle('active');
    });
}

document.addEventListener('click', (e) => {
    if (window.innerWidth <= 995 && navbar.classList.contains('active')) {
        if (!navbar.contains(e.target) && !menuIcon.contains(e.target)) {
            navbar.classList.remove('active');
            menuIcon.classList.remove('active');
        }
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 995) {
            navbar.classList.remove('active');
            menuIcon.classList.remove('active');
        }
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

const hoverInfoBox = document.querySelector('.hover-info-box');
const backToTopBtn = document.querySelector('.btn');
const servicesSection = document.querySelector('#services');
const homeSection = document.querySelector('#home');

function updateVisibility() {
    if (!hoverInfoBox || !servicesSection || !backToTopBtn || !homeSection) return;

    const homeBottom = homeSection.offsetTop + homeSection.offsetHeight;
    const servicesTop = servicesSection.offsetTop;
    const servicesBottom = servicesTop + servicesSection.offsetHeight;
    const scrollPosition = window.scrollY + window.innerHeight / 2;

    if (scrollPosition >= servicesTop && scrollPosition <= servicesBottom) {
        hoverInfoBox.style.opacity = '0.95';
        hoverInfoBox.style.visibility = 'visible';
    } else {
        hoverInfoBox.style.opacity = '0';
        hoverInfoBox.style.visibility = 'hidden';
    }

    if (window.scrollY > homeBottom - 100) {
        backToTopBtn.style.opacity = '1';
        backToTopBtn.style.visibility = 'visible';
    } else {
        backToTopBtn.style.opacity = '0';
        backToTopBtn.style.visibility = 'hidden';
    }
}

window.addEventListener('scroll', updateVisibility);
window.addEventListener('load', updateVisibility);

function openModal(imgSrc, text) {
    document.getElementById('imgModal').style.display = 'block';
    document.getElementById('modalImg').src = imgSrc;
    let formattedText = text
        .replace(/Status:/g, '<strong style="color: #ff77d2;">Status:</strong>')
        .replace(/Chapters:/g, '<strong style="color: #00d9ff;">Chapters:</strong>');
    
    document.getElementById('modalText').innerHTML = formattedText.replace(/\n/g, '<br>');
}

function closeModal() {
    document.getElementById('imgModal').style.display = 'none';
}

window.onclick = function (event) {
    var modal = document.getElementById('imgModal');
    if (event.target == modal) {
        closeModal();
    }
}

const submitBtn = document.querySelector('.submit-btn');
const commentTextarea = document.querySelector('.comments textarea');

if (submitBtn && commentTextarea) {
    submitBtn.addEventListener('click', () => {
        const commentText = commentTextarea.value.trim();

        if (commentText === '') {
            alert('Review box is empty! Please write something before submitting.');
        } else {
            alert('Your review has been submitted!');
            commentTextarea.value = '';
        }
    })
}   
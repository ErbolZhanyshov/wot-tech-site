const swiper = new Swiper(".swiper", {
    mousewheel: false,
    speed: 1700,
    parallax: true, // Fare tekerleği desteği
    navigation: {
    nextEl: ".swiper-button-next", // Sağ ok
    prevEl: ".swiper-button-prev", // Sol ok
    },
    pagination: {
        el: '.swiper-pagination',
        clickable: true, // Tıklanabilir pagination noktaları
    },
});

// Scroll to Top Button


function scrollToService(serviceId) {
    const element = document.getElementById(serviceId);
    window.scrollTo({
        top: element.offsetTop - 50,
        behavior: "smooth"
    });
}

function showThankYouMessage(event) {
    event.preventDefault();  
    alert('Mesajınız başarıyla gönderildi!');
}


function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    section.classList.toggle("active");
}

var mySwiper = new Swiper('.swiper-container', {
    loop: true,
    pagination: {
        el: '.swiper-pagination',
    },

    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
})

document.addEventListener("DOMContentLoaded", () => {
    const title = document.querySelector(".news-title");
  
    // Renklerin sürekli değişmesini sağlamak
    const colors = ["#e74c3c", "#f39c12", "#8e44ad", "#3498db"];
    let index = 0;
  
    setInterval(() => {
      title.style.color = colors[index];
      index = (index + 1) % colors.length;
    }, 1000);
  });
  



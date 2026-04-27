window.addEventListener("scroll", function() {
      let nav = document.getElementById("navWrap");

      if (window.scrollY > 100) {
        nav.classList.add("scrolled");
      } else {
        nav.classList.remove("scrolled");
      }
    });
function changeContent(type, el) {
    let buttons = document.querySelectorAll(".tab-btn");
    buttons.forEach(btn => btn.classList.remove("active"));
    el.classList.add("active");
}
let currentType = "about";
let expanded = false;

function changeContent(type) {
     currentType = type; // simpan tab aktif 
     expanded = false;
    const title = document.getElementById("title");
    const content = document.getElementById("content");
    const subTitle = document.getElementById("subTitle");
    const subContent = document.getElementById("subContent");

    expanded = false; // reset read more

    if (type === 'about') {
        title.innerText = "Tujuan Kami Adalah Menjaga Kelestarian Alam";
        content.innerText = "Kami adalah organisasi yang berdedikasi untuk memulihkan ekosistem dan mengedukasi masyarakat tentang pentingnya keberlanjutan. Bersama, kita bisa menciptakan dinia yang lebih hijau untuk generasi mendatang.";
        subTitle.innerText = "TENTANG KAMI";
        subContent.innerText = "Mengurangi dampak pemanasan global melalui aksi nyata.";
    }

    if (type === 'mission') {
        title.innerText = "Misi Kami";
        content.innerText = "Kami berfokus pada aksi nyata dalam menjaga lingkungan alam. Kami dibentuk untuk mengajak dan melalukan perubahan pada alam. Alam yang indah adalah sahabat terbaik kami. ";
        subTitle.innerText = "MISI";
        subContent.innerText = "Melakukan penanaman pohon dan edukasi masyarakat.";
    }

    if (type === 'vision') {
        title.innerText = "Visi Kami";
        content.innerText = "Menjadi organisasi terdepan dalam pelestarian alam. Kami memberikan aksi yang bukan hanya sekedar nyata, namun juga dapat dirasakan akibatnya. Perubahan yang besar akan kami mulai dari saaat ini";
        subTitle.innerText = "VISI";
        subContent.innerText = "Dunia hijau dan berkelanjutan untuk generasi mendatang.";
    }
}

function readMore() {
    const subContent = document.getElementById("subContent");

    if (!expanded) {

        if (currentType === 'about') {
            subContent.innerText += "Kegiatan demi kegiatan untuk perubahan yang lebih spesifik telah kami rancang san susun dengan matang dan siap untuk direalisasikan";
        }

        if (currentType === 'mission') {
            subContent.innerText += "Kami telah melakukan observasi ke beberapa sekolah dan melakukan sosialisasi serta praktik nyata ke siswa mengenai penanaman pohon untuk mencegah bencana alam dan mengurangi kekeringan.";
        }

        if (currentType === 'vision') {
            subContent.innerText += "Kami bukan hanya siap, tapi telah memulai lebih awal untuk menciptakan bumi hijau dan sehat. Bagi kami, bumi sehat membuat penduduk sehat.";
        }

        expanded = true;
    }
}
let button = document.querySelector(".read-btn");
function toggleAll() {
    let texts = document.querySelectorAll(".more-text");
    let button = document.querySelector("button");

    texts.forEach(text => {
        text.style.display = expanded ? "none" : "inline";
    });

    button.innerText = expanded ? "Read More" : "Read Less";
    expanded = !expanded;
}
let started = false;

function animateMoney() {
    if (started) return;
    started = true;

    const element = document.getElementById("money");
    const target = 200;

    let spinTime = 1000; // durasi spin random
    let settleTime = 1000; // durasi menuju angka akhir
    let startTime = null;

    function spin(timestamp) {
        if (!startTime) startTime = timestamp;

        let elapsed = timestamp - startTime;

        if (elapsed < spinTime) {
            let randomNum = Math.floor(Math.random() * target);
            element.innerText = randomNum + "$";
            requestAnimationFrame(spin);
        }
        else {
            let progress = (elapsed - spinTime) / settleTime;
            if (progress > 1) progress = 1;

            let current = Math.floor(progress * target);
            element.innerText = current + "$";

            if (progress < 1) {
                requestAnimationFrame(spin);
            } else {
                element.innerText = target + "$";
            }
        }
    }
    requestAnimationFrame(spin);
}

document.addEventListener("DOMContentLoaded", function () {
    animateMoney();
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll(".progress-animate");

      bars.forEach(bar => {
        let target = bar.getAttribute("data-target");
        bar.style.width = target + "%";
      });
      observer.unobserve(entry.target); // biar cuma jalan sekali
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll(".card").forEach(card => {
  observer.observe(card);
});
document.querySelectorAll(".card").forEach(card => {
  observer.observe(card);
});
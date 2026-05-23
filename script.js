const scroll = new LocomotiveScroll({
    el: document.querySelector('.main'),
    smooth: true
});

let image = document.querySelector(".images");
let imageCon = document.querySelector(".show-container");
imageCon.addEventListener("mouseenter", function () {
  image.style.display = "block";
});
imageCon.addEventListener("mouseleave", function () {
  image.style.display = "none";
});
let show = document.querySelectorAll(".show");
show.forEach(function (e) {
  e.addEventListener("mouseenter", function () {
    let photo = e.getAttribute("image");
    image.style.backgroundImage = `url(${photo})`;
  });
});
////   swiper
function swiper() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: true,
    spaceBetween: 80,
    // pagination: {
    //   el: ".swiper-pagination",
    //   clickable: true,
    // },
  });
}
swiper();

// trial
let trial = document.querySelector(".trial");
setTimeout(() => {
  trial.style.top = "-100%";
  trial.style.backgroundColor = "red";
}, 4000);

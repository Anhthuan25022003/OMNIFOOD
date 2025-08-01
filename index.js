window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");
  const hero = document.querySelector("main"); // Hoặc .hero nếu bạn muốn cụ thể hơn

  if (window.scrollY > 800) {
    header.classList.add("sticky");
    hero.style.marginTop = `${header.offsetHeight}px`; // giữ chỗ cho header
  } else {
    header.classList.remove("sticky");
    hero.style.marginTop = "0px";
  }
});
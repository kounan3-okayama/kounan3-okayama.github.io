const fades = document.querySelectorAll(".fade");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {

    if(entry.isIntersecting){
      entry.target.classList.add("show");
    }

  });
},{
  threshold:0.2
});

fades.forEach(fade=>{
  observer.observe(fade);
});

const header = document.querySelector("header");

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", function(e){

    const target = document.querySelector(this.getAttribute("href"));

    if(target){

      e.preventDefault();

      header.classList.add("shrink");
      isShrink = true;

      setTimeout(() => {

        const headerHeight = header.offsetHeight;

        window.scrollTo({
          top: target.offsetTop - headerHeight + 55,
          behavior:"smooth"
        });

      }, 50);

    }

  });
});

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("nav");

hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("active");
    nav.classList.toggle("active");
});

document.querySelectorAll("#nav a").forEach(link=>{

  link.addEventListener("click",()=>{

    nav.classList.remove("active");
    hamburger.classList.remove("active");
  });
});

let isShrink = false;

window.addEventListener("scroll", () => {

  if(nav.classList.contains("active")){
    return;
  }

  const scrollY = window.scrollY;

  // 50px以上スクロールしたら縮小
  if(!isShrink && scrollY > 50){
    header.classList.add("shrink");
    isShrink = true;
  }

  // 10px以下まで戻ったら元のサイズ
  else if(isShrink && scrollY < 10){
    header.classList.remove("shrink");
    isShrink = false;
  }

}, { passive: true });

document.querySelector(".hero").addEventListener("contextmenu", function(e) {
  e.preventDefault();
});

document.querySelectorAll("img").forEach(img => {

  img.addEventListener("contextmenu", function(e) {
    e.preventDefault();
  });

});



//  let mouseCursor = document.querySelector('#cursor')

// document.addEventListener("mousemove", (loc) => {
//     let locY = loc.y-8
//     let locX = loc.x-8
//     mouseCursor.style.left = locX+"px"
//     mouseCursor.style.top = locY+"px"

// })


// let cursorBlur = document.querySelector('#cursor-blur')

// document.addEventListener("mousemove", (location) => {
//     let locY = location.y-200
//     let locX = location.x-200
//     cursorBlur.style.left = locX+"px"
//     cursorBlur.style.top = locY+"px"

// })

// window.onbeforeunload = function () {
//     window.scrollTo(0, 0);
// }; 

let mouseCursor = document.querySelector('#cursor');
let cursorBlur = document.querySelector('#cursor-blur');

let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

let blurX = 0;
let blurY = 0;

let speed = 0.1;

let moved = false;

document.addEventListener("mouseover", (e) => {
    targetX = e.clientX;
    targetY = e.clientY;

    if(!moved){
        moved = true;
        mouseCursor.style.opacity = 1;
        cursorBlur.style.opacity = 1;
    }
})

document.addEventListener("mousemove", (e) => {
  targetX = e.clientX;
  targetY = e.clientY;
});

function animate() {
  currentX += (targetX - currentX) * speed;
  currentY += (targetY - currentY) * speed;
  mouseCursor.style.left = `${currentX - 8}px`;
  mouseCursor.style.top = `${currentY - 8}px`;

  blurX += (targetX - blurX) * speed;
  blurY += (targetY - blurY) * speed;
  cursorBlur.style.left = `${blurX - 200}px`;
  cursorBlur.style.top = `${blurY - 200}px`;

  requestAnimationFrame(animate);
}

animate();

let navH4 = document.querySelectorAll('#nav-left h4')

navH4.forEach((e) => {
    e.addEventListener("mouseenter", function(){
        mouseCursor.style.transform = "scale(4)";
        mouseCursor.style.backgroundColor = "transparent";
        mouseCursor.style.border = "0.5px solid white"
        mouseCursor.style.zIndex = "9999";  
    })
    e.addEventListener("mouseleave", function(){
        mouseCursor.style.transform = "scale(1)";
        mouseCursor.style.backgroundColor = "#9fc043df";
        mouseCursor.style.borderStyle = "none"
        mouseCursor.style.zIndex = "9999";  
    })
})

let cursorEffect = document.querySelectorAll('.booking, #food-text button')

cursorEffect.forEach((e) => {
    e.addEventListener("mouseenter", function(){
        mouseCursor.style.transform = "scale(4)";
        mouseCursor.style.backgroundColor = "transparent";
        mouseCursor.style.border = "0.5px solid white"
        mouseCursor.style.zIndex = "9999";  
    })
    e.addEventListener("mouseleave", function(){
        mouseCursor.style.transform = "scale(1)";
        mouseCursor.style.backgroundColor = "#9fc043df";
        mouseCursor.style.borderStyle = "none"
        mouseCursor.style.zIndex = "9999";  
    })
})

let footerEffect = document.querySelectorAll('.poster,#two h1, #three h1, #four h1, #hoverEffect')

footerEffect.forEach((element) => {
    element.addEventListener("mouseenter", function(){
        mouseCursor.style.transform = "scale(4)";
        mouseCursor.style.backgroundColor = "transparent";
        mouseCursor.style.border = "0.5px solid white"
        mouseCursor.style.zIndex = "9999";
    })
    element.addEventListener("mouseleave", function(){
        mouseCursor.style.transform = "scale(1)";
        mouseCursor.style.backgroundColor = "#9fc043df";
        mouseCursor.style.borderStyle = "none"
        mouseCursor.style.zIndex = "9999";  
    })
})



// GSAP =>

gsap.to("#nav", {
    backgroundColor: "#000",
    height: "115px",
    delay: 1,
    duration: 1,
    scrollTrigger:{
        trigger: "#nav",
        scroller: "body",
        start: "top -10%",
        end: "top -11%",
        scrub: 2
    }
})

gsap.to("#main", {
    backgroundColor: "#000",
    scrollTrigger:{
        trigger: "body",
        scroller: "body",
        start: "top -50%",
        end: "top -60%",
        scrub: 5
    }
})


gsap.registerPlugin(ScrollTrigger);

gsap.to("#poster-container h1", {
  y: -30, // move it up by 60px
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: "#poster-container",
    start: "top 60%",
    toggleActions: "play none none reverse",
  },
});

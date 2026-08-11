const navLinks = document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

link.addEventListener("click", () => {

navLinks.forEach(item => item.classList.remove("active"));

link.classList.add("active");

});

});



const observer = new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{threshold:.15});

document.querySelectorAll("section").forEach(section=>{

section.classList.add("hidden");

observer.observe(section);

});



window.addEventListener("scroll",()=>{

const nav=document.querySelector("nav");

if(window.scrollY>50){

nav.style.background="rgba(2,6,23,.95)";

nav.style.boxShadow="0 10px 30px rgba(0,0,0,.3)";

}else{

nav.style.background="rgba(15,23,42,.8)";

nav.style.boxShadow="none";

}

});



const hero=document.querySelector(".profile-card");

let angle=0;

setInterval(()=>{

angle+=0.3;

hero.style.transform=`translateY(${Math.sin(angle)*10}px)`;

},30);



document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been submitted successfully.");

this.reset();

});



const cards=document.querySelectorAll(".skill-card");

cards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-15px) scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0px) scale(1)";

});

});



const gallery=document.querySelectorAll(".gallery-item");

gallery.forEach(item=>{

item.addEventListener("mouseenter",()=>{

item.style.transform="translateY(-10px)";

});

item.addEventListener("mouseleave",()=>{

item.style.transform="translateY(0px)";

});

});
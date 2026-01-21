const gallery = document.querySelector(".gallery")
const gallery_ul = document.querySelector(".gallery__ul")
const slides = gallery.querySelectorAll("li")
const next = gallery.querySelector(".next")
const prev = gallery.querySelector(".prev")
const dotsWrapper = gallery.querySelector(".dots-wrapper")
const artDate = document.querySelector(".age-art")


let current = 0; 
const total = slides.length



// let dots = []
// slides.forEach((slide, index) =>{
//     if(index == 0){slide.classList.add("active")}
//     const svg = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="40" />'
//     const li = document.createElement("li")
//     li.innerHTML = svg
//     li.addEventListener("click", ()=>{
//         goToSlide(index)
//     })
//     if (index == 0){li.classList.add("active")}
//     dotsWrapper.appendChild(li)
//     dots.push(li)
// })



let dots = Array.from(slides).map((slide, index) =>{
    if(index == 0){slide.classList.add("active")}
    const svg = '<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="40" />'
    const li = document.createElement("li")
    li.innerHTML = svg
    li.addEventListener("click", ()=>{
        goToSlide(index)
    })
    if (index == 0){li.classList.add("active")}
    dotsWrapper.appendChild(li)
    return li
})


function goToSlide(index){
    current = index
    updateUl()
}

function nextSlide(){
    if(current < total -1)
        {current++
         updateUl()
        } 
        
}

function prevSlide(){
    if( current > 0)
    {current--;
     updateUl()
    }
    
}
function updateUl(){
    gallery_ul.style.transition = "transform .5s ease-in-out"
    gallery_ul.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((dot) =>{dot.classList.remove("active")})
    dots[current].classList.add("active")
}



next.addEventListener("click", nextSlide)
prev.addEventListener("click", prevSlide)



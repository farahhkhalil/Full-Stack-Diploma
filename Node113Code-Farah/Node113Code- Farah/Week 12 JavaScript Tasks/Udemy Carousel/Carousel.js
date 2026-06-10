"use Strict"

const gap = 16;
const carousel = document.getElementById("carousel"),
content = document.getElementById("content"),
next = document.getElementById("next"),
prev = document.getElementById("prev");

let width = carousel.offsetWidth;

next.addEventListener("click", e => {
  carousel.scrollBy(width , 0);
  if (carousel.scrollWidth !== 0) {
    prev.style.display = "flex";
  }
  if (content.scrollWidth - width - gap <= carousel.scrollLeft + width) {
    next.style.display = "none";
  }
});

next.addEventListener("dblclick", e => {
  carousel.scrollBy((width*8) , 0);
  if (carousel.scrollWidth !== 0) {
    prev.style.display = "flex";
  }
  if (content.scrollWidth - (width*8) - gap <= carousel.scrollLeft + width) {
    next.style.display = "none";
  }
});

prev.addEventListener("click", e => {
  carousel.scrollBy(-(width), 0);
  if (carousel.scrollLeft - width - gap <= 0) {
    prev.style.display = "none";
  }
  if (!content.scrollWidth - width - gap <= carousel.scrollLeft + width) {
    next.style.display = "flex";
  }
});

prev.addEventListener("dblclick", e => {
  carousel.scrollBy(-(width*8), 0);
  if (carousel.scrollLeft - (width*8) - gap <= 0) {
    prev.style.display = "none";
  }
  if (!content.scrollWidth - (width*8) - gap <= carousel.scrollLeft + width) {
    next.style.display = "flex";
  }
});

const wrapper = document.querySelector("#wrapper");

function createTab( tabName) {
   const tabBtn =  document.createElement("a")
    tabBtn.innerText = tabName;
    tabBtn.style.cursor = "pointer";
    tabBtn.style.marginRight = "40px";
    tabBtn.style.fontWeight = "bold";
    tabBtn.style.fontSize = "20px";
    return tabBtn
}

  async function fetchData() {
    try {
      
      const response = await fetch("https://api.myjson.online/v1/records/7a4d5862-6545-4ba1-8394-57c38b3cfb12");
      const udemyData = await response.json();

      for(let tab in udemyData.data) {
        
        const buttonElement = createTab(tab);
        wrapper.insertAdjacentElement("beforebegin",buttonElement);

        function Load(){

          const content = document.querySelector("#content");
          carousel.scrollBy(-(width*8), 0);

          if (carousel.scrollLeft - (width*8) - gap <= 0) {
            prev.style.display = "none";
          }
          if (!content.scrollWidth - (width*8) - gap <= carousel.scrollLeft + width) {
            next.style.display = "flex";
          }

          let img,courseTitle,courseRating,coursePrice,courseHeadline = "";
          
          const CarouselElement = document.querySelector("#carouselElement")
          CarouselElement.innerHTML = "";
          const Headers = document.querySelector("#Headers")
          Headers.innerHTML = "";
          const title = udemyData.data[tab].title;
          const description = udemyData.data[tab].description;
          const header = udemyData.data[tab].header;
          
          const titleElement = document.createElement("h1");
          titleElement.innerText = title;
          const descriptionElement = document.createElement("p");
          descriptionElement.innerText = description;
          const headerElement = document.createElement("h2");
          headerElement.innerText = header;

          Headers.appendChild(headerElement);
          Headers.appendChild(descriptionElement);
          Headers.appendChild(titleElement);

          for(let j in udemyData.data[tab].courses){
            const carouselElementdiv = document.createElement("div");
            carouselElementdiv.classList.add("CEdiv");
            img = udemyData.data[tab].courses[j].image;
            const imgElement = document.createElement("img");
            imgElement.src = img;
            imgElement.classList.add("item");
            carouselElementdiv.appendChild(imgElement);
            
            courseTitle = udemyData.data[tab].courses[j].title;
            const courseTitleElement = document.createElement("h3");
            courseTitleElement.innerText = courseTitle;
            carouselElementdiv.appendChild(courseTitleElement);
            
            courseRating = udemyData.data[tab].courses[j].rating;
            const courseRatingElement = document.createElement("P");
            courseRatingElement.innerText = "Course Rating :: " + courseRating;
            courseRatingElement.style.padding = "0px"
            carouselElementdiv.appendChild(courseRatingElement);
            
            coursePrice = udemyData.data[tab].courses[j].price;
            const coursePriceElement = document.createElement("P");
            coursePriceElement.innerText = "Course Price :: $" + coursePrice;
            coursePriceElement.style.padding = "0px"
            carouselElementdiv.appendChild(coursePriceElement);
            
            courseHeadline = udemyData.data[tab].courses[j].headline;
            const courseHeadlineElement = document.createElement("p");
            courseHeadlineElement.innerText = "Course Headline :: " + courseHeadline;
            carouselElementdiv.appendChild(courseHeadlineElement);
            
            content.appendChild(CarouselElement)
            CarouselElement.appendChild(carouselElementdiv)
          }
        }
        window.addEventListener("resize",function(){
          Load();
          wrapper.style.width = "100%"
          // width = carousel.offsetWidth;
          // carousel.style.width = "500px";
          // content.style.width = "500px";
          // CarouselElement.style.width = "500px";
        });
        buttonElement.addEventListener("click", function(){
          Load();
        });
      }
      console.log(udemyData.data)
    } catch(error) {
    console.error("Error fetching data:", error.message);
    }
  }
fetchData();
// Load();
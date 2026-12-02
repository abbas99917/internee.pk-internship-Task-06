


    AOS.init({
        duration: 1000,
        once: true,
        offset: 100
    });



const cross = document.querySelector(".cross")
const menu = document.querySelector(".menu");
const mobileMenu = document.querySelector(".mbl-menu");
const name = document.querySelector("#name")
const email = document.querySelector("#email")
const subject = document.querySelector("#subject")
const message = document.querySelector("#message")
const sent = document.querySelector("form");

const nameError = document.querySelector(".nameError")
const emailError = document.querySelector(".emailError")
const subjectError = document.querySelector(".subjectError")
const messageError = document.querySelector(".messageError")

const toast = document.querySelector("#toast");


const image = document.querySelector(".image");
const prev = document.querySelector("#prev");
const next = document.querySelector("#next");

const count = document.querySelector(".count")
const fifty = document.querySelector(".fifty")
const five = document.querySelector(".five")


const filterBtns = document.querySelectorAll(".buttonss button");
const portfolioCards = document.querySelectorAll(".portfolio-card");

const leftSide = document.querySelector("#leftSide");
const rightSide = document.querySelector("#rightSide");

const description = document.querySelector(".descriptions");
const customerImage = document.querySelector(".autor img");
const customerName = document.querySelector(".name");
const customerField = document.querySelector(".sm");




menu.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});

cross.addEventListener("click", () => {
    mobileMenu.classList.toggle("active");
});

// slider




let imagesArray = [
    { images: "images/01.jfif" },
    { images: "images/02.jfif" },
    { images: "images/03.jfif" },
    { images: "images/04.jfif" }
];

let currentIndex = 0;

// 
// First image immediately show
image.src = imagesArray[currentIndex].images;

currentIndex++;

let sliderInterval = setInterval(() => {

    image.src = imagesArray[currentIndex].images;

    currentIndex++;

    if (currentIndex >= imagesArray.length) {
        currentIndex = 0;
    }

}, 3000);


next.addEventListener("click", () => {
    clearInterval(sliderInterval);
    if (currentIndex < imagesArray.length - 1) {
        currentIndex++;
    } else {
        currentIndex = 0;
    }
    image.src = imagesArray[currentIndex].images;
});

prev.addEventListener("click", () => {
    clearInterval(sliderInterval);
    if (currentIndex > 0) {
        currentIndex--;
    
    } else {
        currentIndex = imagesArray.length - 1;
    }
    image.src = imagesArray[currentIndex].images;
});

// count


let endValue = 120
let startValue = 0

let clear = setInterval(() => {
    startValue++
    count.innerText = `${startValue}+`;
    if(startValue >= endValue){
    clearInterval(clear)
}
}, 10);

let finish = 50
let start = 0
let clears = setInterval(() => {
    start++
    fifty.textContent = `${start}+`
    if(start >= finish){
        clearInterval(clears)
    }
}, 10);

let end = 5;
let begin = 0

let cls = setInterval(() => {
    begin++
    five.textContent = `${begin}+`

    if(begin >= end){
        clearInterval(cls)
    }
}, 10);

// clients Reviews



let reviews = [
    {
        image: "https://i.pinimg.com/736x/95/e4/f6/95e4f6ed18a067c282f87921f7a7ed60.jpg",
        reviews: "Working with this team was an amazing experience. They understood my business needs and delivered exactly what I wanted.",
        name: "Sara Johnson",
        field: "Business Owner",
    },
    {
        image: "https://i.pinimg.com/1200x/2c/e3/98/2ce398b6e5a2999258f2327bbbb72a73.jpg",
        reviews: "The quality of work exceeded my expectations. Their creativity and attention to detail made a huge difference.",
        name: "Michael Anderson",
        field: "Marketing Manager",
    },
    {
        image: "https://i.pinimg.com/736x/2b/b4/5b/2bb45bf05d7fbe060e3fe0ef41e54f7a.jpg",
        reviews: "Professional, reliable, and incredibly talented. They transformed my ideas into something truly amazing.",
        name: "Emily Carter",
        field: "Entrepreneur",
    },
    {
        image: "https://i.pinimg.com/736x/0a/79/b6/0a79b6a6cf8943f18b3d0fb129a71b1d.jpg",
        reviews: "I really appreciate their dedication and communication throughout the project. Highly recommended for anyone looking for quality work.",
        name: "David Wilson",
        field: "CEO & Founder",
    },
    {
        image: "https://i.pinimg.com/1200x/01/c4/3b/01c43bbb39cf74d24c9190d4832a080c.jpg",
        reviews: "The entire process was smooth and stress-free. The final results were even better than I had imagined.",
        name: "Olivia Martinez",
        field: "Creative Director",
    },
    {
        image: "https://i.pinimg.com/736x/65/48/d6/6548d6e381137f5a08684ce30d8458e4.jpg",
        reviews: "An outstanding experience from start to finish. They delivered a modern solution that perfectly matched our vision.",
        name: "James Thompson",
        field: "Startup Founder",
    }
];



let currentReviews = 0;

function showReview() {
    let review = reviews[currentReviews];

    description.textContent = review.reviews;
    customerImage.src = review.image;
    customerName.textContent = review.name;
    customerField.textContent = review.field;
}


rightSide.addEventListener("click", () => {

    currentReviews++;

    if (currentReviews >= reviews.length) {
        currentReviews = 0;
    }

    showReview();
});

leftSide.addEventListener("click", () => {

    currentReviews--;

    if (currentReviews < 0) {
        currentReviews = reviews.length - 1;
    }

    showReview();
});
showReview();


//filter


filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {

        let selectedFilter = btn.dataset.filter;

     
        filterBtns.forEach((button) => {
            button.classList.remove("active");
        });

      
        btn.classList.add("active");

        portfolioCards.forEach((card) => {
            let cardCategory = card.dataset.category;

            if (selectedFilter === "all" || selectedFilter === cardCategory) {
                card.style.display = "";
            } else {
                card.style.display = "none";
            }
        });

    });
});




// form validations

name.addEventListener("input",()=>{
    name.classList.remove("active");
    nameError.classList.remove("active");
    //  nameError.style.display = "none"

    
})
email.addEventListener("input",()=>{
    email.classList.remove("active");
    emailError.classList.remove("active");
    
})
subject.addEventListener("input",()=>{
    subject.classList.remove("active");
    subjectError.classList.remove("active");
    
})
message.addEventListener("input",()=>{
    message.classList.remove("active");
    messageError.classList.remove("active");

})


// form validadtions

let isValid = true;
sent.addEventListener("submit",(e)=>{
    isValid = true;
    e.preventDefault()
    let userValue = name.value;
    let userEmail = email.value;
    let userSubject = subject.value;
    let userMessage = message.value

let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


   if (userValue.trim() === "") {
        nameError.classList.add("active");
        name.classList.add("active");
        isValid = false;
} else {
        nameError.classList.remove("active");
        name.classList.remove("active");
}   
   if (userEmail.trim() === "") {
        emailError.textContent = "Please enter your email address.";
        emailError.classList.add("active");
        email.classList.add("active");
        isValid = false;
} else if (!emailPattern.test(userEmail.trim())) {
        emailError.textContent = "Please enter a valid email address.";
        emailError.classList.add("active");
        email.classList.add("active");
        isValid = false;
} else {
        emailError.classList.remove("active");
        email.classList.remove("active");
}
    if(userSubject.trim() === ""){
        subjectError.classList.add("active");
        subject.classList.add("active");
        isValid = false;
    }else{
        subjectError.style.display = "none"
        subjectError.classList.remove("active")
    }
    if (userMessage.trim() === "") {
        messageError.classList.add("active");
        message.classList.add("active");
        isValid = false;  
    }else{
        messageError.style.display = "none"
        messageError.classList.remove("active")
    }

    if(isValid){
        toast.classList.add("active");
        sent.reset()

           setTimeout(() => {
        toast.classList.remove("active");
    }, 3000);
    
    }

 
})




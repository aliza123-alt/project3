const menuOpenButton =document.querySelector("#menu-open-button");
const menuCloseButton =document.querySelector("#menu-close-button");
menuOpenButton.addEventListener("click", () =>{
    document.body.classList.toggle("show-mobile-menu");

});

menuCloseButton.addEventListener("click", () => menuOpenButton.click());
const swiper = new Swiper('.slider-wrapper', {

  loop: true,
  spaceBetweenn:25,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  //responsive breakpoints

  breakpoints: {
    0: {
        sliderPreview:1
    },
    768:{sliderPreview:2
    },
     1024:{sliderPreview:3
    },
  }
  

  
});
// Form Validation
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

form.addEventListener("submit", function (e) {
    e.preventDefault(); // stop form from submitting

    // Trim values
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const message = messageInput.value.trim();

    // Name validation
    if (name === "") {
        alert("Please enter your name");
        nameInput.focus();
        return;
    }

    // Email validation
    if (email === "") {
        alert("Please enter your email");
        emailInput.focus();
        return;
    }

    if (!isValidEmail(email)) {
        alert("Please enter a valid email address");
        emailInput.focus();
        return;
    }

    // Message validation
    if (message === "") {
        alert("Please enter your message");
        messageInput.focus();
        return;
    }

    // If all validations pass
    alert("Form submitted successfully! ☕");

    form.reset(); // clear form
});

// Email format checker
function isValidEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email);
}



// ===== HOME PAGE ===== //
// SlickNav hamburger menu (jQuery)
$(function(){
    $('#menu').slicknav({
        prependTo: 'header',
        label: ''
    });
});

// Headroom.js (Vanilla JS)
var myElement = document.querySelector("header");
var headroom  = new Headroom(myElement);
headroom.init();

// AOS (Vanilla JS)
AOS.init({
    once: true,       
    duration: 700,    
    offset: 80        
});

// GLightbox (Vanilla JS)
if (document.querySelector('.glightbox')) {
    GLightbox({
        selector: '.glightbox',
        touchNavigation: true,
        loop: true
    });
}

// Flickity (Vanilla JS)
var elem = document.querySelector('.main-carousel');
if(elem) {
    var flkty = new Flickity(elem, {
        wrapAround: true,
        autoPlay: 3000,
        pauseAutoPlayOnHover: false,
        prevNextButtons: true,
        pageDots: true,
        imagesLoaded: true
    });
}

// ===== DESTINATIONS PAGE =====//

document.addEventListener('DOMContentLoaded', function () {
  // MixItUp
  var galleryEl = document.querySelector('#mix-gallery');
  if (galleryEl && typeof mixitup !== 'undefined') {
    mixitup(galleryEl, {
      selectors: { target: '.mix' },
      animation: { duration: 250, effects: 'fade scale(0.98)' }
    });
  }

  // GLightbox
  if (document.querySelector('.glightbox') && typeof GLightbox !== 'undefined') {
    GLightbox({
      selector: '.glightbox',
      touchNavigation: true,
      loop: true
    });
  }
});


// ===== CONTACT PAGE ===== //
// jQuery Validation//
$(document).ready(function() {
    $("#contactform").validate({
        rules: {
            name: "required",
            email: {
                required: true,
                email: true
            },
            message: "required"
        },
        messages: {
            name: "Please enter your name",
            email: {
                required: "Please enter your email",
                email: "Please enter a valid email address"
            },
            message: "Please enter your message"
        },
        errorElement: "span",
        errorClass: "error",
        highlight: function (el) { $(el).addClass("input-error"); },
        unhighlight: function (el) { $(el).removeClass("input-error"); },
        submitHandler: function (form, e) {
          e.preventDefault();          
          form.reset();                 
          alert("Message sent!");
    }
  });
});

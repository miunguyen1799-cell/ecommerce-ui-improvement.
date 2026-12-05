// Solution for Exercise 10.6
jQuery(function($){const box=$('figure');$('#btnFadeIn').on('click',()=>box.fadeIn());$('#btnFadeOut').on('click',()=>box.fadeOut());$('#btnFade').on('click',()=>box.fadeToggle());$('#btnSlideUp').on('click',()=>box.slideUp());$('#btnSlideDown').on('click',()=>box.slideDown());$('#btnSlide').on('click',()=>box.slideToggle());});

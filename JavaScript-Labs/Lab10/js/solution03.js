// Solution for Exercise 10.3
jQuery(function($){$('input:password').css('border','2px solid #8668d8');$('form').on('submit',e=>{e.preventDefault();$('#errors').removeClass('hidden').text('Advanced selectors executed')});});

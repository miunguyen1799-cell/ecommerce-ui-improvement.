// Solution for Exercise 10.5
jQuery(function($){$('button').on('click',e=>{e.preventDefault();($('main').length?$('main'):$('body')).append($('<p>').text('New element inserted using .append()'));});});

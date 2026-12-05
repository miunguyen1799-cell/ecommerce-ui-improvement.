// Solution for Exercise 10.4
jQuery(function($){$('button').on('click',function(e){e.preventDefault();$(this).toggleClass('selected');console.log('Clicked',this);});});

// Solution for Exercise 9.1
const title=document.getElementById('pageTitle'),msg=document.getElementById('msgArea');if(title)title.textContent='Selected by getElementById';if(msg)msg.value='Selected '+document.querySelectorAll('.count-number').length+' .count-number elements';

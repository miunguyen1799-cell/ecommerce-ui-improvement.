// Solution for Exercise 9.6
document.addEventListener('click',e=>{console.log(e.type,e.target);const t=document.getElementById('msgArea');if(t)t.value='event: '+e.type+'; target: '+e.target.tagName;});

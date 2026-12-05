// Solution for Exercise 9.4
document.querySelectorAll('button').forEach((b,i)=>b.addEventListener('click',()=>{const t=document.getElementById('msgArea');if(t)t.value='Button '+(i+1)+' clicked at '+new Date().toLocaleTimeString();}));

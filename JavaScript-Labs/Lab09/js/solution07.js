// Solution for Exercise 9.7
window.addEventListener('DOMContentLoaded',()=>{const form=document.forms.sampleForm;if(!form)return;form.addEventListener('submit',e=>{e.preventDefault();const v=new FormData(form),p=document.createElement('p');p.textContent='Submitted: '+v.get('name')+' / '+v.get('email');form.after(p);});});

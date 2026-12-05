// Solution for Exercise 9.2
const target=document.getElementById('stories'),msg=document.getElementById('msgArea');if(target&&msg)msg.value='Parent: '+target.parentElement.tagName+'; children: '+target.children.length+'; previous sibling: '+target.previousElementSibling?.id;

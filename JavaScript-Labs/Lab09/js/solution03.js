// Solution for Exercise 9.3
const node=document.createElement('p');node.className='alert alert-info';node.textContent='New DOM element created with JavaScript';document.getElementById('stories')?.appendChild(node);document.getElementById('pageTitle').textContent='Modified DOM';

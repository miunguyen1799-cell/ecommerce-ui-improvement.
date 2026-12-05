// Solution for Exercise 10.9
jQuery(function($){$('#consume').on('click',()=>{$('#results').text('Loading...');$.get('https://jsonplaceholder.typicode.com/posts/1').done(data=>$('#results').text(JSON.stringify(data,null,2))).fail(()=>$('#results').text('Could not fetch data. Internet is required.'));});});

// Solution for Exercise 8.11
const nations=typeof countries!=='undefined'?countries:[{name:'Canada',iso:'CA',capital:'Ottawa',population:33679000}];document.write('<h2>Countries and flags</h2>'+nations.map(c=>'<p><img width="48" src="flags/'+c.iso+'.png" alt="'+c.name+' flag"> '+c.name+' — '+c.capital+' ('+c.population.toLocaleString()+')</p>').join(''));

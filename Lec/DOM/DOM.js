//It tells us how to select any tag by its Id , class name etc
//Syntax : let title = document.selector_name("id or class name 0r name ")
//title.any_function() , from this we can manipulate any object in DOM

/*
title.innerHTML shows all content including any firther child tag or hiiden text etc everyting jus like you hsve pasted as it is from source code
title.innerText show only visible text inside a tag
title.innrtContent show all text including hidden ones
*/

// To know more about selector just do document.get______________ then you will get list of all selector
/*
document.querySelector('h1')
document.querySelector(#title)
documet.querySelector(.heading)


Here we can give any CSS selector inside the querySelector()
Learn all CSS slector
*/

/* 
Nodelist and HTML collection are differnet they are not pure array
To do DOM in nodelist we cant do directly over all nodelist element we have tp specify the  element on which we are going to perform these operations
To select multiple element in Node list we can use forEach loop 
Also we can also convert NodeList to Array then we can use anything 
By using querySelector & querySelectorAll we will get NpdeList
*/

/*
By using getElementByClassName we will get HTML collection which dosen't have forEach method
To iterate on HTML collection we have to convert it into 
*/


//Creating New Element
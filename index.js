//1
const bodyElement = document.querySelector('body');
bodyElement.style.backgroundColor = '#e9e9e9';

//2
const classNews = document.querySelector('.news');
classNews.style.backgroundColor = 'white';
classNews.style.maxWidth = '60rem';

//3
const h1Element = document.querySelector('h1');
h1Element.classList.add('news__title');
h1Element.textContent = 'Aktuální novinky';

//4
const idZprava1 = document.querySelector('#zprava1');
idZprava1.classList.add('post--main');

//5
const zprava3Img = document.querySelector('#zprava3 .post__picture');
zprava3Img.src = 'images/zprava3-novy.jpg';


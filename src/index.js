import { Heading } from './components/heading.js';
import { HeadingMobile } from './components/headingMobile.js';
import { Carousel } from './components/carousel.js';
import { Product } from './components/product.js';

// Select the root element
const root = document.querySelector('#app');




// Render the components
// We use insertAdjacentHTML or innerHTML to put the string into the DOM
root.innerHTML = `
  ${Heading()}
  ${HeadingMobile()}
  ${Product()}
  ${Carousel()}`;

  function handleAddToCart() {
    const cartIcon = document.querySelector('#cartIcon');

    if (cartIcon) {
        cartIcon.classList.add('animate-wiggle');
        setTimeout(() => {
            cartIcon.classList.remove('animate-wiggle');
        }, 400);
    }
}

const cartButton = document.querySelector('#addToCart');
cartButton.addEventListener('click', (event) => {
        handleAddToCart();
});
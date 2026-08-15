import template from './template.hbs';
import { products } from './data.js';

const markup = template({ products });

document.querySelector('#app').innerHTML = markup;
'use strict';
const root=document.documentElement;
const theme=document.querySelector('#theme');
function applyTheme(value){root.dataset.theme=value;theme.textContent=value==='dark'?'☀':'☾';theme.setAttribute('aria-label',`Switch to ${value==='dark'?'light':'dark'} theme`);}
try{const saved=localStorage.getItem('portfolio-theme');if(saved==='light'||saved==='dark')applyTheme(saved);}catch{}
theme.addEventListener('click',()=>{const value=root.dataset.theme==='dark'?'light':'dark';applyTheme(value);try{localStorage.setItem('portfolio-theme',value);}catch{}});
const menu=document.querySelector('.menu');const nav=document.querySelector('#navigation');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){closeMenu();menu.focus();}});
const filters=document.querySelectorAll('[data-filter]');const projects=document.querySelectorAll('[data-category]');
filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));let count=0;projects.forEach(project=>{const matches=button.dataset.filter==='all'||project.dataset.category.split(' ').includes(button.dataset.filter);project.hidden=!matches;if(matches)count++;});document.querySelector('#filter-status').textContent=`${count} projects shown`;}));
document.querySelector('#year').textContent=String(new Date().getFullYear());

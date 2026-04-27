const button = document.querySelector('button');
const quotes = [
  "The purpose of our lives is to be happy.",
  "Life is what happens when you're busy making other plans.",
  "Get busy living or get busy dying.",
  "You only live once, but if you do it right, once is enough.",
  "In the end, we will remember not the words of our enemies, but the silence of our friends.",
  "The only way to do great work is to love what you do.",
  "If you can't explain it simply, you don't understand it well enough.",
  "To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",
  "The biggest adventure you can take is to live the life of your dreams.",
  "Believe in yourself and the world will be at your feet.",
  "Small things make perfection, but perfection is no small thing.",
  "It is hard to fail, but it is worse never to have tried to succeed.",
  "That which does not kill us makes us stronger.",
  "Be miserable. Or motivate yourself. Whatever has to be done, it's always your choice.",
  "Life has no limitations except the ones you make.",
  "A creative man is motivated by the desire to achieve, not by the desire to beat others.",
  "I'm not dumb. I just have a command of thoroughly useless information.",
  "A bone to the dog is not charity. Charity is the bone shared with the dog, when you are just as hungry as the dog.",
  "The only true wisdom is in knowing you know nothing.",
  "Keep your face always toward the sunshine - and shadows will fall behind you."
];
const quote = document.querySelector('h1');
button.addEventListener('click',()=>{
    const index = Math.floor(Math.random()*20);
    quote.textContent=quotes[index];
})
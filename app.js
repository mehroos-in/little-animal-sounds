'use strict';

// Real animal photographs with source and location details in credits.html.
const animals = [
  {name:'Cat', noise:'Meow!', emoji:'🐱', color:'#ffe6d2', sound:'assets/clean-audio/cat.ogg', category:'Domestic Animals'},
  {name:'Dog', noise:'Woof!', emoji:'🐶', color:'#ece6ff', sound:'assets/clean-audio/dog.ogg', category:'Domestic Animals'},
  {name:'Cow', noise:'Moo!', emoji:'🐮', color:'#f9e5ee', sound:'assets/clean-audio/cow.ogg', category:'Domestic Animals'},
  {name:'Lion', noise:'Roar!', emoji:'🦁', color:'#fff0c6', sound:'assets/clean-audio/lion.ogg', category:'Wild Animals'},
  {name:'Elephant', noise:'Trumpet!', emoji:'🐘', color:'#ddf1f5', sound:'assets/clean-audio/elephant.ogg', category:'Wild Animals'},
  {name:'Duck', noise:'Quack!', emoji:'🦆', color:'#e8f1d5', sound:'assets/clean-audio/duck.ogg', category:'Birds'},
  {name:'Sheep', noise:'Baa!', emoji:'🐑', color:'#fbe4eb', sound:'assets/clean-audio/sheep.ogg', category:'Domestic Animals'},
  {name:'Crow', noise:'Caw!', emoji:'🐦‍⬛', color:'#e6eaf9', sound:'assets/clean-audio/crow.ogg', category:'Birds'},
  {name:'Pigeon', noise:'Coo!', emoji:'🕊️', color:'#e8eef5', sound:'assets/clean-audio/pigeon.ogg', category:'Birds'},
  {name:'Cuckoo', noise:'Koo-oo!', emoji:'🐦', color:'#f7ead3', sound:'assets/clean-audio/cuckoo.ogg', category:'Birds'},
  {name:'Rooster', noise:'Cock-a-doodle-doo!', emoji:'🐓', color:'#ffecd4', sound:'assets/clean-audio/rooster.ogg', category:'Birds'},
  {name:'Tiger', noise:'Roar!', emoji:'🐅', color:'#ffe5bf', sound:'assets/clean-audio/tiger.ogg', category:'Wild Animals'},
  {name:'Peacock', noise:'Kee-ow!', emoji:'🦚', color:'#d8f2ea', sound:'assets/clean-audio/peacock.ogg', category:'Birds'},
  {name:'Owl', noise:'Chirr!', emoji:'🦉', color:'#f4eadb', sound:'assets/clean-audio/owl.ogg', category:'Birds'},
  {name:'Goat', noise:'Maa!', emoji:'🐐', color:'#e6f0da', sound:'assets/clean-audio/goat.ogg', category:'Domestic Animals'},
  {name:'Cheetah', noise:'Chirp!', emoji:'🐆', color:'#fff0cf', sound:'assets/clean-audio/cheetah.ogg', category:'Wild Animals'},
  {name:'Rabbit', noise:'Squeak!', emoji:'🐰', color:'#f7e5ed', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Rabbit_oinks_and_squeaks.wav', category:'Wild Animals'},
  {name:'Horse', noise:'Neigh!', emoji:'🐴', color:'#f4e5d4', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Wiehern.ogg', category:'Domestic Animals'},
  {name:'Monkey', noise:'Chatter!', emoji:'🐒', color:'#f5e9d6', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Howler_monkey.ogg', category:'Wild Animals'},
  {name:'Deer', noise:'Call!', emoji:'🦌', color:'#e9efd9', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Male_roe_deer_growl.ogg', category:'Wild Animals'},
  {name:'Squirrel', noise:'Chirp!', emoji:'🐿️', color:'#f8e8d5', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/A_three-striped_palm_squirrel_%28Funambulus_palmarum%29_chirping_16January2015.oga', category:'Wild Animals'},
  {name:'Bear', noise:'Growl!', emoji:'🐻', color:'#eee4d8', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Bear_growl.ogg', category:'Wild Animals'},
  {name:'Parrot', noise:'Squawk!', emoji:'🦜', color:'#dff0dc', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Halsbandsittich.ogg', category:'Birds'},
  {name:'Sparrow', noise:'Chirp!', emoji:'🐦', color:'#f3eadb', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/House_Sparrow.ogg', category:'Birds'},
  {name:'Myna', noise:'Chatter!', emoji:'🐦', color:'#f6e8d2', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/CommonMynaCalls.ogg', category:'Birds'},
  {name:'Kingfisher', noise:'Chatter!', emoji:'🐦', color:'#dceef3', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/W.B.Kingfisher.ogg', category:'Birds'},
  {name:'Eagle', noise:'Screech!', emoji:'🦅', color:'#e8e8e2', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Crested_Serpent_Eagle_from_Dhoni.ogg', category:'Birds'},
  {name:'Woodpecker', noise:'Tap-tap!', emoji:'🐦', color:'#f4e5d8', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Woodpecker_tapping.ogg', category:'Birds'},
  {name:'Frog', noise:'Ribbit!', emoji:'🐸', color:'#dff1dc', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Frogs_croak_calling_chorus_at_night.ogg', category:'Wild Animals'},
  {name:'Pig', noise:'Oink!', emoji:'🐷', color:'#f8e1e5', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Domestic_pig_grunting.webm', category:'Domestic Animals'},
  {name:'Yak', noise:'Grunt!', emoji:'🐂', color:'#e9e2d9', sound:'assets/clean-audio/cow.ogg', category:'Domestic Animals'},
  {name:'Buffalo', noise:'Moo!', emoji:'🐃', color:'#e5e8ef', sound:'assets/clean-audio/cow.ogg', category:'Domestic Animals'},
  {name:'Camel', noise:'Grunt!', emoji:'🐪', color:'#f4e6cf', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Cri%20du%20chameau.ogg', category:'Domestic Animals'},
  {name:'Donkey', noise:'Hee-haw!', emoji:'🫏', color:'#e8e1d8', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/157763%20felix-blume%20a-donkey-is-braying-in-his-enclosure-in-south-of-france.wav', category:'Domestic Animals'},
  {name:'Hen', noise:'Cluck!', emoji:'🐔', color:'#ffecd4', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Hen%20announcing%20shes%20lain%20an%20egg.ogg', category:'Domestic Animals'},
  {name:'Guinea Pig', noise:'Squeak!', emoji:'🐹', color:'#f7e5ed', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Guinea%20Pig%20Chirping.ogg', category:'Domestic Animals'},
  {name:'Zebra', noise:'Bray!', emoji:'🦓', color:'#e8e8e2', sound:null, category:'Wild Animals'},
  {name:'Giraffe', noise:'Hum!', emoji:'🦒', color:'#fff0cf', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Giraffe%20Hum.oga', category:'Wild Animals'},
  {name:'Fox', noise:'Yip!', emoji:'🦊', color:'#f6e1d1', sound:'https://commons.wikimedia.org/wiki/Special:Redirect/file/Red%20Fox%20(Vulpes%20vulpes)%20(W1CDR0001529%20BD12).ogg', category:'Wild Animals'}];

// European-focused photo collection: European-origin breeds and native European wildlife; non-European species use European zoo photographs.
const photoSources = {
"Cat":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Cat European shorthair.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Cat European shorthair.jpg"),source:"Wikimedia Commons"},
"Dog":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Border colie 2026.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Border colie 2026.jpg"),source:"Wikimedia Commons"},
"Cow":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Holstein cow.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Holstein cow.jpg"),source:"Wikimedia Commons"},
"Lion":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Lion at Zoo Antwerp.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Lion at Zoo Antwerp.jpg"),source:"Wikimedia Commons"},
"Elephant":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Elephant at Zoo Berlin.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Elephant at Zoo Berlin.jpg"),source:"Wikimedia Commons"},
"Duck":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("DSC03762 - Mallard duck.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("DSC03762 - Mallard duck.jpg"),source:"Wikimedia Commons"},
"Sheep":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Suffolk sheep.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Suffolk sheep.jpg"),source:"Wikimedia Commons"},
"Crow":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Carrion Crow.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Carrion Crow.jpg"),source:"Wikimedia Commons"},
"Pigeon":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Wood pigeon.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Wood pigeon.jpg"),source:"Wikimedia Commons"},
"Cuckoo":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Common Cuckoo by Andy Morffew.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Common Cuckoo by Andy Morffew.jpg"),source:"Wikimedia Commons"},
"Rooster":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Plymouth Rock rooster.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Plymouth Rock rooster.jpg"),source:"Wikimedia Commons"},
"Tiger":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Tiger at Antwerp Zoo.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Tiger at Antwerp Zoo.jpg"),source:"Wikimedia Commons"},
"Peacock":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Peacock at zoo.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Peacock at zoo.jpg"),source:"Wikimedia Commons"},
"Owl":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Tawny Owl.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Tawny Owl.jpg"),source:"Wikimedia Commons"},
"Goat":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Alpine goat.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Alpine goat.jpg"),source:"Wikimedia Commons"},
"Cheetah":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Cheetah (Acinonyx jubatus), Lisbon Zoo, Portugal julesvernex2.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Cheetah (Acinonyx jubatus), Lisbon Zoo, Portugal julesvernex2.jpg"),source:"Wikimedia Commons"},
"Rabbit":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("European hare Lepus europaeus.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("European hare Lepus europaeus.jpg"),source:"Wikimedia Commons"},
"Horse":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Frisian horse.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Frisian horse.jpg"),source:"Wikimedia Commons"},
"Monkey":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("BarbaryMacaque.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("BarbaryMacaque.jpg"),source:"Wikimedia Commons"},
"Deer":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("European roe deer.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("European roe deer.jpg"),source:"Wikimedia Commons"},
"Squirrel":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Red squirrel (Sciurus vulgaris).jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Red squirrel (Sciurus vulgaris).jpg"),source:"Wikimedia Commons"},
"Bear":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("European Brown Bear.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("European Brown Bear.jpg"),source:"Wikimedia Commons"},
"Parrot":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Rose-ringed parakeet in London.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Rose-ringed parakeet in London.jpg"),source:"Wikimedia Commons"},
"Sparrow":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("House sparrow.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("House sparrow.jpg"),source:"Wikimedia Commons"},
"Myna":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Common myna in Europe.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Common myna in Europe.jpg"),source:"Wikimedia Commons"},
"Kingfisher":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Common Kingfisher.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Common Kingfisher.jpg"),source:"Wikimedia Commons"},
"Eagle":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Golden eagle in Scotland.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Golden eagle in Scotland.jpg"),source:"Wikimedia Commons"},
"Woodpecker":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Great spotted woodpecker.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Great spotted woodpecker.jpg"),source:"Wikimedia Commons"},
"Frog":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("European common frog.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("European common frog.jpg"),source:"Wikimedia Commons"},
"Pig":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Berkshire pig.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Berkshire pig.jpg"),source:"Wikimedia Commons"},
"Yak":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Yak at zoo.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Yak at zoo.jpg"),source:"Wikimedia Commons"},
"Buffalo":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Water buffalo in Italy.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Water buffalo in Italy.jpg"),source:"Wikimedia Commons"},
"Camel":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Camel at zoo.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Camel at zoo.jpg"),source:"Wikimedia Commons"},
"Donkey":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Donkey (Equus africanus asinus) at Devín Castle (Bratislava, Slovakia) julesvernex2.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Donkey (Equus africanus asinus) at Devín Castle (Bratislava, Slovakia) julesvernex2.jpg"),source:"Wikimedia Commons"},
"Hen":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Sussex chicken.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Sussex chicken.jpg"),source:"Wikimedia Commons"},
"Guinea Pig":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Guinea pig.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Guinea pig.jpg"),source:"Wikimedia Commons"},
"Zebra":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Zebra at Antwerp Zoo.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Zebra at Antwerp Zoo.jpg"),source:"Wikimedia Commons"},
"Giraffe":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Giraffe zoo wroclaw2.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Giraffe zoo wroclaw2.jpg"),source:"Wikimedia Commons"},
"Fox":{url:"https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent("Red fox Vulpes vulpes.jpg")+"?width=900",page:"https://commons.wikimedia.org/wiki/File:"+encodeURIComponent("Red fox Vulpes vulpes.jpg"),source:"Wikimedia Commons"}
}
for (const animal of animals) {
  const source = photoSources[animal.name];
  animal.photo = source?.url || null;
  animal.photoCredits = source ? [{title:source.source+' photograph',artist:'See original Wikimedia Commons file page',license:'See original file page for author and licence',page:source.page}] : [];
}
const categoryFor = animal => animal.category || 'Wild Animals';
const categoryTabs = document.getElementById('category-tabs');
let activeCategory = 'All';
const categories = ['All','Domestic Animals','Wild Animals','Birds'];
function applyCategory(category) {
 activeCategory = category;
 for (const button of grid.children) button.hidden = category !== 'All' && button.dataset.category !== category;
 for (const tab of categoryTabs.children) { const on = tab.dataset.category === category; tab.setAttribute('aria-pressed', String(on)); tab.classList.toggle('active', on); }
 document.querySelector('.count').textContent = (category === 'All' ? animals.length : animals.filter(a=>categoryFor(a)===category).length) + ' friends to discover';
}
for (const category of categories) {
 const tab = document.createElement('button'); tab.type='button'; tab.className='category-tab'; tab.dataset.category=category;tab.textContent=category === 'All'?'🌈 All':category==='Domestic Animals'?'🐶 Domestic Animals':category==='Wild Animals'?'🐅 Wild Animals':'🐦 Birds';
 tab.addEventListener('click',()=>applyCategory(category)); categoryTabs.append(tab);
}
const media = (name, width) => !name ? '' : name.startsWith('assets/') || /^https?:\/\//.test(name) ? name : 'https://commons.wikimedia.org/wiki/Special:Redirect/file/' + encodeURIComponent(name) + (width ? '?width=' + width : '');
const grid = document.getElementById('animals');
const audio = document.getElementById('sound-player');
const status = document.getElementById('status');
document.querySelector('.count').textContent = animals.length + ' friends to discover';
document.querySelector('.hero-copy p').textContent = 'Meet animals from around the world. Clear pictures, fun names and sounds!';

let selected = null, currentSoundId = 0, voiceDoneTimer, audioStopTimer;
const lightbox = document.createElement('div');
lightbox.className = 'animal-lightbox';
lightbox.hidden = true;
lightbox.innerHTML = '<div class="lightbox-panel" role="dialog" aria-modal="true" aria-labelledby="large-name">' +
  '<button type="button" class="lightbox-close" aria-label="Close enlarged picture">✕</button>' +
  '<button type="button" class="large-animal" aria-label="Play animal sound"><span class="big-emoji"></span><img class="large-photo" alt=""></button>' +
  '<div class="large-label" id="large-name"></div><p class="lightbox-instruction">Tap the big picture for the real sound! 🔊</p>' +
  '<div class="photo-source"><button type="button" class="source-toggle" aria-expanded="false">ⓘ Photo source</button><div class="source-details" hidden></div></div>' +
  '<div class="swap-navigation"><button class="swap-prev" type="button" aria-label="Previous animal">❮ Previous</button><span class="swap-count" aria-live="off"></span><button class="swap-next" type="button" aria-label="Next animal">Next ❯</button></div>' +
  '</div>'
document.body.append(lightbox);
const bigButton = lightbox.querySelector('.large-animal');
const bigImage = lightbox.querySelector('.large-photo');
const bigEmoji = lightbox.querySelector('.big-emoji');
const bigName = lightbox.querySelector('.large-label');
const closeButton = lightbox.querySelector('.lightbox-close');
const swapPrev = lightbox.querySelector('.swap-prev');
const swapNext = lightbox.querySelector('.swap-next');
const sourceToggle = lightbox.querySelector('.source-toggle');
const sourceDetails = lightbox.querySelector('.source-details');

function choosePicture() {
  if (!selected) return;
  const animal = selected.animal;
  bigImage.hidden = !animal.photo;
  bigImage.src = media(animal.photo);
  bigImage.alt = animal.photo ? 'Clear photograph of a ' + animal.name : '';
  sourceDetails.replaceChildren();
  sourceDetails.hidden = true;
  sourceToggle.hidden = !animal.photoCredits?.[0];
  sourceToggle.setAttribute('aria-expanded', 'false');
  sourceToggle.textContent = 'ⓘ Photo source';
  const credit = animal.photoCredits?.[0];
  if (credit) {
    for (const [label, value] of [['Photo', credit.title], ['Photographer', credit.artist], ['Licence', credit.license]]) {
      const row = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = label + ': ';
      row.append(strong, document.createTextNode(value || 'Not listed'));
      sourceDetails.append(row);
    }
    const link = document.createElement('a');
    link.href = credit.page;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = 'Open original photo and full licence ↗';
    sourceDetails.append(link);
  }
}
sourceToggle.addEventListener('click', () => {
  const expanded = sourceToggle.getAttribute('aria-expanded') === 'true';
  sourceToggle.setAttribute('aria-expanded', String(!expanded));
  sourceDetails.hidden = expanded;
  sourceToggle.textContent = expanded ? 'ⓘ Photo source' : 'ⓘ Hide source details';
});

function stopEverything() {
  currentSoundId += 1;
  clearTimeout(voiceDoneTimer);
  clearTimeout(audioStopTimer);
  try { window.AndroidSpeech?.stop?.(); } catch (_) {}
  try { window.speechSynthesis?.cancel(); } catch (_) {}
  try { audio.pause(); audio.removeAttribute('src'); audio.load(); } catch (_) {}
}
function closeLarge() {
  stopEverything();
  lightbox.hidden = true;
  document.body.classList.remove('modal-open');
  if (selected?.button) selected.button.focus();
  selected = null;
}
function sayName(name) {
  if (window.AndroidSpeech && typeof window.AndroidSpeech.say === 'function') {
    window.AndroidSpeech.say(name);
    return;
  }
  if (!('speechSynthesis' in window)) {
    status.textContent = 'Voice not supported by this browser. Read the name on screen.';
    return;
  }
  const phrase = new SpeechSynthesisUtterance(name);
  phrase.lang = 'en-IN';
  phrase.rate = 0.78;
  phrase.pitch = 1.04;
  window.speechSynthesis.speak(phrase);
}
function openLarge(animal, button) {
  stopEverything();
  selected = { animal, button };
  choosePicture();
  bigEmoji.textContent = animal.emoji;
  bigName.textContent = animal.name;
  const visibleAnimals = animals.filter(a => activeCategory === 'All' || categoryFor(a) === activeCategory);
  lightbox.querySelector('.swap-count').textContent = (visibleAnimals.indexOf(animal) + 1) + ' / ' + visibleAnimals.length;
  lightbox.querySelector('.lightbox-instruction').textContent = animal.sound ? 'Tap the big picture for the real sound! 🔊' : 'Real sound recording coming soon';
  lightbox.hidden = false;
  document.body.classList.add('modal-open');
  status.textContent = '🗣️ ' + animal.name + ' — tap enlarged image to hear its sound.';
  bigButton.setAttribute('aria-label', 'Play real ' + animal.name + ' sound');
  bigImage.onload = () => { bigEmoji.hidden = true; };
  bigImage.onerror = () => { bigImage.hidden = true; bigEmoji.hidden = false; };
  sayName(animal.name);
  bigButton.focus({preventScroll:true});
}
async function playRealSound() {
  if (!selected) return;
  const animal = selected.animal;
  stopEverything();
  const id = ++currentSoundId;
  status.textContent = '🔊 ' + animal.name + ': ' + animal.noise;
  lightbox.querySelector('.lightbox-instruction').textContent = '🔊 ' + animal.noise + ' — tap again to replay';
  if (!animal.sound) {
    status.textContent = animal.name + ' recording is not added yet. The name is spoken aloud; a real call recording will be added later.';
    lightbox.querySelector('.lightbox-instruction').textContent = 'Real sound recording coming soon';
    return;
  }
  try {
    audio.src = media(animal.sound);
    audio.load();
    await audio.play();
    if (!animal.sound.startsWith('assets/')) {
      audioStopTimer = setTimeout(() => {
        if (currentSoundId === id) {
          audio.pause();
          audio.currentTime = 0;
          status.textContent = animal.name + ' sound preview finished. Tap again to replay.';
        }
      }, 8000);
    }
  } catch (_) {
    if (currentSoundId !== id) return;
    status.textContent = 'Recording unavailable. Check internet and try again.';
    lightbox.querySelector('.lightbox-instruction').textContent = 'Sound unavailable — tap to retry';
  }
}
for (const animal of animals) {
  const button = document.createElement('button');
  button.className = 'animal';
  button.dataset.category = categoryFor(animal);
  button.type = 'button';
  button.style.setProperty('--card', animal.color);
  button.setAttribute('aria-label', animal.name + '. Tap to hear the name and enlarge the picture.');
  const photo = document.createElement('span'); photo.className = 'photo';
  const emoji = document.createElement('span'); emoji.className = 'fallback'; emoji.textContent = animal.emoji;
  const image = document.createElement('img');
  image.hidden = !animal.photo;
  image.src = media(animal.photo, 480);
  image.loading = 'eager';
  image.alt = 'Photograph of ' + animal.name;
  image.onload = () => { button.classList.add('photo-loaded'); };
  image.onerror = () => { image.hidden = true; button.classList.remove('photo-loaded'); };
  photo.append(emoji, image);
  const info = document.createElement('span'); info.className = 'animal-info';
  const labelGroup = document.createElement('span');
  const name = document.createElement('strong'); name.className = 'animal-name'; name.textContent = animal.name;
  const noise = document.createElement('small'); noise.className = 'animal-noise'; noise.textContent = animal.sound ? 'Tap to learn · Sound' : 'Tap to learn';
  labelGroup.append(name, noise);
  const play = document.createElement('span'); play.className = 'play'; play.textContent = '🗣️';
  info.append(labelGroup, play);
  button.append(photo, info);
  button.addEventListener('click', () => {
    lightbox.querySelector('.lightbox-instruction').textContent = animal.sound ? 'Tap the big picture for the real sound! 🔊' : 'Real sound recording coming soon';
    openLarge(animal, button);
  });
  grid.append(button);
}
applyCategory('All');
status.textContent = 'Tap a picture for the animal name, then tap the big picture for its sound!';
function swapAnimal(step) {
  if (!selected) return;
  const visibleAnimals = animals.filter(a => activeCategory === 'All' || categoryFor(a) === activeCategory);
  const current = visibleAnimals.indexOf(selected.animal);
  const next = visibleAnimals[(current + step + visibleAnimals.length) % visibleAnimals.length];
  openLarge(next, grid.children[animals.indexOf(next)]);
}
swapPrev.addEventListener('click', () => swapAnimal(-1));
swapNext.addEventListener('click', () => swapAnimal(1));
let startX = null, startY = null;
const swipeArea = lightbox.querySelector('.large-animal');
swipeArea.addEventListener('touchstart', e => {
  if (e.touches.length !== 1) return;
  startX = e.touches[0].clientX;
  startY = e.touches[0].clientY;
}, {passive:true});
swipeArea.addEventListener('touchend', e => {
  if (startX === null || !e.changedTouches.length) return;
  const deltaX = e.changedTouches[0].clientX - startX;
  const deltaY = e.changedTouches[0].clientY - startY;
  startX = null;
  if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY) * 1.25) {
    if (e.cancelable) e.preventDefault();
    swapAnimal(deltaX < 0 ? 1 : -1);
  }
}, {passive:false});
bigButton.addEventListener('click', playRealSound);
closeButton.addEventListener('click', closeLarge);
lightbox.addEventListener('click', e => { if (e.target === lightbox) closeLarge(); });
window.addEventListener('keydown', e => {
  if (lightbox.hidden) return;
  if (e.key === 'Tab') {
    const controls = [closeButton, bigButton, sourceToggle, swapPrev, swapNext].filter(control => !control.hidden);
    const index = controls.indexOf(document.activeElement);
    e.preventDefault();
    controls[(index + (e.shiftKey ? -1 : 1) + controls.length) % controls.length].focus();
  }
  if (e.key === 'Escape') closeLarge();
  else if (e.key === 'ArrowLeft') swapAnimal(-1);
  else if (e.key === 'ArrowRight') swapAnimal(1);
});
audio.addEventListener('error', () => { if (selected && audio.src) status.textContent = 'Recording could not play. Tap again to retry.'; });
status.textContent = 'Tap a picture to hear the name, then tap the BIG picture to hear the sound!';

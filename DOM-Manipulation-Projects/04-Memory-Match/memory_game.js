// Memory Match — a 4 × 4 pair-matching game.
const grid=document.getElementById('game-grid');
const moveCount=document.getElementById('move-count');
const matchCount=document.getElementById('match-count');
const message=document.getElementById('game-message');
const resetButton=document.getElementById('reset-button');
const winDialog=document.getElementById('win-dialog');
const finalMoves=document.getElementById('final-moves');
const playAgainButton=document.getElementById('play-again');
const symbols=['🍋','🍇','🍓','🍉','🍒','🍍','🥝','🍊'];
let firstCard=null,secondCard=null,lockBoard=false,moves=0,matchedPairs=0,mismatchTimer=null;
function shuffle(items){const deck=[...items];for(let i=deck.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[deck[i],deck[j]]=[deck[j],deck[i]];}return deck;}
function updateStats(){moveCount.textContent=String(moves);matchCount.textContent=`${matchedPairs} / ${symbols.length}`;}
function flipCard(card){card.classList.add('is-flipped');card.setAttribute('aria-pressed','true');}
function concealCard(card){card.classList.remove('is-flipped');card.setAttribute('aria-pressed','false');}
function clearTurn(){firstCard=null;secondCard=null;lockBoard=false;}
function finishGame(){finalMoves.textContent=String(moves);message.textContent=`Completed in ${moves} moves. Congratulations!`;winDialog.showModal();}
function handleCardClick(event){const card=event.currentTarget;if(lockBoard||card===firstCard||card.classList.contains('is-matched'))return;flipCard(card);
 if(!firstCard){firstCard=card;message.textContent='Choose one more card.';return;}
 secondCard=card;moves+=1;updateStats();lockBoard=true;
 if(firstCard.dataset.pair===secondCard.dataset.pair){firstCard.classList.add('is-matched');secondCard.classList.add('is-matched');firstCard.disabled=true;secondCard.disabled=true;matchedPairs+=1;updateStats();message.textContent='A match! Nice work.';clearTurn();if(matchedPairs===symbols.length)finishGame();return;}
 message.textContent='Not a match. Try to remember their positions.';
 mismatchTimer=window.setTimeout(()=>{concealCard(firstCard);concealCard(secondCard);clearTurn();mismatchTimer=null;message.textContent='Try another pair.';},850);
}
function createCard(symbol,pairId,position){const card=document.createElement('button');card.type='button';card.className='memory-card';card.dataset.pair=String(pairId);card.setAttribute('aria-label',`Card ${position+1}, face down`);card.setAttribute('aria-pressed','false');
 const back=document.createElement('span');back.className='card-back';back.setAttribute('aria-hidden','true');back.textContent='?';
 const face=document.createElement('span');face.className='card-face';face.setAttribute('aria-hidden','true');face.textContent=symbol;card.append(back,face);card.addEventListener('click',handleCardClick);return card;}
function startGame(){if(mismatchTimer!==null){window.clearTimeout(mismatchTimer);mismatchTimer=null;}if(winDialog.open)winDialog.close();firstCard=null;secondCard=null;lockBoard=false;moves=0;matchedPairs=0;updateStats();message.textContent='Choose any card to begin.';
 const deck=shuffle([...symbols,...symbols]);grid.replaceChildren(...deck.map((symbol,index)=>createCard(symbol,symbols.indexOf(symbol),index)));}
resetButton.addEventListener('click',startGame);playAgainButton.addEventListener('click',startGame);startGame();
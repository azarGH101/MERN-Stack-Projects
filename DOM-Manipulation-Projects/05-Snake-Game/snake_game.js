// Snake Game — Canvas rendering, keyboard controls, collision checks and local high score.
const canvas=document.getElementById('game-board');
const ctx=canvas.getContext('2d');
const scoreEl=document.getElementById('current-score');
const highScoreEl=document.getElementById('high-score');
const statusEl=document.getElementById('status');
const overlay=document.getElementById('overlay');
const overlayIcon=document.getElementById('overlay-icon');
const overlayTitle=document.getElementById('overlay-title');
const overlayMessage=document.getElementById('overlay-message');
const overlayStart=document.getElementById('overlay-start');
const startButton=document.getElementById('start-button');
const pauseButton=document.getElementById('pause-button');
const restartButton=document.getElementById('restart-button');
const CELL=20,GRID=canvas.width/CELL,TICK_MS=125,STORAGE_KEY='snake-game-high-score';
const directions={ArrowUp:{x:0,y:-1},ArrowDown:{x:0,y:1},ArrowLeft:{x:-1,y:0},ArrowRight:{x:1,y:0},w:{x:0,y:-1},s:{x:0,y:1},a:{x:-1,y:0},d:{x:1,y:0}};
let snake,food,direction,nextDirection,score,highScore,state,timer=null;
function readHighScore(){try{const value=Number(localStorage.getItem(STORAGE_KEY));return Number.isFinite(value)&&value>=0?value:0;}catch{return 0;}}
function saveHighScore(){try{localStorage.setItem(STORAGE_KEY,String(highScore));}catch{/* Storage may be unavailable in private browsing. */}}
function randomFood(){const free=[];for(let y=0;y<GRID;y++)for(let x=0;x<GRID;x++)if(!snake.some(part=>part.x===x&&part.y===y))free.push({x,y});return free.length?free[Math.floor(Math.random()*free.length)]:null;}
function resetState(){snake=[{x:12,y:12},{x:11,y:12},{x:10,y:12}];direction={x:1,y:0};nextDirection={x:1,y:0};score=0;food=randomFood();scoreEl.textContent=score;draw();}
function draw(){ctx.fillStyle='#071321';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='#14283b';ctx.lineWidth=1;for(let n=0;n<=GRID;n++){const pos=n*CELL;ctx.beginPath();ctx.moveTo(pos,0);ctx.lineTo(pos,canvas.height);ctx.stroke();ctx.beginPath();ctx.moveTo(0,pos);ctx.lineTo(canvas.width,pos);ctx.stroke();}
 if(food){ctx.fillStyle='#fb7185';ctx.beginPath();ctx.arc(food.x*CELL+CELL/2,food.y*CELL+CELL/2,CELL*.37,0,Math.PI*2);ctx.fill();ctx.fillStyle='#fecdd3';ctx.beginPath();ctx.arc(food.x*CELL+CELL*.4,food.y*CELL+CELL*.38,2.5,0,Math.PI*2);ctx.fill();}
 snake.forEach((part,index)=>{const inset=index===0?2:3;ctx.fillStyle=index===0?'#a7f3d0':'#34d399';ctx.beginPath();ctx.roundRect(part.x*CELL+inset,part.y*CELL+inset,CELL-inset*2,CELL-inset*2,5);ctx.fill();if(index===0){ctx.fillStyle='#073b31';const eyeX=direction.x===-1?part.x*CELL+5:direction.x===1?part.x*CELL+15:part.x*CELL+7;const eyeY=direction.y===-1?part.y*CELL+5:direction.y===1?part.y*CELL+15:part.y*CELL+7;ctx.beginPath();ctx.arc(eyeX,eyeY,1.8,0,Math.PI*2);ctx.arc(eyeX+(direction.y===0?0:6),eyeY+(direction.x===0?0:6),1.8,0,Math.PI*2);ctx.fill();}});}
function showOverlay(icon,title,message,buttonText){overlayIcon.textContent=icon;overlayTitle.textContent=title;overlayMessage.textContent=message;overlayStart.textContent=buttonText;overlay.classList.remove('hidden');}
function hideOverlay(){overlay.classList.add('hidden');}
function stopTimer(){if(timer!==null){clearInterval(timer);timer=null;}}
function updateButtons(){startButton.disabled=state==='running';pauseButton.disabled=state==='ready'||state==='over';pauseButton.textContent=state==='paused'?'▶ Resume':'Ⅱ Pause';}
function startGame(){if(state==='over'){resetState();}if(state==='running')return;state='running';hideOverlay();statusEl.textContent='Game running. Use arrow keys or W A S D to steer.';stopTimer();timer=setInterval(tick,TICK_MS);updateButtons();}
function pauseGame(){if(state==='running'){state='paused';stopTimer();showOverlay('Ⅱ','Game paused','Press Resume or Space to continue.','Resume');statusEl.textContent='Game paused.';}else if(state==='paused'){startGame();}updateButtons();}
function endGame(reason){state='over';stopTimer();if(score>highScore){highScore=score;highScoreEl.textContent=highScore;saveHighScore();}showOverlay('💥','Game over',reason+' Final score: '+score+'.','Play again');statusEl.textContent='Game over. Your score: '+score+'.';updateButtons();}
function tick(){direction=nextDirection;const head={x:snake[0].x+direction.x,y:snake[0].y+direction.y};const eating=food&&head.x===food.x&&head.y===food.y;const bodyToCheck=eating?snake:snake.slice(0,-1);
 if(head.x<0||head.x>=GRID||head.y<0||head.y>=GRID){endGame('You hit the wall.');return;}
 if(bodyToCheck.some(part=>part.x===head.x&&part.y===head.y)){endGame('You ran into yourself.');return;}
 snake.unshift(head);if(eating){score++;scoreEl.textContent=score;if(score>highScore){highScore=score;highScoreEl.textContent=highScore;saveHighScore();}food=randomFood();if(!food){draw();endGame('You filled the entire board!');return;}}else{snake.pop();}draw();}
function setDirection(candidate){if(state!=='running')return;if(candidate.x===-direction.x&&candidate.y===-direction.y)return;nextDirection=candidate;}
window.addEventListener('keydown',event=>{const key=event.key;const lower=key.toLowerCase();if(directions[key]||directions[lower]){event.preventDefault();setDirection(directions[key]||directions[lower]);return;}if(key==='Enter'&&state!=='running'){event.preventDefault();startGame();}else if(key===' '&&state!=='ready'&&state!=='over'){event.preventDefault();pauseGame();}});
document.querySelectorAll('[data-direction]').forEach(button=>button.addEventListener('click',()=>{const map={up:directions.ArrowUp,down:directions.ArrowDown,left:directions.ArrowLeft,right:directions.ArrowRight};setDirection(map[button.dataset.direction]);}));
startButton.addEventListener('click',startGame);overlayStart.addEventListener('click',()=>{if(state==='paused')startGame();else{resetState();startGame();}});pauseButton.addEventListener('click',pauseGame);restartButton.addEventListener('click',()=>{stopTimer();resetState();state='ready';showOverlay('🐍','Ready to play?','Press Start or Enter to begin.','Start game');statusEl.textContent='New game ready.';updateButtons();});
highScore=readHighScore();highScoreEl.textContent=highScore;state='ready';resetState();showOverlay('🐍','Ready to play?','Press Start or Enter to begin.','Start game');updateButtons();
'use strict';
const stage=document.querySelector('#stage'),start=document.querySelector('#play'),restart=document.querySelector('#restart');
let player=null, loading=false;
async function launch(){
 if(loading)return;
 loading=true; start.disabled=true; restart.disabled=true;
 stage.replaceChildren();
 const status=document.createElement('p');status.id='status';status.role='status';status.textContent='Loading the silent archive…';stage.append(status);
 try{
  const ruffle=window.RufflePlayer?.newest();
  if(!ruffle)throw Error('Emulator unavailable');
  player=ruffle.createPlayer();stage.append(player);
  await player.ruffle().load({url:'./adbongo-silent.swf',autoplay:'on',allowScriptAccess:false,allowNetworking:'none',openUrlMode:'deny',unmuteOverlay:'hidden',letterbox:'on',scale:'showAll',forceScale:true,contextMenu:'off',credentialAllowList:[],socketProxy:[],allowFullscreen:false,showSwfDownload:false,warnOnUnsupportedContent:true});
  player.volume=0;status.remove();start.hidden=true;restart.hidden=false;
  stage.dataset.state='loaded';
 }catch(err){
  player?.remove();status.textContent='The interactive archive could not load on this browser. Please try a current browser with WebAssembly enabled.';start.textContent='Try again';start.hidden=false;stage.dataset.state='error';console.error('Archive initialization failed',err);
 }finally{loading=false;start.disabled=false;restart.disabled=false;}
}
start.addEventListener('click',launch);restart.addEventListener('click',launch);

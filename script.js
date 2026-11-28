(function(){
var W=[["café",["ca","FÉ"],1],["casa",["CA","sa"],0],["janela",["ja","NE","la"],1],["música",["MÚ","si","ca"],0],["escola",["es","CO","la"],1],["amigo",["a","MI","go"],1],["telefone",["te","le","FO","ne"],2],["computador",["com","pu","ta","DOR"],3],["árvore",["ÁR","vo","re"],0],["português",["por","tu","GUÊS"],2],["tecnologia",["tec","no","lo","GI","a"],3]];
var KIND=["Proparoxítona: tônica na antepenúltima sílaba.","Paroxítona: tônica na penúltima sílaba.","Oxítona: tônica na última sílaba."];
function kindOf(w){var n=w[1].length,t=w[2];return n-1-t;}
var NS="http://www.w3.org/2000/svg";
function el(n,a,p){var e=document.createElementNS(NS,n);for(var k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e;}
var fg=document.getElementById("fingers"),F=[];
[[70,70,48],[132,48,48],[194,40,48],[256,64,48]].forEach(function(f,i){
 el("rect",{"class":"pad",x:f[0],y:f[1],width:f[2]+4,height:190-f[1]+30,rx:28},fg);
 var cx=f[0]+(f[2]+4)/2,cy=f[1]+30;
 var r=el("circle",{"class":"ring",cx:cx,cy:cy,r:30,"stroke-width":4},fg);
 var c=el("circle",{"class":"core",cx:cx,cy:cy,r:9},fg);F.push([r,c]);});
var RP=document.getElementById("r-palm"),CP=document.getElementById("c-palm");
function pulse(pair,on,amp){var r=pair[0],c=pair[1];
 r.style.transition="opacity .12s, transform .12s";r.style.opacity=on?amp:0;r.style.transform=on?"scale("+(1+amp*.6)+")":"scale(1)";
 c.setAttribute("r",on?(pair===PAL?10+amp*14:8+amp*8):(pair===PAL?14:9));}
var PAL=[RP,CP];
var cur=0,timers=[],audio=null;
function tone(freq,amp,ms){var s=document.getElementById("snd");if(!s.checked)return;
 try{audio=audio||new (window.AudioContext||window.webkitAudioContext)();
 var o=audio.createOscillator(),g=audio.createGain();o.frequency.value=freq;o.type="sine";
 g.gain.setValueAtTime(0.0001,audio.currentTime);g.gain.exponentialRampToValueAtTime(0.12*amp,audio.currentTime+.03);
 g.gain.exponentialRampToValueAtTime(0.0001,audio.currentTime+ms/1000);o.connect(g);g.connect(audio.destination);o.start();o.stop(audio.currentTime+ms/1000+.05);}catch(e){}}
function stop(){timers.forEach(clearTimeout);timers=[];pulse(PAL,false);F.forEach(function(f){pulse(f,false);});
 document.querySelectorAll("#syl b").forEach(function(b){b.classList.remove("on");});
 document.getElementById("play").textContent="▶ Reproduzir";}
function play(){stop();var w=W[cur],d=[900,600,380][+document.getElementById("spd").value-1];
 document.getElementById("play").textContent="■ Parar";
 var bs=document.querySelectorAll("#syl b");
 w[1].forEach(function(s,i){var t=i*d,tonic=i===w[2],amp=tonic?1:.5;
  timers.push(setTimeout(function(){bs[i].classList.add("on");pulse(PAL,true,amp);tone(tonic?170:140,amp,d*.7);
   if(tonic){F.forEach(function(f){pulse(f,true,1);});tone(280,1,d*.7);}},t));
  timers.push(setTimeout(function(){pulse(PAL,false);F.forEach(function(f){pulse(f,false);});bs[i].classList.remove("on");},t+d*.7));});
 timers.push(setTimeout(stop,w[1].length*d+100));}
function show(i){stop();cur=i;var w=W[i];
 document.querySelectorAll("#words .chip").forEach(function(c,j){c.setAttribute("aria-pressed",j===i);});
 var s=document.getElementById("syl");s.innerHTML="";
 w[1].forEach(function(t,j){var b=document.createElement("b");b.textContent=t.toLowerCase();if(j===w[2])b.className="tonic";s.appendChild(b);});
 document.getElementById("kind").textContent=KIND[kindOf(w)]+" Dedos vibram em “"+w[1][w[2]].toLowerCase()+"”.";}
var ws=document.getElementById("words");
W.forEach(function(w,i){var b=document.createElement("button");b.type="button";b.className="chip";b.textContent=w[0];b.addEventListener("click",function(){show(i);play();});ws.appendChild(b);});
document.getElementById("play").addEventListener("click",function(){if(timers.length)stop();else play();});
show(0);
/* quiz */
var order=W.map(function(_,i){return i;}).sort(function(){return Math.random()-.5;}).slice(0,6),qi=0,score=0;
var qn=document.getElementById("qn"),qq=document.getElementById("qq"),qo=document.getElementById("qo"),qf=document.getElementById("qf"),nx=document.getElementById("qnext");
function ask(){var w=W[order[qi]];qn.textContent="Pergunta "+(qi+1)+" de "+order.length;qq.textContent="Qual é a sílaba tônica de “"+w[0]+"”?";
 qo.innerHTML="";qf.textContent="";nx.hidden=true;
 w[1].forEach(function(s,j){var b=document.createElement("button");b.type="button";b.className="opt";b.textContent=s.toLowerCase();
  b.addEventListener("click",function(){var ok=j===w[2];if(ok)score++;
   qo.querySelectorAll("button").forEach(function(x,k){x.disabled=true;if(k===w[2])x.classList.add("ok");});
   if(!ok)b.classList.add("no");
   qf.textContent=(ok?"Isso mesmo! ":"Quase. ")+w[0]+" é "+["proparoxítona","paroxítona","oxítona"][kindOf(w)]+".";
   nx.textContent=qi===order.length-1?"Ver resultado":"Próxima";nx.hidden=false;});qo.appendChild(b);});}
var done=false;
function reshuffle(){order=W.map(function(_,i){return i;}).sort(function(){return Math.random()-.5;}).slice(0,6);qi=0;score=0;done=false;}
nx.addEventListener("click",function(){
 if(done){reshuffle();ask();return;}
 qi++;
 if(qi<order.length){ask();return;}
 done=true;qn.textContent="Resultado";qq.textContent="Você acertou "+score+" de "+order.length+".";qo.innerHTML="";qf.textContent="";nx.textContent="Jogar de novo";});
ask();
})();

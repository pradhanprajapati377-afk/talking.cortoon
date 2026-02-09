let mouth = document.getElementById("mouth");
let cartoon = document.getElementById("cartoon");

/* Speak Single Line */
function speak(){
 let text = document.getElementById("text").value;
 let speed = document.getElementById("speed").value;
 let chara = document.getElementById("character").value;

 cartoon.className = "cartoon " + chara;

 let speech = new SpeechSynthesisUtterance(text);
 speech.lang = "hi-IN";   // Hindi Voice
 speech.rate = speed;

 speechSynthesis.speak(speech);
 mouth.style.animation="talk 0.3s infinite";

 speech.onend = ()=>{
   mouth.style.animation="none";
 }
}

/* Story Mode */
function storyMode(){
 let story = document.getElementById("text").value;
 let lines = story.split(".");
 let i=0;

 function playNext(){
   if(i>=lines.length) return;

   let speech = new SpeechSynthesisUtterance(lines[i]);
   speech.lang="hi-IN";
   speech.rate=document.getElementById("speed").value;

   mouth.style.animation="talk 0.3s infinite";
   speechSynthesis.speak(speech);

   speech.onend=()=>{
     mouth.style.animation="none";
     i++;
     playNext();
   }
 }
 playNext();
}

/* Mouth Animation */
let style=document.createElement("style");
style.innerHTML=`
@keyframes talk{
 0%{height:10px;}
 50%{height:30px;}
 100%{height:10px;}
}`;
document.head.appendChild(style);

let textarea=document.getElementById("textarea");
let button=document.getElementById("btn");

button.addEventListener('click',()=>{
    let speech=new SpeechSynthesisUtterance();
    speech.lang="en-US";
    speech.text=textarea.value;
    speech.volume=1;
    speech.voice=speechSynthesis.getVoices()[2];
    speechSynthesis.speak(speech)
})
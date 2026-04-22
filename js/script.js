var engine = {
    "colors": ['green','purple','pink','red','yellow','orange','grey','black'],
    "hexadecimais":{
      'green':'#02EF00',
      'purple':'#790093',
      'pink': '#F02A7E',
      'red':'#E90808',
      'yellow':'#E7D703',
      'orange':'#F16529',
      'grey':'#EBEBEB',
      'black':'#141414',
    },
    "points":0
}

const audioCoin = new Audio('assets/audio/moeda.mp3');
const audioError = new Audio('assets/audio/errou.mp3'); 
    
function sortColor(){
    var indexSortColor = Math.floor(Math.random() * engine.colors.length);
    var legendaBoxColor = document.getElementById('box-color');
    var nameSortColor = engine.colors[indexSortColor];

    legendaBoxColor.innerText = nameSortColor.toUpperCase();

    return engine.hexadecimais[nameSortColor];

}

function applyColorInBox(colorName){
    var boxColors = document.getElementById('current-color');

    boxColors.style.backgroundColor = colorName;
    boxColors.style.backgroundImage = "url('assets/img/caixa-fechada.png')"; 
    boxColors.style.backgroundSize = "100%";
}

function attPoints(value){
    var score = document.getElementById('score');

    engine.points += value;

    if(value < 0){
        audioError.play();
    } else{
        audioCoin.play(); 
    }

    
    score.innerText = engine.points;

}

applyColorInBox(sortColor());

var answerBtn = document.getElementById("answerbtn");
var transcriptionAudio = "";
var correctAnswer = "";


if(window.SpeechRecognition || window.webkitSpeechRecognition){
  var SpeechAPI = window.SpeechRecognition || window.webkitSpeechRecognition;
  var recorder = new SpeechAPI();

  recorder.continuous = false;
  recorder.lang = "en-US";

  recorder.onstart = function(){
    answerBtn.innerText = "Estou Ouvindo";
    answerBtn.style.backgroundColor = "white";
    answerBtn.style.color = "black";
  }

  recorder.onend = function(){
    answerBtn.innerText = "Responder";
    answerBtn.style.backgroundColor = "transparent";
    answerBtn.style.color = "white";
  }

  recorder.onresult = function(event){
    transcriptionAudio = event.results[0][0].transcript.toUpperCase();
    correctAnswer = document.getElementById('box-color').innerText.toUpperCase();

    if(transcriptionAudio ===  correctAnswer){
      attPoints(1);
    }else{
      attPoints(-1);
    }

    applyColorInBox(sortColor());

  }


}else{
  alert('não tem suporte');
}


answerBtn.addEventListener('click', function(e){
  recorder.start();
})


const text = "Full Stack Developer";
let index = 0;

function typingEffect(){

    if(index < text.length){

        document.getElementById("typing").innerHTML += text.charAt(index);

        index++;

        setTimeout(typingEffect,100);
    }
}

typingEffect();

function downloadResume(){

    document.getElementById("message").innerHTML =
    "Resume Download Started!";

    window.print();
}
function clickButon(){
    const anwers = [
        "OFC",
        "NO",
        "WHO",
        "Never",
        ];
       
         const numeroAleatorio=Math.floor(Math.random()*answer.length);
         document.getElementById("answer").textContent=answer[numeroAleatorio];
         }
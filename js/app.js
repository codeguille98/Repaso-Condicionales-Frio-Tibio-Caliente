let numAleatorio = Math.floor(Math.random() * 500) + 1;
console.log(numAleatorio);  

const NUM_INPUT = document.getElementById("num-input");
const BTN = document.getElementById("btn");

function adivina(event) {
    event.preventDefault(); 

    let numInput = parseInt(NUM_INPUT.value);

    
    if (numInput < 1 || numInput > 500) {
        console.log("Por favor indica un número entre 1 y 500");
        return;
    }

    
    if (numInput === numAleatorio) {
        console.log("🎉 ¡Correcto! Adivinaste el número");
        document.body.style.backgroundColor = "green";
        BTN.classList.add("hidden");
        return;
    }

    
    let diferencia = Math.abs(numAleatorio - numInput);

    
    let pista =
        numInput > numAleatorio
            ? "tu número es más grande que el mío"
            : "tu número es más pequeño que el mío";

    
    if (diferencia >= 50) {
        console.log(`Frío, frío: ${pista}`);
        document.body.style.backgroundColor = "blue";

    
    } else if (diferencia >= 15) {
        console.log(`Tibio, tibio: ${pista}`);
        document.body.style.backgroundColor = "yellow";

    
    } else {
        console.log(`Caliente, caliente: ${pista}`);
        document.body.style.backgroundColor = "red";
    }
}




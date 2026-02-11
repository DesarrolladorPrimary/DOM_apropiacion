
const form = document.querySelector("form")
const input = document.querySelector("input")
const textArea = document.querySelector("textarea")

const tareas = document.getElementById("tareas")




form.addEventListener('submit', (event) => {
    event.preventDefault();

    let error = false;

    const nombreS = input.value.trim();
    const cuerpoS = textArea.value.trim();


    if (nombreS === "") {
        input.classList.add("error")
        alert("Debes llenar el nombre")
        error = true
    } else {
        input.classList.remove("error")
    }

    if (cuerpoS === "") {
        textArea.classList.add("error")
        alert("Debes llenar el cuerpo")
        error = true
    } else {
        textArea.classList.remove("error")
    }

    if (error) {
        return;
    }

    let nombre = document.createElement("p");
    let cuerpo = document.createElement("p")
    let separador = document.createElement("br")


    nombre.textContent = `Nombre: ${input.value}`;
    cuerpo.textContent = `Cuerpo: ${textArea.value}`;
    tareas.classList.add("tareas")
    tareas.appendChild(nombre)
    tareas.appendChild(cuerpo)
    tareas.appendChild(separador)
    form.reset()
})


    


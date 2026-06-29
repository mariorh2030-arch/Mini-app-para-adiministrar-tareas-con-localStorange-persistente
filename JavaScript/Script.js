const valor = document.getElementById("input");
const agregar = document.getElementById("agregar");
const mostrar = document.getElementById("mostrar");
const lista = document.getElementById("lista-tareas");
const pendientes = document.getElementById("pendientes");

valor.addEventListener('keydown', (e) => {
    if (e.key === "Enter") {
        agregar.click(); // simula el click del botón
    }
});

agregar.addEventListener('click', (e) => {
   let tarea = valor.value;
    if(tarea.trim() !== ""){
        const editIndex = valor.dataset.editIndex;
        let listaTareas = JSON.parse(localStorage.getItem('tareas')) || [];
        let contadorTareas = listaTareas.length;
        
        console.log(contadorTareas);

        if(editIndex !== undefined) {
            listaTareas[editIndex] = tarea;
            delete valor.dataset.editIndex;
            mostrar.classList.remove("desaparecer");
            mostrar.innerHTML = "Se editaron con exito los datos";
            mostrar.style.color = "green";
            setTimeout(function() { mostrar.classList.add("desaparecer");}, 5000)
        }
        else {
            listaTareas.push({texto: tarea, completada: false});
            mostrar.classList.remove("desaparecer");
            mostrar.innerHTML = "Se inserto con exito los datos";
            mostrar.style.color = "green";
            setTimeout(function() {mostrar.classList.add("desaparecer")}, 5000)
        }
        localStorage.setItem('tareas', JSON.stringify(listaTareas));

        
        mostrarLista();
        valor.value = '';
    } else {
        mostrar.classList.remove("desaparecer");
        mostrar.innerHTML = "No se pudo insertar los datos";
        mostrar.style.color = "red";
        setTimeout(function() { mostrar.classList.add("desaparecer");}, 5000)
    }
})

const mostrarLista = () => {
    const listaTareas = JSON.parse(localStorage.getItem('tareas'));
    lista.innerHTML = ''; 

    if (listaTareas && Array.isArray(listaTareas)) {
        listaTareas.forEach((tarea, index) => {
            const item = document.createElement("li");
            item.textContent = tarea.texto;
            item.classList.add("item"); 

            if(tarea.completada)
            {
                item.classList.add("completada");
            }
            
            const btn_eliminar = document.createElement("button");
            btn_eliminar.textContent = "🗑️";
            btn_eliminar.classList.add("btn_eliminar");
            btn_eliminar.addEventListener('click', () => {
                let listaTareas = JSON.parse(localStorage.getItem('tareas'));
                listaTareas.shift();
                localStorage.setItem('tareas', JSON.stringify(listaTareas));
                mostrarLista();
            });

            const btn_editar = document.createElement("button");
            btn_editar.textContent = "✏️";
            btn_editar.classList.add("btn_editar");
            btn_editar.addEventListener('click', () => {
                valor.value = tarea.texto;          
                valor.dataset.editIndex = index; 
                valor.focus();
            })

           const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = tarea.completada;
            checkbox.addEventListener('change', () => {

                let listaTareas = JSON.parse(localStorage.getItem('tareas'));
                listaTareas[index].completada = checkbox.checked;
                localStorage.setItem('tareas', JSON.stringify(listaTareas));
                

                if (checkbox.checked) { item.classList.add("completada");
                } else { item.classList.remove("completada"); }
            });

            const contenedorBotones = document.createElement("div");
            contenedorBotones.classList.add("contenedor-botones");
            contenedorBotones.appendChild(btn_eliminar);
            contenedorBotones.appendChild(btn_editar);
            contenedorBotones.appendChild(checkbox);

            item.appendChild(contenedorBotones)
            lista.appendChild(item);
        });
    }
    const pendientes = listaTareas ? listaTareas.filter(t => !t.completada).length : 0;
    document.getElementById("pendientes").textContent = ` ${pendientes}`;
};

mostrarLista();


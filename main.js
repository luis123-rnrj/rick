/*<div class ="tarjeta" >
 <img src="" alt="">
    <P>Nombre</P>
    <P>status</P>
</div>

/*
     <div class="col-12 col-sm-8 col-md-6 col-lg-4">
                    
                    <div class="card grid-peliculas" style="width: 18rem;">
                        <a href="#">
                            <img src="https://via-radio.com/wp-content/uploads/2024/11/701889d25af9-shakira-z.jpg"
                                class="card-img-top" alt="...">
                        </a>
                        <div class="card-body">
                            <h5 class="card-title">Rick Sanches</h5>
                    
                            <a href="#" class="btn btn-primary boton">Alive</a>
                        </div>
                    </div>
                    
                </div>
*/
let nextPage = null;
let prevPage = null;

// cargar personajes 
function cargarPersonajes(url = "https://rickandmortyapi.com/api/character") {
    //let url="https://rickandmortyapi.com/api/character"

    fetch(url)
        .then(response => response.json())
        .then(data => {
            nextPage = data.info.next;
            prevPage = data.info.prev;
            recorrerPersonajes(data.results);
            actualizarBotones();
        })
        .catch(error => console.error(error))
}
// Funcion activar y desctivar botones
function actualizarBotones() {
    btnNext.disabled = !nextPage;
    btnPrev.disabled = !prevPage;
}


function cargarPersonajesConFiltro() {
    let url = "https://rickandmortyapi.com/api/character?";
    const texto = buscador.value.toLowerCase();
    const estado = select.value;
    console.log(estado);

    if (texto) {
        url += `&name=${texto}`;
    }

    if (estado) {
        url += `&status=${estado}`;
    }


    fetch(url)
        .then(response => response.json())
        //.then(data => recorrerPersonajes(data.results))
        .then(data => {
            nextPage = data.info.next;
            prevPage = data.info.prev;
            recorrerPersonajes(data.results);
            actualizarBotones();
        })
        .catch(error => console.error(error))

}

//crear una funcion ala que pueda llamar cuando tenga el dato
function recorrerPersonajes(personajes) {
    //Aqui recorro los personajes y llamo  ala funcion que pinta en el HTMl
    //mostrar tarjetas
    const container = document.querySelector("#container");
    container.innerHTML = "";

    personajes.forEach(personaje => montarCard(personaje));
}

//Funcion para pontar las jpg.
function montarCard(p) {
    // CREO LOS ELEMENTOS HTML
    const center = document.createElement("div");
    center.classList.add("col-12", "col-sm-8", "col-md-6", "col-lg-4");

    const card = document.createElement("div");
    card.classList.add("card", "grid-peliculas");
    card.style.width = "18rem";

    // enlace imagen
    const linkImg = document.createElement("a");
    linkImg.href = "#";

    const img = document.createElement("img");
    img.setAttribute("src", p.image);
    img.setAttribute("alt", p.name);
    img.classList.add("card-img-top");

    linkImg.append(img);// añado el parrafo a la imagen

    // body
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");

    // título
    const title = document.createElement("h5");
    title.classList.add("card-title");
    title.textContent = p.name;

    // botón (status)
    const btn = document.createElement("a");
    btn.href = "#";
    //btn.classList.add("btn", "btn-primary", "boton");
    btn.classList.add("btn", "boton");

    if (p.status === "Alive") {
        btn.classList.add("btn-success");
    }
    else if (p.status === "Dead") {
        btn.classList.add("btn-danger");
    }
    else {
        btn.classList.add("btn-secondary");
    }

    btn.textContent = p.status;

    // montar estructura
    cardBody.append(title);
    cardBody.append(btn);
    card.append(linkImg);
    card.append(cardBody);
    center.append(card)

    // insertar en el contenedor
    const container = document.querySelector("#container");
    container.append(center);
}

// salida
//personajes.forEach(personaje => montarCard(personaje));

//BUSCADOR DE PERSONAJES
const buscador = document.querySelector("#buscador");
const btnBuscar = document.querySelector("#btnBuscar");
const select = document.querySelector("#select");
const btnNext = document.querySelector("#btnNext");
const btnPrev = document.querySelector("#btnPrev");

btnBuscar.addEventListener(`click`, cargarPersonajesConFiltro);
select.addEventListener("change", cargarPersonajesConFiltro);
buscador.addEventListener("input", function () {
    // TEXTO DEL INPUT
    const texto = buscador.value.toLowerCase();

    /* // FILTRAR PERSONAJES
     const filtrados = personajes.filter(personaje =>
         personaje.name.toLowerCase().includes(texto)
     );
 
     // LIMPIAR CARDS
     const container = document.querySelector("#container");
     container.innerHTML = "";
 
     // VOLVER A PINTAR
     filtrados.forEach(personaje => montarCard(personaje));
 */
});
btnNext.addEventListener("click", () => {
    if (nextPage) {
        cargarPersonajes(nextPage);
    }
});

btnPrev.addEventListener("click", () => {
    if (prevPage) {
        cargarPersonajes(prevPage);
    }
});


cargarPersonajes();



/*

function montarTarjeta(p){
// creo los elementos html
const tarjeta= document.createElement("div");
const image=document.createElement("img");

//añado atributos o elementos
image.setAttribute("src", p.image);
image.setAttribute("alt", p.name);
//añado una clase o un elemto
tarjeta.classList.add("tarjeta");
//añado la imagen de la tarjeta
tarjeta.prepend(image);
//creo un parrafo
const parrafo= document.createElement("p");
//añado texto en el parrafo
parrafo.textContent= p.name;
//añado el parrafo a la tarjeta
tarjeta.append(parrafo);
//señlecciono el contenedor d emi tarjeta donde voy a insertar todo
const container=document.querySelector("#container");
// añado la tarjeta en el contenedor final d ela pagina web
container.prepend(tarjeta);


}
//const personaje=personajes[4];
//montarTarjeta(personaje);
personajes.forEach((personaje)=>montarTarjeta(personaje));/*

  img.src = p.image;
  img.alt = p.name;
  */
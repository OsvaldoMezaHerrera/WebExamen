const btnSearch = document.getElementById("btnSearch");
const contentData = document.getElementById("contentData");




const obtenerDatos = async ()=>{
    const textSearch = document.getElementById("textSearch").value;
    const fromInput = document.getElementById("fromInput").value;
    const toInput = document.getElementById("toInput").value;

    contentData.innerHTML= "<h5>Cargando . . .</h5>"

    if(textSearch==='' || fromInput ==='' || toInput===''){
        contentData.innerHTML= `<div class="alert alert-warning" role="alert">
                                    Llena todos los campos del buscador 
                                </div>`;
        return;
    }

    if(fromInput>toInput){
        contentData.innerHTML= `<div class="alert alert-warning" role="alert">
                                    La fecha de inico debe ser menor a la fecha fin
                                </div>`;
        return;
    }

    try {
        const response = await fetch(`https://newsapi.org/v2/everything?q=${textSearch}&from=${fromInput}&to=${toInput}&sortBy=popularity&apiKey=0e3b75a84d664fafad714571de423abb`);
        if(!response.ok){
            throw new Error("No se esncontro una noticia");  
        }
        console.log(response);
        const data = await response.json();
        console.log(data);

        if (data.articles.length === 0) {
            contentData.innerHTML = "<h3>No se encontraron noticias para tu búsqueda.</h3>";
            return;
        }

        contentData.innerHTML="<h2>Datos obtenidos</h2>"

        data.articles.forEach(element => {
            let imagen =  element.urlToImage 


            const divx = document.createElement("div");
            divx.classList.add("col-md-6");

            if(element.urlToImage === null || element.urlToImage === ""){
                imagen =  `img/NoFound.png"`
                console.log("imagen",element.title," no encontrada ")
            }
            


        divx.innerHTML= `<div class="card h-100" >
                            <img src="${imagen}" class="card-img-top" alt="...">
                            <div class="card-body mt-auto">
                                <h5 class="card-title">Titulo: ${element.title}</h5>
                                <p class="card-text">Descripcion: ${element.description}</p>
                                 <div class="mt-auto">
                                    <p class="card-text"><small class="text-muted">Medio: ${element.source.name}</small></p>
                                    <p class="card-text"><small class="text-muted">Publicado: ${element.publishedAt}</small></p>
                                    <a href="${element.url}" class="btn btn-primary" >Ver Noticia Completa</a>
                                </div>
                            </div>
                        </div>`;


        contentData.appendChild(divx);
    });
            
    } catch (error) {
        console.error("Hubo un error:",error);
        contentData.innerHTML=`
            <div class="alert alert-danger" role="alert">
                ${error}
            </div>
        `
    }
} 

btnSearch.addEventListener("click", obtenerDatos);
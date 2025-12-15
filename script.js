function mostrarNoticia(){
    tituloNoticia.innerText = "Noticia1";
    contenidoNoticia.innerText = "Contenido1";
}

var tituloNoticia = document.getElementById("tituloNoticia");
var contenidoNoticia = document.getElementById("contenidoNoticia");
var listaNoticias = document.querySelector("ul");


fetch('http://api.mediastack.com/v1/news?access_key=0040a36b44b35af12d406e7fdb99d66a&languages=es&countries=mx&limit=20')
    .then(response=>response.json())
    .then(data => {
        var noticias = data.data;
        noticias.forEach((noticia) => {
            var li = document.createElement("li");
            var enlace = document.createElement("a");
            enlace.href = "#";
            enlace.innerText = noticia.title;
            enlace.addEventListener("click", (e) => {
                e.preventDefault();
                tituloNoticia.innerText = noticia.title;
                contenidoNoticia.innerText = noticia.description || "Sin contenido disponible";});
            li.appendChild(enlace);
            listaNoticias.appendChild(li);
        });
    })
    .catch(error=>console.error('Error',error));
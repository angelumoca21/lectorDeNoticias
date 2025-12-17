var tituloNoticia = document.getElementById("tituloNoticia");
var contenidoNoticia = document.getElementById("contenidoNoticia");
var linkOriginal = document.getElementById("linkOriginal");
var imagen = document.getElementById("imagen");

function nuevaNoticia(){
    fetch('https://newsapi.org/v2/everything?q=technology&apiKey=38c04e523b874c8d966bb33a883ca369&language=es')
        .then(response=>response.json())
        .then(data => {
            let articulos = data.articles.length;
            let numeroAleatorio = Math.floor(Math.random() * articulos);
            tituloNoticia.innerText = data.articles[numeroAleatorio].title;
            contenidoNoticia.innerText = data.articles[numeroAleatorio].description;
            linkOriginal.href = data.articles[numeroAleatorio].url;
            linkOriginal.innerText = "Da clic para ir a la noticia completa";
            linkOriginal.target = "_blank";
            imagen.src = data.articles[numeroAleatorio].urlToImage;
        })
        .catch(error=>{
            console.error('Error',error);
            tituloNoticia.innerText = "Hay algún con la solicitud a NewsAPI.";}
        );
}

window.onload = nuevaNoticia();
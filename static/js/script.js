const inputImagem = document.getElementById("imagem"); // Seleciona o elemento de input de imagem pelo ID
const preview = document.getElementById("preview");

inputImagem.addEventListener("change", function () {

    const arquivo = inputImagem.files[0];

    const url = URL.createObjectURL(arquivo);

    preview.src = url;

});
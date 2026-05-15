//icono
let modeToggler = document.getElementById("mode-toggler");

//obtenemos el tag html (tiene la propiedad light)
let html = document.getElementsByTagName("html")[0];

window.onload = () => { // cuando carga el navegador
    const theme = localStorage.getItem("theme");
    console.log(theme);

    switch (theme){
        case "dark":
            modeToggler.classList.remove("bi-brightness-high");
            modeToggler.classList.add("bi-brightness-high-fill");
            html.setAttribute("data-bs-theme", "dark");
            break;
        case (null, "light"):
            modeToggler.classList.add("bi-brightness-high");
            modeToggler.classList.remove("bi-brightness-high-fill");
            html.setAttribute("data-bs-theme", "light");
            break;
    }
};

modeToggler.addEventListener("click", () =>{
    if(html.getAttribute("data-bs-theme")=="light"){
        //modo claro
        modeToggler.classList.remove("bi-brightness-high"); //claslist accede a todo el listado de clases que tengo en html
        modeToggler.classList.add("bi-brightness-high-fill");
        html.setAttribute("data-bs-theme", "dark");
        localStorage.setItem("theme", "dark");
    }else{
        //modo oscuro
        modeToggler.classList.add("bi-brightness-high");
        modeToggler.classList.remove("bi-brightness-high-fill");
        html.setAttribute("data-bs-theme", "light");
        localStorage.setItem("theme", "light");
    }
});
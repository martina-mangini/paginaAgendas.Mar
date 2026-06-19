//--------SECCION VALIDACION--------
const form = document.getElementById("my-form");
const nombreInput = document.getElementById("nombre");

form.addEventListener("submit", (e) =>{ 
    e.preventDefault();

    form.classList.add("was-validated");//le digo a bootstrap valida lo que esta en el formulario

    if(form.checkValidity()){// si da true(si no hay problema)

        //primero guardo el nombre ingresado
        localStorage.setItem("usuario", nombreInput.value);

        //una ves validado y guadado el nombre redirecciono a productos
        window.location.href = "../productos/index.html";
    };
});
//-----------------------------------

const adminBtn = document.getElementById("admin-btn");

adminBtn.addEventListener("click", () => {
    window.location.href = "http://localhost:3000/panel-admin/";
});
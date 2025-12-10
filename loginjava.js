 function mostrarLogin() {
        document.getElementById("crearCuenta").classList.add("hidden");
        document.getElementById("login").classList.remove("hidden");
    }

    function mostrarCrearCuenta() {
        document.getElementById("login").classList.add("hidden");
        document.getElementById("crearCuenta").classList.remove("hidden");
    }

    function registrar() {
        const user = document.getElementById("newUser").value;
        const pass = document.getElementById("newPass").value;

        if (user === "" || pass === "") {
            alert("Completa todos los campos");
            return;
        }

        localStorage.setItem("usuario", user);
        localStorage.setItem("password", pass);

        alert("Cuenta creada con éxito");
        mostrarLogin();
    }

    function iniciarSesion() {
        const user = document.getElementById("loginUser").value;
        const pass = document.getElementById("loginPass").value;

        const userGuardado = localStorage.getItem("usuario");
        const passGuardada = localStorage.getItem("password");

        if (user === userGuardado && pass === passGuardada) {
            alert("Inicio de sesión correcto");
        } else {
            alert("Usuario o contraseña incorrectos");
        }
    }
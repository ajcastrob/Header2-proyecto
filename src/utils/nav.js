/*======================= Show menu =============================*/

export const showMenu = (toggleId, navId) => {
  const iconHamburguesa = document.getElementById(toggleId);
  const nav = document.getElementById(navId);

  iconHamburguesa.addEventListener("click", () => {
    //Añadir la clase para mostrar el icon hamburguesa
    iconHamburguesa.classList.toggle("show-icon");

    //Añadir la clase para mostrar y ocultar menú
    nav.classList.toggle("show-menu");
  });
};

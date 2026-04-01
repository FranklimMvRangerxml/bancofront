import Cookies from "js-cookie";
export default function Estadosapp(value) {
  switch (value) {
    case "A":
      Cookies.set("menut", "Home", { expires: 1 });
      break;
    case "B":
      Cookies.set("menut", "Nosotros", { expires: 1 });

      break;
    case "C":
      Cookies.set("menut", "Login", { expires: 1 });
      break;
    default:
      let precioUnitario = 0; // Precio por defecto si el tipo de producto no es válido
  }
}

import axios from "axios";
import Cookies from "js-cookie";
//crear usuario
export default async function sendPostUsers(datasend) {
  const res = await axios
    .post("http://localhost:3001/users", datasend)
    .then(function (response) {
      return response.data;
      //console.log(response.data);
    })
    .catch(function (error) {
      // Si hay un error, retornamos el mensaje de error adecuado
      if (error.response) {
        // El servidor respondió con un código de error (400, 500, etc.)
        return error.response.data;
      } else if (error.request) {
        // La petición fue hecha pero no hubo respuesta del servidor
        return { error: "No response from server" };
      } else {
        // Otro tipo de error (error en la configuración de axios, etc.)
        return { error: error.message };
      }
    });
  return res;
}

//Login usuario
export async function LoginPostUsers(datasend) {
  const resLogin = await axios
    .post("http://localhost:3001/userLog", datasend)
    .then(function (response) {
      Cookies.set("sha1", response.data.Sha1, { expires: 1 });
      Cookies.set("sha2", response.data.Sha2.replace(/(.{30})/g, "$1."), {
        expires: 1,
      });
      Cookies.set("sha3", response.data.Sha3, { expires: 1 });
      return response.data;
      //console.log(response.data);
    })
    .catch(function (error) {
      // Si hay un error, retornamos el mensaje de error adecuado
      if (error.response) {
        // El servidor respondió con un código de error (400, 500, etc.)
        return error.response.data;
      } else if (error.request) {
        // La petición fue hecha pero no hubo respuesta del servidor
        return { error: "No response from server" };
      } else {
        // Otro tipo de error (error en la configuración de axios, etc.)
        return { error: error.message };
      }
    });
  return resLogin;
}
//Esta peticion valida si el token es generado por nuestra app
export async function rutaprotecte() {
  const sha1 = Cookies.get("sha1") || "Null";
  const sha2 = Cookies.get("sha2") || "Null";
  const sha3 = Cookies.get("sha3") || "Null";
  const payload = sha2.replace(/\./g, "");
  const token = `${sha1}.${payload}.${sha3}`;
  console.log(token);
  axios
    .get("http://localhost:3001/protected", {
      headers: {
        Authorization: `${token}`,
      },
    })
    .then((response) => {
      console.log("✅ Respuesta del servidor:", response.data);
    })
    .catch((error) => {
      console.error(
        "❌ Error:",
        error.response ? error.response.data : error.message
      );
    });
}

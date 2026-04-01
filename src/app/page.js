"use client";
import Cookies from "js-cookie";
import { createContext, useEffect, useState } from "react";
import styles from "./page.module.css";
import "./globals.css";

import { useAuth } from "../../ContextAuth";
import { HomePagina } from "./paginascontenido/pagina.Homep";
import { Logyregist } from "./Formularios/page";

export const PaginasContext = createContext();
export default function Home() {
  const [paginas, setPaginas] = useState("home");
  //#####################funciones del context() ############################
  //use context
  const { user, login, logout, ConPaginas, paginacontenido } = useAuth();

  //#################################################
  useEffect(() => {
    /* const valorCookie = Cookies.get("menut");
    if (valorCookie != undefined) {
      setPaginas(valorCookie);
      console.log(paginas);
    }*/
  }, [paginacontenido]);
  //Pagina que se muestra en el childrem
  if (paginacontenido == "home") {
    return (
      <div className="ContenidoPrincipal">
        {" "}
        <HomePagina />
      </div>
    );
  }
  if (paginacontenido == "Nosotros") {
    return <div className="ContenidoPrincipal">Nosotros</div>;
  }
  if (paginacontenido == "Login") {
    return (
      <div className="ContenidoPrincipal">
        <Logyregist />
      </div>
    );
  }
}

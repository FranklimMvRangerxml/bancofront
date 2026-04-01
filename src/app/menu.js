"use client";
import React, { useState, useEffect } from "react";
import { AiFillBank } from "react-icons/ai";
import { AiFillRobot } from "react-icons/ai";
import { AiFillFire } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";
import { AiFillCrown } from "react-icons/ai";
import { AiTwotoneDollarCircle } from "react-icons/ai";
import Estadosapp from "./estadosapp";
import { useAuth } from "../../ContextAuth";
export default function Menu() {
  const [menu, setMenu] = useState(false);
  const { ConPaginas, paginacontenido } = useAuth();
  useEffect(() => {
    const list = document.querySelectorAll(".list");

    function activeLink() {
      list.forEach((item) => item.classList.remove("active"));
      this.classList.add("active");
    }
    list.forEach((item) => item.addEventListener("click", activeLink));
    // Cleanup: eliminar los event listeners al desmontar el componente
    return () => {
      list.forEach((item) => item.removeEventListener("click", activeLink));
    };
  }, []);
  return (
    <div className="navigation">
      <span className="logo">
        <AiFillCrown className="io" /> <p className="texto">Banco</p>
      </span>
      <div className="navigation2">
        <ul>
          <li className="list active">
            <a onClick={() => ConPaginas("home")}>
              <span className="icon">
                <AiFillBank />
              </span>
              <span className="text">Home</span>
            </a>
          </li>
          <li className="list">
            {menu ? (
              <a href="#">
                <span className="icon">
                  <AiTwotoneDollarCircle />
                </span>
                <span className="text">pagos</span>
              </a>
            ) : (
              <a onClick={() => ConPaginas("Nosotros")}>
                <span className="icon">
                  <AiFillRobot />
                </span>
                <span className="text">Nosotros</span>
              </a>
            )}
          </li>
          {menu ? (
            <li className="list">
              <a href="#">
                <span className="icon">
                  {" "}
                  <AiOutlineClose />
                </span>
                <span className="text">cerrar </span>
              </a>
            </li>
          ) : (
            <li className="list">
              <a onClick={() => ConPaginas("Login")}>
                <span className="icon">
                  <AiFillFire />
                </span>
                <span className="text">Login</span>
              </a>
            </li>
          )}
          <div className="indicator"></div>
        </ul>
      </div>
    </div>
  );
}

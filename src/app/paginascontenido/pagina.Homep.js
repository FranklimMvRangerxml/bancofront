"use client";
import Image from "next/image";
import logo from "./../../../public/logo.png";

import { HOmeContenido } from "../contenido/contenido.home";
import io from "socket.io-client";
import React, { useEffect, useState } from "react";
const socket = io("http://localhost:3001");

export const HomePagina = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  useEffect(() => {
    // Escuchar mensajes desde el servidor
    socket.on("connection", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    // Limpiar eventos cuando el componente se desmonta
    return () => {
      socket.off("connection");
    };
  }, []);

  const sendMessage = () => {
    if (input.trim() !== "") {
      socket.emit("connection", input);
      setInput(""); // Limpiar el input después de enviar
    }
  };
  return (
    <div className="itemHome">
      <div>
        {" "}
        <Image src={logo} alt="Logo" width={300} height={300} />
      </div>
      <div className="textos">
        {HOmeContenido.map((datah) => (
          <div key={datah}>
            <h2>{datah.titulosh2}</h2>
            <p>{datah.detalle}</p>
            <br />
            <ul>
              {datah.beep.map((items) => (
                <li key={items}>{items}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

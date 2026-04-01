"use client"; // Necesario para usar useContext en Next.js 15

import Menu from "@/app/menu";
import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const AuthPaginas = createContext("home");
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [paginacontenido, setPaginasContenido] = useState("home");

  /*Contenido login */
  const login = (username) => setUser(username);
  const logout = () => setUser(null);
  /*contenido <paginas></paginas>*/

  const ConPaginas = (pag) => setPaginasContenido(pag);
  /*siempre se emvia la function y la variable modificada */

  return (
    <AuthContext.Provider
      value={{ user, login, logout, ConPaginas, paginacontenido }}
    >
      <Menu />
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}
export function usePaginas() {
  const context = useContext(AuthPaginas);
  if (!context) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return context;
}

"use client";
import { Formik } from "formik";
import React, { useState, useEffect } from "react";
import Registro from "./registro";
import Login from "./login";

//entrada al dasboarth
export default function Formularios() {
  return (
    <div>
      <Logyregist />
    </div>
  );
}
//entrada a login y  registro
export function Logyregist() {
  const [session, setSession] = useState(false);
  const [setf, setSetf] = useState(false);
  if (!session) {
    return (
      <>
        {setf ? <Registro /> : <Login />}
        <br />
        <button
          type="button"
          onClick={() => setSetf((prev) => !prev)}
          className="buttomm"
        >
          {" "}
          {setf ? "hacer Login? click" : "Ya registrado? click"}
        </button>
        <p>
          Bienvenido debes registrar las credenciales en caso de no estar
          registrado realiza el proceso
        </p>
      </>
    );
  }
  if (session) {
    return <>Dasboath session</>;
  }
}

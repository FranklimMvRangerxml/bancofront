"use client";
import React from "react";
import { Formik } from "formik";
import sendPostUsers from "./peticionesserver";
import Swal from "sweetalert2";
export default function Registro() {
  const respuesta = async (valuess) => {
    const objeto = {
      name: valuess.name,
      cedula: valuess.cedula,
      email: valuess.email,
      phone: valuess.phone,
      password: valuess.password,
      location: "{1233654,879854}",
    };
    const rt = await sendPostUsers(objeto);
    if (rt) {
      //console.log("no definido " + rt.mensaje);
      Swal.fire(`info : ${rt.mensaje}`);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    } else {
      const msn = JSON.stringify(rt.mensaje);
      Swal.fire(`info : ${msn}`);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
      // console.log(msn);
    }
  };
  return (
    <div className="itemLogin">
      {" "}
      <h1>Registro</h1>
      <Formik
        initialValues={{
          name: "",
          cedula: "",
          email: "",
          phone: "",
          password: "",
        }}
        validate={(values) => {
          const errors = {};
          if (!values.name) {
            errors.name = "Required";
          }
          if (!values.cedula) {
            errors.cedula = "Required";
          }
          if (!values.phone) {
            errors.phone = "Required";
          }
          if (!values.email) {
            errors.email = "Required";
          } else if (
            !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)
          ) {
            errors.email = "Invalid email address";
          }
          if (!values.password) {
            errors.password = "Required";
          }
          return errors;
        }}
        onSubmit={(values, { setSubmitting }) => {
          /* setTimeout(() => {
            alert(JSON.stringify(values, null, 2));
            setSubmitting(false);
          }, 400);*/

          respuesta(values);
          alert(JSON.stringify(values));
        }}
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
          /* and other goodies */
        }) => (
          <form onSubmit={handleSubmit} className="form">
            <div className="itemform">
              <p>nombre</p>
              <input
                type="text"
                name="name"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.name}
              />
              <span> {errors.name && touched.name && errors.name}</span>
            </div>
            <div className="itemform">
              <p>cedula</p>
              <input
                type="text"
                name="cedula"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.cedula}
              />
              <span> {errors.cedula && touched.cedula && errors.cedula}</span>
            </div>
            <div className="itemform">
              <p>Email</p>
              <input
                type="email"
                name="email"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.email}
              />
              <span> {errors.email && touched.email && errors.email}</span>
            </div>
            <div className="itemform">
              <p>phone</p>
              <input
                type="text"
                name="phone"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.phone}
              />
              <span> {errors.phone && touched.phone && errors.phone}</span>
            </div>

            <div className="itemform">
              <p>Password</p>
              <input
                type="password"
                name="password"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.password}
              />
              <span>
                {errors.password && touched.password && errors.password}
              </span>
            </div>
            <button type="submit" disabled={isSubmitting}>
              Registrar
            </button>
          </form>
        )}
      </Formik>
    </div>
  );
}

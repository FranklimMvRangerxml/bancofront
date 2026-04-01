"use client";
import React from "react";
import { Formik } from "formik";
import Swal from "sweetalert2";
import { LoginPostUsers, rutaprotecte } from "./peticionesserver";
export default function Login() {
  const respuestalogin = async (valuess) => {
    const objeto = {
      email: valuess.email,
      password: valuess.password,
    };
    const rt = await LoginPostUsers(objeto);
    if (rt) {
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
    }
  };
  return (
    <div className="itemLogin">
      {" "}
      <h1>Login</h1>
      <Formik
        initialValues={{ email: "", password: "" }}
        validate={(values) => {
          const errors = {};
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
          /*setTimeout(() => {
            alert(JSON.stringify(values, null, 2));
            setSubmitting(false);
          }, 400);*/
          respuestalogin(values);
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
              Login
            </button>
          </form>
        )}
      </Formik>
      <button onClick={() => rutaprotecte()}> validacion token</button>
    </div>
  );
}

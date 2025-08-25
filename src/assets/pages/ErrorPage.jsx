import {  NavLink, useRouteError } from "react-router-dom";


export const ErrorPage = ()=>{
  const error = useRouteError();
  console.log(error);
  return (
    <>
      <h1>Oops! Something went wrong.</h1>
      {error && <p>{error.message}</p>}
      <NavLink to="/"> <button >Go to Home</button></NavLink>
    </>
  );

}
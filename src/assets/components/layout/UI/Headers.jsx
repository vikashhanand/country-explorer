import { NavLink } from "react-router-dom"

export const Headers =()=>
{
  return <header className="w-full  ">
    <div className=" max-w-7xl flex justify-between items-center ">
      <div className="bg-gray-800 p-4 flex justify-between w-full">
        <NavLink to="/">
          <h1 className="text-2xl font-bold hover:text-gray-400 cursor-pointer flex justify-between m-auto">Vikash Anand</h1>
        </NavLink>

      <div className=" flex space-x-4 px-14">
        <NavLink to="/" className="hover:text-gray-400">Home</NavLink>
        <NavLink to="/about" className="hover:text-gray-400">About</NavLink>
        <NavLink to="/contact" className="hover:text-gray-400">Contact</NavLink>
        <NavLink to="/country" className="hover:text-gray-400">Country</NavLink>
      </div>
      </div>

    </div>
  </header>
}
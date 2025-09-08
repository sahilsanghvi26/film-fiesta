import React from "react";
import { NavLink } from "react-router-dom";
import { useDynamicTitles } from "../hooks";

const PageNotFound = () => {
  useDynamicTitles('Page Not Found')
  return (
    <div className="flex items-center justify-center min-h-[50vh] bg-white dark:bg-slate-800">
      <div className="bg-white border border-gray-200 rounded-lg shadow-md p-6 sm:p-8 w-full max-w-lg dark:bg-gray-800 dark:border-gray-700">
        <h5 className="mb-2 text-3xl font-bold text-gray-900 dark:text-white text-center mb-5">
          Error 404. Page not found!!
        </h5>
        <p className="mb-5 text-base text-gray-500 sm:text-lg dark:text-gray-400 text-justify mb-5">
          It seems the page you are trying to access does not exist. Click the
          button below to go back to Home page.
        </p>
        <div className="items-center justify-center space-y-4 sm:flex sm:space-y-0 sm:space-x-4 rtl:space-x-reverse">
          <NavLink
            to="/"
            className="w-full sm:w-auto bg-gray-800 hover:bg-gray-700 focus:ring-4 focus:outline-none focus:ring-gray-300 text-white rounded-lg inline-flex items-center justify-center px-4 py-2.5 dark:bg-gray-700 dark:hover:bg-gray-600 dark:focus:ring-gray-700"
          >
            <div className="text-left rtl:text-right">
              <div className="-mt-1 font-sans text-sm font-semibold">Home Page</div>
            </div>
          </NavLink>
        </div>
      </div>
    </div>
  );
};

export default PageNotFound;

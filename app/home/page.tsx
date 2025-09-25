"use client";
import React, { useState } from "react";
import Image from "next/image";
import { FaFortAwesomeAlt } from "react-icons/fa";

const HomeScreen = () => {
  const [isOpenNavMenu, setIsOpenNavMenu] = useState(false);

  const navMenuItem = [
    { name: "ITEM1" },
    { name: "ITEM2" },
    { name: "ITEM3" },
    { name: "ITEM4" },
  ];
  return (
    <div className="flex justify-around p-5 flex-col gap-5 justify-item-center ">
      {/*Nav bar */}
      <div className="flex lg:flex-row md:flex-row flex-col ">
        <div className="flex border-2 border-indigo-600 w-90 md:w-30 xl:w-70 flex-none p-2 justify-item-center">
          <text>Hello</text>
        </div>
        <div className="flex border-2 w-90 md:w-150 xl:w-290 border-indigo-600 flex-1 p-2 justify-item-center">
          <div className="flex flex-row md:gap-x-120 gap-x-60 justify-item-center">
            <text>Hi</text>
            <div className="xl:hidden inline-flex">
              <button
                type="button"
                name="submit"
                className="btn btn-primary"
                onClick={() => {
                  var tmp = isOpenNavMenu;
                  tmp = !tmp;
                  setIsOpenNavMenu(tmp);
                }} // Modified here
              >
                Click
              </button>
            </div>
          </div>
        </div>
      </div>

      {/*Body */}
      <div className="flex xl:flex-row flex-col">
        <div className="flex-col xl:w-70 p-1 xl:inline-flex hidden">
          <div className="flex border-2 h-full rounded-2xl bg-gray-300 border-gray-400 shadow-2xl"></div>
        </div>
        <div className="flex place-content-around gap-5 xl:w-290">
          <div className="flex w-full p-2 gap-10 flex-col">
            {isOpenNavMenu ? (
              <div className="border-2 p-5 flex-row gap-5 rounded-2xl bg-gray-300 border-gray-400 shadow-2xl xl:hidden inline-flex">
                <div className="w-50 flex-row" style={{ overflow: "auto" }}>
                  {navMenuItem.map((item, index) => {
                    return (
                      <div
                        key={item.name + "_" + index}
                        className="flex flex-row gap-2 justify-items-center"
                      >
                        <FaFortAwesomeAlt />
                        <text>{item.name}</text>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <></>
            )}
            <div
              className="flex border-2 p-5 flex-col gap-5 rounded-2xl border-gray-400 shadow-2xl"
              style={{ backgroundColor: "#e3d5ca" }}
            >
              <div className="border-2 border-amber-900 h-10"></div>
              <div className="border-2 border-amber-900 h-80"></div>
              <div className="border-2 border-amber-900 h-10"></div>
            </div>
            <div
              className="flex border-2 p-5 flex-col gap-5 rounded-2xl border-gray-400 shadow-2xl"
              style={{ backgroundColor: "#f5ebe0" }}
            >
              <div className="border-2 border-amber-900 h-10"></div>
              <div className="border-2 border-amber-900 h-80"></div>
              <div className="border-2 border-amber-900 h-10"></div>
            </div>
            <div
              className="flex border-2 p-5 flex-col gap-5 rounded-2xl border-gray-400 shadow-2xl"
              style={{ backgroundColor: "#b3dee2" }}
            >
              <div className="border-2 border-amber-900 h-10"></div>
              <div className="border-2 border-amber-900 h-80"></div>
              <div className="border-2 border-amber-900 h-10"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;

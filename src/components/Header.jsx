"use client";

import { useState } from "react";
import { IoMdSearch } from "react-icons/io";
import { MdFavoriteBorder } from "react-icons/md";
import { BsPerson } from "react-icons/bs";

function Header() {
    const [item, setItem] = useState("Home");
    const nav = ["Home", "Filmes", "Series", "Categorias"];
    const buttons = {
        ["Pesquisar"]: <IoMdSearch size={28}/>,
        ["Favoritar"]: <MdFavoriteBorder size={28}/>,
        ["Logar"]: <BsPerson size={28}/>
    }

    return (
        <header className="fixed top-0 w-full grid grid-cols-[1fr_auto_1fr] place-items-center z-10 py-4 px-6">
            <div className="w-full flex items-center justify-start">
                <a href="#">
                    <span className="logo uppercase text-white text-5xl select-none px-4 py-2 rounded-lg">Firme</span>
                </a>
            </div>
            <nav className="bg-black flex items-center justify-center gap-6 text-white outline-4 outline-zinc-900 rounded-xl p-3">
                {nav.map((el) => (
                    <a key={el} className={`px-5 py-3 rounded-lg text-xl font-semibold select-none cursor-pointer hover:bg-zinc-900 hover:text-zinc-100 transition duration-300 ${item === el ? "bg-zinc-900 text-zinc-100" : "text-zinc-400"}`} tabIndex={0} onClick={() => setItem(el)}>
                        {el}
                    </a>
                ))}
            </nav>
            <div className="w-full flex items-center justify-end gap-2">
                {Object.entries(buttons).map(([name, icon]) => (
                    <button key={name} className="p-2 rounded-lg cursor-pointer outline-2 outline-transparent hover:scale-110 hover:outline-zinc-100 focus-within:scale-110 focus-within:outline-zinc-100 active:scale-95 transition duration-100" title={name} tabIndex={0}>
                        {icon}
                    </button>
                ))}
            </div>
        </header>
    );
}

export default Header;
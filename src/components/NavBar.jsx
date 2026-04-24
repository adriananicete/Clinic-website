function NavBar() {
    return ( 
        <nav className=" bg-[] w-full flex justify-between items-center text-lg  ">

            <div>
                <h1 className="text-[25px] text-[#252c62] font-bold">MedSync</h1>
            </div>

            <ul className="bg-[] w-[30%] h-full flex justify-between items-center ">
                <li>Home</li>
                <li>Solutions</li>
                <li>Our Features</li>
                <li>Pricing</li>
                <li>Resources</li>
            </ul>

            <button className="bg-transparent border-2 border-[#2b2a57] rounded-[25px] text-[#2b2a57] backdrop-blur-md px-5 py-2 cursor-pointer">Book a Demo</button>
        </nav>
     );
}

export default NavBar;
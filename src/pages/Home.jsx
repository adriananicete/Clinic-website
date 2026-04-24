import MiniCards from "../components/home-components/MiniCards";
import NavBar from "../components/NavBar";
import { RiCapsuleLine } from "react-icons/ri";
import { FaArrowRight } from "react-icons/fa6";
import Cards from "../components/home-components/Cards";
import pic1 from "../assets/Online-Doctor-bro.svg";
import pic2 from "../assets/Doctors-rafiki.svg";
import pic3 from "../assets/Medical-prescription-amico.svg";
import pic4 from "../assets/Blood-test-bro.svg";
import pic5 from "../assets/1485-removebg-preview.png";

function Home() {
    return ( 
        <div className="w-full h-dvh py-8  flex flex-col justify-center items-center gap-3">
            <NavBar />
            <div className=" bg-[#252c62] w-full h-[60%] text-white flex flex-col justify-center items-center rounded-[30px] relative">
                <p className="text-[250px] font-black leading-none mt-10">Healthcare</p>
                <div className=" w-full h-auto flex justify-center items-center">
                    <MiniCards icon={RiCapsuleLine} text={'Reduce HbA1c'} color={'e6c4d4'}/>
                    <MiniCards icon={RiCapsuleLine} text={'No more medications'} color={'a4d1be'}/>
                </div>

                <div className=" flex-[1] w-full h-full flex justify-center items-center">
                    <div className="flex-1 w-full h-full flex justify-start items-end p-10">
                        <p className="w-[55%] text-xl">IF YOU'RE LOOKING FOR A CREATIVE AND EASY WAY TO BUILD A WEBSITE, WOW! IS THE PERFECT SOLUTION.</p>
                    </div>

                    <div className=" flex-1 w-full h-full flex justify-end items-end p-10 gap">
                        <button className="bg-[#e6c1d2] text-[#252c62] px-10 py-3 rounded-[20px]">Book Consultation</button>
                        <button className=" bg-[#e6c1d2] text-[#252c62] rounded-[50%] p-4 flex justify-center items-center"><FaArrowRight /></button>
                    </div>
                </div>

                <div className="absolute bg-[] w-[20%] h-[90%] bottom-0 ">
                <img className="w-full h-full object-cover" src={pic5} alt="" />
                </div>
            </div>
            <div className=" w-full h-[35%] flex justify-center items-center gap-4 ">
                <Cards color={'f1da69'} title={'Instant Video Consultation'} text={'Connect within 60 secs'} image={pic1}/>
                <Cards color={'a4dac1'} title={'Find Doctors near you'} text={'Connect within 60 secs'} image={pic2}/>
                <Cards color={'e7c2d3'} title={'24/7 Medicines'} text={'Connect within 60 secs'} image={pic3}/>
                <Cards color={'92bdf5'} title={'Lab Tests'} text={'Connect within 60 secs'} image={pic4}/>
            </div>
        </div>
     );
}

export default Home;
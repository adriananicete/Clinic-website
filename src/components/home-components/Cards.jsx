import { FaArrowRight } from "react-icons/fa6";
function Cards({title,text, color,image}) {
    return ( 
        <div style={{backgroundColor: `#${color}`}} className=" text-[#252c62] flex-1 w-full h-full rounded-[25px] p-8 flex flex-col justify-center items-start gap-3">
            <p className=" text-[25px] leading-none font-bold w-[45%]">{title}</p>
            <p>{text}</p>
            <div className=" w-full h-[70%] flex justify-center items-end">
                <button className=" bg-[#252c62] text-white rounded-[50%] p-4 flex justify-center items-center"><FaArrowRight /></button>
                <div className=" flex-1 w-full h-full object-cover">
                    <img className="w-full h-full" src={image} alt="" />
                </div>
            </div>
        </div>
     );
}

export default Cards;
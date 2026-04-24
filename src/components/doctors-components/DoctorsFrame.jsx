
import pic5 from "../../assets/1485-removebg-preview.png";

function DoctorsFrame({name, specialty, img}) {
    return ( 
        <div className="border overflow-hidden flex-1 flex flex-col justify-center items-center rounded-[10px] animate-fadeIn">
            <div className="w-full h-full ">
                <img className="object-cover w-full h-full" src={img} alt="" />
            </div>
            <div className="border w-full flex flex-col justify-center items-center">
                <p className="text-xl">{name}</p>
                <p>{specialty}</p>
            </div>
        </div>
     );
}

export default DoctorsFrame;
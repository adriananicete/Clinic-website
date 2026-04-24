import { useState } from "react";
import {
  orthopedists,
  obesityDoctors,
  neurologists,
  neckPainDoctors,
  shoulderDoctors,
  eyeDoctors,
  headacheDoctors,
} from "../data.js";

import Button from "../components/doctors-components/Button";
import DoctorsFrame from "../components/doctors-components/DoctorsFrame";

function Doctors() {
  const [activeTab, setActiveTab] = useState("orthopedists");

  const doctorMap = {
    orthopedists,
    neurology: neurologists,
    obesity: obesityDoctors,
    headache: headacheDoctors,
    "eye-care": eyeDoctors,
    "neck-pain": neckPainDoctors,
    shoulder: shoulderDoctors,
  };

  const doctors = doctorMap[activeTab] || orthopedists;

  return (
    <section className="text-[#252c62] w-full h-auto py-15 flex flex-col justify-between items-center gap-8">
      <div className="w-full mb-8">
        <p className="w-[55%] text-[65px] leading-none font-bold">
          Book an appointment for an in-clinic consultation
        </p>
      </div>

      <div className=" w-full flex justify-center items-center gap-15">
        <Button
          title="Ortho"
          onClick={() => setActiveTab("orthopedists")}
          isActive={activeTab === "orthopedists"}
        />

        <Button
          title="Neuro"
          onClick={() => setActiveTab("neurology")}
          isActive={activeTab === "neurology"}
        />

        <Button
          title="Obesity"
          onClick={() => setActiveTab("obesity")}
          isActive={activeTab === "obesity"}
        />

        <Button
          title="Headache"
          onClick={() => setActiveTab("headache")}
          isActive={activeTab === "headache"}
        />

        <Button
          title="Eye Care"
          onClick={() => setActiveTab("eye-care")}
          isActive={activeTab === "eye-care"}
        />

        <Button
          title="Neck Pain"
          onClick={() => setActiveTab("neck-pain")}
          isActive={activeTab === "neck-pain"}
        />

        <Button
          title="Shoulder"
          onClick={() => setActiveTab("shoulder")}
          isActive={activeTab === "shoulder"}
        />
      </div>

      <div key={activeTab} className="w-full min-h-[300px] flex justify-center items-start gap-5 flex-wrap transition-all duration-300">
        {doctors.map((item) => (
          <DoctorsFrame
            key={item.id}
            name={item.doctorName}
            specialty={item.specialty}
            img={item.image}
          />
        ))}
      </div>
    </section>
  );
}

export default Doctors;

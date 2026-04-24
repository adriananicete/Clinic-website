function Button({ title, onClick, isActive }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-3 text-center rounded-[20px] cursor-pointer transition ${
        isActive
          ? "bg-[#232c66] text-[#fff]"
          : "bg-[#ecf0f3] text-[#232c66]"
      }`}
    >
      {title}
    </button>
  );
}

export default Button;
function MiniCards({icon: Icon1, text, color}) {
    return ( 
        <div className="w-full h-auto flex justify-center items-center gap-2 text-[22px]">
            <div style={{backgroundColor: `#${color}`}} className='rounded-[50%] p-3'>
                <Icon1 color='#252c62'/>
            </div>
            <p>{text}</p>
        </div>
     );
}

export default MiniCards;
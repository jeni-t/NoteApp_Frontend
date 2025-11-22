const colors = ["#FFBD59", "#FF9CEE", "#B794F6", "#00C2FF", "#DFFF8F", "#F5756E","#96F582"];

export default function Sidebar ({ onAddNote, onColorSelect }){
      return (
        <>
        <div className="w-20 h-[34rem] border-r flex flex-col items-center pt-6 space-y-6">
             <button
        onClick={onAddNote}
        className="w-12 h-12 bg-black text-white text-3xl rounded-full flex items-center justify-center hover:scale-110 transition"
      >
        +
      </button>
       <div className="flex flex-col space-y-4 mt-4">
        {colors.map((color, i) => (
             <div
            key={i}
            onClick={() => onColorSelect(color)}
            className="w-5 h-5 rounded-full cursor-pointer hover:scale-110 transition"
            style={{ backgroundColor: color }}
          ></div>
        ))}
       </div>
        </div>
        </>
      )
    }
import Image from "next/image";

export default function Home() {
  return (
    <>
    <div className="flex justify-center flex-col items-center text-white h-[44vh] gap-3">
      <div className="font-bold text-5xl flex items-center gap-2">TipJar<span><img src="/tipjar.gif" width={44} alt="" /></span></div>

      <p>
        A crowdfunding platform for creators. Get funded by your fans and followers, Start now!
      </p>
      <div>
        <button type="button" className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Start Now</button>
        <button type="button" className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Read More</button>

      </div>
    </div>
    <div className="bg-white h-2 opacity-10 "></div>

    <div className="text-white container mx-auto pb-32 pt-14">
      <h1 className="text-2xl font-bold text-center mb-14">Your Fans can fund you</h1>
      <div className="flex gap-5 justify-around">
        <div className="item space-y-3 flex flex-col items-center justify-center">
        <img className="bg-slate-400 rounded-full p-2 text-black" src="/man.gif" width={88} alt="" />
        <p className="font-bold">Fund Yourself</p>
        <p className="text-center">Your fans are available for you to help</p>
      </div>
      <div className="item space-y-3 flex flex-col items-center justify-center">
        <img className="bg-slate-400 rounded-full p-2 text-black" src="/coin.gif" width={88} alt="" />
        <p className="font-bold">Fans want to contribute</p>
        <p className="text-center">Your fans are available for you to help</p>

      </div>
      <div className="item space-y-3 flex flex-col items-center justify-center">
        <img className="bg-slate-400 rounded-full p-2 text-black" src="/group.gif" width={88} alt="" />
        <p className="font-bold">Fans want to help</p>
        <p className="text-center">Your fans are available for you to help</p>

      </div>
      </div>
    </div>

      <div className="bg-white h-2 opacity-10 "></div>

      <div className="text-white container mx-auto pb-32 pt-14">
      <h1 className="text-2xl font-bold text-center mb-14">Your Fans can fund you</h1>
      <div className="flex gap-5 justify-around">
        <div className="item space-y-3 flex flex-col items-center justify-center">
        <img className="bg-slate-400 rounded-full p-2 text-black" src="/man.gif" width={88} alt="" />
        <p>Fund Yourself</p>
      </div>
      <div className="item space-y-3 flex flex-col items-center justify-center">
        <img className="bg-slate-400 rounded-full p-2 text-black" src="/coin.gif" width={88} alt="" />
        <p>Fund Yourseld</p>
      </div>
      <div className="item space-y-3 flex flex-col items-center justify-center">
        <img className="bg-slate-400 rounded-full p-2 text-black" src="/group.gif" width={88} alt="" />
        <p>Fans want to help</p>
      </div>
      </div>
    </div>

    
    </>
    
  );
}

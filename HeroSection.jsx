import { ReactTyped } from "react-typed"
export const HeroSection = () => {
    return (
        <div id="home" className='flex flex-col justify-center items-center'>
            <div className="text-[#ccc] mt-[50%] md:mt-[10%] text-center">
                <h1 className="font-stack text-[2em] ml-5 md:text-[3em] md:w-[500px] md:ml-[20%] p-2">Your Ultimate and first Degen prop firm</h1>
                <p className="font-stack sm:ml-5 text-1xl md:w-[800px] p-2">Our prop platform gives you access to real capital, high leverage, and zero BS restrictions.
                    Whether you’re scalping, sniping, or sending full-send positions, we back your plays with real funding.</p>
                <ReactTyped strings={['Fast', 'Cheap', 'Clean']} loop typeSpeed={60} className="font-stack text-1xl font-semibold text-blue-400"/>
            </div>
            <button className="w-[150px] border border-blue-600 border-2xl rounded-xl cursor-pointer hover:bg-blue-700 duration-400 m-5">Trade Now</button>
        </div>
    )
}
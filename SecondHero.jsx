import trading from '../assets/tradeimg.png'
export const SecondHero = () => {
    return (
        <section id="about">
            <div className="text-center mt-28">
                <h2 className="text-[2em] font-stack font-semibold">About <span className="text-[1em] font-stack text-blue-400 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Us</span></h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-1">
                <div className="w-[400px] m-5 font-stack gradient-border hover:card-hover">
                    <h2 className="text-2xl py-6">Our Goal</h2>
                    <p className="font-semibold">To change the whole degen world forever giving small portfolio traders some edge in this current time bringing more hope to the people</p>
                </div>
                
                <div className="w-[400px] m-5 gradient-border hover:card-hover">
                    <h2 className="text-2xl py-6 font-stack">Our Approach</h2>
                    <p className="font-stack font-semibold">
We focus on practical, real-world trading strategies rather than theoretical concepts. Our training is designed to help you develop the mindset and discipline of a successful trader.</p>
                    </div>
                <div className="md:absolute right-[10%] px-6 flex justify-center">
                    <img src={trading} alt="" className='w-[200px]' />
                    </div>
            </div>
        </section>
    )
}
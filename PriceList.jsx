import { CheckCheckIcon } from "lucide-react"
export const PriceList = () => {
    const rules = [
        'Do not lose more than $100',
        'Your daily profit limit should not be more $100',
        'Make 5% of $1k during phase one and make 10% of $1k during phase two',
        'Pass the funded phase and get funded insantly'
    ]
    const rules2 = [
        'Do not lose more than $300',
        'Your daily profit limit should not be more $250',
        'Make 7% of $5k during phase one and make 20% of $5k during phase two',
        'Pass the funded phase and get funded insantly'
    ]
    const rules3 = [
        'Do not lose more than $500',
        'Your daily profit limit should not be more $300',
        'Make 5% of $10k during phase one and make 10% of $10k during phase two',
        'Pass the funded phase and get funded insantly'
    ]
    return (
        <div id="orders" className="mt-20">
                <div className="text-center">
                    <h2 className="text-2xl font-stack">Our <span className="bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">Prices</span></h2>
                    <p className="font-stack font-semibold text-[#cccccc93] mt-5">Get Prop firms at cheap prices</p>
                </div>
            <div className="grid grid-cols-1 md:grid-cols-3 mt-28">
                <div className="border border-purple-600 gradient-border hover:card-hover w-[400px] h-[500px] ml-4 mt-9">
                    <div className="bg-[#cccccc93] text-black hover:bg-[#ccccccef] cursor-pointer">
                    <h2 className="text-2xl font-stack uppercase p-5">$1k prop firm</h2>
                    <p className="font-semibold font-stack pl-5 mb-5">Get $1K account at a very cheap price</p>
                    <span className="font-Sixty pl-5">Price: $10</span>
                    </div>
                    <ul>
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-41" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-60" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-80" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-109" />
                        
                        {rules.map((rule, key) => (
                            <li key={key} className="text-[#cccccc93] font-semibold font-stack p-6 ml-4 border border-l-0 border-r-0 border-b-0 border-t-1-[#ccc]">{rule}</li>
                        ))}
                    </ul>
                </div>
                <div className="border border-purple-600 gradient-border hover:card-hover w-[400px] h-[500px] ml-4 mt-9">
                    <div className="cursor-pointer">
                    <h2 className="text-2xl font-stack uppercase p-5">$1k prop firm</h2>
                    <p className="font-semibold font-stack pl-5 mb-5">Get $5K account at a very cheap price</p>
                    <span className="font-Sixty pl-5">Price: $10</span>
                    </div>
                    <ul>
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-41" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-60" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-80" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-109" />
                        
                        {rules2.map((rule, key) => (
                            <li key={key} className="text-[#cccccc93] font-semibold font-stack p-6 ml-4 border border-l-0 border-r-0 border-b-0 border-t-1-[#ccc]">{rule}</li>
                        ))}
                    </ul>
                </div>
                <div className="border border-purple-600 gradient-border hover:card-hover w-[400px] h-[500px] ml-4 mt-9">
                    <div className="bg-[#c9eb0c93] text-black hover:bg-[#caeb0ce8] cursor-pointer">
                    <h2 className="text-2xl font-stack uppercase p-5">$1k prop firm</h2>
                    <p className="font-semibold font-stack pl-5 mb-5">Get $10K account at a very cheap price</p>
                    <span className="font-Sixty pl-5">Price: $10</span>
                    </div>
                    <ul>
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-41" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-60" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-80" />
                        <CheckCheckIcon className="text-green-600 absolute left-2 top-109" />
                        
                        {rules3.map((rule, key) => (
                            <li key={key} className="text-[#cccccc93] font-semibold font-stack p-6 ml-4 border border-l-0 border-r-0 border-b-0 border-t-1-[#ccc]">{rule}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}
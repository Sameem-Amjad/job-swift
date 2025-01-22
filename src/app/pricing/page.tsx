import { packageData } from "@/constants/data"
import PricingCard from "./components/PricingCard"

function Pricing() {

  return (
    <div className="min-h-screen w-full mx-auto font-poppins bg-gradient-top-right pt-24">
        <div className="max-w-screen-md mx-auto flex flex-col text-black items-center p-4 space-y-4">
            <p className="text-3xl font-bold text-center">The Right Plan for Your Business</p>
            <p className="text-lg font-normal text-center text-gray-600">We have several powerful plans to showcase your business and get discovered
            as a creative entrepreneurs. Everything you need.</p>
        </div>

        <div className="mt-12 w-full flex lg:flex-row flex-col space-y-4 lg:space-y-0 px-4 items-center max-w-screen-lg mx-auto justify-center lg:space-x-4">
            {packageData?.map((e,i)=>

                <PricingCard key={i} title={e.title} price={e.price} features={e.features} includedFeatures={e.includedFeatures}/>
            )
            }
        </div>
        <div className='flex w-full flex-col items-center justify-center space-y-4 text-black mt-16 py-16 p-4 font-poppins mx-auto lg:px-36'>
      <p className="text-2xl lg:text-6xl font-bold">Start Your Free Trial Today!</p>
      <p className="text-sm lg:text-4xl font-medium text-center">Enjoy <span className="text-custom-blue"> 3 days </span> of full access before committing to a plan that works for you.</p>
      <div className="flex flex-col items-center w-full text-xs lg:text-xl py-8 space-y-6">
        <button
          className="w-28 lg:w-64 p-2 py-4 bg-custom-blue rounded-full font-medium text-white hover:scale-95 transition duration-200"
        > 
          Start Free Trial
        </button>
      </div>
    </div>
    </div>
  )
}

export default Pricing
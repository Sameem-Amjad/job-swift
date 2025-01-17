import Images from "@/constants/Images";
import Image from "next/image";


const HeroSection = () => {

  return (
    <div className='flex items-center min-h-screen p-4 px-24 font-poppins max-w-screen-xl mx-auto space-x-2'>
        <div className="flex flex-col items-center space-y-4 w-1/2">
            <div className="flex w-full justify-center p-4 sm:p-8">
                <Image
                    src={Images.bulb}
                    alt="bulb"
                    width={120}
                    height={120}
                    className="max-w-full h-28 object-contain"
                />
            </div>
            <div className="flex flex-col space-y-8">
                <div className="flex-col space-y-2 text-black">
                    <p className="text-4xl font-semibold">Land Your <span className="text-custom-blue">Dream Job</span> with Ease!</p>
                    <p className="text-xl">AI-powered job search and auto-apply tool for hassle-free career advancement.</p>               
                </div>
                
                <button
                  className="p-4 bg-custom-blue rounded-full hover:scale-95 transition duration-200 text-white w-36"
                >
                    Try for Free
                </button>

            </div>
        </div>
        <div className="w-full lg:w-1/2 lg:mt-28 flex items-center justify-center">
            
            <Image
                src={Images.hero}
                alt="bulb"
                width={384}
                height={384}
                className="max-w-full h-96 w-full object-contain"
            />

        </div>
    </div>
  );
};

export default HeroSection;

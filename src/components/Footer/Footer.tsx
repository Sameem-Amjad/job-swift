

const Footer = () => {

  return (
    <div className='flex items-center max-w-screen-xl font-poppins w-full min-h-screen'>
        <div className="w-full flex flex-col justify-between text-black border-t-2 border-black bg-[#F6F6F6] h-96 mt-40 p-4 px-24">
            <div className="flex items-center w-full mt-24">
                <div className="flex flex-col space-y-3 w-3/5">
                    <p className="text-xl font-semibold">Empowering job seekers with tools to simplify your career journey, from resume matching to seamless applications.</p>
                    <p className="text-sm font-medium">Jobswift, 2023.</p>
                </div>
                <div className="flex items-center justify-around w-2/5">
                    <button
                        className="py-4 px-8 text-sm text-white rounded-full bg-custom-blue"
                    >
                        START FREE TRIAL
                    </button>
                    <p className="text-lg cursor-pointer hover:underline">VIEW PLAN</p>
                </div>


            </div>
            <div className="flex items-center text-black justify-between p-2">
                <p className="text-sm ">© 2023 Jobswift</p>
                <p className="text-sm ">Terms of Service</p>
            </div>
        </div>
    </div>
  );
};

export default Footer;

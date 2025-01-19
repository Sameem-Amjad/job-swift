import ReviewCard from "./ReviewCard";


const Reviews = () => {

  return (
    <div className='w-full flex mx-auto border-y-2 mt-24 border-custom-blue p-3 lg:px-24 font-poppins space-x-2'>
        <div className="flex w-full items-center lg:py-10 justify-between">
            <ReviewCard info="60,98%" subtitle="Interview Rate"/>
            <ReviewCard info="9/10" subtitle="Avg. User Review"/>
            <ReviewCard info="~1,8l" subtitle="Total User (and continues to grow)"/>
            
        </div>
    </div>
  );
};

export default Reviews;

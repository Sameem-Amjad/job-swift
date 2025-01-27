import Images from "@/constants/Images";
import Image from "next/image";
import CareerCard from "./CareerCard";

const CareerMatch = () => {
  return (
    <div className="min-h-screen w-full max-w-screen-xl px-4 py-4 font-poppins mx-auto">
      <div className="w-full flex items-center justify-center">
        <p className="text-2xl lg:text-4xl text-black font-semibold">
          Why Choose CareerMatch?
        </p>
      </div>

      <div className="flex overflow-x-auto w-full gap-8 mt-12 scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        <div className="flex flex-nowrap items-center gap-8">
          <CareerCard
            title="Resume Upload & AI Job Matching"
            description="Effortlessly find jobs tailored to your skills and experience."
          />
          <CareerCard
            title="Automated Job Applications"
            description="Save time with one-click job applications powered by AI."
          />
          <CareerCard
            title="Personalized Dashboard Experience"
            description="Stay organized with updates and recommendations."
          />
          <CareerCard
            title="Resume Upload & AI Job Matching"
            description="Effortlessly find jobs tailored to your skills and experience."
          />
          <CareerCard
            title="Automated Job Applications"
            description="Save time with one-click job applications powered by AI."
          />
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-between mt-24">
        <div className="w-full lg:w-2/5 p-4">
          <Image
            src={Images.careercover}
            alt="career cover"
            height={400}
            width={400}
            className="w-full object-contain"
          />
        </div>

        <div className="w-full lg:w-2/5 flex flex-col">
          <div className="flex flex-col mt-20 lg:mt-0 space-y-4 mb-4">
            <p className="text-4xl font-medium lg:font-bold text-black">
              Find your dream job with AI-powered resume analysis and tailored job matches.
            </p>
            <p className="text-lg text-gray-500">
              Streamline your job search with innovative AI-powered tools that analyze your resume, match you with tailored opportunities, and simplify the application process for a seamless career journey.
            </p>
            <p className="text-lg text-gray-500">
              Empowering job seekers with cutting-edge features, from intelligent resume matching to automated applications, ensuring a smoother and more efficient way to discover and secure your dream job.
            </p>
          </div>

          <div className="flex flex-col space-y-4 mb-16">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-200">
              <p className="text-2xl text-black font-medium">1</p>
            </div>
            <p className="text-3xl text-black font-semibold">
              AI-Driven Resume Matching
            </p>
            <p className="text-lg text-gray-500">
              Our intelligent tool thoroughly analyzes your resume, extracting key skills and experience, and then matches you with the most relevant job opportunities, ensuring you&apos;re always presented with positions that align with your strengths and career goals.
            </p>
          </div>

          <div className="flex flex-col space-y-4">
            <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-200">
              <p className="text-2xl text-black font-medium">2</p>
            </div>
            <p className="text-3xl text-black font-semibold">
              Effortless Applications
            </p>
            <p className="text-lg text-gray-500">
              With a simple click, streamline your job applications. Our automated process allows you to apply to multiple job openings at once, saving you time and ensuring you never miss an opportunity in your job search.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerMatch;

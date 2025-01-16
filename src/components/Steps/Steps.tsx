import Images from "@/constants/Images";
import StepCard from "./StepCard";
import Line from "./Line";

const Steps = () => {
  return (
    <div className="max-w-screen-lg mx-auto flex items-center lg:mt-12 justify-center p-4 px-12">
      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          <StepCard
            key="step-1"
            stepNumber={1}
            icon={Images.userrect}
            step="Create Account"
            description="Sign up quickly with your email to get started."
          />
        </div>
        <Line key="line-1" />

        <div className="flex items-center">
          <StepCard
            key="step-2"
            stepNumber={2}
            icon={Images.userrect}
            step="Upload your resume"
            description="Upload your resume or build your profile with our tools effortlessly."
          />
        </div>
      </div>

      <Line key="line-2" />

      <div className="flex items-center space-x-4">
        <div className="flex items-center">
          <StepCard
            key="step-3"
            stepNumber={3}
            icon={Images.userrect}
            step="Explore and Apply"
            description="Discover personalized job matches and apply with just one click, powered by AI."
          />
        </div>
        <Line key="line-3" />
        <div className="flex items-center">
          <StepCard
            key="step-4"
            stepNumber={4}
            icon={Images.userrect}
            step="Get Hired"
            description="Receive job offers, schedule interviews, and kickstart your career journey!"
          />
        </div>
      </div>
    </div>
  );
};

export default Steps;

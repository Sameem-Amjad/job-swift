import Images from "@/constants/Images"
import ResumeCard from "./components/ResumeCard"
import JobCard from "./components/JobCard"
import UserReviews from "@/components/UserReviews/UserReviews"

function Pricing() {

  return (
    <div 
    className="min-h-screen bg-top bg-no-repeat"
      style={{
        backgroundImage: `url(${Images.landing})`,
        backgroundSize: "cover", 
      }}
    >
        <div className="max-w-screen-lg font-poppins mx-auto flex flex-col text-black items-center p-4 space-y-4 pt-32">
            <div className="max-w-screen-md w-full mx-auto">
                <p className="text-3xl font-bold text-center">Upload Your Resume and Discover Tailored Opportunities!</p>
                <p className="text-lg font-normal text-center text-gray-600">Our AI-driven tool connects your skills and experience with personalized job matches in seconds.</p>
            </div>
            <div className="pt-4 lg:pt-10 w-full mx-auto">
              <ResumeCard/>
            </div>
            <div className="flex flex-col w-full items-center space-y-10 justify-center pt-10">
              <p className="text-3xl font-bold text-center">Job Listings</p>
              <JobCard
               title="Figma Designer"
               description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
               tags={["Ui Designer", "Figma", "Landing Page"]}
               saved={false}
               applied={false}
              />
              <JobCard
               title="Figma Designer"
               description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
               tags={["Ui Designer", "Figma", "Landing Page"]}
               saved={false}
               applied={false}
              />
              <JobCard
               title="Figma Designer"
               description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
               tags={["Ui Designer", "Figma", "Landing Page"]}
               saved={false}
               applied={false}
              />
              <JobCard
               title="Figma Designer"
               description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
               tags={["Ui Designer", "Figma", "Landing Page"]}
               saved={false}
               applied={false}
              />
              <JobCard
               title="Figma Designer"
               description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
               tags={["Ui Designer", "Figma", "Landing Page"]}
               saved={false}
               applied={false}
              />
              <JobCard
               title="Figma Designer"
               description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
               tags={["Ui Designer", "Figma", "Landing Page"]}
               saved={false}
               applied={false}
              />
              <JobCard
               title="Figma Designer"
               description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
               tags={["Ui Designer", "Figma", "Landing Page"]}
               saved={false}
               applied={false}
              />
              
            </div>
        </div>
        <UserReviews />
    </div>
  )
}

export default Pricing
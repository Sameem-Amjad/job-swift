import JobCard from "../upload-resume/components/JobCard";


function Saved() {

  return (
   <div className="bg-gradient-top-right">
      <div className="min-h-screen max-w-screen-xl text-black w-full mx-auto font-poppins pt-24">
         <div className="max-w-screen-md flex mx-auto items-center py-12 justify-center w-full ">
               <p className="text-3xl font-bold text-center">Application history</p>            
         </div>
         <div className="flex flex-col items-center space-y-4 max-w-screen-lg mx-auto p-4">
               <JobCard
                  title="Figma Designer"
                  description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
                  tags={["Ui Designer", "Figma", "Landing Page"]}
                  saved={false}    
                  applied={true}        
               />
               <JobCard
                  title="Figma Designer"
                  description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
                  tags={["Ui Designer", "Figma", "Landing Page"]}
                  saved={false}    
                  applied={true}        
               />
               <JobCard
                  title="Figma Designer"
                  description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
                  tags={["Ui Designer", "Figma", "Landing Page"]}
                  saved={false}    
                  applied={true}        
               />
               <JobCard
                  title="Figma Designer"
                  description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
                  tags={["Ui Designer", "Figma", "Landing Page"]}
                  saved={false}    
                  applied={true}        
               />
               <JobCard
                  title="Figma Designer"
                  description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
                  tags={["Ui Designer", "Figma", "Landing Page"]}
                  saved={false}    
                  applied={true}        
               />
               <JobCard
                  title="Figma Designer"
                  description="We are looking for talented and experienced Figma designers to collaborate with us in designing an entire mobile application from concept to completion. The ideal candidates should have a strong"
                  tags={["Ui Designer", "Figma", "Landing Page"]}
                  saved={false}    
                  applied={true}        
               />
               
               
         </div>
      </div>
   </div>
  )
}

export default Saved
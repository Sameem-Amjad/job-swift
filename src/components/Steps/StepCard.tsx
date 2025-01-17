import Image from "next/image"

const StepCard = ({stepNumber, step, icon, description}: {stepNumber:number, step:string, icon:string, description:string}) => {
  return (
    <div className="flex flex-col items-center text-black space-y-4 font-poppins p-2 h-80 w-60">
        <div className="w-24 h-24 flex items-center justify-center rounded-3xl bg-custom-blue">
            <Image
                src={icon}
                alt="step"
                width={40}
                height={40}
            />
        </div>
        <p className="text-sm text-gray-400">Step {stepNumber}</p>

        <p className="text-xl font-semibold">{step}</p>
        <p className="text-sm font-light text-black text-center">{description}</p>
    </div>
  )
}

export default StepCard
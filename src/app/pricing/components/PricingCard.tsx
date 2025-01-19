import React from 'react';
import Feature from './Feature';


interface PricingCardProps {
    title: string;
    price: number;
    features: string[];
    includedFeatures: string[];
  }

const PricingCard: React.FC<PricingCardProps> = ({ title, price, features, includedFeatures }) => {
  return (
    <div className="text-black border-custom-blue flex flex-col justify-between transition-all duration-200 h-96 lg:h-max lg:hover:-translate-y-8 border border-opacity-30 rounded-3xl hover:bg-custom-blue hover:bg-opacity-20 hover:border-opacity-100 shadow-md px-3 py-5 bg-gray-100">
      <div className='flex items-center justify-between mb-4'>
        <h2 className="text-2xl font-bold">{title}</h2>
        {title=="Pro"&&
        <div className='p-2 text-sm font-medium rounded-lg bg-black text-white'>
            Save $40
        </div>
        }
      </div>
      

      <div className='flex flex-col space-y-1 w-60 lg:w-56 after:items-center justify-center'>
      {features.map((feature, index) => (
          <Feature key={index} title={feature} disabled={!includedFeatures.includes(feature)}/>
        ))}

      </div>
        
      <p className="text-lg text-black font-bold mt-6">
        <span className='text-sm font-normal'>$</span>{price} <span className='text-sm text-gray-600 font-normal relative top-1'>/month</span>
      </p>

      <button className="mt-4 bg-custom-blue rounded-xl w-full hover:bg-opacity-80 transition duration-200 text-white font-bold py-2 px-4">
        Choose
      </button>

        
    </div>
  );
};

export default PricingCard;
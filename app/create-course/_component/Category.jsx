import React, { useContext } from 'react'
import CategoryList from '../../_shared/CategoryList'
import Image from 'next/image'
import { UserInputContext } from '../../_context/UserInputContext';
import { toast } from 'sonner';

function Category() {
  const {userCourseInput,setUserCourseInput}=useContext(UserInputContext);
  const handleCategory=(category)=>{
    setUserCourseInput(prev => ({
      ...prev,
      category:category
    }));
    toast.success(`📚 "${category}" selected!`, {
      description: 'Great choice! Go to next step.',
      duration: 2500,
    });
  }
  return (
    <div className='px-4 md:px-20'>
      <h2 className='my-2 text-lg font-semibold text-center md:text-left md:ml-10'>Select Course Category</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 mt-5">
        {CategoryList.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col p-5 items-center justify-center border-2 rounded-lg shadow-xl hover:border-primary hover:bg-blue-50 cursor-pointer hover:scale-105 transition-all ${userCourseInput?.category == item.name && 'border-primary bg-blue-50 scale-110 transition-all'}`}
            style={{
              backgroundImage: 'url(/card.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat'
            }}
            onClick={() => handleCategory(item.name)}
          >
            <Image src={item.icon} width={80} height={80} alt="logo" className="md:w-[100px] md:h-[100px]" />
            <h2 className='text-md font-semibold  md:text-xl mt-2'>{item.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Category

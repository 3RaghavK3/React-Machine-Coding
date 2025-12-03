import { ArrowDown, ArrowRight } from 'lucide-react'
import './index.css'
import { useState } from 'react'



export default function App() {
  //1. make it local
  //2.make it global (you need to have the list of the items for that)
  
  const content=[
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit veritatis, incidunt ad praesentium pariatur in cum optio quas nesciunt expedita quidem exercitationem quae mollitia molestiae tenetur perferendis consequatur. Sint, tempora!',
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit veritatis, incidunt ad praesentium pariatur in cum optio quas nesciunt expedita quidem exercitationem quae mollitia molestiae tenetur perferendis consequatur. Sint, tempora!',
        'Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit veritatis, incidunt ad praesentium pariatur in cum optio quas nesciunt expedita quidem exercitationem quae mollitia molestiae tenetur perferendis consequatur. Sint, tempora!',

  ];
  const [isselected,setselected]=useState(null);

  return (
    <div className='w-100'>

      {content.map((item,index)=>
        <div className='border-1 p-2'>
         <div className='flex justify-between hover:underline cursor-pointer' 
         onClick={()=>index===isselected?setselected(null):setselected(index)}>
            <div>Click here</div>
            <div className={`transition-transform duration-300 ${index===isselected ? 'rotate-90':""}`}><ArrowRight/></div>

          </div>

          {index===isselected?<div>{item}</div>
          :<></>}
      </div>
      )}

    </div>
        
  )
}
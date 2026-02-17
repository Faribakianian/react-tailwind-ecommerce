
import React from 'react';
import Accbox from './Accbox';

interface idata {
    title:string,
    desc:string
}

const Accordeon = () => {
  const data :idata[] = [
        {
            title:"چگونه به فروشگاه شما اعتماد کنم؟",
            desc:"فروشگاه دیلی از سال  1379  فروش خود را آغاز کرده است  و دارای نماد اعتماد و اینماد هست و بعد از 5 الی 7 روز کاری ارسال سفارش مشتریان ارسال میشود."

        } ,
   
        {
            title:" اگر  سفارشمان مشکل داشت ایا میتوان مرجوع کرد؟",
            desc:"اگر بعد از دریافت سفارش  مشکلی در  پارچه و دوخت وجود داشت شما میتوانید تا 48 ساعت بعد از دریافت ان را برای  فروشگاه ارسال کنیدد"
        } ,

    ]
    return (
        <div className='w-full h-full mb-9  gap-12 bg-zinc-100  flex flex-col'>

            <div className=' flex flex-col gap-2'>
                {
                    data.map((da , i)=><Accbox key={i} data={da}/>)
                }


            </div>

        </div>
    );
}

export default Accordeon;

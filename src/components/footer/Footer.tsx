import React from 'react';

const Footer = () => {
    return (
        <div className="w-full h-[423px] bg-[#e09738]">
           
            <div className="w-full h-[80%] p-8">
                <div className='flex h-[257px] w-full '>
                   <div className="md:w-[100%] lg:w-[50%] p-0 lg:flex text-white justify-end h-[257px] text-right border-r">
                   
                   <div className=''>
                     <span>خدمات مشتری</span>
                    
                    <ul className='text-right '>
                        <li>کد رهگیری</li>
                        <li>عضویت</li>
                        <li>ورود</li>
                    </ul>
                     
                   </div>
                    <div className='pr-2 w-[50%]'>
                        <span >دسترسی ها</span>
                       
                    <ul className="text-right  ">
                        <li>خانه</li>
                        <li>محصولات</li>
                        <li>بلاگ</li>
                        <li>قوانین ما</li>
                        <li>سوالات رایج</li>
                        <li>درباره ما</li>
                        <li>تماس با ما</li>
                    </ul>
                    </div>

                   </div>
                   <div className='md:w-[100%] lg:w-[50%] h-[257px] pt-8 text-right text-white '>
                      <p>فروشگاه اینترنتی الماس گالری (دیاموند گالری) | گیلان | بندرانزلی | خیابان سپه ، نبش کوچه رهنما *دیاموند گالری* 4314657360</p>
                    </div>
                </div>
                
            </div>
            <div className="flex items-center justify-center border  w-full h-[20%]">
                 <img className='w-[200px]' src="https://almasgallerry.com/assets/web/shared/img/logos/default.svg" alt="" />
            </div>
            
        </div>
    );
}

export default Footer;

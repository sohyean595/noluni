import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { Navigation, Pagination } from 'swiper/modules';

const Slide = ( ) => {
    return (
        <>
            <div className="inner">
                <div className="slide slide_wrap">
                    <Swiper pagination={true} slidesPerView={1.2} spaceBetween={20} navigation={true} modules={[Navigation, Pagination]} 
                    centeredSlides={true}
                    breakpoints={{
                        1040: {
                            slidesPerView: 2,
                            spaceBetween: 20,
                            centeredSlides: false,
                        },
                        }} className="mySwiper">
                        <SwiperSlide><a href="#"><img src="../slide_01.jpg" alt="배너" /></a></SwiperSlide>
                        <SwiperSlide><a href="#"><img src="../slide_02.jpg" alt="배너" /></a></SwiperSlide>
                        <SwiperSlide><a href="#"><img src="../slide_03.jpg" alt="배너" /></a></SwiperSlide>
                        <SwiperSlide><a href="#"><img src="../slide_04.jpg" alt="배너" /></a></SwiperSlide>
                        <SwiperSlide><a href="#"><img src="../slide_05.jpg" alt="배너" /></a></SwiperSlide>
                        <SwiperSlide><a href="#"><img src="../slide_06.jpg" alt="배너" /></a></SwiperSlide>
                    </Swiper>
                </div>
            </div>
        </>
    )
}

export default Slide
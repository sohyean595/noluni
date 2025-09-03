import Logo from '../assets/logo.png'
import Mypage from '../assets/ico_mypage.svg'
import Wishlist from '../assets/ico_wishlist.svg'
import Cart from '../assets/ico_cart.svg'

const Header =() => {
    return (
        <>
        <div className="inner">
            <h1><a href="#"><img src={Logo} alt="로고" /></a></h1>
            <div className="util">
              <a href="#"><img src={Mypage} alt="이미지" /></a>
              <a href="#"><img src={Wishlist} alt="이미지" /></a>
              <a href="#"><img src={Cart} alt="이미지" /></a>
            </div>
          </div>
        </>
    )
}

export default Header
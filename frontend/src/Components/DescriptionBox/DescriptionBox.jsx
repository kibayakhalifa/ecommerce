import React from 'react';
import './DescriptionBox.css'
const DescriptionBox = () => {
    return (
        <div className='descriptionbox'>
            <div className="descriptionbox-navigator">
                <div className="descriptionbox-nav-box">Description</div>
                <div className="descriptionbox-nav-box fade">Reviews (122)</div>
            </div>
            <div className="descriptionbox-description">
                <p>
                    An e-commerce website is an online platform for buying and selling products or services. It enables users to browse items, place orders, and make payments securely from anywhere.
                </p>
                <p>
                    Modern e-commerce sites offer features like product catalogs, shopping carts, secure payments, and order tracking. They focus on convenience, security, and a seamless shopping experience.
                </p>
            </div>
        </div>
    );
};

export default DescriptionBox;
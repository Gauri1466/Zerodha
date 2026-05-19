import React from 'react';
import { Link } from 'react-router-dom';

function RightSection({ imageURL, productName, productDescription, lernMore }) {
    return (
        <div className='container my-5'>
            <div className='row align-items-center'>
                <div className='col-md-6 p-4'>
                    <h1 className="mb-3">{productName}</h1>
                    <p className="mb-4">{productDescription}</p>
                    <div className='mb-4'>
                        <Link to={lernMore} className="btn btn-outline-secondary">Learn More</Link>
                    </div>
                    </div>
                    <div className='col-md-6 p-4'>
                        <img src={imageURL} className='img-fluid p-3' alt='kahitari' />
                    </div>
                </div>
            </div>
       
    );
}

export default RightSection;
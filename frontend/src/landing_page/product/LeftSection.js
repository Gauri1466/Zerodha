import React from 'react';
import { Link } from 'react-router-dom';

function LeftSection({ imageURL, productName, productDescription, tryDemo, lernMore, googlePlay, appStore }) {
    return (
        <div className='container my-5'>
            <div className='row align-items-center'>
                <div className='col-md-6 p-4'>
                    <img src={imageURL} className='img-fluid p-3' alt='kahitari'/>
                </div>
                <div className='col-md-6 p-4'>
                    <h1 className="mb-3">{productName}</h1>
                    <p className="mb-4">{productDescription}</p>
                    <div className='mb-4'>
                        <Link to={tryDemo} className="btn btn-primary me-3">Try Demo</Link>
                        <Link to={lernMore} className="btn btn-outline-secondary">Learn More</Link>
                    </div>
                    <div>
                        <Link to={googlePlay}>
                            <img src="media/images/googlePlayBadge.svg" alt='Google Play' className="me-3" />
                        </Link>
                        <Link to={appStore}>
                            <img src="media/images/googlePlayBadge.svg" alt='App Store' />
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LeftSection;
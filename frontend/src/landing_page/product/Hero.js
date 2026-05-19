import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return ( 
        <div className='container text-center mt-5  mb-5 p-5 border-bottom'>
            <h1>Technology</h1>
            <h3 className='mt-3 text-muted' style={{fontSize:"1.1rem"}}>Sleek, modern and intuitive trading platforms</h3>
            <h5 className='mt-3' style={{fontSize:"0.9rem"}}>check out our <Link to="/" style={{textDecoration:"none"}}>inversment offerings </Link></h5>
        </div>
     );
}

export default Hero;
import React from 'react';

function Team() {
    return ( 
        <div className='container mb-0'>
            <div className='row p-5 mt-5  border-top'>

                <h1 className='text-center mt-5  '>
                   People
                </h1>
            </div>

            <div className='row p-5 mt-3 '>
                <div className='col-6 p-5 mb-0'>
                   <img src='media/images/gauuu.jpg' alt='Gauri the founder' style={{height:"40%", borderRadius:"50%"}} className='image-fluid' ></img>
                    <h4 className='text-center mt-3 text-muted'>Gauri Sonawane</h4>
                    <h6 className='text-center  text-muted'>Founder ,CEO</h6>               
                </div>
                 <div className='col-6 p-5 mt-5 text-muted'style={{ fontSize: "1.1rem" }}>
                    <p>
                       Gauri is the founder and CEO of Zerodha, a leading stock brokerage firm in India. With a vision to democratize finance, she has been instrumental in revolutionizing the trading landscape through innovative technology and customer-centric services.
                    </p>
                    <p>
                          Under her leadership, Zerodha has grown to become one of the largest retail stock brokers in India, empowering millions of investors with accessible and affordable trading solutions.
                    </p>
                    <p>
                        Gauri's commitment to transparency, education, and community engagement has made Zerodha a trusted name in the financial industry, fostering a culture of informed investing among retail traders.
                    </p>
                    <p>
                        Connect with Gauri on <a href='https://www.linkedin.com/in/gauri-sonawane-123456789/' target='_blank' rel='noopener noreferrer'>LinkedIn</a> to learn more about her journey and Zerodha's impact on the Indian financial markets.
                    </p>
                </div>
                
            </div>
        </div> 
     );
}

export default Team;
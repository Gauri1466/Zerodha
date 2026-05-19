import React from 'react';

function Awards() {
    return ( 
        <div>
            <div>
                <div className='container mt-5 p-5' >
                    <div className='row'>
                        <div className='col-6'>
                            <img src='media/images/largestBroker.svg' alt="awards"/>
                        </div>
                        <div className='col-6 p-5 mt-3'>
                            <h1 className=''>Largest stock broker in India</h1>
                            <p className=''>
                                Zerodha is the largest stock broker in India with over 10 million clients and a market share of over 20% in retail equity trading.
                            </p>
                            <div className='row mt-3'>
                                <div className='col-6 p-4'>
                                     <ul>
                                <li>
                                      <p>Future and Options</p>                        
                                </li>
                                <li>
                                      <p>Commodity derivtives</p>                        
                                </li>
                                <li>
                                      <p>Currency derivatives</p>                        
                                </li>
                            </ul>
                                </div>
                                <div className='col-6 p-4'>
                                     <ul>
                                <li>
                                      <p>Stocks & IPOs</p>                        
                                </li>
                                <li>
                                      <p>Direct mutual funds</p>                        
                                </li>
                                <li>
                                      <p>Bonds and Goverment</p>                        
                                </li>
                            </ul>
                                </div>
                           
                            </div>
                            <img src="media/images/pressLogos.png"alt='logos'style={{width: "90%"}}/>
                    </div>

                </div>
            </div>
        </div>
        </div>
     );
}

export default Awards;
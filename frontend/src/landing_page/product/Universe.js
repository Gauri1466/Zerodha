import React from 'react';

function Universe() {
    return (
        <div className='container'>
            <div className='row text-center mt-5'>
                <h1>The Zerodha Universe</h1>
                <p>Extend your trading and investment experience even further with our partner platforms</p>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/smallcaseLogo.png" alt='kahitari' className="img-fluid" style={{maxHeight: "80px"}} />
                    <p className='text-small text-muted'>thematic investment platform for blah blah blah blah blah</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/streakLogo.png" alt='kahitari' className="img-fluid" style={{maxHeight: "80px"}} />
                    <p className='text-small text-muted'>Systematic trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/sensibullLogo.svg" alt='kahitari' className="img-fluid" style={{maxHeight: "80px"}} />
                    <p className='text-small text-muted'>options trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/dittoLogo.png" alt='kahitari' className="img-fluid" style={{maxHeight: "80px"}} />
                    <p className='text-small text-muted'>thematic investment platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/smallcaseLogo.png" alt='kahitari' className="img-fluid" style={{maxHeight: "80px"}} />
                    <p className='text-small text-muted'>thematic trading platform</p>
                </div>
                <div className='col-4 p-3 mt-5'>
                    <img src="media/images/smallcaseLogo.png" alt='kahitari' className="img-fluid" style={{maxHeight: "80px"}} />
                    <p className='text-small text-muted'>thematic trading platform</p>
                </div>
                <button style={{ width: "20%", margin: "0 auto" }} className='p-2 btn btn-primary fs-5 mt-5 mb-5'>
                    Sign up for free
        </button>
            </div>
        </div>
    );
}

export default Universe;
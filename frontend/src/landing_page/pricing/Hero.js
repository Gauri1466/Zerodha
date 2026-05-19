import React from 'react';

function Hero() {
    return ( 
        <div className="container text-center my-5">
            <h2 className="fw-bold mb-2">Charges</h2>
            <p className="text-muted mb-5" style={{fontSize: "1.2rem"}}>List of all charges and taxes</p>
            <div className="row justify-content-center mt-5 mb-5">
                <div className="col-md-4 mb-5 mt-5">
                    <img src="media/images/pricing0.svg" alt="₹0" style={{height: "120px"}} />
                    <h4 className="mt-4 fw-semibold">Free equity delivery</h4>
                    <p className="text-muted">
                        All equity delivery investments (NSE, BSE), are absolutely free — ₹ 0 brokerage.
                    </p>
                </div>
                <div className="col-md-4 mb-5 mt-5">
                    <img src="media/images/intradayTrades.svg" alt="₹20" style={{height: "120px"}} />
                    <h4 className="mt-4 fw-semibold">Intraday and F&amp;O trades</h4>
                    <p className="text-muted">
                        Flat ₹ 20 or 0.03% (whichever is lower) per executed order on intraday trades across equity, currency, and commodity trades.<br />
                        Flat ₹20 on all option trades.
                    </p>
                </div>
                <div className="col-md-4 mb-5 mt-5">
                    <img src="media/images/pricing0.svg" alt="₹0" style={{height: "120px"}} />
                    <h4 className="mt-4 fw-semibold">Free direct MF</h4>
                    <p className="text-muted">
                        All direct mutual fund investments are absolutely free — ₹ 0 commissions &amp; DP charges.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default Hero;
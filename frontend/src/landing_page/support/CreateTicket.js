import React from 'react';
import { Link } from 'react-router-dom';

function CreateTicket() {
    return (
        <div className="container my-5">
            <div className="row justify-content-center" style={{maxWidth: "1100px", margin: "0 auto"}}>
                <div className="col-lg-4 col-md-6 mb-4">
                    <h5 className="fw-bold mb-3">● Account Opening</h5>
                    <ul className="list-unstyled">
                        <li><Link to="#" className="text-primary text-decoration-none">Online Account Opening</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Offline Account Opening</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Company, Partnership and HUF Account Opening</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">NRI Account Opening</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Charges at Zerodha</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Zerodha IDFC FIRST Bank 3-in-1 Account</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Getting Started</Link></li>
                    </ul>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                    <h5 className="fw-bold mb-3">● Your Zerodha Account</h5>
                    <ul className="list-unstyled">
                        <li><Link to="#" className="text-primary text-decoration-none">Login Credentials</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Account Modification and Segment Addition</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">DP ID and bank details</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Your Profile</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Transfer and conversion of shares</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Your Zerodha Account</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Margin/leverage, Product and Order types</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Kite Web and Mobile</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Trading FAQs</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Corporate Actions</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Sentinel</Link></li>
                    </ul>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                    <h5 className="fw-bold mb-3">● Your Zerodha Account</h5>
                    <ul className="list-unstyled">
                        <li><Link to="#" className="text-primary text-decoration-none">Kite API</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Pi and other platforms</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Stockreports+</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">GTT</Link></li>
                    </ul>
                </div>
            </div>
            {/* Second row for Funds, Console, Coin */}
            <div className="row justify-content-center" style={{maxWidth: "1100px", margin: "0 auto"}}>
                <div className="col-lg-4 col-md-6 mb-4">
                    <h5 className="fw-bold mb-3">● Funds</h5>
                    <ul className="list-unstyled">
                        <li><Link to="#" className="text-primary text-decoration-none">Adding Funds</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Fund Withdrawal</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">eMandates</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Adding Bank Accounts</Link></li>
                    </ul>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                    <h5 className="fw-bold mb-3">● Console</h5>
                    <ul className="list-unstyled">
                        <li><Link to="#" className="text-primary text-decoration-none">Reports</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Ledger</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Portfolio</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">60 Day Challenge</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">IPO</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Referral Program</Link></li>
                    </ul>
                </div>
                <div className="col-lg-4 col-md-6 mb-4">
                    <h5 className="fw-bold mb-3">● Coin</h5>
                    <ul className="list-unstyled">
                        <li><Link to="#" className="text-primary text-decoration-none">Understanding Mutual Funds</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">About Coin</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Buying and Selling through Coin</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Starting an SIP</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Managing your Portfolio</Link></li>
                        <li><Link to="#" className="text-primary text-decoration-none">Coin App</Link></li>
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default CreateTicket;
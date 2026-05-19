import React from 'react';
import { Link } from 'react-router-dom';

function Hero() {
    return (
        <div className="container-fluid py-5" style={{ backgroundColor: '#3366CC', color: 'white' }}>
            <div className="container">
                {/* Top Row: Support Portal and Track Tickets */}
                <div className="row justify-content-between align-items-center mb-5">
                    <div className="col-auto">
                        <h4 className="mb-0">Support Portal</h4>
                    </div>
                    <div className="col-auto">
                        <Link to="/track-tickets" className="text-white text-decoration-none">
                            Track Tickets
                        </Link>
                    </div>
                </div>

                {/* Main Content Row: Search and Featured */}
                <div className="row">
                    {/* Left Column: Search Section */}
                    <div className="col-md-6 mb-4 mb-md-0">
                        <h2 className="fs-3 mb-4">
                            Search for an answer or browse help topics to create a ticket
                        </h2>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control py-3"
                                placeholder="Eg: how do I activate F&O, why is my order getting rejected.."
                                aria-label="Search"
                            />
                        </div>
                        <div className="d-flex flex-wrap gap-3">
                            <Link to="/track-account-opening" className="text-white text-decoration-none">
                                Track account opening
                            </Link>
                            <Link to="/track-segment-activation" className="text-white text-decoration-none">
                                Track segment activation
                            </Link>
                            <Link to="/intraday" className="text-white text-decoration-none">
                                Intraday
                            </Link>
                            <Link to="/margins" className="text-white text-decoration-none">
                                margins
                            </Link>
                            <Link to="/kite-user-manual" className="text-white text-decoration-none">
                                Kite user manual
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Featured Section */}
                    <div className="col-md-5 offset-md-1"> {/* Adjusted column width and offset */}
                        <div className="p-4" style={{ backgroundColor: '#2B57A3', borderRadius: '5px' }}>
                            <h3 className="fs-4 mb-3">Featured</h3>
                            <ul className="list-unstyled mb-0">
                                <li className="mb-2">
                                    <Link to="/current-takeovers" className="text-white text-decoration-none">
                                        1. Current Takeovers and Delisting - January 2024
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/latest-intraday-leverages" className="text-white text-decoration-none">
                                        2. Latest Intraday leverages - MIS & CO
                                    </Link>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Hero;
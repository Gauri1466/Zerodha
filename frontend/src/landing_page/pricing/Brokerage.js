import React from 'react';

function Brokerage() {
    return (
        <div className="container my-5">
            <div className="d-flex justify-content-center mb-4" style={{fontSize: "2rem"}}>
                <span className="mx-4 fw-bold border-bottom border-primary text-dark">Equity</span>
                <span className="mx-4 text-muted">Currency</span>
                <span className="mx-4 text-muted">Commodity</span>
            </div>
            <div className="table-responsive">
                <table className="table table-bordered align-middle">
                    <thead>
                        <tr className="text-center">
                            <th> </th>
                            <th>Equity delivery</th>
                            <th>Equity intraday</th>
                            <th>F&amp;O - Futures</th>
                            <th>F&amp;O - Options</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td className="fw-semibold">Brokerage</td>
                            <td>Zero Brokerage</td>
                            <td>0.03% or Rs. 20/executed order whichever is lower</td>
                            <td>0.03% or Rs. 20/executed order whichever is lower</td>
                            <td>Flat Rs. 20 per executed order</td>
                        </tr>
                        <tr>
                            <td className="fw-semibold">STT/CTT</td>
                            <td>0.1% on buy &amp; sell</td>
                            <td>0.025% on the sell side</td>
                            <td>0.02% on the sell side</td>
                            <td>
                                <ul className="list-unstyled mb-0">
                                    <li>0.125% of the intrinsic value on options that are bought and exercised</li>
                                    <li>0.1% on sell side (on premium)</li>
                                </ul>
                            </td>
                        </tr>
                        <tr>
                            <td className="fw-semibold">Transaction charges</td>
                            <td>
                                NSE: 0.00297%<br />
                                BSE: 0.00375%
                            </td>
                            <td>
                                NSE: 0.00297%<br />
                                BSE: 0.00375%
                            </td>
                            <td>
                                NSE: 0.00173%<br />
                                BSE: 0
                            </td>
                            <td>
                                NSE: 0.03503% (on premium)<br />
                                BSE: 0.0325% (on premium)
                            </td>
                        </tr>
                        <tr>
                            <td className="fw-semibold">GST</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                            <td>18% on (brokerage + SEBI charges + transaction charges)</td>
                        </tr>
                        <tr>
                            <td className="fw-semibold">SEBI charges</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                            <td>₹10 / crore</td>
                        </tr>
                        <tr>
                            <td className="fw-semibold">Stamp charges</td>
                            <td>0.015% or ₹1500 / crore on buy side</td>
                            <td>0.003% or ₹300 / crore on buy side</td>
                            <td>0.002% or ₹200 / crore on buy side</td>
                            <td>0.003% or ₹300 / crore on buy side</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Brokerage;
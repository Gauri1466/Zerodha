import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
    return (
        <>
            <footer>
                <div className='container-fluid p-4' style={{ backgroundColor: "rgb(250,250,250)" }}>
                    <div className='row mt-5'>
                        <div className='col'>
                            <img src='media/images/logo.svg' alt='logo' style={{ width: "25%" }} />
                            <p>
                                &copy; 2023 Zerodha. All rights reserved.<br />
                            </p>
                        </div>
                        <div className='col'>
                            <p>Company</p>
                            <Link to="/about">About</Link><br />
                            <Link to="/philosophy">Philosophy</Link><br />
                            <Link to="/press">Press & media</Link><br />
                            <Link to="/careers">Careers</Link><br />
                            <Link to="/csr">Zerodha Cares (CSR)</Link><br />
                            <Link to="/tech">Zerodha.tech</Link><br />
                            <Link to="/opensource">Open source</Link>
                        </div>
                        <div className='col'>
                            <p>Support</p>
                            <Link to="/contact">Contact us</Link><br />
                            <Link to="/support-portal">Support portal</Link><br />
                            <Link to="/complaint">How to file a complaint?</Link><br />
                            <Link to="/complaint-status">Status of your complaints</Link><br />
                            <Link to="/bulletin">Bulletin</Link><br />
                            <Link to="/circular">Circular</Link><br />
                            <Link to="/blog">Z-Connect blog</Link><br />
                            <Link to="/downloads">Downloads</Link>
                        </div>
                        <div className='col' >
                            <p>Account</p>
                            <Link to="/open-account">Open demat account</Link><br />
                            <Link to="/minor-account">Minor demat account</Link><br />
                            <Link to="/nri-account">NRI demat account</Link><br />
                            <Link to="/commodity">Commodity</Link><br />
                            <Link to="/dematerialisation">Dematerialisation</Link><br />
                            <Link to="/fund-transfer">Fund transfer</Link><br />
                            <Link to="/mtf">MTF</Link><br />
                            <Link to="/referral">Referral program</Link><br />
                        </div>
                    </div>
                    <div className='mt-5 text-muted' style={{ fontSize: "12px" }}>
                        <p>Zerodha Broking Ltd.: Member of NSE, BSE​ &​ MCX – SEBI Registration no.: INZ000031633 CDSL/NSDL: Depository services through Zerodha Broking Ltd. – SEBI Registration no.: IN-DP-431-2019 Commodity Trading through Zerodha Commodities Pvt. Ltd. MCX: 46025; NSE-50001 – SEBI Registration no.: INZ000038238 Registered Address: Zerodha Broking Ltd., #153/154, 4th Cross, Dollars Colony, Opp. Clarence Public School, J.P Nagar 4th Phase, Bengaluru - 560078, Karnataka, India. For any complaints pertaining to securities broking please write to complaints@zerodha.com, for DP related to dp@zerodha.com. Please ensure you carefully read the Risk Disclosure Document as prescribed by SEBI | ICF</p>
                        <p>Procedure to file a complaint on SEBI SCORES: Register on SCORES portal. Mandatory details for filing complaints on SCORES: Name, PAN, Address, Mobile Number, E-mail ID. Benefits: Effective Communication, Speedy redressal of the grievances</p>
                        <p>Smart Online Dispute Resolution | Grievances Redressal Mechanism

                            Investments in securities market are subject to market risks; read all the related documents carefully before investing.</p>
                        <p>Attention investors: 1) Stock brokers can accept securities as margins from clients only by way of pledge in the depository system w.e.f September 01, 2020. 2) Update your e-mail and phone number with your stock broker / depository participant and receive OTP directly from depository on your e-mail and/or mobile number to create pledge. 3) Check your securities / MF / bonds in the consolidated account statement issued by NSDL/CDSL every month.

                        </p>
                        <p>"Prevent unauthorised transactions in your account. Update your mobile numbers/email IDs with your stock brokers. Receive information of your transactions directly from Exchange on your mobile/email at the end of the day. Issued in the interest of investors. KYC is one time exercise while dealing in securities markets - once KYC is done through a SEBI registered intermediary (broker, DP, Mutual Fund etc.), you need not undergo the same process again when you approach another intermediary." Dear Investor, if you are subscribing to an IPO, there is no need to issue a cheque. Please write the Bank account number and sign the IPO application form to authorize your bank to make payment in case of allotment. In case of non allotment the funds will remain in your bank account. As a business we don't give stock tips, and have not authorized anyone to trade on behalf of others. If you find anyone claiming to be part of Zerodha and offering such services, please create a ticket here.</p>
                    </div>
                </div>
            </footer>

        </>
    );
}

export default Footer;
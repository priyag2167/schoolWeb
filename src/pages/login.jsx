import React, { useState, useRef } from "react";
import Router from "next/router";

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState(new Array(6).fill(''));
    const [view, setView] = useState('email'); // 'email' or 'otp'
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const otpInputs = useRef([]);

    const handleEmailChange = (e) => {
        setEmail(e.target.value);
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setError('');
        const emailRegex = /^(?:[a-zA-Z0-9_'^&/+-])+(?:\.(?:[a-zA-Z0-9_'^&/+-])+)*@(?:(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,})$/;
        if (emailRegex.test(email)) {
            setLoading(true);
            try {
                const res = await fetch('/api/auth/request-otp', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email }),
                });

                if (res.ok) {
                    setView('otp');
                } else {
                    const data = await res.json();
                    setError(data.message || 'Failed to send OTP.');
                }
            } catch (err) {
                setError('An unexpected error occurred.');
            } finally {
                setLoading(false);
            }
        } else {
            setError('Please enter a valid email address.');
        }
    };

    const handleOtpChange = (element, index) => {
        if (isNaN(element.value)) return;

        setOtp([...otp.map((d, idx) => (idx === index ? element.value : d))]);

        // Focus next input
        if (element.nextSibling) {
            element.nextSibling.focus();
        }
    };

    const handleKeyDown = (e, index) => {
        // Move focus to the previous input field on backspace
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            otpInputs.current[index - 1].focus();
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();
        setError('');
        const enteredOtp = otp.join('');
        if (enteredOtp.length === 6) {
            setLoading(true);
            try {
                const res = await fetch('/api/auth/verify-otp', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, code: enteredOtp }),
                });

                if (res.ok) {
                    Router.push('/showSchools');
                } else {
                    const data = await res.json();
                    setError(data.message || 'Failed to verify OTP.');
                }
            } catch (err) {
                setError('An unexpected error occurred.');
            } finally {
                setLoading(false);
            }
        } else {
            setError('Please enter the complete 6-digit OTP.');
        }
    };

    return (
        <div className="page">
            <div className="container">
                <div className="panel info-panel">
                    <div className="info-content">
                        <h1 className="info-title">Welcome Back!</h1>
                        <p className="info-subtitle">Log in to manage your school's information and stay connected with your community.</p>
                        <div className="decorative-shape"></div>
                    </div>
                </div>
                <div className="panel form-panel">
                    <div className="card">
                        <div className="header">
                            <h1 className="title">
                                <span className="icon">🔑</span>
                                <span className="grad">{view === 'email' ? 'Login' : 'Verify OTP'}</span>
                            </h1>
                            <p className="subtitle">
                                {view === 'email'
                                    ? 'Enter your email to receive an OTP.'
                                    : `Enter the OTP sent to ${email}`}
                            </p>
                        </div>

                        {error && <p className="error-message">{error}</p>}

                        {view === 'email' ? (
                            <form onSubmit={handleSendOtp} className="form">
                                <div className="field">
                                    <label className="label">Email Address</label>
                                    <div className="input-wrapper">
                                        <input
                                            type="email"
                                            className="input"
                                            placeholder="your@email.com"
                                            value={email}
                                            onChange={handleEmailChange}
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="btn" disabled={loading}>
                                    {loading ? 'Sending...' : 'Send OTP'}
                                </button>
                            </form>
                        ) : (
                            <form onSubmit={handleVerifyOtp} className="form">
                                <div className="field">
                                    <label className="label">Enter 6-Digit OTP</label>
                                    <div className="otp-inputs">
                                        {otp.map((data, index) => (
                                            <input
                                                key={index}
                                                type="text"
                                                maxLength="1"
                                                className="input otp-input"
                                                value={data}
                                                onChange={(e) => handleOtpChange(e.target, index)}
                                                onKeyDown={(e) => handleKeyDown(e, index)}
                                                ref={(el) => (otpInputs.current[index] = el)}
                                            />
                                        ))}
                                    </div>
                                </div>
                                <button type="submit" className="btn" disabled={loading}>
                                    {loading ? 'Verifying...' : 'Verify OTP'}
                                </button>
                                <button type="button" className="link-btn" onClick={() => setView('email')}>
                                    Use a different email
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            <style jsx>{`
                :global(html), :global(body), :global(#__next) { height: 100%; }
                .page {
                    min-height: 100vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: clamp(16px, 4vw, 32px);
                    font-family: 'Inter', system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
                    background: radial-gradient(60% 80% at 20% 10%, #e0e7ff 0%, transparent 60%),
                                radial-gradient(60% 80% at 80% 0%, #ccfbf1 0%, transparent 60%),
                                linear-gradient(135deg, #f8fafc, #eef2ff);
                    background-size: 200% 200%;
                    animation: bgShift 12s ease-in-out infinite;
                    overflow: hidden;
                }
                
                @keyframes bgShift {
                    0% { background-position: 0% 0%, 100% 0%, 0% 0%; }
                    50% { background-position: 50% 50%, 50% 0%, 50% 50%; }
                    100% { background-position: 0% 0%, 100% 0%, 0% 0%; }
                }

                .container {
                    display: grid;
                    grid-template-columns: 1fr;
                    width: 100%;
                    max-width: 980px;
                    height: 620px;
                    background: rgba(255, 255, 255, 0.75);
                    backdrop-filter: saturate(140%) blur(12px);
                    border: 1px solid rgba(99, 102, 241, 0.15);
                    border-radius: 24px;
                    box-shadow: 0 25px 50px -12px rgba(2, 6, 23, 0.15);
                    overflow: hidden;
                    animation: floatIn 800ms cubic-bezier(0.25, 1, 0.5, 1) both;
                }

                @media (min-width: 768px) {
                    .container {
                        grid-template-columns: 40% 60%;
                    }
                }
                
                @keyframes floatIn {
                    from { opacity: 0; transform: translateY(20px) scale(0.95); }
                    to { opacity: 1; transform: translateY(0) scale(1); }
                }

                .panel {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    padding: 32px;
                }

                .info-panel {
                    display: none;
                    background: linear-gradient(160deg, #6366f1, #22d3ee);
                    color: white;
                    text-align: left;
                    position: relative;
                    overflow: hidden;
                }
                
                @media (min-width: 768px) {
                    .info-panel {
                        display: flex;
                    }
                }

                .info-content {
                    z-index: 1;
                    position: relative;
                }

                .info-title {
                    font-size: 42px;
                    font-weight: 900;
                    margin: 0 0 16px;
                }

                .info-subtitle {
                    font-size: 18px;
                    opacity: 0.9;
                    line-height: 1.6;
                }
                
                .decorative-shape {
                    position: absolute;
                    bottom: -80px;
                    right: -60px;
                    width: 200px;
                    height: 200px;
                    background: rgba(255, 255, 255, 0.1);
                    border-radius: 50%;
                    transform: rotate(45deg);
                    transition: transform 1s ease-in-out;
                }

                .container:hover .decorative-shape {
                    transform: scale(1.5) rotate(90deg);
                }

                .form-panel {
                    align-items: center;
                    justify-content: center;
                }
                
                .card {
                    width: 100%;
                    max-width: 380px;
                    padding: 20px;
                    background: transparent;
                    border: none;
                    box-shadow: none;
                    text-align: center;
                    animation: fadeIn 600ms ease-out 400ms both;
                }

                @keyframes fadeIn {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }

                .header { margin-bottom: 28px; }
                .title {
                    margin: 0 0 10px;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    font-size: 32px;
                    font-weight: 800;
                    letter-spacing: -0.02em;
                    color: #0f172a;
                }
                .icon {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    width: 44px;
                    height: 44px;
                    border-radius: 14px;
                    background: linear-gradient(135deg, #6366f1, #22d3ee);
                    color: #ffffff;
                    box-shadow: 0 10px 22px rgba(99,102,241,0.35);
                    font-size: 20px;
                }
                .grad {
                    background: linear-gradient(90deg, #111827, #4f46e5 40%, #06b6d4 80%);
                    -webkit-background-clip: text;
                    background-clip: text;
                    color: transparent;
                }
                .subtitle { margin: 0; color: #64748b; font-size: 15px; }

                .form { display: grid; gap: 20px; }
                .field { text-align: left; }
                .label { font-weight: 600; color: #1f2937; margin-bottom: 8px; display: block; font-size: 14px; }

                .input-wrapper {
                    position: relative;
                }
                
                .input {
                    width: 100%;
                    box-sizing: border-box;
                    border: 1px solid #d1d5db;
                    background: #ffffff;
                    color: #0f172a;
                    border-radius: 12px;
                    padding: 14px 16px;
                    font-size: 16px;
                    transition: border-color 160ms ease, box-shadow 160ms ease;
                }

                .input:focus {
                    outline: none;
                    border-color: #6366f1;
                    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.16);
                }
                
                .otp-inputs {
                    display: flex;
                    justify-content: space-between;
                    gap: 10px;
                }
                .otp-input {
                    width: 50px;
                    height: 54px;
                    text-align: center;
                    font-size: 22px;
                    font-weight: 700;
                }

                .btn {
                    width: 100%;
                    border: none;
                    color: white;
                    font-weight: 700;
                    font-size: 16px;
                    padding: 15px;
                    border-radius: 12px;
                    cursor: pointer;
                    background: linear-gradient(135deg, #6366f1, #22d3ee);
                    box-shadow: 0 12px 28px rgba(99, 102, 241, 0.35);
                    transition: transform 200ms cubic-bezier(0.25, 1, 0.5, 1), 
                                filter 200ms ease, 
                                box-shadow 200ms ease;
                }
                .btn:hover { 
                    transform: translateY(-2px) scale(1.02); 
                    filter: brightness(1.05);
                    box-shadow: 0 16px 32px rgba(99, 102, 241, 0.4);
                }
                .btn:active { 
                    transform: translateY(0) scale(1); 
                    filter: brightness(0.98);
                }

                .link-btn {
                    background: none;
                    border: none;
                    color: #4f46e5;
                    cursor: pointer;
                    font-weight: 600;
                    padding: 10px;
                    font-size: 14px;
                    transition: color 150ms ease;
                }
                .link-btn:hover {
                    color: #22d3ee;
                }

                .error-message {
                    color: #ef4444; /* red-500 */
                    font-size: 14px;
                    margin-bottom: 20px;
                }
            `}</style>
        </div>
    );
}
import React from 'react';
import { useApi } from '../hooks';
import ImageGenerator from './ImageGenerator';

const App: React.FC = () => {
    const { data, loading, error } = useApi('http://localhost:5000/api/example');

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
            margin: 0,
            padding: 0
        }}>
            {/* Header */}
            <header style={{
                background: 'rgba(255, 255, 255, 0.95)',
                backdropFilter: 'blur(10px)',
                padding: '1rem 2rem',
                boxShadow: '0 2px 20px rgba(0, 0, 0, 0.1)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.2)'
            }}>
                <div style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <h1 style={{
                        margin: 0,
                        fontSize: '1.75rem',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, #667eea, #764ba2)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        🚀 React Node App
                    </h1>
                    <div style={{
                        display: 'flex',
                        gap: '1rem',
                        alignItems: 'center'
                    }}>
                        <span style={{
                            padding: '0.5rem 1rem',
                            background: 'linear-gradient(135deg, #28a745, #20c997)',
                            color: 'white',
                            borderRadius: '20px',
                            fontSize: '0.875rem',
                            fontWeight: '500'
                        }}>
                            MCP Enabled
                        </span>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main style={{
                maxWidth: '1200px',
                margin: '0 auto',
                padding: '2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '2rem'
            }}>
                {/* API Status Card */}
                <div style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(10px)',
                    borderRadius: '16px',
                    padding: '2rem',
                    boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)'
                }}>
                    <h2 style={{
                        margin: '0 0 1.5rem 0',
                        fontSize: '1.5rem',
                        fontWeight: '600',
                        color: '#2c3e50',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem'
                    }}>
                        📡 API Status
                    </h2>
                    
                    {loading && (
                        <div style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.75rem',
                            color: '#6c757d',
                            fontSize: '1rem'
                        }}>
                            <div style={{
                                width: '20px',
                                height: '20px',
                                border: '2px solid #e9ecef',
                                borderTop: '2px solid #007bff',
                                borderRadius: '50%',
                                animation: 'spin 1s linear infinite'
                            }}></div>
                            Loading API response...
                        </div>
                    )}
                    
                    {error && (
                        <div style={{
                            background: 'linear-gradient(135deg, #ff6b6b, #ee5a52)',
                            color: 'white',
                            padding: '1rem',
                            borderRadius: '8px',
                            fontSize: '0.95rem',
                            fontWeight: '500'
                        }}>
                            ❌ Error: {error}
                        </div>
                    )}
                    
                    {data && (
                        <div style={{
                            background: 'linear-gradient(135deg, #d4edda, #c3e6cb)',
                            border: '1px solid #c3e6cb',
                            borderRadius: '12px',
                            padding: '1.5rem',
                            marginTop: '1rem'
                        }}>
                            <h3 style={{
                                margin: '0 0 1rem 0',
                                color: '#155724',
                                fontSize: '1.1rem',
                                fontWeight: '600'
                            }}>
                                ✅ API Response
                            </h3>
                            <pre style={{
                                background: 'rgba(255, 255, 255, 0.8)',
                                padding: '1rem',
                                borderRadius: '8px',
                                overflow: 'auto',
                                fontSize: '0.875rem',
                                lineHeight: '1.5',
                                margin: 0,
                                border: '1px solid rgba(0, 0, 0, 0.1)'
                            }}>
                                {JSON.stringify(data, null, 2)}
                            </pre>
                        </div>
                    )}
                </div>

                <ImageGenerator />
            </main>

            {/* Footer */}
            <footer style={{
                background: 'rgba(0, 0, 0, 0.8)',
                color: 'white',
                textAlign: 'center',
                padding: '2rem',
                marginTop: 'auto'
            }}>
                <p style={{ margin: 0, opacity: 0.8 }}>
                    Built with React, Node.js, and Claude Skills Integration
                </p>
            </footer>

            <style>{`
                @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
};

export default App;
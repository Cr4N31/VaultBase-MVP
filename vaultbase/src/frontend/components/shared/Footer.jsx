import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer style={{
            borderTop: '0.5px solid rgba(255,255,255,0.1)',
            padding: '2rem 1rem',
            marginTop: '3rem'
        }}>
            <div style={{
                maxWidth: '960px',
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{
                            fontSize: '15px',
                            fontWeight: 500,
                            color: '#ffed00'
                        }}>VaultBase</span>
                        <span style={{
                            fontSize: '11px',
                            color: 'rgba(255,255,255,0.4)',
                            letterSpacing: '0.04em'
                        }}>Secure infrastructure for West Africa</span>
                    </div>

                    <nav style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                        <Link
                            to="/"
                            style={{
                                fontSize: '13px',
                                color: 'rgba(255,255,255,0.55)',
                                textDecoration: 'none'
                            }}
                        >
                            Register
                        </Link>
                        <Link
                            to="/search"
                            style={{
                                fontSize: '13px',
                                color: 'rgba(255,255,255,0.55)',
                                textDecoration: 'none'
                            }}
                        >
                            Search
                        </Link>
                    </nav>
                </div>

                <div style={{
                    borderTop: '0.5px solid rgba(255,255,255,0.07)',
                    paddingTop: '1.25rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '0.5rem'
                }}>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
                        © 2026 VaultBase. All rights reserved.
                    </span>
                    <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.25)' }}>
                        Powered by CRAN<span style={{ color: '#ffed00' }}>3</span>
                    </span>
                </div>
            </div>
        </footer>
    )
}

export default Footer
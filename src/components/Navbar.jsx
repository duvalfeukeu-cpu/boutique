import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { logout } from '../services/api'

function Navbar() {
    const { user, isAuthenticated, isAdmin, logoutUser } = useAuth()
    const navigate = useNavigate()

    const handleLogout = async () => {
        try {
            const refreshToken = localStorage.getItem('refreshToken')
            await logout({ refreshToken })
        } catch (err) {
            console.log(err)
        }
        logoutUser()
        navigate('/login')
    }

    return (
        <nav style={styles.nav}>
            <Link to="/" style={styles.logo}>🛍️ Duval Shop</Link>
            <div style={styles.links}>
                <Link to="/produits" style={styles.link}>Produits</Link>
                <Link to="/chat" style={styles.link}>💬 Chat</Link>
                {isAuthenticated ? (
                    <>
                        <Link to="/profil" style={styles.link}>👤 {user?.nom}</Link>
                        {isAdmin && <Link to="/admin" style={styles.link}>⚙️ Admin</Link>}
                        <button onClick={handleLogout} style={styles.btn}>Déconnexion</button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={styles.link}>Connexion</Link>
                        <Link to="/inscription" style={styles.linkBtn}>S'inscrire</Link>
                    </>
                )}
            </div>
        </nav>
    )
}

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '14px 32px',
        background: '#1D9E75',
        color: '#fff',
        position: 'sticky',
        top: 0,
        zIndex: 100,
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },
    logo: {
        color: '#fff',
        textDecoration: 'none',
        fontSize: '20px',
        fontWeight: '700'
    },
    links: {
        display: 'flex',
        alignItems: 'center',
        gap: '20px'
    },
    link: {
        color: '#fff',
        textDecoration: 'none',
        fontSize: '14px'
    },
    linkBtn: {
        color: '#1D9E75',
        background: '#fff',
        padding: '6px 14px',
        borderRadius: '20px',
        textDecoration: 'none',
        fontSize: '14px',
        fontWeight: '500'
    },
    btn: {
        background: 'transparent',
        border: '1px solid #fff',
        color: '#fff',
        padding: '6px 14px',
        borderRadius: '20px',
        cursor: 'pointer',
        fontSize: '14px'
    }
}

export default Navbar
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getProfil } from '../services/api'
import { useAuth } from '../context/AuthContext'

function Profil() {
    const [profil, setProfil] = useState(null)
    const [loading, setLoading] = useState(true)
    const { isAuthenticated, logoutUser } = useAuth()
    const navigate = useNavigate()

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login')
            return
        }
        const chargerProfil = async () => {
            try {
                const res = await getProfil()
                setProfil(res.data)
            } catch (err) {
                logoutUser()
                navigate('/login')
            }
            setLoading(false)
        }
        chargerProfil()
    }, [])

    if (loading) return <div style={styles.loader}>Chargement...</div>

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.avatar}>
                    {profil?.nom?.charAt(0).toUpperCase()}
                </div>
                <h2 style={styles.nom}>{profil?.nom}</h2>
                <span style={styles.role}>{profil?.role === 'admin' ? '⚙️ Admin' : '👤 Client'}</span>

                <div style={styles.infos}>
                    <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>Email</span>
                        <span style={styles.infoVal}>{profil?.email}</span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>Membre depuis</span>
                        <span style={styles.infoVal}>
                            {new Date(profil?.createdAt).toLocaleDateString('fr-FR')}
                        </span>
                    </div>
                    <div style={styles.infoRow}>
                        <span style={styles.infoLabel}>Rôle</span>
                        <span style={styles.infoVal}>{profil?.role}</span>
                    </div>
                </div>

                <button style={styles.btn} onClick={() => navigate('/produits')}>
                    🛍️ Voir les produits
                </button>
            </div>
        </div>
    )
}

const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#f5f5f5'
    },
    loader: { textAlign: 'center', padding: '40px', color: '#666' },
    card: {
        background: '#fff',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '420px',
        textAlign: 'center'
    },
    avatar: {
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: '#1D9E75',
        color: '#fff',
        fontSize: '32px',
        fontWeight: '700',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto 16px'
    },
    nom: { fontSize: '22px', fontWeight: '700', color: '#1a1a1a', marginBottom: '8px' },
    role: {
        fontSize: '12px',
        background: '#e6f7f1',
        color: '#1D9E75',
        padding: '4px 12px',
        borderRadius: '20px',
        fontWeight: '500'
    },
    infos: { margin: '24px 0', textAlign: 'left' },
    infoRow: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: '12px 0',
        borderBottom: '1px solid #f0f0f0'
    },
    infoLabel: { fontSize: '13px', color: '#999' },
    infoVal: { fontSize: '13px', fontWeight: '500', color: '#1a1a1a' },
    btn: {
        width: '100%',
        padding: '12px',
        background: '#1D9E75',
        color: '#fff',
        border: 'none',
        borderRadius: '8px',
        fontSize: '15px',
        fontWeight: '600',
        cursor: 'pointer',
        marginTop: '8px'
    }
}

export default Profil
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { login } from '../services/api'
import { useAuth } from '../context/AuthContext'

function Login() {
    const [form, setForm] = useState({ email: '', motDePasse: '' })
    const [erreur, setErreur] = useState('')
    const [loading, setLoading] = useState(false)
    const { loginUser } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setErreur('')
        try {
            const res = await login(form)
            loginUser(res.data)
            navigate('/')
        } catch (err) {
            setErreur(err.response?.data?.message || 'Erreur de connexion')
        }
        setLoading(false)
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>🔐 Connexion</h2>
                <p style={styles.subtitle}>Bienvenue sur Duval Shop !</p>

                {erreur && <div style={styles.erreur}>{erreur}</div>}

                <form onSubmit={handleSubmit}>
                    <div style={styles.field}>
                        <label style={styles.label}>Email</label>
                        <input
                            style={styles.input}
                            type="email"
                            placeholder="ton@email.com"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            required
                        />
                    </div>
                    <div style={styles.field}>
                        <label style={styles.label}>Mot de passe</label>
                        <input
                            style={styles.input}
                            type="password"
                            placeholder="••••••"
                            value={form.motDePasse}
                            onChange={(e) => setForm({ ...form, motDePasse: e.target.value })}
                            required
                        />
                    </div>
                    <button style={styles.btn} disabled={loading}>
                        {loading ? 'Connexion...' : 'Se connecter'}
                    </button>
                </form>

                <p style={styles.footer}>
                    Pas encore de compte ?{' '}
                    <Link to="/inscription" style={styles.lien}>S'inscrire</Link>
                </p>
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
    card: {
        background: '#fff',
        padding: '40px',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '400px'
    },
    title: {
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '8px',
        color: '#1a1a1a'
    },
    subtitle: {
        color: '#666',
        marginBottom: '24px',
        fontSize: '14px'
    },
    erreur: {
        background: '#fee',
        color: '#c00',
        padding: '10px 14px',
        borderRadius: '8px',
        marginBottom: '16px',
        fontSize: '13px'
    },
    field: {
        marginBottom: '16px'
    },
    label: {
        display: 'block',
        fontSize: '13px',
        fontWeight: '500',
        marginBottom: '6px',
        color: '#333'
    },
    input: {
        width: '100%',
        padding: '10px 14px',
        borderRadius: '8px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none',
        boxSizing: 'border-box'
    },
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
    },
    footer: {
        textAlign: 'center',
        marginTop: '20px',
        fontSize: '13px',
        color: '#666'
    },
    lien: {
        color: '#1D9E75',
        fontWeight: '500',
        textDecoration: 'none'
    }
}

export default Login
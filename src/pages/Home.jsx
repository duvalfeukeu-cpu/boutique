import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Home() {
    const { isAuthenticated, user } = useAuth()
    const navigate = useNavigate()

    return (
        <div>
            {/* Hero Section */}
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}>
                    Bienvenue sur <span style={styles.green}>Duval Shop</span> 🛍️
                </h1>
                <p style={styles.heroSub}>
                    La meilleure boutique en ligne du Cameroun
                </p>
                <div style={styles.heroBtns}>
                    <button style={styles.btnPrimary} onClick={() => navigate('/produits')}>
                        Voir les produits
                    </button>
                    {!isAuthenticated && (
                        <button style={styles.btnSecondary} onClick={() => navigate('/inscription')}>
                            Créer un compte
                        </button>
                    )}
                </div>
                {isAuthenticated && (
                    <p style={styles.welcome}>👋 Bonjour {user?.nom} !</p>
                )}
            </div>

            {/* Features */}
            <div style={styles.features}>
                {[
                    { icon: '🚀', titre: 'Livraison rapide', desc: 'Livraison en 24-48h partout au Cameroun' },
                    { icon: '🔒', titre: 'Paiement sécurisé', desc: 'Vos données sont protégées' },
                    { icon: '💬', titre: 'Support 24/7', desc: 'Une question ? On est là !' },
                    { icon: '🔄', titre: 'Retours gratuits', desc: '30 jours pour changer d\'avis' },
                ].map((f, i) => (
                    <div key={i} style={styles.featureCard}>
                        <div style={styles.featureIcon}>{f.icon}</div>
                        <h3 style={styles.featureTitre}>{f.titre}</h3>
                        <p style={styles.featureDesc}>{f.desc}</p>
                    </div>
                ))}
            </div>

            {/* CTA */}
            <div style={styles.cta}>
                <h2 style={styles.ctaTitle}>Prêt à faire du shopping ?</h2>
                <button style={styles.btnPrimary} onClick={() => navigate('/produits')}>
                    Découvrir le catalogue →
                </button>
            </div>
        </div>
    )
}

const styles = {
    hero: {
        background: 'linear-gradient(135deg, #1D9E75 0%, #158f68 100%)',
        color: '#fff',
        padding: '80px 32px',
        textAlign: 'center'
    },
    heroTitle: {
        fontSize: '42px',
        fontWeight: '800',
        marginBottom: '16px'
    },
    green: { color: '#fff', textDecoration: 'underline' },
    heroSub: {
        fontSize: '18px',
        opacity: 0.9,
        marginBottom: '32px'
    },
    heroBtns: {
        display: 'flex',
        gap: '16px',
        justifyContent: 'center',
        flexWrap: 'wrap'
    },
    btnPrimary: {
        padding: '14px 28px',
        background: '#fff',
        color: '#1D9E75',
        border: 'none',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer'
    },
    btnSecondary: {
        padding: '14px 28px',
        background: 'transparent',
        color: '#fff',
        border: '2px solid #fff',
        borderRadius: '10px',
        fontSize: '15px',
        fontWeight: '700',
        cursor: 'pointer'
    },
    welcome: {
        marginTop: '24px',
        fontSize: '16px',
        opacity: 0.9
    },
    features: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '24px',
        padding: '48px 32px',
        maxWidth: '1100px',
        margin: '0 auto'
    },
    featureCard: {
        background: '#fff',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
        textAlign: 'center'
    },
    featureIcon: { fontSize: '36px', marginBottom: '12px' },
    featureTitre: { fontSize: '16px', fontWeight: '700', marginBottom: '8px', color: '#1a1a1a' },
    featureDesc: { fontSize: '13px', color: '#666', lineHeight: '1.5' },
    cta: {
        background: '#f5f5f5',
        padding: '48px 32px',
        textAlign: 'center'
    },
    ctaTitle: {
        fontSize: '24px',
        fontWeight: '700',
        marginBottom: '24px',
        color: '#1a1a1a'
    }
}

export default Home
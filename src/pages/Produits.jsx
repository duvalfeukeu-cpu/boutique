import { useState, useEffect } from 'react'
import { getProduits } from '../services/api'

function Produits() {
    const [produits, setProduits] = useState([])
    const [loading, setLoading] = useState(true)
    const [recherche, setRecherche] = useState('')
    const [page, setPage] = useState(1)
    const [total, setTotal] = useState(0)
    const limit = 6

    const chargerProduits = async () => {
        setLoading(true)
        try {
            const res = await getProduits({ nom: recherche, page, limit })
            setProduits(res.data.produits)
            setTotal(res.data.pages)
        } catch (err) {
            console.log(err)
        }
        setLoading(false)
    }

    useEffect(() => {
        chargerProduits()
    }, [page, recherche])

    return (
        <div style={styles.container}>
            <h1 style={styles.titre}>🛍️ Catalogue Produits</h1>

            <input
                style={styles.search}
                placeholder="🔍 Rechercher un produit..."
                value={recherche}
                onChange={(e) => { setRecherche(e.target.value); setPage(1) }}
            />

            {loading ? (
                <div style={styles.loader}>Chargement...</div>
            ) : produits.length === 0 ? (
                <div style={styles.vide}>Aucun produit trouvé</div>
            ) : (
                <div style={styles.grid}>
                    {produits.map(p => (
                        <div key={p._id} style={styles.card}>
                            <div style={styles.img}>
                                {p.image ? <img src={p.image} alt={p.nom} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                    : <span style={{ fontSize: '40px' }}>📦</span>}
                            </div>
                            <div style={styles.info}>
                                <h3 style={styles.nom}>{p.nom}</h3>
                                <span style={styles.cat}>{p.categorie}</span>
                                <div style={styles.footer}>
                                    <span style={styles.prix}>{p.prix}€</span>
                                    <span style={styles.stock}>Stock: {p.stock}</span>
                                </div>
                                <button style={styles.btn}>Ajouter au panier</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <div style={styles.pagination}>
                <button style={styles.pagBtn} onClick={() => setPage(p => p - 1)} disabled={page === 1}>← Précédent</button>
                <span style={styles.pagInfo}>Page {page} / {total}</span>
                <button style={styles.pagBtn} onClick={() => setPage(p => p + 1)} disabled={page === total}>Suivant →</button>
            </div>
        </div>
    )
}

const styles = {
    container: { maxWidth: '1100px', margin: '0 auto', padding: '32px 16px' },
    titre: { fontSize: '28px', fontWeight: '700', marginBottom: '24px', color: '#1a1a1a' },
    search: { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid #ddd', fontSize: '14px', marginBottom: '24px', boxSizing: 'border-box' },
    loader: { textAlign: 'center', padding: '40px', color: '#666' },
    vide: { textAlign: 'center', padding: '40px', color: '#999' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' },
    card: { background: '#fff', borderRadius: '12px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', overflow: 'hidden', transition: 'transform 0.2s', cursor: 'pointer' },
    img: { height: '160px', background: '#f5f5f5', display: 'flex', alignItems: 'center', justifyContent: 'center' },
    info: { padding: '16px' },
    nom: { fontSize: '15px', fontWeight: '600', marginBottom: '6px', color: '#1a1a1a' },
    cat: { fontSize: '11px', background: '#e6f7f1', color: '#1D9E75', padding: '2px 8px', borderRadius: '20px' },
    footer: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '12px 0' },
    prix: { fontSize: '18px', fontWeight: '700', color: '#1D9E75' },
    stock: { fontSize: '12px', color: '#999' },
    btn: { width: '100%', padding: '10px', background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: '600' },
    pagination: { display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '16px', marginTop: '32px' },
    pagBtn: { padding: '8px 16px', border: '1px solid #ddd', borderRadius: '8px', cursor: 'pointer', background: '#fff' },
    pagInfo: { fontSize: '14px', color: '#666' }
}

export default Produits
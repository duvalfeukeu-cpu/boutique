import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { createProduit, deleteProduit, getProduits } from '../services/api'
import { useEffect } from 'react'

function Admin() {
    const { isAuthenticated, isAdmin } = useAuth()
    const navigate = useNavigate()
    const [produits, setProduits] = useState([])
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState('')
    const [form, setForm] = useState({
        nom: '', prix: '', categorie: 'Chaussures', stock: '', description: ''
    })
    const [image, setImage] = useState(null)

    useEffect(() => {
        if (!isAuthenticated || !isAdmin) {
            navigate('/')
            return
        }
        chargerProduits()
    }, [])

    const chargerProduits = async () => {
        const res = await getProduits()
        setProduits(res.data.produits)
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const formData = new FormData()
            formData.append('nom', form.nom)
            formData.append('prix', form.prix)
            formData.append('categorie', form.categorie)
            formData.append('stock', form.stock)
            formData.append('description', form.description)
            if (image) formData.append('image', image)

            await createProduit(formData)
            setMessage('✅ Produit ajouté avec succès !')
            setForm({ nom: '', prix: '', categorie: 'Chaussures', stock: '', description: '' })
            setImage(null)
            chargerProduits()
        } catch (err) {
            setMessage('❌ ' + (err.response?.data?.message || 'Erreur'))
        }
        setLoading(false)
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Supprimer ce produit ?')) return
        await deleteProduit(id)
        chargerProduits()
    }

    return (
        <div style={styles.container}>
            <h1 style={styles.titre}>⚙️ Dashboard Admin</h1>

            <div style={styles.grid}>
                <div style={styles.card}>
                    <h2 style={styles.cardTitre}>Ajouter un produit</h2>
                    {message && <div style={styles.msg}>{message}</div>}
                    <form onSubmit={handleSubmit}>
                        <input style={styles.input} placeholder="Nom" value={form.nom}
                            onChange={e => setForm({ ...form, nom: e.target.value })} required />
                        <input style={styles.input} placeholder="Prix (€)" type="number" value={form.prix}
                            onChange={e => setForm({ ...form, prix: e.target.value })} required />
                        <select style={styles.input} value={form.categorie}
                            onChange={e => setForm({ ...form, categorie: e.target.value })}>
                            <option>Chaussures</option>
                            <option>Telephones</option>
                            <option>Vetements</option>
                            <option>Autres</option>
                        </select>
                        <input style={styles.input} placeholder="Stock" type="number" value={form.stock}
                            onChange={e => setForm({ ...form, stock: e.target.value })} />
                        <input style={styles.input} placeholder="Description" value={form.description}
                            onChange={e => setForm({ ...form, description: e.target.value })} />
                        <div style={styles.uploadZone}>
                            <input type="file" accept="image/*"
                                onChange={e => setImage(e.target.files[0])} />
                            {image && <span style={styles.fileName}>📸 {image.name}</span>}
                        </div>
                        <button style={styles.btn} disabled={loading}>
                            {loading ? 'Ajout en cours...' : '+ Ajouter le produit'}
                        </button>
                    </form>
                </div>

                <div style={styles.card}>
                    <h2 style={styles.cardTitre}>Produits ({produits.length})</h2>
                    {produits.map(p => (
                        <div key={p._id} style={styles.produitRow}>
                            <div style={styles.produitImg}>
                                {p.image ? <img src={p.image} alt={p.nom} style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '6px' }} />
                                    : <span>📦</span>}
                            </div>
                            <div style={styles.produitInfo}>
                                <div style={styles.produitNom}>{p.nom}</div>
                                <div style={styles.produitPrix}>{p.prix}€</div>
                            </div>
                            <button style={styles.btnDel} onClick={() => handleDelete(p._id)}>🗑️</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

const styles = {
    container: { maxWidth: '1100px', margin: '0 auto', padding: '32px 16px' },
    titre: { fontSize: '28px', fontWeight: '700', marginBottom: '24px', color: '#1a1a1a' },
    grid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' },
    card: { background: '#fff', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)' },
    cardTitre: { fontSize: '18px', fontWeight: '700', marginBottom: '16px', color: '#1a1a1a' },
    msg: { padding: '10px 14px', borderRadius: '8px', marginBottom: '16px', fontSize: '13px', background: '#e6f7f1', color: '#1D9E75' },
    input: { width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid #ddd', fontSize: '14px', marginBottom: '10px', boxSizing: 'border-box' },
    uploadZone: { border: '2px dashed #ddd', borderRadius: '8px', padding: '16px', textAlign: 'center', marginBottom: '10px' },
    fileName: { fontSize: '12px', color: '#1D9E75', display: 'block', marginTop: '6px' },
    btn: { width: '100%', padding: '12px', background: '#1D9E75', color: '#fff', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: '600', cursor: 'pointer' },
    produitRow: { display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid #f0f0f0' },
    produitImg: { width: '48px', height: '48px', background: '#f5f5f5', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 },
    produitInfo: { flex: 1 },
    produitNom: { fontSize: '14px', fontWeight: '500', color: '#1a1a1a' },
    produitPrix: { fontSize: '13px', color: '#1D9E75' },
    btnDel: { background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px' }
}

export default Admin
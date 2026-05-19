import { useState, useEffect, useRef } from 'react'
import { io } from 'socket.io-client'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const socket = io('http://localhost:3000')

function Chat() {
    const [messages, setMessages] = useState([])
    const [message, setMessage] = useState('')
    const { user, isAuthenticated } = useAuth()
    const navigate = useNavigate()
    const messagesEndRef = useRef(null)

    useEffect(() => {
        if (!isAuthenticated) {
            navigate('/login')
            return
        }

        socket.on('message', (data) => {
            setMessages(prev => [...prev, data])
        })

        return () => {
            socket.off('message')
        }
    }, [])

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }, [messages])

    const envoyerMessage = (e) => {
        e.preventDefault()
        if (!message.trim()) return

        const data = {
            texte: message,
            auteur: user?.nom || 'Anonyme',
            heure: new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })
        }

        socket.emit('message', data)
        setMessage('')
    }

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <div style={styles.header}>
                    <h2 style={styles.titre}>💬 Chat Duval Shop</h2>
                    <span style={styles.online}>🟢 En ligne</span>
                </div>

                <div style={styles.messages}>
                    {messages.length === 0 && (
                        <div style={styles.vide}>Aucun message — sois le premier à écrire !</div>
                    )}
                    {messages.map((msg, i) => (
                        <div key={i} style={{
                            ...styles.message,
                            ...(msg.auteur === user?.nom ? styles.moi : styles.autre)
                        }}>
                            <div style={styles.auteur}>{msg.auteur}</div>
                            <div style={styles.texte}>{msg.texte}</div>
                            <div style={styles.heure}>{msg.heure}</div>
                        </div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                <form onSubmit={envoyerMessage} style={styles.form}>
                    <input
                        style={styles.input}
                        placeholder="Écris un message..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                    />
                    <button style={styles.btn} type="submit">Envoyer →</button>
                </form>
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
        background: '#f5f5f5',
        padding: '20px'
    },
    card: {
        background: '#fff',
        borderRadius: '16px',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
        width: '100%',
        maxWidth: '600px',
        display: 'flex',
        flexDirection: 'column',
        height: '80vh'
    },
    header: {
        padding: '16px 20px',
        borderBottom: '1px solid #f0f0f0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    titre: { fontSize: '18px', fontWeight: '700', color: '#1a1a1a' },
    online: { fontSize: '12px', color: '#1D9E75' },
    messages: {
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px'
    },
    vide: { textAlign: 'center', color: '#999', fontSize: '13px', marginTop: '40px' },
    message: {
        maxWidth: '70%',
        padding: '10px 14px',
        borderRadius: '12px',
    },
    moi: {
        alignSelf: 'flex-end',
        background: '#1D9E75',
        color: '#fff',
        borderBottomRightRadius: '4px'
    },
    autre: {
        alignSelf: 'flex-start',
        background: '#f0f0f0',
        color: '#1a1a1a',
        borderBottomLeftRadius: '4px'
    },
    auteur: { fontSize: '11px', fontWeight: '600', marginBottom: '4px', opacity: 0.8 },
    texte: { fontSize: '14px', lineHeight: '1.4' },
    heure: { fontSize: '10px', opacity: 0.6, marginTop: '4px', textAlign: 'right' },
    form: {
        padding: '16px 20px',
        borderTop: '1px solid #f0f0f0',
        display: 'flex',
        gap: '10px'
    },
    input: {
        flex: 1,
        padding: '10px 14px',
        borderRadius: '24px',
        border: '1px solid #ddd',
        fontSize: '14px',
        outline: 'none'
    },
    btn: {
        padding: '10px 20px',
        background: '#1D9E75',
        color: '#fff',
        border: 'none',
        borderRadius: '24px',
        cursor: 'pointer',
        fontWeight: '600',
        fontSize: '14px'
    }
}

export default Chat
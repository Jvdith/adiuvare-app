import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { articulosAyuda } from '../data/ayudaData';

export default function Help() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState('');
  const [seleccionado, setSeleccionado] = useState(articulosAyuda[0]);

  
  const filtrados = articulosAyuda.filter(a => 
    a.titulo.toLowerCase().includes(busqueda.toLowerCase()) || 
    a.contenido.toLowerCase().includes(busqueda.toLowerCase())
  );

 
  const categorias = [...new Set(articulosAyuda.map(a => a.categoria))];

  return (
    <div className="page-content">
      <button className="header-back" onClick={() => navigate(-1)}>←</button>
      <h2 style={{ textAlign: 'center', fontSize: '20px', marginBottom: '20px' }}>Centro de Ayuda</h2>

      
      <img 
        src="src/assets/help.jpg"
        alt="Ayuda Adiuvare" 
        style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '12px', marginBottom: '20px' }}
      />

     
      <input 
        type="text" 
        placeholder="Buscar en la ayuda..." 
        value={busqueda}
        onChange={(e) => setBusqueda(e.target.value)}
        style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-color)', marginBottom: '20px' }}
      />

      <div style={{ display: 'flex', gap: '15px', height: '400px' }}>
        
        <div style={{ width: '35%', borderRight: '1px solid var(--border-color)', overflowY: 'auto' }}>
          {categorias.map(cat => (
            <div key={cat} style={{ marginBottom: '15px' }}>
              <h4 style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '5px' }}>{cat}</h4>
              {filtrados.filter(a => a.categoria === cat).map(art => (
                <p 
                  key={art.id} 
                  onClick={() => setSeleccionado(art)}
                  style={{ fontSize: '13px', cursor: 'pointer', color: seleccionado.id === art.id ? 'var(--primary)' : 'var(--text-color)', marginBottom: '5px', fontWeight: seleccionado.id === art.id ? 'bold' : 'normal' }}
                >
                  {art.titulo}
                </p>
              ))}
            </div>
          ))}
        </div>

       
        <div style={{ width: '65%', paddingLeft: '15px' }}>
          {seleccionado ? (
            <>
              <h3 style={{ fontSize: '16px', marginBottom: '10px' }}>{seleccionado.titulo}</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.5' }}>{seleccionado.contenido}</p>
            </>
          ) : (
            <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>No se encontraron resultados para tu búsqueda.</p>
          )}
        </div>
      </div>

      
      <div style={{ marginTop: '30px', textAlign: 'center' }}>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>¿No encuentras lo que buscas?</p>
        <p style={{ fontSize: '14px', color: 'var(--primary)', fontWeight: 'bold' }}>soporte@adiuvare.com</p>
      </div>
    </div>
  );
}
import React from 'react';
import { materials } from '../data/mockData';
import { FileText } from 'lucide-react';

const Materials = () => {
    return (
        <div className="content-section fade-in">
            <h1>Materiales de Estudio</h1>
            <div className="materials-grid">
                {materials.map((material) => (
                    <div key={material.id} className="material-card glass">
                        <FileText size={40} className="icon-primary" />
                        <h3>{material.title}</h3>
                        <p>{material.description}</p>
                        <a href={material.url} className="btn-secondary">Ir a drive </a>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Materials;

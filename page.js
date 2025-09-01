import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HomePage() {
  const whatsappLink = 'https://wa.me/18494535292?text=Hola,%20estoy%20interesado%20en%20los%20servicios%20de%20Papeler%C3%ADa%20y%20Multiservicios%20Daribel';
  return (
    <div style={{textAlign:'center', padding:'50px', fontFamily:'Arial'}}>
      <h1 style={{fontSize:'3em', color:'#1D4ED8'}}>Papelería y Multiservicios Daribel</h1>
      <p style={{marginTop:'20px', fontSize:'1.2em'}}>Tu solución rápida y confiable en servicios legales, gráficos y académicos</p>
      <Button as="a" href={whatsappLink} target="_blank" style={{marginTop:'30px', padding:'10px 20px', backgroundColor:'#1D4ED8', color:'white', borderRadius:'10px', fontSize:'1em'}}>
        Contáctanos por WhatsApp <ArrowRight />
      </Button>
    </div>
  );
}

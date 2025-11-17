'use client';

import { useEffect, useRef, useState } from 'react';

export default function Home() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [imageUrl, setImageUrl] = useState<string>('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 800;
    canvas.height = 800;

    // Clear canvas
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // Draw ring band
    ctx.save();
    ctx.translate(centerX, centerY);

    // Ring band (gold/silver metal)
    const gradient = ctx.createLinearGradient(-100, -50, 100, 50);
    gradient.addColorStop(0, '#FFD700');
    gradient.addColorStop(0.5, '#FFF4A3');
    gradient.addColorStop(1, '#B8860B');

    // Draw ring band with perspective
    ctx.beginPath();
    ctx.ellipse(0, 100, 150, 40, 0, 0, Math.PI * 2);
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = '#8B7355';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner shadow of band
    ctx.beginPath();
    ctx.ellipse(0, 100, 120, 30, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#8B7355';
    ctx.fill();

    // Draw setting/mount for stones
    ctx.beginPath();
    ctx.arc(0, 0, 110, 0, Math.PI * 2);
    ctx.fillStyle = '#C0C0C0';
    ctx.fill();
    ctx.strokeStyle = '#A9A9A9';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Function to draw a faceted gemstone
    const drawGemstone = (x: number, y: number, radius: number, color: string, darkColor: string) => {
      ctx.save();
      ctx.translate(x, y);

      // Main stone body
      const stoneGradient = ctx.createRadialGradient(
        -radius * 0.3, -radius * 0.3, 0,
        0, 0, radius
      );
      stoneGradient.addColorStop(0, color);
      stoneGradient.addColorStop(0.6, darkColor);
      stoneGradient.addColorStop(1, '#000000');

      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fillStyle = stoneGradient;
      ctx.fill();

      // Facets for sparkle effect
      const facets = 8;
      for (let i = 0; i < facets; i++) {
        const angle = (i / facets) * Math.PI * 2;
        const nextAngle = ((i + 1) / facets) * Math.PI * 2;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(
          Math.cos(angle) * radius,
          Math.sin(angle) * radius
        );
        ctx.lineTo(
          Math.cos(nextAngle) * radius,
          Math.sin(nextAngle) * radius
        );
        ctx.closePath();

        const facetGradient = ctx.createLinearGradient(
          0, 0,
          Math.cos(angle + 0.5) * radius,
          Math.sin(angle + 0.5) * radius
        );
        facetGradient.addColorStop(0, i % 2 === 0 ? color : 'rgba(255, 255, 255, 0.3)');
        facetGradient.addColorStop(1, darkColor);
        ctx.fillStyle = facetGradient;
        ctx.fill();
      }

      // Highlight/sparkle
      ctx.beginPath();
      ctx.arc(-radius * 0.3, -radius * 0.3, radius * 0.3, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.fill();

      // Darker outline
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.restore();
    };

    // Draw central sapphire (saphir vicié boue - muddy sapphire)
    // Muddy sapphire has a more brownish-gray-blue tone
    drawGemstone(0, 0, 50, '#5C6F7A', '#3A4A54');

    // Draw surrounding rubies (rubis sang de pigeon - pigeon blood rubies)
    // Pigeon blood rubies are deep red with slight purple tint
    const rubyCount = 8;
    const rubyRadius = 28;
    const orbitRadius = 85;

    for (let i = 0; i < rubyCount; i++) {
      const angle = (i / rubyCount) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * orbitRadius;
      const y = Math.sin(angle) * orbitRadius;

      drawGemstone(x, y, rubyRadius, '#B91C1C', '#7F1D1D');
    }

    // Add prongs/claws holding the stones
    for (let i = 0; i < rubyCount; i++) {
      const angle = (i / rubyCount) * Math.PI * 2 - Math.PI / 2;
      const x = Math.cos(angle) * orbitRadius;
      const y = Math.sin(angle) * orbitRadius;

      // Draw prongs
      for (let p = 0; p < 4; p++) {
        const prongAngle = angle + (p / 4) * Math.PI * 2;
        const prongX = x + Math.cos(prongAngle) * rubyRadius * 0.9;
        const prongY = y + Math.sin(prongAngle) * rubyRadius * 0.9;

        ctx.beginPath();
        ctx.arc(prongX, prongY, 3, 0, Math.PI * 2);
        ctx.fillStyle = '#E5E5E5';
        ctx.fill();
        ctx.strokeStyle = '#999999';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Central sapphire prongs
    for (let p = 0; p < 6; p++) {
      const prongAngle = (p / 6) * Math.PI * 2;
      const prongX = Math.cos(prongAngle) * 48;
      const prongY = Math.sin(prongAngle) * 48;

      ctx.beginPath();
      ctx.arc(prongX, prongY, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#E5E5E5';
      ctx.fill();
      ctx.strokeStyle = '#999999';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    ctx.restore();

    // Convert canvas to image URL
    setImageUrl(canvas.toDataURL('image/png'));
  }, []);

  const downloadImage = () => {
    const link = document.createElement('a');
    link.download = 'bague-entourage-saphir-rubis.png';
    link.href = imageUrl;
    link.click();
  };

  return (
    <main style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'system-ui, -apple-system, sans-serif'
    }}>
      <h1 style={{
        color: '#FFD700',
        fontSize: '2.5rem',
        marginBottom: '1rem',
        textAlign: 'center',
        textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
      }}>
        Bague Entourage
      </h1>
      <p style={{
        color: '#E5E5E5',
        fontSize: '1.2rem',
        marginBottom: '2rem',
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        Saphir vicié boue au centre entouré de rubis sang de pigeon
      </p>

      <div style={{
        background: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        marginBottom: '2rem'
      }}>
        <canvas
          ref={canvasRef}
          style={{
            display: 'block',
            maxWidth: '100%',
            height: 'auto'
          }}
        />
      </div>

      <button
        onClick={downloadImage}
        style={{
          background: 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)',
          color: '#1a1a1a',
          border: 'none',
          padding: '15px 30px',
          fontSize: '1.1rem',
          fontWeight: 'bold',
          borderRadius: '8px',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(255, 215, 0, 0.3)',
          transition: 'transform 0.2s',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        Télécharger l'image
      </button>

      <div style={{
        marginTop: '2rem',
        color: '#A0A0A0',
        fontSize: '0.9rem',
        textAlign: 'center',
        maxWidth: '600px'
      }}>
        <p><strong>Saphir vicié boue :</strong> Saphir avec des tons gris-brun-bleu caractéristiques</p>
        <p><strong>Rubis sang de pigeon :</strong> Rubis rouge profond avec une légère teinte pourpre</p>
      </div>
    </main>
  );
}

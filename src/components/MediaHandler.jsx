import React from 'react';

const MediaHandler = ({ url, titulo, className = "", autoPlay = false }) => {
  if (!url) return null;

  // Identifica o tipo de mídia
  const isDirectVideo = url.match(/\.(mp4|webm|ogg)$/i);
  const isYouTube = url.includes("youtube.com") || url.includes("youtu.be");

  const getYouTubeId = (url) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  if (isDirectVideo) {
    return (
      <video 
        src={url} 
        className={`${className} object-cover`} 
        muted={autoPlay} 
        autoPlay={autoPlay} 
        loop={autoPlay}
        controls={!autoPlay}
        playsInline 
      />
    );
  }

  if (isYouTube) {
    const id = getYouTubeId(url);
    return (
      <div className={`relative aspect-video w-full h-full ${className}`}>
        <iframe 
          src={`https://www.youtube.com/embed/${id}?autoplay=${autoPlay ? 1 : 0}&mute=${autoPlay ? 1 : 0}&controls=${autoPlay ? 0 : 1}`} 
          title={titulo}
          className="absolute top-0 left-0 w-full h-full border-0"
          allowFullScreen
        />
      </div>
    );
  }

  // Fallback para imagem
  return (
    <img 
      src={url} 
      alt={titulo} 
      className={`${className} object-cover`}
      onError={(e) => { e.target.src = 'https://placehold.co/600x400?text=Erro+na+Midia'; }}
    />
  );
};

export default MediaHandler;
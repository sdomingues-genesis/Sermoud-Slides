import React from 'react';

const BoxTopImage = ({
  imageUrl = 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=200&h=200&fit=crop',
  imageSize = 96,
  imageBgColor = 'bg-blue-500',
  boxBgColor = 'bg-blue-500',
  title = 'Título',
  description = 'Descrição',
  titleColor = 'text-white',
  descriptionColor = 'text-white',
  className = '',
  link = null,
  onClick = null,
  mobileImageSize = null,
}) => {
  const isClickable = !!(link || onClick);

  const handleClick = () => {
    if (onClick) onClick();
    else if (link) window.open(link, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`relative flex flex-col items-center ${className} ${isClickable ? 'cursor-pointer group' : ''}`}
      onClick={isClickable ? handleClick : undefined}
      onKeyDown={isClickable ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handleClick(); } } : undefined}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
    >
      {/* Círculo com imagem - metade acima, metade abaixo do BigBox */}
      <div
        className={`${imageBgColor} rounded-full flex items-center justify-center relative z-10 w-[70px] h-[70px] md:w-[var(--img-size)] md:h-[var(--img-size)]`}
        style={{
          '--img-size': `${imageSize}px`,
          marginBottom: 'calc(var(--img-size, 96px) * -0.5)',
        }}
      >
        {/* Imagem com padding da borda */}
        <div
          className="rounded-full overflow-hidden w-[70%] h-[70%]"
        >
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* BigBox com cor 100% (sem transparência) */}
      <div
        className={`${boxBgColor} rounded-3xl border border-blue-500 w-full transition-all duration-200 ${isClickable ? 'group-hover:border-blue-500 group-hover:ring-2 group-hover:ring-blue-500/50 group-hover:scale-[1.02]' : ''}`}
      >
        {/* Spacer relative to image size. Mobile = 70px/2 + 24 = 59px. Desktop = var/2 + 24 */}
        <div style={{ paddingTop: 'calc(var(--img-size, 96px) * 0.5 + 24px)' }} className="hidden md:block"></div>
        <div className="pt-[59px] md:hidden"></div>

        <div className="px-4 pb-6 md:px-8 md:pb-8">
          {/* Título sem bg próprio */}
          <h2 className={`${titleColor} font-bold text-lg md:text-3xl text-center mb-2 md:mb-4`}>
            {title}
          </h2>

          {/* Descrição sem bg próprio */}
          <p className={`${descriptionColor} text-sm md:text-lg text-center leading-relaxed`}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

export default BoxTopImage;

/**
 * BoxProfile – imagem circular à esquerda dentro do box; título e descrição
 * em negrito e itálico, alinhados à esquerda.
 * compact: reduz tamanho para uso em organogramas.
 */
const BoxProfile = ({
    imageUrl = 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&h=200&fit=crop',
    imageSize = 96,
    imageBgColor, // não utilizado (bg da foto removido); mantido por compatibilidade
    boxBgColor = 'bg-blue-500',
    title = 'Título',
    description = 'Descrição',
    titleColor = 'text-white',
    descriptionColor = 'text-white',
    className = '',
    compact = false,
}) => {
    const sz = compact ? 38 : imageSize;
    const padY = compact ? 8 : 16;
    const padX = compact ? 12 : 24;
    const rounded = compact ? 'rounded-xl' : 'rounded-3xl';
    const gap = compact ? 10 : 16;

    return (
        <div
            className={`${boxBgColor} ${rounded} border border-blue-500 w-full ${compact ? 'min-w-[220px]' : 'min-w-0'} flex flex-row items-center ${className}`}
            style={{
                paddingTop: `${padY}px`,
                paddingBottom: `${padY}px`,
                paddingLeft: `${padX}px`,
                paddingRight: `${padX}px`,
                gap: `${gap}px`,
            }}
        >
            <div
                className="rounded-full overflow-hidden flex-shrink-0"
                style={{
                    width: `${sz}px`,
                    height: `${sz}px`,
                }}
            >
                <img
                    src={imageUrl}
                    alt={title}
                    className="w-full h-full object-cover"
                />
            </div>

            <div className="flex flex-col justify-center flex-1 min-w-[200px]">
                <h2 className={`${titleColor} font-bold italic text-left truncate ${compact ? 'text-xs mb-0.5' : 'text-xl mb-1'}`}>
                    {title}
                </h2>
                <p className={`${descriptionColor} font italic text-left leading-tight truncate ${compact ? 'text-[10px]' : 'text-base'}`}>
                    {description}
                </p>
            </div>
        </div>
    );
};

export default BoxProfile;

const BoxTopIcon = ({
    icon: IconComponent = null,
    iconSize = 32,
    iconColor = 'text-white',
    iconBgColor = 'bg-blue-500',
    boxBgColor = 'bg-blue-500',
    title = 'Título',
    description = 'Descrição',
    titleColor = 'text-white',
    descriptionColor = 'text-white',
    className = '',
    titleClassName = '',
    circleSize = 64
}) => {
    return (
        <div className={`relative flex flex-col items-center ${className}`}>
            {/* Círculo com ícone - metade acima, metade abaixo do BigBox */}
            <div
                className={`${iconBgColor} rounded-full flex items-center justify-center relative z-10`}
                style={{
                    width: `${circleSize}px`,
                    height: `${circleSize}px`,
                    marginBottom: `-${circleSize / 2}px`, // Metade do círculo sobrepõe o BigBox
                }}
            >
                {/* Ícone centralizado */}
                {IconComponent && (
                    <IconComponent
                        size={iconSize}
                        className={iconColor}
                    />
                )}
            </div>

            {/* BigBox com cor 100% (sem transparência) */}
            <div
                className={`${boxBgColor} rounded-3xl border border-blue-500 w-full`}
                style={{
                    paddingTop: `${circleSize / 2 + 24}px`, // Padding top para acomodar o círculo
                    paddingBottom: '32px',
                    paddingLeft: '32px',
                    paddingRight: '32px',
                }}
            >
                {/* Título sem bg próprio */}
                <h2 className={`${titleColor} font-bold text-3xl text-center mb-4 ${titleClassName}`}>
                    {title}
                </h2>

                {/* Descrição sem bg próprio */}
                {typeof description === 'string' ? (
                    <p className={`${descriptionColor} text-lg text-center leading-relaxed`}>
                        {description}
                    </p>
                ) : (
                    <div className={`${descriptionColor} text-lg text-center leading-relaxed`}>
                        {description}
                    </div>
                )}
            </div>
        </div>
    );
};

export default BoxTopIcon;

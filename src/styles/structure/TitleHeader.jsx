const TitleHeader = ({
  title = 'Título',
  hasBg = false,
  boxBgColor = 'bg-gradient-to-r from-gray-900/80 to-gray-800/80',
  titleColor = 'text-white',
  className = ''
}) => {
  const titleSize = hasBg ? 'text-[40px]' : 'text-[50px]';

  return (
    <div
      className={`w-full flex justify-center mb-4 md:mb-8 ${className}`}
      style={{ fontFamily: 'Montserrat, sans-serif', lineHeight: '1.2' }}
    >
      {hasBg ? (
        <div className={`${boxBgColor} rounded-full flex items-center justify-center px-4 md:px-8 py-1 md:py-2`}>
          <h1 className={`${titleColor} text-xl md:text-3xl lg:${titleSize} font-bold whitespace-normal md:whitespace-nowrap text-center leading-tight`}>
            {title}
          </h1>
        </div>
      ) : (
        <h1 className={`${titleColor} text-2xl md:text-4xl lg:${titleSize} font-bold text-center leading-tight px-2`}>
          {title}
        </h1>
      )}
    </div>
  );
};

export default TitleHeader;

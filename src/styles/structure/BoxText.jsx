const BoxText = ({ 
  title = 'Título',
  boxBgColor = 'bg-gradient-to-r from-gray-900/80 to-gray-800/80',
  titleColor = 'text-white',
  className = '',
  titleClassName = ''
}) => {
  return (
    <div className={`${boxBgColor} rounded-full flex items-center justify-center px-4 md:px-8 py-2 ${className}`}>
      {/* Título centralizado no box de fundo */}
      <h3 className={`${titleColor} text-lg whitespace-normal md:whitespace-nowrap text-center ${titleClassName}`}>
        {title}
      </h3>
    </div>
  );
};

export default BoxText;

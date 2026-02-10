import BoxIcon from './BoxIcon';
import { Bug } from 'lucide-react';

const BoxIconTitle = ({ 
  icon: Icon = Bug,
  title = 'Título',
  iconSize = 50,
  iconSizeMobile,
  iconBgColor = 'bg-teal-600',
  iconColor = 'text-teal-500',
  boxBgColor = 'bg-gradient-to-r from-gray-900/80 to-gray-800/80',
  titleColor = 'text-white',
  className = ''
}) => {
  const finalIconSize = iconSizeMobile !== undefined ? iconSizeMobile : iconSize;
  return (
    <div className={`${boxBgColor} rounded-full flex items-center gap-2 md:gap-4 pl-1 md:pl-2 pr-4 md:pr-10 py-1 md:py-2 ${className}`}>
      {/* BoxIcon circular dentro do box de fundo */}
      <div className="flex-shrink-0">
        <BoxIcon
          icon={Icon}
          size={finalIconSize}
          bgColor={iconBgColor}
          iconColor={iconColor}
          rounded="full"
        />
      </div>
      
      {/* Título centralizado no box de fundo */}
      <h3 className={`${titleColor} font-bold text-xs md:text-lg flex-1 text-center`}>
        {title}
      </h3>
    </div>
  );
};

export default BoxIconTitle;

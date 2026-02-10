const BigBox = ({ children, className = '', style = {} }) => {
  return (
    <div
      className={`bg-black/20 border border-teal-500 rounded-[20px] ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default BigBox;

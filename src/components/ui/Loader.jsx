function Loader({ size = 'medium', text = 'Loading...' }) {
  const sizeClasses = {
    small: 'loader-sm',
    medium: 'loader-md',
    large: 'loader-lg',
  };

  return (
    <div className="loader-container">
      <div className={`loader ${sizeClasses[size]}`}>
        <div className="spinner"></div>
      </div>
      {text && <p className="loader-text">{text}</p>}
    </div>
  );
}

export default Loader;

function AuthInput({
  type,
  placeholder,
  icon,
  register
  }) {
  
  
  return (
  
  <div className="input-box">
  
  
  <span>
  
  {icon}
  
  </span>
  
  
  <input
  
  type={type}
  
  placeholder={placeholder}
  
  {...register}
  
  />
  
  
  </div>
  
  );
  
  
  }
  
  
  export default AuthInput;
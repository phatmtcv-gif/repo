import Input from './Input';
import InputPassword from './InputPassword';

// Create compound component
const InputComponent = Input as typeof Input & {
  Password: typeof InputPassword;
};

InputComponent.Password = InputPassword;

export default InputComponent;

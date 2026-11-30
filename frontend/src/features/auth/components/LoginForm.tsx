
import { useState } from "react";
import { Button, Input, Field } from "@fluentui/react-components";
import { loginRequest } from "../services/authService";

interface setTasksProps {
  setTasks: (users: any) => void
}

function LoginForm(props: setTasksProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string[]>(['']);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleLogin = () => {
    setLoading(!loading);

    const params = {
      "login": {
        "email": email,
        "password": password
      }
    }
    const data = loginRequest(params, setError);
    if (data) {
      props.setTasks(data);
      alert('Logged in successfully');
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <Input type="text" required
        name="email"
        value={email}
        placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />
      <Input type="password" required
        name="password"
        value={password}
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />
      <Button type="submit" appearance="primary">Login</Button>
      <Field validationState="error">
        {error}
      </Field>
    </form>
  );
}

export default LoginForm;
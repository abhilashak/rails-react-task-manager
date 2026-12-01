
import { useState } from "react";
import { Button, Input, Field } from "@fluentui/react-components";
import { loginRequest } from "../services/authService";

function LoginForm() {
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string[]>(['']);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleLogin = async (event: React.SubmitEvent) => {
    event.preventDefault();

    setLoading(true);
    setError([]);

    const params = {
      login: {
        email: email,
        password: password
      }
    }

    try {
      await loginRequest(params);
      alert('Logged in successfully');
      // props.setTasks(data);
    } catch (error) {
      setError([error instanceof Error ? error.message : "Something went wrong"])
    } finally {
      setLoading(false);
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
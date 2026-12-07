
import { useState } from "react";
import { Button, Input, Field } from "@fluentui/react-components";
import { loginRequest } from "../services/authService";

interface LoginFormProps {
  onLoginSuccess: (accessToken: string) => void,
  setError: (error: string | null) => void
}

function LoginForm(props: LoginFormProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');

  const handleLogin = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    setLoading(true);
    props.setError(null);

    const params = {
      login: {
        email: email,
        password: password
      }
    }

    try {
      const response = await loginRequest(params);
      props.onLoginSuccess(response.data.access_token);
    } catch (error) {
      props.setError(error instanceof Error ? error.message : "Failed to login")
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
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

        {loading && (
          <Field validationState="success">
            loading ...
          </Field>
        )}
      </form>
    </div>
  );
}

export default LoginForm;
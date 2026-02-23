import { useState } from "react";
import { useDispatch } from "react-redux";
import { cookies } from "../utils/cookies";
import { authService } from "../service/auth-service";
import { setUser } from "../store/auth-slice";

const Login = () => {
  const dispatch = useDispatch();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: any) => {
    e.preventDefault();
    try {
      const data = await authService.login(email, password);

      // save access token (NOT HttpOnly)
      cookies.set("access_token", data.accessToken, 1);

      // save user in redux
      dispatch(setUser(data.user));

      window.location.href = "/dashboard";
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>Login</h2>

      <form onSubmit={handleLogin}>
        <input
          name="email"
          placeholder="email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          name="password"
          placeholder="password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;

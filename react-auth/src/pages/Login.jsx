import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../utils/storage";
import "../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
    const users = getUsers();
    const user = users.find(
      u => u.email === data.email && u.password === data.password
    );

    if (user) {
      alert("Welcome " + user.fname);
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="auth-box">
      <h2>Login</h2>

      <input {...register("email")} placeholder="Email" />
      <input type="password" {...register("password")} placeholder="Password" />

      <button onClick={handleSubmit(onSubmit)}>Login</button>

      <div className="link">
        New user? <span onClick={() => navigate("/")}>Register now</span>
      </div>
    </div>
  );
}

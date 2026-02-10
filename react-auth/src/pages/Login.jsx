import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { getUsers } from "../utils/storage";
import "../styles/auth.css";

export default function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit } = useForm();

  const onSubmit = (data) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const matchedUser = users.find(
    (u) => u.email === data.email && u.password === data.password
  );

  if (!matchedUser) {
    alert("Invalid email or password");
    return;
  }

  localStorage.setItem("loggedInUser", JSON.stringify(matchedUser));
  navigate("/dashboard");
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

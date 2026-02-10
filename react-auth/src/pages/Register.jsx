import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import { getUsers, setUsers } from "../utils/storage";
import "../styles/auth.css";

const SUPPORTED_FORMATS = ['image/jpg', 'image/jpeg', 'image/png', 'image/gif'];

const schema = yup.object({
  fname: yup.string().matches(/^[A-Za-z ]+$/, "Only letters").required('Name is required'),
  lname: yup.string().matches(/^[A-Za-z ]+$/, "Only letters").required('Last Name is required'),
  pfp: yup.mixed(),
  nationality: yup.string().required(),
  dob: yup.date().required(),
  city: yup.string().matches(/^[A-Za-z ]+$/, "Only letters").required(),
  state: yup.string().matches(/^[A-Za-z ]+$/, "Only letters").required(),
  country: yup.string().matches(/^[A-Za-z ]+$/, "Only letters").required(),
  languages: yup.string(),
  qualification: yup.string().required(),
  degree: yup.string().matches(/^[A-Za-z.' ]+$/, "Only letters").required(),
  specialization: yup.string().matches(/^[A-Za-z' ]+$/, "Only letters").required(),
  institute: yup.string().matches(/^[A-Za-z ]+$/, "Only letters").required(),
  yoc : yup.number().min(2000).max(2030).required(),
  email: yup.string().email("Invalid email").required(),
  password: yup.string().min(8).required()
});

export default function Register() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState:{ errors } } =
    useForm({ resolver: yupResolver(schema) });

  const onSubmit = (data) => {
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const userExists = users.some((u) => u.email === data.email);
  if (userExists) {
    alert("User already exists. Please login.");
    return;
  }

  users.push(data);
  localStorage.setItem("users", JSON.stringify(users));

  alert("Registration successful!");
  navigate("/login");
};


  return (
    <div className="auth-box">
      <h2>Sign Up</h2>

      <label> Your Name </label>
      <input {...register("fname")} placeholder="First Name" />
      <p className="error">{errors.fname?.message}</p>

      <input {...register("lname")} placeholder="Last Name" />
      <p className="error">{errors.lname?.message}</p>

      <label> Your profile Photo </label>

      <input {...register("pfp")} placeholder="Your profile picture" type="file" />
      <p className="error">{errors.pfp?.message}</p>

      <label> Nationality </label>

      <select {...register("nationality")}>
        <option value="">Select Nationality</option>
        <option>Indian</option>
        <option>American</option>
        <option>British</option>
      </select>
      <p className="error">{errors.nationality?.message}</p>

      <label> Date of Birth </label>

      <input type="date" {...register("dob")} placeholder="Date of Birth" />
      <p className="error">{errors.date?.message}</p>

      <label> Your Address </label>

      <input type="string" {...register("city")} placeholder="Enter City" />
      <p className="error">{errors.city?.message}</p>

      <input type="string" {...register("state")} placeholder="Enter State" />
      <p className="error">{errors.state?.message}</p>

      <input type="string" {...register("country")} placeholder="Enter Country" />
      <p className="error">{errors.country?.message}</p>

      <label> Languages </label>

      <input type="string" {...register("languages")} placeholder="Languages Known" />
      <p className="error">{errors.languages?.message}</p>

      <label> Your Education </label>

      <select {...register("qualification")}>
        <option value="">Select Qualification</option>
        <option>12th</option>
        <option>Undergraduate</option>
        <option>Graduate</option>
        <option>Post Graduate</option>
      </select>
      <p className="error">{errors.qualification?.message}</p>

      <input {...register("degree")} placeholder="Enter your degree" />
      <p className="error">{errors.degree?.message}</p>

      <input {...register("specialization")} placeholder="Enter your specialization" />
      <p className="error">{errors.specialization?.message}</p>

      <input {...register("institute")} placeholder="Enter your institution" />
      <p className="error">{errors.institute?.message}</p>

      <input {...register("yoc")} placeholder="Year of Completion" />
      <p className="error">{errors.yoc?.message}</p>

      <label> Credentials </label>

      <input {...register("email")} placeholder="Email" />
      <p className="error">{errors.email?.message}</p>

      <input type="password" {...register("password")} placeholder="Password" />
      <p className="error">{errors.password?.message}</p>

      <button onClick={handleSubmit(onSubmit)}>Register</button>

      <div className="link">
        Already a user? <span onClick={() => navigate("/login")}>Login now</span>
      </div>
    </div>
  );
}

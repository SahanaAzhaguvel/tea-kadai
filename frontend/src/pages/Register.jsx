import {useState} from "react";
import{useNavigate, Link} from "react-router-dom";
import{useAuth} from "../context/AuthContext";
import "../styles/Login.css";

function Register(){
    const[form, setForm] = useState({name: "", email: "", password: "", phone: ""});
    const[error, setError] = useState("");
    const[submitting, setSubmitting] = useState(false);

    const{register} = useAuth();
    const navigate = useNavigate();


    const handleChange = (e) => {
        setForm({...form, [e.target.name]: e.target.value});
    };

    const handleSubmit = async(e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try{
            await register(form);
            navigate("/login");

        }
        catch(err){
            console.log("REGISTER ERROR:", err);
            setError(err.response?.data?.message || "Registration failed");
        }
        finally{
            setSubmitting(false);
        }
    };


    return(
        <div className="auth-page">
            <h1>Create Account</h1>
            <form onSubmit={handleSubmit} className="auth-form">
                <input type="text" name="name" placeholder="Full name" value ={form.name} onChange={handleChange} required />
                <input type="email" name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
                <input type="tel" name="phone" placeholder="Phone number" value={form.phone} onChange={handleChange} required />
                <input type="password" name="password" placeholder="Password" value={form.password} onChange={handleChange} required />

                {error && <p style={{color: "red"}}>{error}</p>}

                <button type="submit" disabled={submitting}>
                   {submitting ? "Creating account..." : "Register"}
                </button>

                <p className="auth-switch">
                   Already have an account? <Link to="/login">Login</Link>
                </p>



            </form>
        </div>
    );
}

export default Register;


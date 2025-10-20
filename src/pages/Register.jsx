import { useContext } from "react";
import { Link, useNavigate } from "react-router";
import AuthContext from "../contexts/AuthContext";

const Register = () => {
  const { signUpUser, updateUserProfile } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = (event) => {
    event.preventDefault();

    const form = event.target;

    const name = form.name.value.trim();
    const photoURL = form.photoURL.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value;

    signUpUser(email, password)
      .then((userCredential) => {
        updateUserProfile(name, photoURL);
        navigate("/");
      })
      .catch((error) => console.error(error));
  };

  return (
    <section className="container mx-auto py-12 flex items-center justify-center">
      <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
        <form onSubmit={handleRegister} className="card-body">
          <h2 className="text-center text-3xl font-semibold text-base-content">
            Register your account
          </h2>
          <hr className="border-base-300 my-6" />
          <fieldset className="fieldset">
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input w-full"
              placeholder="Name"
            />
            <label className="label">Photo URL</label>
            <input
              type="text"
              name="photoURL"
              className="input w-full"
              placeholder="https://example.com/photo.png"
            />
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input w-full"
              placeholder="Email"
              required
            />
            <label className="label">Password</label>
            <input
              type="password"
              name="password"
              className="input w-full"
              placeholder="Password"
              required
            />
            <button className="btn btn-primary text-base-100 mt-4">
              Register
            </button>
            <p className="text-center mt-4 font-semibold text-accent-content">
              Already Have An Account ?{" "}
              <Link className="text-secondary" to="/auth/login">
                Login
              </Link>
            </p>
          </fieldset>
        </form>
      </div>
    </section>
  );
};

export default Register;

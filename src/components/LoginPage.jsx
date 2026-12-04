import { useForm } from "react-hook-form";

function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  function signIn(credentials) {
    console.log(credentials);
  }

  return (
    <section className="book-page">
      <h2>Sign in</h2>

      <form className="book-form" onSubmit={handleSubmit(signIn)}>
        {errors.root && (
          <p className="form-error">{errors.root.message}</p>
        )}

        <div className="field">
          <label className="field-label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className={errors.email ? "input input-error" : "input"}
            {...register("email", {
              required: "Enter your email address",
            })}
          />
          {errors.email && (
            <p className="field-error">{errors.email.message}</p>
          )}
        </div>

        <div className="field">
          <label className="field-label" htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            className={errors.password ? "input input-error" : "input"}
            {...register("password", {
              required: "Enter your password",
            })}
          />
          {errors.password && (
            <p className="field-error">{errors.password.message}</p>
          )}
        </div>

        <button className="book-form-submit" disabled={isSubmitting}>
          {isSubmitting ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </section>
  );
}

export default LoginPage;

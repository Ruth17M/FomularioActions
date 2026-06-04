import { useActionState } from "react";

const styles = `
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: sans-serif;
    background-color: #f5f5f5;
  }

  .page-center {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
}

  .form-wrapper {
    background: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 2rem;
    width: 100%;
    max-width: 420px;
  }

  .form-wrapper h1 {
    font-size: 22px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 4px;
  }

  .form-wrapper .subtitle {
    font-size: 14px;
    color: #666;
    margin-bottom: 1.5rem;
  }

  .field {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-bottom: 1rem;
  }

  .field label {
    font-size: 13px;
    font-weight: 500;
    color: #444;
  }

  .field input {
    padding: 9px 12px;
    border: 1px solid #ccc;
    border-radius: 6px;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s;
  }

  .field input:focus {
    border-color: #1a73e8;
  }

  .field input.input-error {
    border-color: #d32f2f;
  }

  .error-msg {
    font-size: 12px;
    color: #d32f2f;
  }

  .btn-submit {
    width: 100%;
    padding: 10px;
    background-color: #1a73e8;
    color: white;
    font-size: 15px;
    font-weight: 500;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    margin-top: 6px;
    transition: background-color 0.2s;
  }

  .btn-submit:hover:not(:disabled) {
    background-color: #1558b0;
  }

  .btn-submit:disabled {
    background-color: #93b8f0;
    cursor: not-allowed;
  }


  .success-screen {
    background: #ffffff;
    border: 1px solid #e0e0e0;
    border-radius: 10px;
    padding: 2rem;
    width: 100%;
    max-width: 420px;
    text-align: center;
  }

  .success-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 56px;
    height: 56px;
    background-color: #e6f4ea;
    color: #2e7d32;
    font-size: 26px;
    border-radius: 50%;
    margin: 0 auto 1rem;
  }

  .success-screen h2 {
    font-size: 20px;
    font-weight: 600;
    color: #1a1a1a;
    margin-bottom: 6px;
  }

  .success-screen p {
    font-size: 14px;
    color: #666;
    margin-bottom: 1.5rem;
  }

  .btn-back {
    padding: 9px 20px;
    background-color: #f5f5f5;
    color: #1a1a1a;
    font-size: 14px;
    font-weight: 500;
    border: 1px solid #ccc;
    border-radius: 6px;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .btn-back:hover {
    background-color: #e8e8e8;
  }
`;


async function registerAction(prevState, formData) {
  const name     = formData.get("name")?.trim();
  const email    = formData.get("email")?.trim();
  const password = formData.get("password")?.trim();

  const errors = {};


  if (!name)     errors.name     = "El nombre es obligatorio.";
  if (!email)    errors.email    = "El correo es obligatorio.";
  if (!password) errors.password = "La contraseña es obligatoria.";


  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "El formato del correo no es válido.";
  }


  if (password && password.length < 6) {
    errors.password = "La contraseña debe tener al menos 6 caracteres.";
  }

  if (Object.keys(errors).length > 0) {
    return { success: false, errors, values: { name, email } };
  }

  await new Promise((resolve) => setTimeout(resolve, 1500));

  return { success: true, errors: {}, values: {} };
}


export default function RegistrationForm() {
  const [state, formAction, isPending] = useActionState(registerAction, {
    success: false,
    errors: {},
    values: {},
  });

  if (state.success) {
    return (
      <>
        <style>{styles}</style>
         <div className="page-center">
        <div className="success-screen">
          <span className="success-icon">✓</span>
          <h2>¡Registro exitoso!</h2>
          <p>Tu cuenta ha sido creada correctamente.</p>

          <button className="btn-back" onClick={() => window.location.reload()}>
            ← Volver al formulario
          </button>
        </div>
        </div>
      </>
    );
  }


  return (
    <>
    <style>{styles}</style>
        <div className="page-center">
      <div className="form-wrapper">
        <h1>Crear cuenta</h1>
        <p className="subtitle">Completa los campos para registrarte.</p>

        <form action={formAction} noValidate>

          <div className="field">
            <label htmlFor="name">Nombre completo</label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Ruth Manriquez"
              defaultValue={state.values?.name ?? ""}
              className={state.errors?.name ? "input-error" : ""}
            />
            {state.errors?.name && (
              <span className="error-msg">{state.errors.name}</span>
            )}
          </div>


          <div className="field">
            <label htmlFor="email">Correo electrónico</label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="ruth@mail.com"
              defaultValue={state.values?.email ?? ""}
              className={state.errors?.email ? "input-error" : ""}
            />
            {state.errors?.email && (
              <span className="error-msg">{state.errors.email}</span>
            )}
          </div>

          <div className="field">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              name="password"
              type="password"
              placeholder="Mínimo 6 caracteres"
              className={state.errors?.password ? "input-error" : ""}
            />
            {state.errors?.password && (
              <span className="error-msg">{state.errors.password}</span>
            )}
          </div>


          <button type="submit" className="btn-submit" disabled={isPending}>
            {isPending ? "Registrando…" : "Crear cuenta"}
          </button>

        </form>
      </div>
      </div>
    </>
  );
}
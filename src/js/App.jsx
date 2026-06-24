import logoPlaceholder from '../logo/logo.svg';

function App() {
  return (
    <main className="page-shell" aria-label="myMMFD">
      <section className="logo-stage">
        <img className="logo" src={logoPlaceholder} alt="Logo placeholder" />
      </section>
    </main>
  );
}

export default App;

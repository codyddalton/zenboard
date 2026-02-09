export default function Home({ onEnter }) {
  return (
    <div className="home">
      <div className="logo-container">
        <img
          src="/light-logo.png"
          alt="ZenBoard Logo Light"
          className="logo light-logo"
        />
        <img
          src="/dark-logo.png"
          alt="ZenBoard Logo Dark"
          className="logo dark-logo"
        />
      </div>

      <h1 className="home-title">ZenBoard</h1>
      <p className="home-subtitle">
        Capture notes. Organize your mind. Zero clutter.
      </p>

      <button className="enter-btn" onClick={onEnter}>
        Enter ZenBoard
      </button>
    </div>
  );
}

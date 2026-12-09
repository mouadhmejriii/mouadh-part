import Logo from './Logo.jsx';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <Logo />
        <p className="footer__text">
          © {new Date().getFullYear()} CinéTech · Projet de gestion de films · Interface développée par
          Mouadh
        </p>
      </div>
    </footer>
  );
}

export default Footer;

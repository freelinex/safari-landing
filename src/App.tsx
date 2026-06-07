import "./App.scss";
import logo from "../src/assets/logo.png";
import { About } from "./components/About";
import { Guard } from "./components/Guard";
import { Fitness } from "./components/Fitness";
import { Guns } from "./components/Guns";
import { ShootGallery } from "./components/ShootGallery";

function App() {
  const handleScrollUp = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="App">
      <header className="header">
        <div className="header__logo-box" onClick={handleScrollUp}>
          <img src={logo} alt="" className="header__logo-box__image" />
        </div>

        <nav className="header__navbar">
          <div className="header__navbar__box">
            <a href="#guard" className="header__navbar__box__button">
              Охорона
            </a>
          </div>
          <div className="header__navbar__box">
            <a href="#fitnes" className="header__navbar__box__button">
              Фітнес
            </a>
          </div>
          <div className="header__navbar__box">
            <a href="#guns" className="header__navbar__box__button">
              Зброя
            </a>
          </div>
          <div className="header__navbar__box">
            <a href="#shoot-range" className="header__navbar__box__button">
              Тир
            </a>
          </div>
          <div className="header__navbar__box">
            <a href="#contacts" className="header__navbar__box__button">
              Контакти
            </a>
          </div>
        </nav>
      </header>

      <main className="main">
        <About />

        <div id="guard">
          <Guard />
        </div>

        <div id="fitnes">
          <Fitness />
        </div>

        <div id="guns">
          <Guns />
        </div>

        <div id="shoot-range">
          <ShootGallery />
        </div>
      </main>

      <footer id="contacts" className="footer">
        <div className="footer__logo-box">
          <img src={logo} alt="" className="footer__logo-box__image" />
        </div>

        <div className="footer__info-box">
          <div className="footer__info-box__map-box">
            <a
              target="_blank"
              href="https://maps.app.goo.gl/M3tAwbjMVdHHwU9m7"
              className="footer__info-box__map-box__button"
            >
              Знайти нас
            </a>
          </div>

          <div className="footer__info-box__contacts">
            <div className="footer__info-box__contacts__title">
              Центральний офіс концерну САФАРІ:
              <br />
              проспект Героїв Харкова, 47, Харків
            </div>
            <a
              href="tel:+380577319637"
              className="footer__info-box__contacts__number"
            >
              +38 057 731 96 37
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;

import inexlogo from "../assets/inex-logo.svg";
import xIcon from "../assets/twitter.png";
import facebookIcon from "../assets/facebook.png";
import instaIcon from "../assets/instagram.png";

export const Guard = () => {
  return (
    <section className="main__section">
      <h1 className="main__section__title">Охорона</h1>

      <div className="main__section__information">
        <div className="wrapper">
          <img
            src={inexlogo}
            alt=""
            className="main__section__information__logo inex"
          />
          <p>
            Ми переконані, що превентивні заходи — це фундамент і основа всієї
            системи безпеки. І це головний пріоритет охоронного агентства
            «ІНЕКС». Принцип роботи охоронного агентства «ІНЕКС» —
            індивідуальний підхід і відсутність стереотипів! Клієнти «ІНЕКС» —
            це приватні та юридичні особи, державні компанії та представники
            великого бізнесу. Фахівці нашого агентства підберуть і розроблять
            план заходів безпеки під будь-який бюджет. Працюємо в таких містах:
            Харків, Київ, а також можемо надавати свої послуги в інших регіонах
            України.
          </p>
        </div>
        <div className="main__section__information__button-box">
          <div className="main__section__information__button-box__links">
            <a
              target="_blank"
              href="https://x.com/inex_security"
              className="link"
            >
              <img src={xIcon} alt="" className="link__icon" />
            </a>
            <a
              target="_blank"
              href="https://www.facebook.com/inex.guard/"
              className="link"
            >
              <img src={facebookIcon} alt="" className="link__icon" />
            </a>
            <a
              target="_blank"
              href="https://www.instagram.com/inex.security/"
              className="link"
            >
              <img src={instaIcon} alt="" className="link__icon" />
            </a>
          </div>
          <a
            target="_blank"
            href="https://inex-guard.com.ua/"
            className="button"
          >
            Детальніше
          </a>
        </div>
      </div>
    </section>
  );
};

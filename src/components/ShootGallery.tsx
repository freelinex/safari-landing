import target from "../assets/target.png";
import youtubeIcon from "../assets/youtube.png";
import xIcon from "../assets/twitter.png";
import facebookIcon from "../assets/facebook.png";
import instaIcon from "../assets/instagram.png";

export const ShootGallery = () => {
  return (
    <section className="main__section">
      <h1 className="main__section__title">Тир</h1>
      <div className="main__section__information">
        <div className="wrapper">
          <img
            src={target}
            alt=""
            className="main__section__information__logo"
          />
          <p>
            Унікальність стрілецького тиру «САФАРІ» полягає в багатстві та
            ексклюзивності асортименту. Але, насамперед, ми вирізняємося тим, що
            у нас клієнту надається повний комплекс послуг: від професійної
            консультації щодо вибору оптимального варіанту зброї, підбору
            відповідного прицілу, спорядження патронами та всілякими аксесуарами
            до пристрілки та підгонки відповідно до антропометричних
            характеристик зброї у тирі.
          </p>
        </div>
        <div className="main__section__information__button-box">
          <div className="main__section__information__button-box__links">
            <a
              target="_blank"
              href="https://www.youtube.com/channel/UCnDB3TDa8GTY9JsqmK83FDg"
              className="link"
            >
              <img src={youtubeIcon} alt="" className="link__icon" />
            </a>
            <a
              target="_blank"
              href="https://x.com/SAFARI_ARMS"
              className="link"
            >
              <img src={xIcon} alt="" className="link__icon" />
            </a>
            <a
              target="_blank"
              href="https://www.facebook.com/safari.arms.company/"
              className="link"
            >
              <img src={facebookIcon} alt="" className="link__icon" />
            </a>
            <a
              target="_blank"
              href="https://www.instagram.com/safari.arms.company/"
              className="link"
            >
              <img src={instaIcon} alt="" className="link__icon" />
            </a>
          </div>
          <a target="_blank" href="http://tir.safari.ua/" className="button">
            Детальніше
          </a>
        </div>
      </div>
    </section>
  );
};

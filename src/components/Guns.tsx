import guns from "../assets/guns.png";
import youtubeIcon from "../assets/youtube.png";
import xIcon from "../assets/twitter.png";
import facebookIcon from "../assets/facebook.png";
import instaIcon from "../assets/instagram.png";

export const Guns = () => {
  return (
    <section className="main__section">
      <h1 className="main__section__title">Зброя</h1>
      <div className="main__section__information">
        <div className="wrapper">
          <img
            src={guns}
            alt=""
            className="main__section__information__logo guns"
          />
          <p>
            ТОВ «ЛАТЕК» — найбільший недержавний завод в Україні з виробництва
            зброї. «ЛАТЕК» очолює збройовий напрямок концерну «Сафарі» та
            займається виробництвом і реалізацією зброї (пневматичної,
            травматичної, під патрон Флобера, вогнепальної гладкоствольної
            мисливської та спортивної), спортивного обладнання та інвентарю.
            Великою популярністю користуються револьвери під патрон Флобера
            серії Safari РФ, які не вимагають спеціального дозволу на придбання,
            пневматична гвинтівка «Чайка» різних модифікацій, травматичний
            револьвер Safari 820G, мисливські рушниці «Алтай».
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
          <a target="_blank" href="https://zbroia.safari.ua/" className="button">
            Детальніше
          </a>
        </div>
      </div>
    </section>
  );
};

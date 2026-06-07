import fitnesImg from "../assets/fitnes.png";
import facebookIcon from "../assets/facebook.png";
import instaIcon from "../assets/instagram.png";

export const Fitness = () => {
  return (
    <section className="main__section">
      <h1 className="main__section__title">Фітнес</h1>
      <div className="main__section__information">
        <div className="wrapper">
          <img
            src={fitnesImg}
            alt=""
            className="main__section__information__logo fitnes"
          />
          <p>
            Просто прийдіть на тренування і спробуйте. Фітнес-клуби «САФАРІ» —
            найкращі фітнес-клуби у світі. Це абсолютна правда. Тільки є один
            нюанс. Ми є найкращими не для всіх, а для певної групи людей.
            Неможливо сподобатися кожному. Хтось слухає рок, хтось класику, а
            дехто танцює під хаотичні електронні ритми. У фітнес-індустрії
            ситуація максимально схожа на музичні вподобання. Ви закохаєтеся у
            фітнес-клуби «Сафарі» «з перших нот», або залишитеся до нас
            байдужими. Щоб це дізнатися, потрібно прийти на своє перше
            тренування. Ми чекаємо на Вас!
          </p>
        </div>
        <div className="main__section__information__button-box">
          <div className="main__section__information__button-box__links">
            <a
              target="_blank"
              href="https://www.facebook.com/safarifitnesskharkiv/"
              className="link"
            >
              <img src={facebookIcon} alt="" className="link__icon" />
            </a>
            <a
              target="_blank"
              href="https://www.instagram.com/fitness_safari/"
              className="link"
            >
              <img src={instaIcon} alt="" className="link__icon" />
            </a>
          </div>
          <a target="_blank" href="https://fitness.safari.ua/" className="button">
            Детальніше
          </a>
        </div>
      </div>
    </section>
  );
};

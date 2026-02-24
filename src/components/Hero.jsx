import ramSticker from "../assets/stickers/ram.png";
import sitaSticker from "../assets/stickers/sita.png";
import lakshmanSticker from "../assets/stickers/lakshman.png";
import hanumanSticker from "../assets/stickers/hanuman.png";
import templeBg from "../assets/backgrounds/herosection.jpg";
function Hero() {
  return (
    <section
  className="hero"
  style={{
    backgroundImage: `url(${templeBg})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat"
  }}
>

      <div className="left-stickers">
        <img src={ramSticker} alt="Ram" />
        <img src={sitaSticker} alt="Sita" />
      </div>

      <div className="hero-content">
        <h1>Welcome to Ayodhya</h1>
        <p>
          Discover the sacred characters, stories, and legacy of the Ramayan.
        </p>
      </div>

      <div className="right-stickers">
        <img src={lakshmanSticker} alt="Lakshman" />
        <img src={hanumanSticker} alt="Hanuman" />
      </div>

    </section>
  );
}

export default Hero;
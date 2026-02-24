
import { useState, useEffect } from "react";
import CharacterCard from "./CharacterCard";
import charactersData from "../data/charactersData.json";

// Backgrounds
import ayodhyaBg from "../assets/backgrounds/ayodhya.jpg";
import mithilaBg from "../assets/backgrounds/mithila.jpg";
import lakshmanRekhaBg from "../assets/backgrounds/lakshmanRekha.jpg";
import bharatBg from "../assets/backgrounds/bharatThrone.jpg";
import shatrughnaBg from "../assets/backgrounds/mathura.jpg";
import dashrathBg from "../assets/backgrounds/dasharathThrone.jpg";
import queensBg from "../assets/backgrounds/queens.jpg";
import luvkushBg from "../assets/backgrounds/luvkush.jpg";
import hanumanBg from "../assets/backgrounds/burntLanka.jpg";
import kishkindhaBg from "../assets/backgrounds/kishkindha.jpg";
import jatayuBg from "../assets/backgrounds/jatayu1.jpg";
import lankaBg from "../assets/backgrounds/sonekilanka.jpg";
import ashokvatikaBg from "../assets/backgrounds/ashokvatika.jpg";
import vibhishanBg from "../assets/backgrounds/vibhishan1.jpg";
import kumbhakarnaBg from "../assets/backgrounds/kumhakarna1.jpg";
import marichBg from "../assets/backgrounds/maricha1.jpg";
import indrajeetBg from "../assets/backgrounds/indrajeet1.jpg";

// Character Images
import ramImg from "../assets/characters/ram.jpeg";
import sitaImg from "../assets/characters/sita.jpeg";
import lakshmanImg from "../assets/characters/lakshman.jpeg";
import bharatImg from "../assets/characters/bharat.jpeg";
import shatrughnaImg from "../assets/characters/shatrughna.jpeg";
import dasharathImg from "../assets/characters/dasharath.jpeg";
import kaushalyaImg from "../assets/characters/kaushalya.jpeg";
import kaikeyiImg from "../assets/characters/kaikeyi.jpeg";
import sumitraImg from "../assets/characters/sumitra.jpeg";
import luvImg from "../assets/characters/luv.jpeg";
import kushImg from "../assets/characters/kush.jpeg";
import hanumanImg from "../assets/characters/hanuman.jpeg";
import sugrivaImg from "../assets/characters/sugriva.jpeg";
import angadaImg from "../assets/characters/angad.jpeg";
import jambhavanImg from "../assets/characters/jambhavan.jpeg";
import jatayuImg from "../assets/characters/jatayu.jpeg";
import ravanaImg from "../assets/characters/ravana.jpeg";
import mandodariImg from "../assets/characters/mandodari.jpeg";
import trijataImg from "../assets/characters/trijata.jpeg";
import vibhishanaImg from "../assets/characters/vibhishan.jpeg";
import kumbhakarnaImg from "../assets/characters/kumbhakaran.jpeg";
import shurpanakhaImg from "../assets/characters/shurpankaha.jpeg";
import marichImg from "../assets/characters/marich.jpeg";
import indrajeetImg from "../assets/characters/indrajeet.jpeg";

// Image Map
const characterImages = {
  "ram.jpeg": ramImg,
  "sita.jpeg": sitaImg,
  "lakshman.jpeg": lakshmanImg,
  "bharat.jpeg": bharatImg,
  "shatrughna.jpeg": shatrughnaImg,
  "dasharath.jpeg": dasharathImg,
  "kaushalya.jpeg": kaushalyaImg,
  "kaikeyi.jpeg": kaikeyiImg,
  "sumitra.jpeg": sumitraImg,
  "luv.jpeg": luvImg,
  "kush.jpeg": kushImg,
  "hanuman.jpeg": hanumanImg,
  "sugriva.jpeg": sugrivaImg,
  "angad.jpeg": angadaImg,
  "jambhavan.jpeg": jambhavanImg,
  "jatayu.jpeg": jatayuImg,
  "ravana.jpeg": ravanaImg,
  "mandodari.jpeg": mandodariImg,
  "trijata.jpeg": trijataImg,
  "vibhishan.jpeg": vibhishanaImg,
  "kumbhakaran.jpeg": kumbhakarnaImg,
  "shurpankaha.jpeg": shurpanakhaImg,
  "marich.jpeg": marichImg,
  "indrajeet.jpeg": indrajeetImg,
};

// Background Map (SAFE version)
const backgroundMap = {
  Ram: ayodhyaBg,
  Sita: mithilaBg,
  Lakshman: lakshmanRekhaBg,
  Bharat: bharatBg,
  Shatrughna: shatrughnaBg,
  Dasharath: dashrathBg,
  Kaushalya: queensBg,
  Kaikeyi: queensBg,
  Sumitra: queensBg,
  Luv: luvkushBg,
  Kush: luvkushBg,
  Hanuman: hanumanBg,
  Sugriva: kishkindhaBg,
  Angada: kishkindhaBg,
  Jambhavan: kishkindhaBg,
  Jatayu: jatayuBg,
  Ravana: lankaBg,
  Mandodari: lankaBg,
  Trijata: ashokvatikaBg,
  Vibhishana: vibhishanBg,
  Kumbhakarna: kumbhakarnaBg,
  Marich: marichBg,
  Indrajeet: indrajeetBg,
};

function Characters() {
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [expandedCardId, setExpandedCardId] = useState(null);
  const [currentBg, setCurrentBg] = useState(null);

  const cardsPerPage = 4;

  // useEffect(() => {
  //   setCharacters(charactersData);
  // }, []);
useEffect(() => {
  setLoading(true);

  setTimeout(() => {
    try {
      setCharacters(charactersData);
      setLoading(false);
    } catch (err) {
      setError("Failed to load characters.");
      setLoading(false);
    }
  }, 1000);
}, []);
if (loading) {
  return <h2 style={{ textAlign: "center" }}>Loading characters...</h2>;
}

if (error) {
  return <h2 style={{ textAlign: "center", color: "red" }}>{error}</h2>;
}
  const indexOfLast = currentPage * cardsPerPage;
  const indexOfFirst = indexOfLast - cardsPerPage;
  const currentCharacters = characters.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(characters.length / cardsPerPage);

  const toggleCard = (character) => {
    const isSame = expandedCardId === character.id;
    setExpandedCardId(isSame ? null : character.id);
    setCurrentBg(isSame ? null : backgroundMap[character.name] || null);
  };

  return (
    <section
      className="characters"
      style={{
        backgroundImage: currentBg ? `url(${currentBg})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "top center",
        transition: "background-image 0.6s ease-in-out",
      }}
    >
      <h2>Ramayan Characters</h2>

      <div className="characters-grid">
        {currentCharacters.map((character) => {
          const isExpanded = expandedCardId === character.id;

          return (
            <div
              key={character.id}
              className={`character-card-wrapper ${
                isExpanded ? "expanded" : ""
              }`}
              onClick={() => toggleCard(character)}
            >
              {/* <CharacterCard
                name={character.name}
                role={character.role}
                image={characterImages[character.image]}
                clan={character.clan}
              /> */}
<CharacterCard
  name={character.name}
  role={character.role}
  image={characterImages[character.image]}
  clan={character.clan}
  isExpanded={isExpanded}
/>
              {/* {isExpanded && (
                <div className="card-overlay">
                  <div className="card-description">
                    <h3>{character.name}</h3>
                    <p>{character.description}</p>
                    <ul>
                      {character.detailedInfo.map((info, idx) => (
                        <li key={idx}>{info}</li>
                      ))}
                    </ul>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleCard(character);
                      }}
                    >
                      Close
                    </button>
                  </div>
                </div>
              )} */}

              {isExpanded && (
  <>
    {/* 🌸 Petal effect only for Sita */}
    {character.name === "Sita" && (
      <div className="petal-container">
        {[...Array(15)].map((_, i) => (
          <span
            key={i}
            className="petal"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random()}s`,
            }}
          ></span>
        ))}
      </div>
    )}
 {character.name === "Ravana" && (
      <div className="dark-aura"></div>
    )}
    <div className="card-overlay">
      <div className="card-description">
        <h3>{character.name}</h3>
        <p>{character.description}</p>
        <ul>
          {character.detailedInfo.map((info, idx) => (
            <li key={idx}>{info}</li>
          ))}
        </ul>
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleCard(character);
          }}
        >
          Close
        </button>
      </div>
    </div>
  </>
)}
            </div>
          );
        })}
      </div>

      <div className="pagination">
        <button
          onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          ←
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() =>
            setCurrentPage((prev) => Math.min(prev + 1, totalPages))
          }
          disabled={currentPage === totalPages}
        >
          →
        </button>
      </div>
    </section>
  );
}

export default Characters;



function CharacterCard({ name, role, image, clan, isExpanded }) {
  const petalCount = 25; //to increase or decrease petals
  return (
    <div
      className={`character-card 
        ${clan.replace(/\s+/g, "-")}
      
      `}
    >
      <img src={image} alt={name} />

      {/*  Heavy Petal Shower */}
      {name === "Ram" && isExpanded && (
        <div className="ram-petals">
          {Array.from({ length: petalCount }).map((_, i) => (
            <span
              key={i}
              className="petal"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      )}

      <h3>{name}</h3>
      <p>{role}</p>
      <p className="clan">{clan}</p>
    </div>
  );
}

export default CharacterCard;
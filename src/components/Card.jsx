export const Card = ({
  image,
  company,
  isNew,
  isFeatured,
  role,
  time,
  level,
  contract,
  location,
  languages,
  position,
  tools,
  addFilter,
  removeFilter,
}) => {
  return (
    <>
      <div className="card d-flex flex-column flex-md-row p-5 ps-1 text-start  ">
        <div className="d-flex gap-2 gap-md-4">
          <img src={image} alt="" className="card-img-top " />
          <div className="d-flex flex-column justify-content-center">
            <div className="d-flex  gap-3 align-items-center">
              <span className="company">{company}</span>
              {isNew && <span className="badge new rounded-pill">NEW!</span>}
              {isFeatured && (
                <span className="bg-dark badge featured rounded-pill">
                  FEATURED!
                </span>
              )}
            </div>
            <div className="d-flex gap-1 level-role">
              <span>{position}</span>
            </div>
            <div className="d-flex gap-2 text-muted text-nowrap">
              <span>{time}</span>
              <span>
                <i className="bi bi-dot"></i> {contract}
              </span>
              <span>
                {" "}
                <i className="bi bi-dot"></i>
                {location}
              </span>
            </div>
          </div>
        </div>
        <footer className="mx-auto card-footer   ">
          <div className="d-flex gap-2 flex-wrap">
            {languages.map((language, index) => (
              <span
                onClick={() => addFilter(language)}
                key={index}
                className="language-badge badge m-0 "
              >
                {language}
              </span>
            ))}
            {tools.map((tool, index) => (
              <span
                onClick={() => addFilter(tool)}
                key={index}
                className="language-badge badge m-0 "
              >
                {tool}
              </span>
            ))}
            <span
              className="language-badge badge"
              onClick={() => addFilter(role)}
            >
              {role}
            </span>
            <span
              className="language-badge badge"
              onClick={() => addFilter(level)}
            >
              {level}
            </span>
          </div>
        </footer>
      </div>
    </>
  );
};

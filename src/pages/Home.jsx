import { useState, useEffect } from "react";
import { Card } from "../components/Card";
import data from "../data.json";

export const Home = () => {
  const [filters, setFilters] = useState([]);
  const addFilter = (tag) => {
    setFilters((prev) => {
      if (prev.includes(tag)) {
        return prev;
      }
      return [...prev, tag];
    });
  };
  const removeFilter = (tag) => {
    setFilters((prev) => prev.filter((f) => f !== tag));
  };
  useEffect(() => {
    console.log(filters);
  }, [filters]);

  const filteredData = data.filter((job) => {
    if (filters.length === 0) {
      return true;
    }
    const jobTags = [job.role, job.level, ...job.languages, ...job.tools];

    return filters.every((filter) => jobTags.includes(filter));
  });

  return (
    <>
      <main className="body">
        {filters.length > 0 && (
          <div className="mb-5 filters-bar col-12 mx-auto col-lg-8 ">
            {filters.map((filter, index) => (
              <span
                key={index}
                className="badge language-badge mx-2 mb-2  fs-6"
              >
                {filter}
                <i
                  className="bi bi-x  btn "
                  onClick={() => removeFilter(filter)}
                ></i>
              </span>
            ))}
          </div>
        )}

        <div className="row g-4">
          {filteredData.map((item) => {
            return (
              <div key={item.id} className="col-12 col-lg-8 mx-auto">
                <Card
                  image={item.logo}
                  company={item.company}
                  isNew={item.new}
                  isFeatured={item.featured}
                  level={item.level}
                  role={item.role}
                  time={item.postedAt}
                  contract={item.contract}
                  location={item.location}
                  languages={item.languages}
                  tools={item.tools}
                  position={item.position}
                  addFilter={addFilter}
                  removeFilter={removeFilter}
                ></Card>
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
};

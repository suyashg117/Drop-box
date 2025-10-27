import { useEffect, useRef, useState } from "react";
import "./App.css";

function App() {
  const fileInputRef = useRef(null);
  const scrollContainerRef = useRef(null);

  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1469474968028-56623f02e42e",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
  ]);

  // ✅ Open file dialog
  const handleAddImageClick = () => {
    fileInputRef.current.click();
  };

  // ✅ When user selects a file
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setImages((prev) => [...prev, imageUrl]);
    }
  };
  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: -300,
        behavior: "smooth",
      });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({
        left: 300,
        behavior: "smooth",
      });
    }
  };

  const [activeTab, setActiveTab] = useState("About Me");

  const tabs = ["About Me", "Experiences", "Recommended"];

  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (!e.target.closest(".tab-header")) {
        setActiveTab(["About Me"]);
      }
    };
    document.addEventListener("click", handleOutsideClick);
    return () => document.removeEventListener("click", handleOutsideClick);
  }, []);

  const cardRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;

    const handleMouseMove = (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotateX = -(y / rect.height) * 15;
      const rotateY = (x / rect.width) * 15;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
    };

    const handleMouseLeave = () => {
      card.style.transform = `perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)`;
    };

    card.addEventListener("mousemove", handleMouseMove);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mousemove", handleMouseMove);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <section className="main-home-section">
      <div className="container">
        <div className="section-frame">
          <div className="left-box"></div>

          <div className="right-box">
            <div className="top-box daaggered-box">
              <div className="first-cole">
                <img
                  className="question_mark"
                  src="./Vector.png"
                  alt="vector-image"
                />
                <div className="dragger_icon">
                  <img src="./dragger.png" alt="dropbox-image" />
                </div>
              </div>
              <div className="second-col tab-frame">
                <div className="tab-header">
                  {tabs.map((tab) => (
                    <div
                      key={tab}
                      className={`tab-item fs-18-14 ${
                        activeTab === tab ? "active" : ""
                      }`}
                      onClick={() => setActiveTab(tab)}
                    >
                      {tab}
                    </div>
                  ))}
                </div>

                <div className="tab-active-description">
                  <p className="fs-20-16">
                    Hello! I’m Dave, your sales rep here from Salesforce. I’ve
                    been working at this awesome company for 3 years now. I was
                    born and raised in Albany, NY&amp; have been living in Santa
                    Carla for the past 10 years my wife Tiffany and my 4 year
                    old twin daughters- Emma and Ella. Both of them are just
                    starting school, so my calender is usually blocked between
                    9-10 AM. This is a.... Aside from work, I enjoy mountain
                    biking, playing guitar, and exploring the great outdoors
                    with my family. I’m really looking forward to working with
                    you and helping your business grow with Salesforce! Please
                    feel free to reach out to me anytime if you have questions
                    or need assistance. Hello! I’m Dave, your sales rep here
                    from Salesforce. I’ve been working at this awesome company
                    for 3 years now. I was born and raised in Albany, NY&amp;
                    have been living in Santa Carla for the past 10 years my
                    wife Tiffany and my 4 year old twin daughters- Emma and
                    Ella. Both of them are just starting school, so my calender
                    is usually blocked between 9-10 AM. This is a.... Aside from
                    work, I enjoy mountain biking, playing guitar, and exploring
                    the great outdoors with my family. I’m really looking
                    forward to working with you and helping your business grow
                    with Salesforce! Please feel free Hello! I’m Dave, your
                    sales rep here from Salesforce. I’ve been working at this
                    awesome company for 3 years now. I was born and raised in
                    Albany, NY&amp; have been living in Santa Carla for the past
                    10 years my wife Tiffany and my 4 year old twin daughters-
                    Emma and Ella. Both of them are just starting school, so my
                    calender is usually blocked between 9-10 AM. This is a....
                    Aside from work, I enjoy mountain biking, playing guitar,
                    and exploring the great outdoors with my family. I’m really
                    looking forward to working with you and helping your
                    business grow with Salesforce! Please feel free{" "}
                  </p>
                </div>
              </div>
            </div>

            <div className="bottom-box daaggered-box">
              <div className="top-box">
                <div className="first-cole">
                  <img
                    className="question_mark"
                    src="./Vector.png"
                    alt="vector-image"
                  />
                  <div className="dragger_icon">
                    <img src="./dragger.png" alt="dropbox-image" />
                  </div>
                </div>

                <div className="slider-wrapper">
                  <div className="slider-header">
                    <div className="left-controls">
                      <button className="tab-btn active">Gallery</button>
                    </div>

                    <div className="right-controls">
                      <button className="add-btn" onClick={handleAddImageClick}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="lucide lucide-plus"
                          aria-hidden="true"
                        >
                          <path d="M5 12h14"></path>
                          <path d="M12 5v14"></path>
                        </svg>{" "}
                        ADD IMAGE
                      </button>

                      <input
                        type="file"
                        accept="image/*"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        style={{ display: "none" }}
                      />

                      <div className="nav-btns">
                        <button onClick={scrollLeft}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-chevron-left"
                            aria-hidden="true"
                          >
                            <path d="m15 18-6-6 6-6"></path>
                          </svg>
                        </button>
                        <button onClick={scrollRight}>
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-chevron-right"
                            aria-hidden="true"
                          >
                            <path d="m9 18 6-6-6-6"></path>
                          </svg>
                        </button>
                      </div>
                    </div>
                  </div>
                  <div
                    className="image-scroll-container"
                    ref={scrollContainerRef}
                  >
                    {images.map((src, index) => (
                      <div className="image-card" key={index} ref={cardRef}>
                        <img src={src} alt={`img-${index}`} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="Toastify"></div>
      </div>
    </section>
  );
}

export default App;

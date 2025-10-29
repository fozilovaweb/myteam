import React from "react";
import style from "./home.module.css";
import "@fontsource/livvic/600.css";
import "@fontsource/livvic/700.css";
console.log(style);

const mainTop = [
  {
    title: "Experienced Individuals",
    text: "Our network is made up of highly experienced professionals who are passionate about what they do.",
    img: "./icon1.svg",
  },
  {
    title: "Easy to Implement",
    text: "Our processes have been refined over years of implementation meaning our teams always deliver.",
    img: "./icon2.svg",
  },
  {
    title: "Enhanced Productivity",
    text: "Our network is made up of highly experienced professionals who are passionate about what they do.",
    img: "./icon3.svg",
  },
];
const mainBottom = [
  {
    text: " “The team perfectly fit the specialized skill set required. They focused on the most essential features helping us launch the platform eight months faster than planned.”",
    name: "Kady Baker",
    work: "Product Manager at Bookmark",
    img: "./kady.png",
  },
  {
    text: " “We needed to automate our entire onboarding process. The team came in and built out the whole journey. Since going live, user retention has gone through the roof!”",
    name: "Aiysha Reese",
    work: "Founder of Manage",
    img: "./aisha.png",
  },
  {
    text: " “Amazing. Our team helped us build an app that delivered a new experience for hiring a physio. The launch was an instant success with 100k downloads in the first month.”",
    name: "Arthur Clarke",
    work: "Co-founder of MyPhysio",
    img: "./arthur.png",
  },
];

function Header() {
  return (
    <div className={`${style.container} `}>
      <div className={`${style.header} `}>
        <div className={`${style["secondry-container"]} `}>
          <div className={`${style["header_top"]}`}>
            <div className={`${style["header_left"]}`}>
              <img src="./myteam.svg" alt="myteam loho" />
              <div className={`${style["header_left_one"]}`}>
                <a href="#" className={`${style.navbar}`}>
                  home
                </a>
                <a href="#" className={`${style.navbar}`}>
                  about
                </a>
              </div>
            </div>
            <a href="#" className={`${style["header_link"]}`}>
              contact us
            </a>
          </div>
          <div className={`${style["header-hero"]}`}>
            <h1 className={`${style["hero-h1"]}`}>
              Find the best{" "}
              <span className={`${style["h1-span"]}`}>talent</span>
            </h1>
            <div className={`${style["hero-text"]}`}>
              <span className={`${style["hero-span-text"]}`}></span>
              <p>
                Finding the right people and building high performing teams can
                be hard. Most companies aren’t tapping into the abundance of
                global talent. We’re about to change that.
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className={`${style.main} `}>
        <div className={`${style["secondry-container"]} `}>
          <div className={`${style["main-top"]}`}>
            <div className={`${style["main-top-border"]}`}></div>
            <div className={`${style["main-top-iteam"]}`}>
              <h2 className={`${style["main-top-text"]}`}>
                Build & manage distributed teams like no one else.
              </h2>
              <div className={`${style["main-top-right"]}`}>
                {mainTop.map((obj, index) => (
                  <div key={index} className={`${style["main-top-right-img"]}`}>
                    <img src={obj.img} alt={obj.title} />
                    <div>
                      <h3 className={`${style["main-top-right-titel"]}`}>
                        {obj.title}
                      </h3>
                      <p>{obj.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${style["main-bottom"]}`}>
        <div className={`${style["secondry-container"]} `}>
          <h2 className={`${style["main-bottom-title"]}`}>
            Delivering real results for top companies. Some of our{" "}
            <span className={`${style["main-bottom-span"]}`}>
              success stories.
            </span>
          </h2>
          <div className={`${style["main-bottom-map"]}`}>
            {mainBottom.map((obj, index) => {
              return (
                <div key={index} className={`${style["main-bottom-people"]}`}>
                  <p className={`${style["main-bottom-tex"]}`}>{obj.text}</p>
                  <h3 className={`${style["main-bottom-name"]}`}>{obj.name}</h3>
                  <p className={`${style["main-bottom-work"]}`}>{obj.work}</p>
                  <img src={obj.img} alt={obj.title} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className={`${style["footer-top"]}`}>
        <div className={`${style["secondry-container"]} `}>
          <div className={`${style["footer-top-style"]}`}>
            <h2 className={`${style["footer-top-title"]}`}>
              {" "}
              Ready to get started?
            </h2>
            <a href="#" className={`${style["footer-top-link"]}`}>
              contact us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;

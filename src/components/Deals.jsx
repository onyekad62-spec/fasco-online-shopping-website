import { useEffect, useState } from "react";
import "./Deals.css";

import image from "../assets/image.png";
import image1 from "../assets/image (1).png";
import image2 from "../assets/image (2).png";

function Deals() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 6,
    minutes: 5,
    seconds: 30,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { days, hours, minutes, seconds } = prev;

        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else if (days > 0) {
          days--;
          hours = 23;
          minutes = 59;
          seconds = 59;
        } else {
          clearInterval(timer);
        }

        return {
          days,
          hours,
          minutes,
          seconds,
        };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <hr className="deals-divider" />

      <section className="deals">

        <div className="deals-content">
          <h2>Deals Of The Month</h2>

          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Scelerisque duis ultrices sollicitudin aliquam sem.
          </p>

          <button className="buy-btn">Buy Now</button>

          <h4 className="timer-title">
            Hurry, Before It's Too Late!
          </h4>

          <div className="timer">

            <div className="time-box">
              <h3>{String(timeLeft.days).padStart(2, "0")}</h3>
              <span>Days</span>
            </div>

            <div className="time-box">
              <h3>{String(timeLeft.hours).padStart(2, "0")}</h3>
              <span>Hr</span>
            </div>

            <div className="time-box">
              <h3>{String(timeLeft.minutes).padStart(2, "0")}</h3>
              <span>Mins</span>
            </div>

            <div className="time-box">
              <h3>{String(timeLeft.seconds).padStart(2, "0")}</h3>
              <span>Sec</span>
            </div>

          </div>
        </div>

        <div className="deals-images">

          <div className="deals-card first-card">
            <img src={image} alt="Girl 1" />
          </div>

          <div className="deals-card second-card">
            <img src={image1} alt="Girl 2" />
          </div>

          <div className="deals-card third-card">
            <img src={image2} alt="Girl 3" />
          </div>

        </div>

      </section>
    </>
  );
}

export default Deals;
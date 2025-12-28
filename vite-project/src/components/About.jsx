import "../AllCss/About.css";

function About() {
  return (
    <div className="about-container">
      <h1>About Improve My City</h1>

      <p className="about-intro">
        Improve My City ek civic issue reporting platform hai jiska use
        karke citizens apne shehar ke problems directly report kar sakte
        hain.
      </p>

      <div className="about-box">
        <h3>📍 Current Coverage</h3>
        <p>
          Abhi ye platform <strong>sirf Delhi</strong> ke liye available hai.
          Future me Indore aur aur bhi cities add ki jayengi.
        </p>
      </div>

      <div className="about-box">
        <h3>⚙️ How it Works</h3>
        <ul>
          <li>✔ User login karta hai</li>
          <li>✔ ID create karta hai (one time)</li>
          <li>✔ Map par issue location select karta hai</li>
          <li>✔ Issue submit karta hai (road, water, garbage etc.)</li>
          <li>✔ Authorities issue ko track aur solve karti hain</li>
          <li>✔ Updates email & notifications ke through milti hain</li>
        </ul>
      </div>

      <div className="about-box highlight">
        <p>
          💡 Ye platform transparency badhata hai aur citizens ko
          authorities se directly connect karta hai.
        </p>
      </div>
    </div>
  );
}

export default About;

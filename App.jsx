import { useState } from "react";
import "./App.css";

const places = [
  "Guwahati", "Silchar", "Mumbai", "Delhi", "Kolkata",
  "Bengaluru", "Chennai", "Hyderabad", "Srinagar",
  "Jaipur", "Goa", "Munnar", "Mussoorie", "Dubai",
  "Singapore", "London", "Paris", "Tokyo", "Bali",
  "Bangkok", "Switzerland"
];

const destinations = [
  {
    name: "Kashmir",
    country: "India",
    price: "₹12,500",
    image: "photo-1595815771614-ade9d652a65d"
  },
  {
    name: "Bali",
    country: "Indonesia",
    price: "₹35,000",
    image: "photo-1537996194471-e657df975ab4"
  },
  {
    name: "Switzerland",
    country: "Europe",
    price: "₹65,000",
    image: "photo-1531366936337-7c912a4589a7"
  },
  {
    name: "Japan",
    country: "Asia",
    price: "₹48,000",
    image: "photo-1493976040374-85c8e12f0c0e"
  }
];

function App() {
  const [tab, setTab] = useState("Flights");
  const [from, setFrom] = useState("Guwahati");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [travellers, setTravellers] = useState("2");
  const [results, setResults] = useState(false);

  const [budget, setBudget] = useState(30000);
  const [interest, setInterest] = useState("Adventure");
  const [itinerary, setItinerary] = useState(false);

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  function searchTravel() {
    if (!to.trim() || !date) {
      alert("Please enter your destination and travel date.");
      return;
    }

    setResults(true);
    document.getElementById("results")?.scrollIntoView({
      behavior: "smooth"
    });
  }

  function createItinerary() {
    if (!to.trim() || budget <= 0) {
      alert("Enter a destination and valid budget.");
      return;
    }

    setItinerary(true);

    setTimeout(() => {
      document.getElementById("itinerary")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  }

  function sendMessage() {
    if (!question.trim()) return;

    const userQuestion = question.trim();

    let answer = `I can help you plan your journey to ${to || "your destination"}. You can ask me about travel budgets, accommodation, sightseeing and transportation. This is currently a demonstration assistant.`;

    if (/budget|cost|price/i.test(userQuestion)) {
      answer = `Your current planning budget is ₹${budget.toLocaleString("en-IN")}. Remember to allocate money for accommodation, transport, food and activities.`;
    } else if (/hotel|stay/i.test(userQuestion)) {
      answer = "Compare hotel locations, facilities, guest reviews and prices before choosing your accommodation.";
    } else if (/flight|train/i.test(userQuestion)) {
      answer = "You can use the travel search section to explore transportation options. Live booking integration is not connected yet.";
    }

    setMessages(previous => [
      ...previous,
      { type: "user", text: userQuestion },
      { type: "bot", text: answer }
    ]);

    setQuestion("");
  }

  function LocationInput({ label, value, setValue, placeholder }) {
    const suggestions = places.filter(place =>
      place.toLowerCase().includes(value.toLowerCase())
    );

    return (
      <div className="location-input">
        <label>{label}</label>
        <input
          value={value}
          placeholder={placeholder}
          onChange={e => setValue(e.target.value)}
          autoComplete="off"
        />

        {value && suggestions.length > 0 && (
          <div className="suggestions">
            {suggestions.slice(0, 5).map(place => (
              <button
                type="button"
                key={place}
                onClick={() => setValue(place)}
              >
                📍 {place}
              </button>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="app">

      <nav className="navbar">
        <a href="#home" className="logo">
          ✈ TRAVEL<span>SATHI</span><small> AI</small>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#explore">Explore</a>
          <a href="#booking">Bookings</a>
          <a href="#planner">AI Planner</a>
          <a href="#assistant">Assistant</a>
        </div>

        <a href="#booking" className="nav-button">Start Exploring ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-content">
          <span className="eyebrow">YOUR INTELLIGENT TRAVEL COMPANION</span>

          <h1>
            Discover the world.<br />
            <span>Travel smarter.</span>
          </h1>

          <p>
            Your complete travel ecosystem. Discover destinations,
            organise journeys and create unforgettable experiences
            with intelligent travel planning.
          </p>

          <div className="hero-actions">
            <a href="#booking" className="primary-button">
              Plan My Journey →
            </a>

            <a href="#explore" className="outline-button">
              Explore Destinations
            </a>
          </div>

          <div className="hero-stats">
            <div><strong>AI</strong><small>Smart Planning</small></div>
            <div><strong>24/7</strong><small>Travel Support</small></div>
            <div><strong>ONE</strong><small>Travel Platform</small></div>
          </div>
        </div>
      </section>

      <section className="booking-section" id="booking">
        <div className="section-heading">
          <span>PLAN YOUR NEXT JOURNEY</span>
          <h2>Where would you like to go?</h2>
          <p>Find travel options from one place.</p>
        </div>

        <div className="booking-card">

          <div className="tabs">
            {["Flights", "Trains", "Hotels", "Cabs"].map(item => (
              <button
                key={item}
                className={tab === item ? "active" : ""}
                onClick={() => {
                  setTab(item);
                  setResults(false);
                }}
              >
                {item === "Flights" ? "✈" :
                  item === "Trains" ? "🚆" :
                  item === "Hotels" ? "🏨" : "🚕"} {item}
              </button>
            ))}
          </div>

          <div className="booking-grid">
            <LocationInput
              label="FROM"
              value={from}
              setValue={setFrom}
              placeholder="Departure city"
            />

            <LocationInput
              label="DESTINATION"
              value={to}
              setValue={setTo}
              placeholder="Where to?"
            />

            <div className="input-group">
              <label>TRAVEL DATE</label>
              <input
                type="date"
                min={today}
                value={date}
                onChange={e => setDate(e.target.value)}
              />
            </div>

            <div className="input-group">
              <label>TRAVELLERS</label>
              <select
                value={travellers}
                onChange={e => setTravellers(e.target.value)}
              >
                {[1, 2, 3, 4, 5, 6].map(number => (
                  <option key={number} value={number}>
                    {number} Traveller{number > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            <button className="search-button" onClick={searchTravel}>
              Search {tab} →
            </button>
          </div>

          <p className="demo-note">
            ✦ Travel options are currently demonstration data.
          </p>
        </div>
      </section>

      {results && (
        <section className="results-section" id="results">
          <div className="section-heading">
            <span>SEARCH RESULTS</span>
            <h2>{tab} options</h2>
            <p>{from} → {to} · {date}</p>
          </div>

          <div className="results-grid">
            {[
              { name: "Standard Option", price: 5500, detail: "Convenient travel option" },
              { name: "Comfort Option", price: 7200, detail: "Extra comfort and flexibility" },
              { name: "Premium Option", price: 9500, detail: "Premium travel experience" }
            ].map((item, index) => (
              <div className="result-card" key={item.name}>
                <span>OPTION 0{index + 1}</span>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
                <h2>₹{item.price.toLocaleString("en-IN")}</h2>
                <button onClick={() => alert("Live booking is not connected yet.")}>
                  Select Option →
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <section className="explore-section" id="explore">
        <div className="section-heading">
          <span>INSPIRATION FOR YOUR NEXT TRIP</span>
          <h2>Explore extraordinary places.</h2>
          <p>Discover destinations worth travelling for.</p>
        </div>

        <div className="destination-grid">
          {destinations.map(place => (
            <article className="destination-card" key={place.name}>
              <img
                src={`https://images.unsplash.com/${place.image}?auto=format&fit=crop&w=900&q=85`}
                alt={place.name}
              />

              <div className="destination-info">
                <span>{place.country}</span>
                <h3>{place.name}</h3>
                <p>Starting from {place.price}</p>

                <button
                  onClick={() => {
                    setTo(place.name);
                    document.getElementById("booking")?.scrollIntoView({
                      behavior: "smooth"
                    });
                  }}
                >
                  Explore Destination ↗
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="planner-section" id="planner">
        <div className="planner-description">
          <span>✦ TRAVEL SATHI INTELLIGENCE</span>
          <h2>
            Your journey.<br />
            Your interests.<br />
            <span>Your itinerary.</span>
          </h2>

          <p>
            Create a structured travel plan based on your
            destination, budget and personal interests.
          </p>

          <div className="planner-points">
            <div>✓ Personalised daily schedules</div>
            <div>✓ Budget allocation</div>
            <div>✓ Interest-based activities</div>
          </div>
        </div>

        <div className="planner-form">
          <span>CREATE YOUR TRIP</span>
          <h3>Let's plan something amazing.</h3>

          <LocationInput
            label="DESTINATION"
            value={to}
            setValue={setTo}
            placeholder="Enter destination"
          />

          <div className="input-group">
            <label>YOUR TOTAL BUDGET (₹)</label>
            <input
              type="number"
              min="1"
              value={budget}
              onChange={e => setBudget(Number(e.target.value))}
            />
          </div>

          <div className="input-group">
            <label>YOUR TRAVEL INTEREST</label>
            <select
              value={interest}
              onChange={e => setInterest(e.target.value)}
            >
              <option>Adventure</option>
              <option>Nature</option>
              <option>History</option>
              <option>Food</option>
              <option>Shopping</option>
              <option>Relaxation</option>
              <option>Culture</option>
            </select>
          </div>

          <button className="search-button" onClick={createItinerary}>
            Generate My Itinerary →
          </button>

          <small>Demonstration itinerary generator.</small>
        </div>
      </section>

      {itinerary && (
        <section className="itinerary-section" id="itinerary">
          <div className="section-heading">
            <span>YOUR TRAVEL BLUEPRINT</span>
            <h2>Your {to} adventure.</h2>
            <p>A sample three-day travel plan.</p>
          </div>

          <div className="itinerary-summary">
            <div><small>DESTINATION</small><strong>{to}</strong></div>
            <div><small>BUDGET</small><strong>₹{budget.toLocaleString("en-IN")}</strong></div>
            <div><small>INTEREST</small><strong>{interest}</strong></div>
            <div><small>DURATION</small><strong>3 Days</strong></div>
          </div>

          <div className="day-grid">
            {[
              {
                day: "DAY 01",
                title: "Arrival & Exploration",
                activities: ["Arrival and hotel check-in", "Explore local attractions", "Enjoy regional cuisine"]
              },
              {
                day: "DAY 02",
                title: "Discover & Experience",
                activities: ["Visit popular attractions", `Enjoy ${interest} activities`, "Explore local markets"]
              },
              {
                day: "DAY 03",
                title: "Hidden Gems & Departure",
                activities: ["Discover hidden places", "Enjoy your final local meal", "Prepare for departure"]
              }
            ].map(day => (
              <div className="day-card" key={day.day}>
                <span>{day.day}</span>
                <h3>{day.title}</h3>
                {day.activities.map(activity => (
                  <p key={activity}>✦ {activity}</p>
                ))}
              </div>
            ))}
          </div>

          <div className="budget-card">
            <h3>Budget allocation</h3>

            {[
              ["Accommodation", 30],
              ["Transportation", 25],
              ["Food", 20],
              ["Activities", 15],
              ["Emergency reserve", 10]
            ].map(([name, percent]) => (
              <div className="budget-row" key={name}>
                <div>
                  <span>{name}</span>
                  <strong>₹{Math.round(budget * percent / 100).toLocaleString("en-IN")}</strong>
                </div>
                <div className="budget-track">
                  <div style={{ width: `${percent}%` }} />
                </div>
              </div>
            ))}

            <small>These are illustrative budget estimates.</small>
          </div>
        </section>
      )}

      <section className="assistant-section" id="assistant">
        <div className="section-heading">
          <span>YOUR TRAVEL COMPANION</span>
          <h2>Ask. Explore. Plan.</h2>
          <p>Get help organising your travel experience.</p>
        </div>

        <div className="chat-box">
          <div className="chat-header">
            <div className="chat-icon">✦</div>
            <div>
              <strong>Travel Sathi Assistant</strong>
              <small>Prototype travel assistant</small>
            </div>
          </div>

          <div className="chat-messages">
            {messages.length === 0 && (
              <div className="bot-message">
                Hello! Welcome to Travel Sathi. How can I help you plan your next journey?
              </div>
            )}

            {messages.map((message, index) => (
              <div
                key={index}
                className={message.type === "user" ? "user-message" : "bot-message"}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="chat-input">
            <input
              value={question}
              placeholder="Ask about your journey..."
              onChange={e => setQuestion(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") sendMessage();
              }}
            />
            <button onClick={sendMessage}>Send ↑</button>
          </div>
        </div>
      </section>

      <footer>
        <a href="#home" className="logo">
          ✈ TRAVEL<span>SATHI</span><small> AI</small>
        </a>
        <p>One platform. Every journey. Endless possibilities.</p>
        <small>© 2026 Travel Sathi AI</small>
      </footer>

    </div>
  );
}

export default App;